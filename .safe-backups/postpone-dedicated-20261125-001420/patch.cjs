const fs = require("node:fs");

const jsx = "src/components/admin/WorkCalendar.jsx";
const css = "src/components/admin/WorkCalendar.css";

let code = fs.readFileSync(jsx, "utf8");
let styles = fs.readFileSync(css, "utf8");

const marker = "lumora-dedicated-postpone-v2";

if (code.includes(marker)) {
  throw Error("Dedicated postponement already installed.");
}

function replaceOnce(oldText, newText, label) {
  const pos = code.indexOf(oldText);
  if (pos < 0) throw Error("Missing: " + label);

  if (code.indexOf(oldText, pos + oldText.length) >= 0) {
    throw Error("Duplicate: " + label);
  }

  code = code.slice(0, pos) + newText +
    code.slice(pos + oldText.length);
}

const stateAnchor =
  "const [form,setForm] = useState(null), [checkout,setCheckout] = useState(null);";

replaceOnce(
  stateAnchor,
  stateAnchor + `
  // lumora-dedicated-postpone-v2
  const [postpone,setPostpone] = useState(null);
  const [postponeMonth,setPostponeMonth] = useState(null);`,
  "Postpone state"
);

const editAnchor = "  function edit(r, focusField = null) {";

replaceOnce(editAnchor, `
  function beginPostpone(r) {
    if (!ready || busy || r.status !== "booked") return;

    setPostpone({
      original:r,
      date:r.date,
      start:r.start
    });

    setPostponeMonth(monthStart(r.date));
    setSearchOpen(false);
    say("");
    dialog.current?.scrollTo?.({top:0});
  }

  function savePostpone() {
    if (!postpone || busy || !ready) return;

    act(async()=>{
      const p=postpone;
      const old=p.original;

      if (!/^\\d{4}-\\d{2}-\\d{2}$/.test(p.date) ||
          dayKey(local(p.date))!==p.date)
        throw Error("اختار تاريخ صحيح.");

      if (!/^([01]\\d|2[0-3]):(00|30)$/.test(p.start || ""))
        throw Error("اختار ساعة صحيحة من العجلة.");

      if (p.date<today())
        throw Error("ما بنقدر نأجّل لتاريخ فات.");

      if (p.date===old.date && p.start===old.start)
        throw Error("اختار موعد مختلف عن القديم.");

      const minutes=t=>{
        const [h,m]=t.split(":").map(Number);
        return h*60+m;
      };

      if (p.date===today()) {
        const nowParts=new Intl.DateTimeFormat("en-GB",{
          timeZone:"Asia/Jerusalem",
          hour:"2-digit",minute:"2-digit",hourCycle:"h23"
        }).formatToParts(new Date());

        const value=k=>Number(nowParts.find(x=>x.type===k).value);
        const currentMinute=value("hour")*60+value("minute");

        if (minutes(p.start)<=currentMinute)
          throw Error("اختار ساعة لسه ما مرقت.");
      }

      const oldDuration=old.end
        ? minutes(old.end)-minutes(old.start) : 0;

      if (oldDuration<0)
        throw Error("وقت نهاية الموعد القديم غير صحيح.");

      const finishMinute=minutes(p.start)+oldDuration;

      if (finishMinute>=1440)
        throw Error("نهاية الموعد بتتجاوز نهاية اليوم.");

      const newEnd=old.end
        ? String(Math.floor(finishMinute/60)).padStart(2,"0")+
          ":"+String(finishMinute%60).padStart(2,"0")
        : "";

      const candidateEnd=newEnd
        ? minutes(newEnd) : minutes(p.start)+30;

      const conflict=rows.some(r=>{
        if (r.id===old.id || r.status!=="booked" ||
            r.date!==p.date) return false;

        const start=minutes(r.start);
        const end=r.end ? minutes(r.end) : start+30;

        return minutes(p.start)<end && start<candidateEnd;
      });

      if (conflict)
        throw Error("في دور ثاني بنفس الوقت. اختار وقت غيره.");

      await runTransaction(db,async tx=>{
        const ref=refFor(old.id);
        const latest=(await tx.get(ref)).data();

        check(latest,old);

        const history=Array.isArray(latest.reschedules)
          ? latest.reschedules : [];

        tx.update(ref,{
          date:p.date,
          start:p.start,
          end:newEnd,
          reschedules:[...history,{
            fromDate:latest.date,
            fromStart:latest.start,
            fromEnd:latest.end || "",
            toDate:p.date,
            toStart:p.start,
            toEnd:newEnd,
            at:Date.now()
          }],
          rev:latest.rev+1,
          updatedAt:Date.now()
        });
      });

      setPostpone(null);
      setPostponeMonth(null);
      setDate(p.date);
      setView("اليوم");
      setSection("appointments");

      return "تأجّل موعد "+jobName(old)+" إلى "+
        dateLabel(p.date)+" الساعة "+p.start+".";
    });
  }

` + editAnchor, "Postpone functions");

