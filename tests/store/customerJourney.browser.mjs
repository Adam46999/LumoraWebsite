import fs from "node:fs";
import path from "node:path";
import net from "node:net";
import crypto from "node:crypto";
import assert from "node:assert/strict";
import {createRequire} from "node:module";
import {pathToFileURL} from "node:url";
import {spawn,spawnSync,execFileSync} from "node:child_process";

const root=process.cwd();
const temp=process.argv[2];
const browserPath=process.argv[3];

const require=createRequire(
  path.join(temp,"package.json")
);

const {chromium}=require("playwright");

const log=x=>console.log(x);
const results=[];
const languages=["ar","he","en"];
const widths=[320,360,390,430,768,1440];

const evidence=path.join(temp,"evidence");
fs.mkdirSync(evidence,{recursive:true});

let browser=null;
let server=null;
let before=null;
let origin="";
let serverLog="";

function git(args){
  return execFileSync("git",args,{
    cwd:root,
    encoding:"utf8",
    maxBuffer:32*1024*1024
  }).trim();
}

function snapshot(){
  const files={};

  function visit(p){
    if(!fs.existsSync(p))return;

    const stat=fs.lstatSync(p);

    if(stat.isSymbolicLink()){
      files[p]=fs.readlinkSync(p);
    }else if(stat.isDirectory()){
      for(const name of fs.readdirSync(p).sort()){
        visit(path.join(p,name));
      }
    }else if(stat.isFile()){
      files[p]=crypto.createHash("sha256")
        .update(fs.readFileSync(p))
        .digest("hex");
    }
  }

  for(const p of [
    "src","public","dist","docs","scripts","tests",
    "package.json","package-lock.json",
    "AGENTS.md","firestore.rules",
    "index.html","store-preview.html",
    "store-admin-preview.html","vite.config.js"
  ])visit(p);

  return {
    files,
    head:git(["rev-parse","HEAD"]),
    index:git(["diff","--cached","--binary"])
  };
}

const sleep=ms=>new Promise(r=>setTimeout(r,ms));

async function freePort(){
  const socket=net.createServer();

  return new Promise((resolve,reject)=>{
    socket.once("error",reject);

    socket.listen(0,"127.0.0.1",()=>{
      const port=socket.address().port;
      socket.close(()=>resolve(port));
    });
  });
}

async function startServer(){
  const port=await freePort();
  origin="http://127.0.0.1:"+port;

  server=spawn(
    process.execPath,
    [
      path.join(root,"node_modules/vite/bin/vite.js"),
      "--host","127.0.0.1",
      "--port",String(port),
      "--strictPort"
    ],
    {
      cwd:root,
      windowsHide:true,
      stdio:["ignore","pipe","pipe"]
    }
  );

  server.stdout.on("data",d=>{
    serverLog+=d.toString();
  });

  server.stderr.on("data",d=>{
    serverLog+=d.toString();
  });

  for(let i=0;i<80;i++){
    if(server.exitCode!==null){
      throw new Error("VITE_EXITED:"+serverLog);
    }

    try{
      const response=await fetch(
        origin+"/store-preview.html"
      );

      if(response.ok&&
        (await response.text()).includes("store-preview-root")){
        return;
      }
    }catch{}

    await sleep(250);
  }

  throw new Error("VITE_START_TIMEOUT");
}

