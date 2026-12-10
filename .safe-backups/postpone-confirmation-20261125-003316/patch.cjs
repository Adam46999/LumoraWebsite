const fs = require("node:fs");
const esbuild = require("esbuild");

const [sourceJsx, sourceCss, targetJsx, targetCss] =
  process.argv.slice(2);

let code = fs.readFileSync(sourceJsx, "utf8");
let styles = fs.readFileSync(sourceCss, "utf8");

const marker = "lumora-postpone-confirmation-v1";

if (code.includes(marker) || styles.includes(marker)) {
  throw Error("Confirmation improvement already installed.");
}

function replaceOnce(oldText, newText, label) {
  const first = code.indexOf(oldText);

  if (first < 0) {
    throw Error("Missing anchor: " + label);
  }

  if (code.indexOf(oldText, first + oldText.length) >= 0) {
    throw Error("Duplicate anchor: " + label);
  }

  code = code.slice(0, first) +
    newText +
    code.slice(first + oldText.length);
}

// 1. Associate confirmation with the actual appointment.
replaceOnce(
  'kind:"postponed",\n        name:jobName(old),',
  'kind:"postponed",\n        id:old.id,\n        name:jobName(old),',
  "Postponement confirmation ID"
);

// 2. Open the updated appointment's details after success.
replaceOnce(
  '      setPostpone(null);\n      setPostponeMonth(null);',
  `      setCardExceptions(previous=>{
        const next=new Set(previous);
        next.add(old.id);
        return next;
      });

      setPostpone(null);
      setPostponeMonth(null);`,
  "Expand postponed appointment"
);

// 3. Give the updated appointment a visual identifier.
replaceOnce(
  'data-next={upcoming} data-status={r.status}>',
  `data-next={upcoming} data-status={r.status}
      data-postponed={msg?.kind==="postponed" && msg.id===r.id}>`,
  "Appointment highlight"
);

// 4. Remove the old confirmation from the bottom of the page.
const start = code.indexOf(
  '{msg?.kind==="postponed" ? <div'
);

const endToken = ': msg?.kind==="cancelled" ?';
const end = code.indexOf(endToken, start);

if (start < 0 || end < 0 || end <= start) {
  throw Error("Existing postponement notice not found.");
}

if (code.indexOf('{msg?.kind==="postponed" ? <div', start+1)>=0) {
  throw Error("Duplicate postponement notice.");
}

code = code.slice(0,start) +
  '{msg?.kind==="cancelled" ?' +
  code.slice(end+endToken.length);

// 5. Insert the redesigned notice above the appointment list.
const listAnchor =
  '      {inHistory || needle || view==="اليوم" ? <>';

const notice = `
      {/* lumora-postpone-confirmation-v1 */}
      {msg?.kind==="postponed" &&
        !inHistory && !needle && view==="اليوم" &&
        date===msg.date && (
        <section className="wc-postpone-confirm"
          dir="rtl" role="status" aria-live="polite">
          <span className="wc-postpone-confirm-check"
            aria-hidden="true">✓</span>

          <div className="wc-postpone-confirm-content">
            <strong>تم تأجيل الموعد</strong>
            <span>
              <bdi dir="auto">{msg.name}</bdi>
            </span>
            <small>
              {dateLabel(msg.date)}
              {" · "}
              <bdi dir="ltr">{msg.time}</bdi>
            </small>
            <span className="wc-postpone-confirm-hint">
              تفاصيل الموعد الجديد مفتوحة تحت
            </span>
          </div>

          <button type="button"
            className="wc-postpone-confirm-close"
            aria-label="إغلاق تأكيد التأجيل"
            onClick={()=>say("")}>×</button>
        </section>
      )}

`;

replaceOnce(
  listAnchor,
  notice + listAnchor,
  "Confirmation above appointment list"
);