const buttonPattern =
  /<button\b[^>]*onClick=\{\(\)=>edit\(r\)\}[^>]*>\s*تأجيل الموعد\s*<\/button>/g;

const matches=[...code.matchAll(buttonPattern)];

if (matches.length!==1) {
  throw Error("Expected one temporary postpone button; found "+matches.length);
}

code=code.replace(buttonPattern,
  `<button type="button" disabled={!ready || busy}
    onClick={()=>beginPostpone(r)}>تأجيل الموعد</button>`
);

const formAnchor = '{form ? <form className="wc-fast-booking"';

const postponeView = `
{postpone ? <section className="wc-postpone-v2" dir="rtl">
  <div className="wc-postpone-info">
    <strong>تأجيل موعد <bdi dir="auto">{jobName(postpone.original)}</bdi></strong>
    <span>الموعد القديم: {dateLabel(postpone.original.date)}،
      الساعة <bdi dir="ltr">{postpone.original.start}</bdi></span>
  </div>

  <h3>اختار اليوم الجديد</h3>

  <div className="wc-postpone-month-nav">
    <button type="button"
      onClick={()=>setPostponeMonth(d=>monthStart(d,-1))}>
      الشهر السابق
    </button>
    <strong>{local(postponeMonth).toLocaleDateString("ar",{
      month:"long",year:"numeric"
    })}</strong>
    <button type="button"
      onClick={()=>setPostponeMonth(d=>monthStart(d,1))}>
      الشهر التالي
    </button>
  </div>

  <div className="wc-postpone-grid">
    {["الأحد","الإثنين","الثلاثاء","الأربعاء",
      "الخميس","الجمعة","السبت"].map(name=>
      <span key={name} className="wc-postpone-weekday">{name}</span>
    )}

    {Array.from({length:local(postponeMonth).getDay()},(_,i)=>
      <span key={"gap"+i} aria-hidden="true"/>
    )}

    {Array.from({
      length:local(shift(monthStart(postponeMonth,1),-1)).getDate()
    },(_,i)=>{
      const key=shift(postponeMonth,i);

      return <button type="button" key={key}
        className="wc-postpone-day"
        disabled={key<today()}
        data-selected={key===postpone.date}
        data-old={key===postpone.original.date}
        aria-pressed={key===postpone.date}
        aria-label={dateLabel(key)}
        onClick={()=>{
          setPostpone(p=>({...p,date:key}));
          say("");
        }}>
        <strong>{i+1}</strong>
        {key===postpone.original.date &&
          <small>قديم</small>}
        {key===postpone.date &&
          key!==postpone.original.date &&
          <small>جديد</small>}
      </button>;
    })}
  </div>

  <div className="wc-postpone-time">
    <h3>اختار الساعة الجديدة</h3>
    <HalfHourField
      title="الساعة والدقائق"
      value={postpone.start}
      placeholder="اختار الوقت"
      onPick={value=>{
        setPostpone(p=>({...p,start:value}));
        say("");
      }}/>
  </div>

  <div className="wc-postpone-result">
    <span>الموعد الجديد</span>
    <strong>{dateLabel(postpone.date)}،
      الساعة <bdi dir="ltr">{postpone.start}</bdi></strong>
  </div>

  <div className="wc-postpone-buttons">
    <button type="button" className="wc-primary"
      disabled={!ready || busy ||
        (postpone.date===postpone.original.date &&
         postpone.start===postpone.original.start)}
      onClick={savePostpone}>
      {busy ? "جارٍ حفظ التأجيل…" : "حفظ التأجيل"}
    </button>

    <button type="button" disabled={busy}
      onClick={()=>{
        setPostpone(null);
        setPostponeMonth(null);
        say("");
      }}>
      رجوع بدون حفظ
    </button>
  </div>
</section> : `;

replaceOnce(
  formAnchor,
  postponeView + formAnchor,
  "Dedicated postponement view"
);