function runRegression(){
  const files=[
    "tests/store/domain.test.mjs",
    "tests/store/productDetails.test.mjs",
    "tests/store/previewStorage.test.mjs",
    "tests/store/discovery.test.mjs",
    "tests/store/adminDrafts.test.mjs",
    "tests/store/checkoutModel.test.mjs"
  ];

  const r=spawnSync(
    process.execPath,
    ["--test",...files],
    {
      cwd:root,
      encoding:"utf8",
      timeout:120000
    }
  );

  if(r.error)throw r.error;

  assert.equal(r.status,0,r.stdout+"\n"+r.stderr);
  assert.match(r.stdout,/# pass 110\s/m);
  assert.match(r.stdout,/# fail 0\s/m);

  log("REGRESSION_TESTS=110/110");
}

function money(minor){
  return new Intl.NumberFormat("en-IL",{
    minimumFractionDigits:2,
    maximumFractionDigits:2
  }).format(minor/100)+" ₪";
}

function normalize(text){
  return String(text)
    .replace(/[\u200e\u200f\u202a-\u202e\u2066-\u2069]/g,"")
    .replace(/\s+/g," ")
    .trim();
}

async function expectText(locator,expected){
  await locator.waitFor({state:"visible"});

  for(let i=0;i<30;i++){
    const actual=normalize(await locator.innerText());

    if(actual.includes(normalize(expected)))return;

    await sleep(50);
  }

  throw new Error(
    "TEXT_MISMATCH expected="+expected+
    " actual="+normalize(await locator.innerText())
  );
}

async function expectCount(locator,count){
  for(let i=0;i<30;i++){
    if(await locator.count()===count)return;
    await sleep(50);
  }

  assert.equal(await locator.count(),count);
}

async function checkLayout(page,selector=null){
  const info=await page.evaluate(sel=>{
    const element=sel
      ?document.querySelector(sel)
      :document.documentElement;

    if(!element)return {missing:true};

    const rect=element.getBoundingClientRect();

    return {
      viewport:window.innerWidth,
      scrollWidth:element.scrollWidth,
      clientWidth:element.clientWidth,
      left:rect.left,
      right:rect.right
    };
  },selector);

  assert(!info.missing,"LAYOUT_ELEMENT_MISSING");

  assert(
    info.scrollWidth<=info.clientWidth+2,
    "HORIZONTAL_OVERFLOW:"+JSON.stringify(info)
  );

  if(selector){
    assert(
      info.left>=-2&&info.right<=info.viewport+2,
      "DIALOG_OUTSIDE_VIEWPORT:"+JSON.stringify(info)
    );
  }
}

async function openStore(page,lang){
  await page.goto(
    origin+"/store-preview.html?lang="+lang,
    {waitUntil:"domcontentloaded"}
  );

  await page.locator(".lp-product").first()
    .waitFor({state:"visible"});

  assert.equal(
    await page.locator("html").getAttribute("lang"),
    lang
  );

  assert.equal(
    await page.locator("html").getAttribute("dir"),
    lang==="en"?"ltr":"rtl"
  );
}

async function saveScreenshot(page,name){
  await page.screenshot({
    path:path.join(evidence,name+".png"),
    fullPage:false,
    animations:"disabled"
  });
}

async function check(name,width,height,lang,action){
  let context=null;
  let page=null;

  const pageErrors=[];
  const blockedExternal=[];
  const unexpectedWrites=[];

  try{
    context=await browser.newContext({
      viewport:{width,height},
      deviceScaleFactor:1,
      isMobile:width<700,
      hasTouch:width<700,
      locale:lang==="ar"?"ar-IL":
        lang==="he"?"he-IL":"en-US"
    });

    await context.route("**/*",route=>{
      const request=route.request();
      const url=request.url();

      if(url.startsWith(origin+"/")){
        if(!["GET","HEAD","OPTIONS"]
          .includes(request.method())){
          unexpectedWrites.push(request.method());
          return route.abort();
        }

        return route.continue();
      }

      if(url.startsWith("http://")||
        url.startsWith("https://")){
        blockedExternal.push(
          new URL(url).origin
        );

        return route.abort();
      }

      return route.continue();
    });

    page=await context.newPage();
    page.setDefaultTimeout(7000);

    page.on("pageerror",error=>{
      pageErrors.push(error.message);
    });

    await openStore(page,lang);

    await action(page);

    assert.deepEqual(pageErrors,[],
      "BROWSER_RUNTIME_ERRORS");

    assert.deepEqual(unexpectedWrites,[],
      "UNEXPECTED_LOCAL_WRITE_REQUEST");

    assert.deepEqual(blockedExternal,[],
      "EXTERNAL_REQUEST_ATTEMPTED");

    results.push({
      name,width,height,lang,status:"PASS"
    });

    log("PASS="+name+" | "+width+"x"+height+" | "+lang);

  }catch(error){
    const message=String(error.message||error)
      .replace(/\r?\n/g," ")
      .slice(0,1200);

    results.push({
      name,width,height,lang,
      status:"FAIL",error:message
    });

    log("FAIL="+name+" | "+width+"x"+height+
      " | "+lang+" | "+message);

    if(page){
      try{
        await saveScreenshot(
          page,
          "FAIL-"+name+"-"+width+"-"+lang
        );
      }catch{}
    }

  }finally{
    if(context)await context.close();
  }
}

async function openCart(page){
  await page.locator(".lp-cart-icon").click();

  await page.locator(".lp-cart-dialog[open]")
    .waitFor({state:"visible"});
}

async function closeDialog(page){
  await page.locator(
    ".lp-dialog[open] .lp-detail-header-actions button"
  ).last().click();

  await page.locator(".lp-dialog[open]")
    .waitFor({state:"hidden"});
}

async function addFirstProduct(page){
  await page.locator(".lp-product")
    .first()
    .locator(".lp-add")
    .click();
}

async function checkFinalButton(page){
  const button=page.locator(".lp-checkout-next");

  await button.waitFor({state:"visible"});

  assert(
    await button.isDisabled(),
    "REAL_SUBMISSION_MUST_REMAIN_DISABLED"
  );
}

const demo={
  name:"QA Demo Customer",
  editedName:"QA Edited Customer",
  phone:"0501234567",
  town:"QA Demo Town",
  address:"QA Demo Street 12",
  note:"QA Fictional Note"
};

try{
  before=snapshot();

  runRegression();

  const data=await import(
    pathToFileURL(
      path.join(root,"src/store/preview/previewData.js")
    ).href
  );

  const products=data.products;

  assert(Array.isArray(products)&&products.length>=4);

  const first=products[0];
  const second=products[1];

  await startServer();

  log("ISOLATED_DEV_SERVER=PASS");
  log("DEV_SERVER_HOST=LOOPBACK_ONLY");

  browser=await chromium.launch({
    executablePath:browserPath,
    headless:true
  });

  log("BROWSER_LAUNCH=PASS");
  log("BROWSER_VERSION="+browser.version());

  /*
   * Responsive smoke matrix.
   * 6 widths x 3 languages.
   */

  for(const width of widths){
    const height=width<700?844:900;

    for(const lang of languages){
      await check(
        "responsive-shopping",
        width,height,lang,
        async page=>{
          await expectCount(
            page.locator(".lp-product"),
            products.length
          );

          await checkLayout(page);

          if(width===390){
            await saveScreenshot(
              page,"home-"+lang
            );
          }

          await addFirstProduct(page);

          await expectText(
            page.locator(".lp-product")
              .first()
              .locator(".lp-inline-stepper strong"),
            "1"
          );

          await openCart(page);

          await checkLayout(
            page,".lp-cart-dialog[open]"
          );

          await expectText(
            page.locator(".lp-cart-grand-total strong"),
            money(first.priceMinor)
          );

          const footer=await page.locator(
            ".lp-cart-footer"
          ).boundingBox();

          assert(footer,"CART_FOOTER_MISSING");

          assert(
            footer.y+footer.height<=height+2,
            "CART_FOOTER_BELOW_VIEWPORT"
          );

          await page.locator(
            ".lp-cart-checkout"
          ).click();

          await page.locator(
            ".lp-checkout-preview"
          ).waitFor({state:"visible"});

          await checkLayout(
            page,".lp-cart-dialog[open]"
          );

          assert(
            await page.locator(
              "#lp-checkout-name"
            ).isVisible(),
            "CHECKOUT_NAME_FIELD_NOT_VISIBLE"
          );

          if(width===390){
            await saveScreenshot(
              page,"checkout-"+lang
            );
          }
        }
      );
    }
  }

  /*
   * Complete customer journeys in all languages.
   */

  for(const lang of languages){
    await check(
      "cart-and-persistence",390,844,lang,
      async page=>{
        await addFirstProduct(page);

        const firstCard=page.locator(
          ".lp-product"
        ).first();

        await firstCard.locator(
          ".lp-inline-stepper button"
        ).last().click();

        await expectText(
          firstCard.locator(
            ".lp-inline-stepper strong"
          ),"2"
        );

        await page.locator(".lp-product")
          .nth(1)
          .locator(".lp-add")
          .click();

        await openCart(page);

        const expected=
          first.priceMinor*2+second.priceMinor;

        await expectText(
          page.locator(".lp-cart-grand-total strong"),
          money(expected)
        );

        await expectCount(
          page.locator(".lp-cart-item"),2
        );

        await page.locator(".lp-cart-item")
          .first()
          .locator(".lp-cart-remove")
          .click();

        await expectCount(
          page.locator(".lp-cart-item"),1
        );

        await expectText(
          page.locator(".lp-cart-grand-total strong"),
          money(second.priceMinor)
        );

        await page.locator(
          ".lp-cart-undo button"
        ).click();

        await expectCount(
          page.locator(".lp-cart-item"),2
        );

        await expectText(
          page.locator(".lp-cart-grand-total strong"),
          money(expected)
        );

        await closeDialog(page);

        await page.reload({
          waitUntil:"domcontentloaded"
        });

        await page.locator(".lp-product")
          .first().waitFor();

        await openCart(page);

        await expectText(
          page.locator(".lp-cart-grand-total strong"),
          money(expected)
        );

        await saveScreenshot(
          page,"cart-"+lang
        );

        await page.locator(".lp-cart-item")
          .first()
          .locator(".lp-cart-remove")
          .click();

        await page.locator(".lp-cart-item")
          .first()
          .locator(".lp-cart-remove")
          .click();

        await expectCount(
          page.locator(".lp-cart-item"),0
        );

        assert(
          await page.locator(
            ".lp-cart-empty"
          ).isVisible()
        );

        await page.locator(
          ".lp-cart-undo button"
        ).click();

        await expectCount(
          page.locator(".lp-cart-item"),1
        );
      }
    );

    await check(
      "search-and-category",390,844,lang,
      async page=>{
        await page.locator(
          ".lp-signature-category[data-category=\"cleaning\"]").click();

        const selected=page.locator(
          ".lp-signature-category[data-category=\"cleaning\"]");

        assert.equal(
          await selected.getAttribute("aria-pressed"),
          "true"
        );

        const search=page.locator(
          ".lp-search input"
        );

        await search.fill("NO_MATCH_QA_987654");

        await expectCount(
          page.locator(".lp-product"),0
        );

        assert.equal(
          await selected.getAttribute("aria-pressed"),
          "true",
          "CATEGORY_CLEARED_BY_SEARCH"
        );

        await search.fill(first.name[lang]);

        await page.locator(
          ".lp-product"
        ).first().waitFor();

        await expectText(
          page.locator(".lp-product-name").first(),
          first.name[lang]
        );

        await search.press("Escape");

        await expectCount(
          page.locator(".lp-suggestions"),0
        );
      }
    );

    await check(
      "details-and-favorites",390,844,lang,
      async page=>{
        await page.locator(".lp-product")
          .first()
          .locator(".lp-media-trigger")
          .click();

        await page.locator(
          ".lp-product-dialog[open]"
        ).waitFor();

        const favorite=page.locator(
          ".lp-detail-favorite"
        );

        await favorite.click();

        assert.equal(
          await favorite.getAttribute("aria-pressed"),
          "true"
        );

        await favorite.click();

        assert.equal(
          await favorite.getAttribute("aria-pressed"),
          "false"
        );

        await page.locator(
          ".lp-detail-cart-button"
        ).click();

        await expectText(
          page.locator(
            ".lp-detail-subtotal strong"
          ),
          money(first.priceMinor)
        );

        await page.locator(
          ".lp-detail-quantity-row .lp-inline-stepper button"
        ).last().click();

        await expectText(
          page.locator(
            ".lp-detail-subtotal strong"
          ),
          money(first.priceMinor*2)
        );

        await saveScreenshot(
          page,"details-"+lang
        );

        await page.locator(
          ".lp-detail-cart-button"
        ).click();

        await page.locator(
          ".lp-cart-dialog[open]"
        ).waitFor();

        await expectText(
          page.locator(".lp-cart-grand-total strong"),
          money(first.priceMinor*2)
        );

        await closeDialog(page);

        assert(
          await page.evaluate(()=>{
            return document.body.style.overflow!=="hidden";
          }),
          "BODY_SCROLL_REMAINS_LOCKED"
        );
      }
    );

    await check(
      "checkout-complete-journey",390,844,lang,
      async page=>{
        await addFirstProduct(page);
        await openCart(page);

        await page.locator(
          ".lp-cart-checkout"
        ).click();

        const next=page.locator(
          ".lp-checkout-next"
        );

        await next.click();

        assert.equal(
          await page.locator(
            "#lp-checkout-name"
          ).getAttribute("aria-invalid"),
          "true"
        );

        await page.locator(
          "#lp-checkout-name"
        ).fill(demo.name);

        await page.locator(
          "#lp-checkout-phone"
        ).fill("123");

        await next.click();

        assert.equal(
          await page.locator(
            "#lp-checkout-phone"
          ).getAttribute("aria-invalid"),
          "true"
        );

        await page.locator(
          "#lp-checkout-phone"
        ).fill(demo.phone);

        await next.click();

        await page.locator(
          "#lp-checkout-town"
        ).waitFor();

        await next.click();

        assert.equal(
          await page.locator(
            "#lp-checkout-address"
          ).getAttribute("aria-invalid"),
          "true"
        );

        await page.locator(
          "#lp-checkout-town"
        ).fill(demo.town);

        await page.locator(
          "#lp-checkout-address"
        ).fill(demo.address);

        await page.locator(
          ".lp-checkout-notes-toggle"
        ).click();

        await page.locator(
          "#lp-checkout-note"
        ).fill(demo.note);

        await next.click();

        await page.locator(
          ".lp-review-details"
        ).waitFor();

        await checkFinalButton(page);

        await expectText(
          page.locator(
            ".lp-checkout-subtotal strong"
          ),money(first.priceMinor)
        );

        await expectText(
          page.locator(".lp-review-details"),
          demo.name
        );

        await expectText(
          page.locator(".lp-review-details"),
          demo.address
        );

        /*
         * Direct edit from review.
         */

        await page.locator(
          ".lp-review-edit"
        ).first().click();

        await page.locator(
          "#lp-checkout-name"
        ).fill(demo.editedName);

        await next.click();

        await expectText(
          page.locator(".lp-review-details"),
          demo.editedName
        );

        /*
         * Cancel a direct edit.
         */

        await page.locator(
          ".lp-review-edit"
        ).first().click();

        await page.locator(
          "#lp-checkout-name"
        ).fill("QA Cancelled Edit");

        await page.locator(
          ".lp-checkout-back"
        ).click();

        await expectText(
          page.locator(".lp-review-details"),
          demo.editedName
        );

        /*
         * Return to cart and reopen checkout.
         */

        await page.locator(
          ".lp-checkout-back"
        ).click();

        await page.locator(
          "#lp-checkout-town"
        ).waitFor();

        await page.locator(
          ".lp-checkout-back"
        ).click();

        await page.locator(
          "#lp-checkout-name"
        ).waitFor();

        await page.locator(
          ".lp-checkout-back"
        ).click();

        await page.locator(
          ".lp-cart-v19a"
        ).waitFor();

        await page.locator(
          ".lp-cart-checkout"
        ).click();

        assert.equal(
          await page.locator(
            "#lp-checkout-name"
          ).inputValue(),
          demo.editedName
        );

        assert.equal(
          await page.locator(
            "#lp-checkout-phone"
          ).inputValue(),
          demo.phone
        );

        await next.click();

        assert.equal(
          await page.locator(
            "#lp-checkout-address"
          ).inputValue(),
          demo.address
        );

        await next.click();

        await page.locator(
          ".lp-review-details"
        ).waitFor();

        await checkFinalButton(page);

        /*
         * Check common browser storage.
         */

        const storage=await page.evaluate(async()=>{
          const result={
            local:Object.entries(localStorage),
            session:Object.entries(sessionStorage),
            cookies:document.cookie,
            databases:[]
          };

          if(typeof indexedDB.databases==="function"){
            result.databases=await indexedDB.databases();
          }

          return result;
        });

        const storageText=JSON.stringify(storage);

        for(const value of Object.values(demo)){
          assert(
            !storageText.includes(value),
            "CUSTOMER_DATA_FOUND_IN_BROWSER_STORAGE"
          );
        }

        await saveScreenshot(
          page,"review-"+lang
        );

        /*
         * Closing the shopping dialog clears
         * temporary checkout information.
         */

        await closeDialog(page);
        await openCart(page);

        await page.locator(
          ".lp-cart-checkout"
        ).click();

        assert.equal(
          await page.locator(
            "#lp-checkout-name"
          ).inputValue(),""
        );

        assert.equal(
          await page.locator(
            "#lp-checkout-phone"
          ).inputValue(),""
        );
      }
    );
  }

  /*
   * Short-height viewport stress checks.
   * This is not a real mobile keyboard test.
   */

  for(const height of [440,550]){
    await check(
      "short-viewport-checkout",
      390,height,"ar",
      async page=>{
        await addFirstProduct(page);
        await openCart(page);

        await page.locator(
          ".lp-cart-checkout"
        ).click();

        await page.locator(
          "#lp-checkout-name"
        ).fill(demo.name);

        await page.locator(
          "#lp-checkout-phone"
        ).fill(demo.phone);

        const next=page.locator(
          ".lp-checkout-next"
        );

        await next.scrollIntoViewIfNeeded();
        await next.click();

        await page.locator(
          "#lp-checkout-town"
        ).waitFor();

        await checkLayout(
          page,".lp-cart-dialog[open]"
        );

        await saveScreenshot(
          page,"short-viewport-"+height
        );
      }
    );
  }

  assert.deepEqual(
    snapshot(),before,
    "PROTECTED_PROJECT_FILES_CHANGED"
  );

  log("PROTECTED_FILES=UNCHANGED");

  const passed=results.filter(
    x=>x.status==="PASS"
  ).length;

  const failed=results.filter(
    x=>x.status==="FAIL"
  ).length;

  fs.writeFileSync(
    path.join(evidence,"results.json"),
    JSON.stringify({
      version:"V19D",
      browser:browser.version(),
      passed,failed,
      results
    },null,2),
    "utf8"
  );

  log("BROWSER_SCENARIOS_TOTAL="+results.length);
  log("BROWSER_SCENARIOS_PASS="+passed);
  log("BROWSER_SCENARIOS_FAIL="+failed);
  log("EVIDENCE_DIRECTORY="+evidence);
  log("LANGUAGES_TESTED=AR_HE_EN");
  log("VIEWPORT_WIDTHS=320,360,390,430,768,1440");
  log("SHORT_VIEWPORTS_TESTED=440,550");
  log("ISOLATED_BROWSER_CONTEXTS=YES");
  log("EXISTING_USER_BROWSER_DATA=NOT_ACCESSED");
  log("REAL_MOBILE_KEYBOARD_TEST=PENDING");
  log("HUMAN_UX_ACCEPTANCE=PENDING");
  log("DELIVERY_POLICY=PENDING");
  log("COMMERCIAL_SECURITY=PENDING");
  log("BUILD=NOT_RUN");
  log("PUBLIC_RELEASE=BLOCKED");

  if(failed){
    log("BROWSER_ACCEPTANCE=FAILED");
    log("STATUS=ISSUES_FOUND");
  }else{
    log("BROWSER_ACCEPTANCE=SCOPED_SCENARIOS_PASS");
    log("STATUS=SUCCESS");
  }

}catch(error){
  log("ERROR="+error.message);
  log("STATUS=FAILED");
  process.exitCode=1;

}finally{
  if(browser){
    try{await browser.close();}catch{}
  }

  if(server){
    try{server.kill();}catch{}
  }

  fs.writeFileSync(
    path.join(evidence,"vite-server.log"),
    serverLog,
    "utf8"
  );

  log("TEST_SERVER_CLEANUP=REQUESTED");
  log("PROJECT_DEPENDENCIES=NOT_MODIFIED_BY_INSTALL");
  log("COMMIT=NO");
  log("PUSH=NO");
  log("DEPLOY=NO");
}