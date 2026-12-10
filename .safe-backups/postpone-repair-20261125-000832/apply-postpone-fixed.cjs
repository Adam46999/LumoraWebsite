const fs = require("node:fs");

const jsxPath = "src/components/admin/WorkCalendar.jsx";
const cssPath = "src/components/admin/WorkCalendar.css";

let code = fs.readFileSync(jsxPath, "utf8");
let css = fs.readFileSync(cssPath, "utf8");

const marker = "lumora-postpone-calendar-v1";

if (code.includes(marker) || css.includes(marker)) {
  throw Error("Postpone feature already installed.");
}

function replaceOnce(oldText, newText, label) {
  const first = code.indexOf(oldText);
  if (first < 0) throw Error("Missing anchor: " + label);
  if (code.indexOf(oldText, first + oldText.length) >= 0) {
    if (label === "header visibility") {
      code = code.replaceAll(oldText, newText);
      return;
    }
    throw Error("Duplicate anchor: " + label);
  }
  code = code.slice(0, first) + newText +
    code.slice(first + oldText.length);
}

const required = [
  "function HalfHourField(",
  "function CalendarBody(",
  "function check(old,r)",
  "function save()",
  "function card(r)",
  "function monthStart(",
  "const editingRow =",
  "const outdated =",
  "className=\"wc-fast-booking\""
];

for (const item of required) {
  if (!code.includes(item))
    throw Error("Project version changed: " + item);
}

replaceOnce(
  "const [form,setForm] = useState(null), [checkout,setCheckout] = useState(null);",
  `const [form,setForm] = useState(null), [checkout,setCheckout] = useState(null);
  // lumora-postpone-calendar-v1
  const [postpone,setPostpone] = useState(null);
  const [postponeMonth,setPostponeMonth] = useState(null);`,
  "postpone state"
);

replaceOnce(
  "  function edit(r, focusField = null) {",
  `  function beginPostpone(r) {
    if (!ready || busy || r.status!=="booked") return;
    const draft={
      r,
      date:r.date,
      start:r.start || "",
      end:r.end || ""
    };
    initialDraft.current=JSON.stringify(draft);
    setPostpone(draft);
    setPostponeMonth(r.date);
    setSearchOpen(false);
    say("");
    dialog.current?.scrollTo?.({top:0});
  }

  function postponeSet(key,value) {
    setPostpone(previous=>({...previous,[key]:value}));
    say("");
  }

  function savePostpone() {
    if (!postpone) return;
    act(async()=>{
      const p=postpone;
      const oldStart=p.r.start || "";
      const oldEnd=p.r.end || "";

      if (!p.date || !p.start)
        throw Error("اختار اليوم والساعة الجديدة.");

      if (!/^\\\\d{4}-\\\\d{2}-\\\\d{2}$/.test(p.date) ||
          !/^([01]\\\\d|2[0-3]):(00|30)$/.test(p.start))
        throw Error("افحص اليوم والساعة.");

      if (p.date<today())
        throw Error("ما بنقدر نأجّل الموعد لتاريخ فات.");

      if (p.date===p.r.date && p.start===oldStart)
        throw Error("اختار يوم أو ساعة مختلفة عن الموعد القديم.");

      if (p.date===today()) {
        const now=new Date();
        const localTime=String(now.getHours()).padStart(2,"0")+":"+
          String(now.getMinutes()).padStart(2,"0");
        if (p.start<=localTime)
          throw Error("اختار ساعة لسه ما مرقت اليوم.");
      }

      const toMinutes=time=>{
        const [h,m]=time.split(":").map(Number);
        return h*60+m;
      };

      const oldDuration=oldEnd && oldStart
        ? toMinutes(oldEnd)-toMinutes(oldStart) : 0;

      if (oldDuration<0)
        throw Error("وقت نهاية الموعد القديم غير صحيح.");

      const nextEndMinutes=toMinutes(p.start)+oldDuration;

      if (nextEndMinutes>=1440 && oldDuration)
        throw Error("وقت نهاية الموعد الجديد بيتجاوز نهاية اليوم.");

      const nextEnd=oldDuration
        ? String(Math.floor(nextEndMinutes/60)).padStart(2,"0")+":"+
          String(nextEndMinutes%60).padStart(2,"0")
        : "";

      const newStart=toMinutes(p.start);
      const newEnd=nextEnd ? toMinutes(nextEnd) : newStart+30;

      const conflicts=rows.filter(other=>{
        if (other.id===p.r.id ||
            other.status!=="booked" ||
            other.date!==p.date) return false;

        const start=toMinutes(other.start);
        const end=other.end ? toMinutes(other.end) : start+30;
        return newStart<end && start<newEnd;
      });

      if (conflicts.length)
        throw Error("في موعد ثاني بنفس الوقت. اختار ساعة ثانية.");

      const ref=refFor(p.r.id);

      await runTransaction(db,async tx=>{
        const current=(await tx.get(ref)).data();
        check(current,p.r);

        const nextHistory=[
          ...(Array.isArray(current.reschedules)
            ? current.reschedules : []),
          {
            fromDate:current.date,
            fromStart:current.start,
            fromEnd:current.end || "",
            toDate:p.date,
            toStart:p.start,
            toEnd:nextEnd,
            changedAt:Date.now()
          }
        ];

        tx.update(ref,{
          date:p.date,
          start:p.start,
          end:nextEnd,
          reschedules:nextHistory,
          rev:current.rev+1,
          updatedAt:Date.now()
        });
      });

      setPostpone(null);
      setPostponeMonth(null);
      setSection("appointments");
      setDate(p.date);
      setView("اليوم");
      find("");
      setSearchOpen(false);

      return "تأجّل موعد "+jobName(p.r)+" إلى "+
        dateLabel(p.date)+"، الساعة "+p.start+".";
    });
  }

  function edit(r, focusField = null) {`,
  "postpone actions"
);