// 6. Display confirmation beside the selected day,
// and focus the appointment only if it is outside the view.
const effectAnchor =
  '  const [searchOpen,setSearchOpen] = useState(false);';

if (!code.includes(effectAnchor)) {
  throw Error("Search state anchor not found.");
}

replaceOnce(
  effectAnchor,
  effectAnchor + `

  useEffect(()=>{
    if(msg?.kind!=="postponed" || !msg.id ||
       view!=="اليوم" || date!==msg.date) return;

    const frame=requestAnimationFrame(()=>{
      const cards=dialog.current?.querySelectorAll(
        ".wc-card[data-postponed='true']"
      );
      const card=cards?.[0];
      if(!card) return;

      const rect=card.getBoundingClientRect();
      const topLimit=130;
      const bottomLimit=window.innerHeight-105;

      if(rect.top>bottomLimit || rect.bottom<topLimit) {
        card.scrollIntoView({
          behavior:window.matchMedia(
            "(prefers-reduced-motion: reduce)"
          ).matches ? "auto" : "smooth",
          block:"nearest"
        });
      }
    });

    return ()=>cancelAnimationFrame(frame);
  },[msg,date,view,rows]);
`,
  "Appointment focus"
);

// 7. Styling only; no booking or finance logic changes.
styles += `

/* lumora-postpone-confirmation-v1 */

.wc .wc-postpone-confirm {
  position:relative;
  inset:auto;
  display:grid;
  grid-template-columns:34px minmax(0,1fr) 36px;
  gap:10px;
  align-items:start;
  margin:12px 0 18px;
  padding:14px 12px;
  background:#f7faf7;
  color:#182038;
  border:1px solid #dde9df;
  border-radius:17px;
  box-shadow:0 3px 12px rgba(15,23,42,.045);
  min-width:0;
}

.wc .wc-postpone-confirm-check {
  display:grid;
  place-items:center;
  width:32px;
  height:32px;
  border-radius:50%;
  background:#e2f0e5;
  color:#287048;
  font-weight:800;
  font-size:18px;
}

.wc .wc-postpone-confirm-content {
  display:grid;
  gap:3px;
  min-width:0;
  line-height:1.5;
}

.wc .wc-postpone-confirm-content strong {
  color:#182038;
  font-size:15px;
  font-weight:800;
}

.wc .wc-postpone-confirm-content>span:not(
  .wc-postpone-confirm-hint
) {
  font-size:14px;
  color:#344256;
  overflow-wrap:anywhere;
}

.wc .wc-postpone-confirm-content small {
  font-size:13px;
  color:#536273;
  font-variant-numeric:tabular-nums;
}

.wc .wc-postpone-confirm-hint {
  margin-top:4px;
  font-size:12px;
  color:#39714a;
}

.wc .wc-postpone-confirm-close {
  display:grid;
  place-items:center;
  width:36px;
  min-height:44px;
  padding:0;
  background:transparent;
  border:0;
  border-radius:10px;
  color:#69778a;
  font-size:23px;
  touch-action:manipulation;
}

.wc .wc-card[data-postponed="true"] {
  border-color:#a8cdb0 !important;
  box-shadow:0 0 0 2px rgba(67,130,82,.1),
    0 5px 16px rgba(24,32,56,.055);
}

.wc .wc-card[data-postponed="true"] .wc-card-top {
  background:#f7fbf7;
  border-radius:inherit;
}

@media(max-width:380px) {
  .wc .wc-postpone-confirm {
    gap:8px;
    padding:12px 9px;
    border-radius:14px;
  }
}

`;

// Syntax validation before any project files are changed.
esbuild.transformSync(code,{
  loader:"jsx",
  jsx:"automatic",
  sourcefile:"WorkCalendar.jsx"
});

fs.writeFileSync(targetJsx,code,"utf8");
fs.writeFileSync(targetCss,styles,"utf8");

console.log("PATCH=PASS");
console.log("JSX_SYNTAX=PASS");