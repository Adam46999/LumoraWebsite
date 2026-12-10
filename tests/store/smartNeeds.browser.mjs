import fs from "node:fs";
import path from "node:path";
import net from "node:net";
import crypto from "node:crypto";
import assert from "node:assert/strict";
import {createRequire} from "node:module";
import {spawn,execFileSync} from "node:child_process";
import {pathToFileURL} from "node:url";

const root=process.cwd();
const qa=process.argv[2];
const browserPath=process.argv[3];

const require=createRequire(
  path.join(qa,"package.json")
);

const {chromium}=require("playwright");

const evidence=path.join(
  qa,"evidence","smart-needs-v20a2"
);

fs.mkdirSync(evidence,{recursive:true});

const log=x=>console.log(x);
const results=[];
const sleep=ms=>new Promise(r=>setTimeout(r,ms));

let browser;
let server;
let origin;
let serverLog="";

function snapshot(){
  const result={};

  function visit(p){
    if(!fs.existsSync(p))return;

    const stat=fs.lstatSync(p);

    if(stat.isSymbolicLink()){
      result[p]=fs.readlinkSync(p);
    }else if(stat.isDirectory()){
      for(const name of fs.readdirSync(p).sort()){
        visit(path.join(p,name));
      }
    }else if(stat.isFile()){
      result[p]=crypto.createHash("sha256")
        .update(fs.readFileSync(p))
        .digest("hex");
    }
  }

  for(const p of [
    "src","docs","tests","scripts","public","dist",
    "package.json","package-lock.json",
    "firestore.rules","AGENTS.md",
    "index.html","vite.config.js",
    "store-preview.html","store-admin-preview.html"
  ])visit(p);

  result.HEAD=execFileSync(
    "git",["rev-parse","HEAD"],
    {encoding:"utf8"}
  );

  result.index=execFileSync(
    "git",["diff","--cached","--binary"],
    {encoding:"utf8"}
  );

  return result;
}

async function freePort(){
  return new Promise((resolve,reject)=>{
    const s=net.createServer();

    s.once("error",reject);

    s.listen(0,"127.0.0.1",()=>{
      const port=s.address().port;
      s.close(()=>resolve(port));
    });
  });
}

async function expectCount(locator,count){
  for(let i=0;i<40;i++){
    if(await locator.count()===count)return;
    await sleep(75);
  }

  assert.equal(await locator.count(),count);
}

async function expectPressed(locator,value){
  assert.equal(
    await locator.getAttribute("aria-pressed"),
    String(value)
  );
}

async function screenshot(page,name){
  await page.screenshot({
    path:path.join(evidence,name+".png"),
    animations:"disabled",
    fullPage:false
  });
}

const load=p=>import(
  pathToFileURL(path.resolve(p)).href
);