replaceOnce(
  "    if (form || checkout) { setForm(null); setCheckout(null); say(\"\"); }",
  `    if (postpone) {
      const changed=postpone.date!==postpone.r.date ||
        postpone.start!==postpone.r.start;
      if (changed && !window.confirm("ترك التأجيل بدون حفظ؟")) return;
      setPostpone(null);
      setPostponeMonth(null);
      say("");
      return;
    }
    if (form || checkout) { setForm(null); setCheckout(null); say(""); }`,
  "leave handling"
);

replaceOnce(
  "const editingRow = form?.rev ? form : checkout?.r;",
  "const editingRow = postpone?.r || (form?.rev ? form : checkout?.r);",
  "stale appointment detection"
);

replaceOnce(
  `    } else if (form) {
      edit(latestRow);
    } else {`,
  `    } else if (postpone) {
      beginPostpone(latestRow);
    } else if (form) {
      edit(latestRow);
    } else {`,
  "reload postpone"
);

replaceOnce(
  `            <button disabled={!ready || busy} onClick={()=>edit(r)}>تعديل الموعد</button>`,
  `            <button type="button" disabled={!ready || busy}
              onClick={()=>beginPostpone(r)}>تأجيل الموعد</button>
            <button disabled={!ready || busy} onClick={()=>edit(r)}>تعديل الموعد</button>`,
  "postpone entry action"
);