replaceOnce(
  'data-form={!!(form || checkout)}',
  'data-form={!!(form || checkout || postpone)}',
  "Page state"
);

// Only adjust the actual opening header condition.
replaceOnce(
  '{(!embedded || form || checkout || (!inHistory && view==="اليوم" && returnDay)) && <header',
  '{(!embedded || form || checkout || postpone || (!inHistory && view==="اليوم" && returnDay)) && <header',
  "Header condition"
);

replaceOnce(
  '{form ? (form.rev ? "تعديل الموعد" : "موعد جديد") :',
  '{postpone ? "تأجيل موعد" : form ? (form.rev ? "تعديل الموعد" : "موعد جديد") :',
  "Header title"
);

// Preserve the existing header exit button.
code=code.replace(
  'onClick={leave}>{form || checkout ? "رجوع"',
  'onClick={()=>{if(postpone){setPostpone(null);setPostponeMonth(null);say("");}else leave();}}>{form || checkout || postpone ? "رجوع"'
);

// Hide floating menu during postponement.
code=code.replace(
  '!form && !checkout && !settingsOpen && <div',
  '!form && !checkout && !postpone && !settingsOpen && <div'
);

// Prevent navigation away while postponement is open.
code=code.replace(
  'const draft=form || checkout;',
  'const draft=form || checkout || postpone;'
);

styles += \`

/* lumora-dedicated-postpone-v2 */
.wc .wc-postpone-v2 {
  max-width:620px;
  margin:0 auto;
  padding:14px 12px 125px;
  display:grid;
  gap:18px;
  color:#182038;
}
.wc .wc-postpone-info {
  display:grid;
  gap:7px;
  padding:16px;
  border-radius:16px;
  background:#eef3f8;
  line-height:1.7;
}
.wc .wc-postpone-info strong {font-size:17px}
.wc .wc-postpone-info span {
  font-size:13px;
  color:#526078;
}
.wc .wc-postpone-v2 h3 {
  font-size:16px;
  font-weight:800;
  margin:0;
}
.wc .wc-postpone-month-nav {
  display:flex;
  align-items:center;
  justify-content:space-between;
  gap:8px;
}
.wc .wc-postpone-month-nav button {
  min-height:44px;
  padding:8px;
  border:1px solid #dce3ec;
  border-radius:10px;
  background:white;
  font-size:12px;
}
.wc .wc-postpone-month-nav strong {text-align:center}
.wc .wc-postpone-grid {
  display:grid;
  grid-template-columns:repeat(7,minmax(0,1fr));
  gap:5px;
}
.wc .wc-postpone-weekday {
  text-align:center;
  font-size:10px;
  color:#64748b;
}
.wc .wc-postpone-day {
  min-width:0;
  min-height:57px;
  padding:5px 2px;
  border:1px solid #e0e5ed;
  border-radius:10px;
  background:white;
  display:flex;
  flex-direction:column;
  justify-content:center;
  align-items:center;
  gap:3px;
  color:#182038;
}
.wc .wc-postpone-day strong {font-size:14px}
.wc .wc-postpone-day small {font-size:10px}
.wc .wc-postpone-day[data-selected="true"] {
  background:#e8f3ea;
  border:2px solid #35794b;
}
.wc .wc-postpone-day[data-old="true"]:not([data-selected="true"]) {
  background:#f0f2f5;
}
.wc .wc-postpone-day:disabled {opacity:.35}
.wc .wc-postpone-time {display:grid;gap:9px}
.wc .wc-postpone-result {
  display:grid;
  gap:6px;
  background:#f0f7f1;
  padding:15px;
  border-radius:14px;
}
.wc .wc-postpone-result span {
  color:#536957;
  font-size:12px;
}
.wc .wc-postpone-result strong {font-size:17px}
.wc .wc-postpone-buttons {
  display:grid;
  gap:10px;
}
.wc .wc-postpone-buttons button {
  min-height:50px;
  border-radius:12px;
  font-weight:800;
}
.wc .wc-postpone-buttons button:not(.wc-primary) {
  background:white;
  border:1px solid #dce3ec;
}
@media(max-width:360px) {
  .wc .wc-postpone-v2 {padding-inline:6px}
  .wc .wc-postpone-grid {gap:3px}
}
\`;

fs.writeFileSync(jsx,code,"utf8");
fs.writeFileSync(css,styles,"utf8");

console.log("DEDICATED_POSTPONE=PATCHED");