try{
  const before=snapshot();

  const {products}=await load(
    "src/store/preview/previewData.js"
  );

  const {discoveryMeta,availableNeeds}=await load(
    "src/store/preview/discovery.js"
  );

  const keys=availableNeeds(products);

  const expected=Object.fromEntries(
    keys.map(key=>[
      key,
      products.filter(p=>
        discoveryMeta[p.id]?.needs?.includes(key)
      )
    ])
  );

  log("EXPECTED_NEEDS="+JSON.stringify(
    Object.fromEntries(
      keys.map(k=>[k,expected[k].length])
    )
  ));

  const port=await freePort();

  origin="http://127.0.0.1:"+port;

  server=spawn(process.execPath,[
    path.join(root,"node_modules/vite/bin/vite.js"),
    "--host","127.0.0.1",
    "--port",String(port),
    "--strictPort"
  ],{
    cwd:root,
    windowsHide:true,
    stdio:["ignore","pipe","pipe"]
  });

  server.stdout.on("data",d=>{
    serverLog+=d.toString();
  });

  server.stderr.on("data",d=>{
    serverLog+=d.toString();
  });

  let ready=false;

  for(let i=0;i<80;i++){
    if(server.exitCode!==null){
      throw new Error("VITE_EXITED");
    }

    try{
      const r=await fetch(
        origin+"/store-preview.html"
      );

      if(r.ok&&(await r.text()).includes(
        "store-preview-root"
      )){
        ready=true;
        break;
      }
    }catch{}

    await sleep(250);
  }

  assert(ready,"VITE_START_FAILED");

  log("ISOLATED_DEV_SERVER=PASS");

  browser=await chromium.launch({
    executablePath:browserPath,
    headless:true
  });

  log("BROWSER_LAUNCH=PASS");

  for(const width of [320,360,390,430,768,1440]){
    for(const lang of ["ar","he","en"]){

      const context=await browser.newContext({
        viewport:{
          width,
          height:width<700?844:900
        },
        isMobile:width<700,
        hasTouch:width<700,
        deviceScaleFactor:1,
        reducedMotion:"reduce"
      });

      const page=await context.newPage();
      const errors=[];
      const blocked=[];

      page.setDefaultTimeout(6000);

      page.on("pageerror",error=>{
        errors.push(error.message);
      });

      await context.route("**/*",route=>{
        const request=route.request();
        const url=request.url();

        if(url.startsWith(origin+"/")){
          if(!["GET","HEAD","OPTIONS"].includes(
            request.method()
          )){
            blocked.push("WRITE:"+request.method());
            return route.abort();
          }

          return route.continue();
        }

        if(/^https?:/.test(url)){
          blocked.push(new URL(url).origin);
          return route.abort();
        }

        return route.continue();
      });

      try{
        await page.goto(
          origin+"/store-preview.html?lang="+lang,
          {waitUntil:"domcontentloaded"}
        );

        const section=page.locator(".lp-smart-needs");
        const cards=section.locator(".lp-smart-need");
        const items=page.locator(".lp-product");
        const search=page.locator(".lp-search input");

        await section.waitFor();

        await expectCount(cards,keys.length);
        await expectCount(items,products.length);

        assert.equal(
          await page.locator("html").getAttribute("dir"),
          lang==="en"?"ltr":"rtl"
        );

        const layout=await section.evaluate(el=>{
          const rect=el.getBoundingClientRect();

          return {
            height:Math.round(rect.height),
            width:Math.round(rect.width),
            overflow:el.scrollWidth>el.clientWidth+2,
            pageOverflow:
              document.documentElement.scrollWidth>
              document.documentElement.clientWidth+2
          };
        });

        assert(!layout.overflow,"NEEDS_OVERFLOW");
        assert(!layout.pageOverflow,"PAGE_OVERFLOW");

        log("SECTION_SIZE="+width+"|"+lang+
          "|"+layout.width+"x"+layout.height);

        /*
         * Check each available need.
         */

        for(const key of keys){
          const card=section.locator(
            '[data-need="'+key+'"]'
          );

          const rect=await card.boundingBox();

          assert(rect,"CARD_MISSING");

          assert(
            rect.width>=44&&rect.height>=44,
            "SMALL_TOUCH_TARGET:"+key
          );

          const countText=await card.locator(
            "small"
          ).innerText();

          assert(
            countText.startsWith(
              String(expected[key].length)
            ),
            "COUNT_MISMATCH:"+key
          );

          await card.click();

          await expectPressed(card,true);

          await expectCount(
            items,expected[key].length
          );

          const names=await page.locator(
            ".lp-product-name"
          ).allTextContents();

          assert.deepEqual(
            names.map(n=>n.trim()).sort(),
            expected[key]
              .map(p=>p.name[lang]).sort(),
            "WRONG_PRODUCTS:"+key
          );

          await expectCount(
            section.locator(
              '[aria-pressed="true"]'
            ),1
          );

          await card.click();

          await expectPressed(card,false);
          await expectCount(items,products.length);
        }

        /*
         * Verify direct switching between needs.
         */

        for(const key of keys){
          await section.locator(
            '[data-need="'+key+'"]'
          ).click();

          await expectCount(
            items,expected[key].length
          );

          await expectCount(
            section.locator(
              '[aria-pressed="true"]'
            ),1
          );
        }

        await section.locator(
          ".lp-smart-needs-clear"
        ).click();

        await expectCount(
          section.locator(
            '[aria-pressed="true"]'
          ),0
        );

        await expectCount(items,products.length);

        /*
         * Search and need must coexist.
         */

        const firstKey=keys[0];
        const firstProduct=expected[firstKey][0];

        await search.fill(firstProduct.name[lang]);

        await section.locator(
          '[data-need="'+firstKey+'"]'
        ).click();

        assert.equal(
          await search.inputValue(),
          firstProduct.name[lang]
        );

        await expectCount(items,1);

        await search.fill("QA_NO_RESULT_45678");

        await expectCount(items,0);

        await expectPressed(
          section.locator(
            '[data-need="'+firstKey+'"]'
          ),true
        );

        await section.locator(
          ".lp-smart-needs-clear"
        ).click();

        assert.equal(
          await search.inputValue(),
          "QA_NO_RESULT_45678"
        );

        await expectCount(items,0);

        await search.fill("");

        await expectCount(items,products.length);

        /*
         * Keyboard selection and focus.
         */


        /*
         * Price, sorting and navigation interactions.
         */

        const filter=page.locator(".lp-filter-trigger");
        const panel=page.locator("#lp-filter-panel");

        const allCategory=page.locator(
          ".lp-categories button"
        ).first();

        const cleaningCategory=page.locator(
          ".lp-categories button"
        ).nth(1);

        const fragranceNeed=section.locator(
          '[data-need="homeFragrance"]'
        );

        const favoriteButton=page.locator(
          ".lp-header-actions button"
        ).filter({
          has:page.locator("svg.lucide-heart")
        });

        const fragrances=expected.homeFragrance;

        assert(fragrances.length>=2);

        /*
         * Sort before selecting a need.
         */

        await filter.click();
        await panel.waitFor();

        await panel.locator("select").nth(0)
          .selectOption("priceHigh");

        await page.keyboard.press("Escape");

        await fragranceNeed.click();

        await expectCount(items,fragrances.length);

        assert.deepEqual(
          (await page.locator(
            ".lp-product-name"
          ).allTextContents()).map(n=>n.trim()),
          [...fragrances]
            .sort((a,b)=>b.priceMinor-a.priceMinor)
            .map(p=>p.name[lang]),
          "SORT_NOT_PRESERVED"
        );

        /*
         * Price ceiling and need filtering.
         */

        await filter.click();

        assert.equal(
          await panel.locator("select").nth(0)
            .inputValue(),
          "priceHigh"
        );

        await panel.locator("select").nth(1)
          .selectOption("4000");

        await page.keyboard.press("Escape");

        const affordable=fragrances.filter(
          p=>p.priceMinor<=4000
        );

        await expectCount(items,affordable.length);

        await expectPressed(fragranceNeed,true);

        /*
         * Clear only the selected need.
         */

        await section.locator(
          ".lp-smart-needs-clear"
        ).click();

        const affordableAll=products.filter(
          p=>p.priceMinor<=4000
        );

        await expectCount(items,affordableAll.length);

        await filter.click();

        assert.equal(
          await panel.locator("select").nth(1)
            .inputValue(),
          "4000",
          "PRICE_LIMIT_CLEARED"
        );

        assert.equal(
          await panel.locator("select").nth(0)
            .inputValue(),
          "priceHigh"
        );

        await panel.locator(
          ".lp-filter-reset"
        ).click();

        if(await panel.isVisible()){
          await page.keyboard.press("Escape");
        }

        await expectCount(items,products.length);

        /*
         * Switching between category and need.
         */

        await fragranceNeed.click();

        await cleaningCategory.click();

        await expectPressed(fragranceNeed,false);

        await expectCount(
          items,
          products.filter(
            p=>p.category==="cleaning"
          ).length
        );

        await fragranceNeed.click();

        await expectPressed(fragranceNeed,true);

        await expectCount(items,fragrances.length);

        /*
         * Favorites remain saved when browsing
         * a different need.
         */

        await allCategory.click();

        await items.first().locator(
          ".lp-heart"
        ).click();

        await favoriteButton.click();

        await expectCount(items,1);

        await fragranceNeed.click();

        await expectCount(items,fragrances.length);

        await favoriteButton.click();

        await expectCount(items,1);

        await favoriteButton.click();

        await expectCount(items,products.length);

        /*
         * Catalog-wide counts must stay consistent
         * with their documented meaning.
         */

        for(const key of keys){
          const countText=await section.locator(
            '[data-need="'+key+'"] small'
          ).innerText();

          assert(
            countText.startsWith(
              String(expected[key].length)
            ),
            "CATALOG_COUNT_CHANGED:"+key
          );
        }

        log(
          "PRICE_SORT_NAVIGATION_PASS="+
          width+"|"+lang
        );

        const firstCard=cards.first();

        await firstCard.focus();
        await firstCard.press("Enter");
        await expectPressed(firstCard,true);

        await firstCard.press("Space");
        await expectPressed(firstCard,false);

        /*
         * Capture normal and selected layouts.
         */

        await page.evaluate(()=>{
          window.scrollTo(0,0);
        });

        await screenshot(
          page,"home-"+width+"-"+lang
        );

        await cards.first().click();

        await screenshot(
          page,"selected-"+width+"-"+lang
        );

        assert.deepEqual(errors,[]);
        assert.deepEqual(blocked,[]);

        results.push({
          width,lang,
          status:"PASS",
          sectionHeight:layout.height
        });

        log("PASS=smart-needs|"+width+"|"+lang);

      }catch(error){
        const message=String(error.message)
          .replace(/\r?\n/g," ")
          .slice(0,1200);

        results.push({
          width,lang,status:"FAIL",
          error:message
        });

        log("FAIL=smart-needs|"+
          width+"|"+lang+"|"+message);

        try{
          await screenshot(
            page,"FAIL-"+width+"-"+lang
          );
        }catch{}

      }finally{
        await context.close();
      }
    }
  }

  assert.deepEqual(
    snapshot(),before,
    "PROJECT_FILES_CHANGED"
  );

  const passed=results.filter(
    x=>x.status==="PASS"
  ).length;

  const failed=results.length-passed;

  fs.writeFileSync(
    path.join(evidence,"results.json"),
    JSON.stringify({
      version:"V20A.2",
      passed,failed,results
    },null,2),
    "utf8"
  );

  log("SMART_NEEDS_SCENARIOS="+results.length);
  log("SMART_NEEDS_PASS="+passed);
  log("SMART_NEEDS_FAIL="+failed);
  log("EVIDENCE_DIRECTORY="+evidence);
  log("PROJECT_FILES=UNCHANGED");
  log("DEPENDENCIES=UNCHANGED");
  log("FIREBASE=UNTOUCHED");
  log("WORK_SYSTEM=NOT_ACCESSED");
  log("REAL_MOBILE_ACCEPTANCE=PENDING");
  log("PRICE_SORT_INTERACTION_TEST=INCLUDED");
  log("FULL_BROWSER_REGRESSION=PENDING");
  log("BUILD=NOT_RUN");
  log("COMMIT=NO");
  log("PUSH=NO");
  log("DEPLOY=NO");

  log(
    failed===0
      ?"STATUS=SUCCESS"
      :"STATUS=ISSUES_FOUND"
  );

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
}