replaceOnce(
  `    {form ? <form className="wc-fast-booking"`,
  `    {postpone ? <section className="wc-postpone-page"
      aria-label="تأجيل موعد" dir="rtl">
      <div className="wc-postpone-context">
        <strong>عم بتأجّل دور <bdi dir="auto">{jobName(postpone.r)}</bdi></strong>
        <span>موعده الحالي: {dateLabel(postpone.r.date)} ·
          <bdi dir="ltr"> {postpone.r.start}</bdi></span>
      </div>

      <div className="wc-postpone-heading">
        <strong>اختار اليوم الجديد</strong>
        <span>{dateLabel(postpone.date)}</span>
      </div>

      <div className="wc-postpone-month-nav">
        <button type="button"
          onClick={()=>setPostponeMonth(v=>monthStart(v,-1))}>
          الشهر السابق
        </button>
        <strong>{local(postponeMonth || postpone.date)
          .toLocaleDateString("ar",{month:"long",year:"numeric"})}</strong>
        <button type="button"
          onClick={()=>setPostponeMonth(v=>monthStart(v,1))}>
          الشهر التالي
        </button>
      </div>

      <div className="wc-postpone-month" role="group"
        aria-label="اختيار تاريخ التأجيل">
        {["ح","ن","ث","ر","خ","ج","س"].map((name,i)=>
          <span key={i} className="wc-postpone-weekday">{name}</span>)}
        {Array.from({length:local(monthStart(postponeMonth || postpone.date))
          .getDay()},(_,i)=><span key={"gap"+i}/>)}
        {Array.from({
          length:local(monthStart(postponeMonth || postpone.date,1))
            .getDate()===1
            ? local(shift(monthStart(postponeMonth || postpone.date,1),-1))
              .getDate() : 31
        },(_,i)=>{
          const key=shift(monthStart(postponeMonth || postpone.date),i);
          const count=(byDate.get(key)||[])
            .filter(r=>r.status==="booked" && r.id!==postpone.r.id).length;
          return <button type="button" key={key}
            className="wc-postpone-date"
            data-picked={key===postpone.date}
            data-old={key===postpone.r.date}
            disabled={key<today()}
            aria-pressed={key===postpone.date}
            aria-label={dateLabel(key)+
              (key===postpone.r.date?"، الموعد القديم":"")+
              (count?"، فيه "+count+" أدوار":"")}
            onClick={()=>postponeSet("date",key)}>
            <strong>{i+1}</strong>
            {key===postpone.r.date && <small>قديم</small>}
            {key===postpone.date && key!==postpone.r.date &&
              <small>جديد</small>}
            {count>0 && <i>{count}</i>}
          </button>;
        })}
      </div>

      <div className="wc-postpone-time">
        <strong>الساعة الجديدة</strong>
        <HalfHourField title="اختار الساعة والدقيقة"
          value={postpone.start} placeholder="اختار الوقت"
          onPick={value=>postponeSet("start",value)}/>
        <p>حرّك عجلة الساعة والدقائق بإصبعك، مثل اختيار الوقت بالآيفون.</p>
      </div>

      <div className="wc-postpone-summary">
        <span>الموعد الجديد</span>
        <strong>{dateLabel(postpone.date)} ·
          <bdi dir="ltr"> {postpone.start || "—"}</bdi></strong>
      </div>

      {outdated && <p role="alert" className="wc-stale">
        الموعد تغيّر من جهاز ثاني.
        <button type="button" onClick={reloadVisit}>تحديث الموعد</button>
      </p>}

      {msg && <p role="alert" className="wc-msg">{msg}</p>}

      <div className="wc-postpone-actions">
        <button type="button" className="wc-primary"
          disabled={!ready || busy || outdated || !postpone.start ||
            (postpone.date===postpone.r.date &&
              postpone.start===postpone.r.start)}
          onClick={savePostpone}>
          {busy ? "جارٍ حفظ التأجيل…" : "حفظ الموعد الجديد"}
        </button>
        <button type="button" disabled={busy}
          onClick={leave}>رجوع بدون حفظ</button>
      </div>
    </section> : form ? <form className="wc-fast-booking"`,
  "postpone calendar UI"
);

// Keep the existing action menu hidden in postpone mode.
code = code.replace(
  "!form && !checkout && !settingsOpen && <div",
  "!form && !checkout && !postpone && !settingsOpen && <div"
);

replaceOnce(
  `data-form={!!(form || checkout)}`,
  `data-form={!!(form || checkout || postpone)}`,
  "page form state"
);

replaceOnce(
  `(!embedded || form || checkout || (!inHistory && view==="اليوم" && returnDay))`,
  `(!embedded || form || checkout || postpone || (!inHistory && view==="اليوم" && returnDay))`,
  "header visibility"
);

// Remaining header clauses may occur more than once.
code = code.replaceAll(
  `form ? (form.rev ? "تعديل الموعد" : "موعد جديد") :`,
  `postpone ? "تأجيل موعد" : form ? (form.rev ? "تعديل الموعد" : "موعد جديد") :`
);
code = code.replaceAll(
  `form || checkout ? "رجوع"`,
  `form || checkout || postpone ? "رجوع"`
);
code = code.replaceAll(
  `form || checkout || (!inHistory && view==="اليوم" && returnDay)`,
  `form || checkout || postpone || (!inHistory && view==="اليوم" && returnDay)`
);

css += `

/* lumora-postpone-calendar-v1 */
.wc .wc-postpone-page {
  display:grid;
  gap:18px;
  padding:15px 14px 120px;
  max-width:620px;
  margin-inline:auto;
  color:#182038;
}
.wc .wc-postpone-context {
  display:grid;
  gap:6px;
  padding:16px;
  border-radius:16px;
  background:#eef3fa;
  line-height:1.7;
}
.wc .wc-postpone-context strong {font-size:17px}
.wc .wc-postpone-context span {font-size:13px;color:#566277}
.wc .wc-postpone-heading {
  display:flex;
  justify-content:space-between;
  gap:12px;
  align-items:center;
  flex-wrap:wrap;
}
.wc .wc-postpone-heading span {font-size:13px;color:#64748b}
.wc .wc-postpone-month-nav {
  display:flex;
  align-items:center;
  justify-content:space-between;
  gap:8px;
}
.wc .wc-postpone-month-nav button {
  min-height:44px;
  padding:8px;
  border-radius:10px;
  border:1px solid #dce3ee;
  background:white;
  font-size:12px;
  font-weight:700;
}
.wc .wc-postpone-month-nav strong {
  font-size:15px;
  text-align:center;
}
.wc .wc-postpone-month {
  display:grid;
  grid-template-columns:repeat(7,minmax(0,1fr));
  gap:5px;
}
.wc .wc-postpone-weekday {
  font-size:11px;
  text-align:center;
  color:#64748b;
  padding:6px 0;
}
.wc .wc-postpone-date {
  position:relative;
  min-width:0;
  min-height:59px;
  display:flex;
  flex-direction:column;
  justify-content:center;
  align-items:center;
  gap:2px;
  border:1px solid #e2e8f0;
  border-radius:10px;
  background:#fff;
  color:#182038;
  padding:5px 2px;
}
.wc .wc-postpone-date strong {font-size:14px}
.wc .wc-postpone-date small {font-size:10px}
.wc .wc-postpone-date i {
  font-size:10px;
  font-style:normal;
  color:#64748b;
}
.wc .wc-postpone-date[data-picked="true"] {
  background:#e6f2e8;
  border:2px solid #37764c;
}
.wc .wc-postpone-date[data-old="true"]:not([data-picked="true"]) {
  background:#f0f2f6;
}
.wc .wc-postpone-date:disabled {opacity:.38}
.wc .wc-postpone-time {display:grid;gap:9px}
.wc .wc-postpone-time p {font-size:12px;color:#64748b;margin:0}
.wc .wc-postpone-summary {
  display:grid;
  gap:7px;
  background:#f3f7f3;
  border-radius:14px;
  padding:15px;
}
.wc .wc-postpone-summary span {font-size:12px;color:#526459}
.wc .wc-postpone-summary strong {font-size:18px}
.wc .wc-postpone-actions {
  display:grid;
  gap:9px;
}
.wc .wc-postpone-actions button {
  min-height:50px;
  border-radius:12px;
  font-weight:800;
}
.wc .wc-postpone-actions button:not(.wc-primary) {
  border:1px solid #dce3ee;
  background:white;
}
@media (max-width:360px) {
  .wc .wc-postpone-page {padding-inline:8px}
  .wc .wc-postpone-month {gap:3px}
  .wc .wc-postpone-date {min-height:53px}
}
`;

fs.writeFileSync(jsxPath, code, "utf8");
fs.writeFileSync(cssPath, css, "utf8");

console.log("POSTPONE_PATCH=APPLIED");
