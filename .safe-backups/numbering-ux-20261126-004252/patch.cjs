const fs = require("fs");

const jsxPath = process.argv[2];
const cssPath = process.argv[3];

let code = fs.readFileSync(jsxPath,"utf8");
let css = fs.readFileSync(cssPath,"utf8");

const begin = "function CustomerNumberSettings({uid, names}) {";
const finish = "function CalendarTownSettings(";

const start = code.indexOf(begin);
const end = code.indexOf(finish,start);

if (
  start < 0 || end < 0 ||
  code.indexOf(begin,start+1) !== -1 ||
  code.indexOf(finish,end+1) !== -1
) {
  throw Error("Unable to safely locate number settings.");
}

const replacement = String.raw`
/* lumora-number-settings-ux-v2 */
function CustomerNumberSettings({uid,names}) {
  const [settings,setSettings] = React.useState(null);
  const [scope,setScope] = React.useState("");
  const [mode,setMode] = React.useState("automatic");
  const [start,setStart] = React.useState("1");
  const [end,setEnd] = React.useState("99999999");
  const [reserved,setReserved] = React.useState("");
  const [busy,setBusy] = React.useState(false);
  const [message,setMessage] = React.useState("");
  const [error,setError] = React.useState(false);

  React.useEffect(()=>{
    return onSnapshot(
      doc(db,"lumora_calendar",uid,"settings","customer-numbers"),
      {includeMetadataChanges:true},
      snap=>{
        if(snap.metadata.fromCache) {
          setSettings(null);
          return;
        }
        setSettings(snap.exists()
          ? snap.data() : defaultCustomerNumbers);
      },
      ()=>{
        setSettings(null);
        setError(true);
        setMessage("تعذّر قراءة إعدادات الأرقام من Firebase.");
      }
    );
  },[uid]);

  const hasOverride = Boolean(scope && settings?.perTown &&
    Object.prototype.hasOwnProperty.call(settings.perTown,scope));

  React.useEffect(()=>{
    if(!settings) return;
    const policy = scope
      ? settings.perTown?.[scope] || settings
      : settings;
    const a = Number(policy.start ?? 1);
    const b = Number(policy.end ?? 99999999);

    setStart(String(a));
    setEnd(String(b));
    setReserved(policy.reserved || "");
    setMode(a===1 && b===99999999 ? "automatic" : "range");
    setMessage("");
    setError(false);
  },[settings,scope]);

  const selectedPolicy = settings
    ? scope
      ? settings.perTown?.[scope] || settings
      : settings
    : null;

  async function updateSettings(event) {
    event.preventDefault();
    if(busy || !settings) return;

    const fromText = mode==="automatic" ? "1" : digits(start).trim();
    const toText = mode==="automatic" ? "99999999" : digits(end).trim();

    if(!/^\d{1,8}$/.test(fromText) ||
       !/^\d{1,8}$/.test(toText) ||
       Number(fromText)>Number(toText)) {
      setError(true);
      setMessage("افحص بداية المجال ونهايته.");
      return;
    }

    try {
      numberIntervals(reserved);
    } catch(e) {
      setError(true);
      setMessage(e.message);
      return;
    }

    setBusy(true);
    setError(false);
    setMessage("");

    try {
      const ref = doc(db,"lumora_calendar",uid,"settings","customer-numbers");

      await runTransaction(db,async tx=>{
        const snap = await tx.get(ref);
        const old = snap.exists() ? snap.data() : defaultCustomerNumbers;

        if((old.rev||0)!==(settings.rev||0))
          throw Error("الإعدادات تغيّرت من جهاز ثاني. راجعها واحفظ من جديد.");

        const values = {
          start:Number(fromText),
          end:Number(toText),
          reserved:reserved.trim()
        };

        const next = {
          ...old,
          rev:(old.rev||0)+1,
          perTown:{...(old.perTown||{})}
        };

        if(scope) next.perTown[scope]=values;
        else Object.assign(next,values);

        tx.set(ref,next);
      });

      setMessage("انحفظت إعدادات الأرقام بنجاح.");
    } catch(e) {
      setError(true);
      setMessage(e.code
        ? "تعذّر الحفظ. افحص اتصال Firebase والصلاحيات."
        : e.message);
    } finally {
      setBusy(false);
    }
  }

  async function resetTown() {
    if(!scope || !hasOverride || busy || !settings) return;

    setBusy(true);
    setMessage("");
    setError(false);

    try {
      const ref = doc(db,"lumora_calendar",uid,"settings","customer-numbers");
      await runTransaction(db,async tx=>{
        const snap=await tx.get(ref);
        const old=snap.exists()?snap.data():defaultCustomerNumbers;
        if((old.rev||0)!==(settings.rev||0))
          throw Error("الإعدادات تغيّرت من جهاز ثاني.");

        const perTown={...(old.perTown||{})};
        delete perTown[scope];

        tx.set(ref,{
          ...old,
          perTown,
          rev:(old.rev||0)+1
        });
      });
      setMessage("رجعنا البلد للإعدادات الافتراضية.");
    } catch(e) {
      setError(true);
      setMessage(e.code ? "تعذّر حفظ التغيير في Firebase." : e.message);
    } finally {
      setBusy(false);
    }
  }

  return <details className="wc-customer-number-settings wc-number-ux">
    <summary>
      <span className="wc-number-title">🔢 ترقيم الزباين</span>
      <small>تلقائي وقابل للتخصيص</small>
    </summary>

    <form onSubmit={updateSettings}>
      <div className="wc-number-intro">
        <strong>الترقيم بصير تلقائيًا</strong>
        <span>
          بمجرد اختيار البلد بالحجز، النظام بقترح أصغر رقم
          فاضي حسب الإعدادات المحفوظة.
        </span>
      </div>

      <fieldset className="wc-number-choice">
        <legend>طريقة الترقيم</legend>

        <label className="wc-number-radio">
          <input type="radio" name="wc-number-mode"
            checked={mode==="automatic"}
            onChange={()=>setMode("automatic")}/>
          <span>
            <strong>تلقائي</strong>
            <small>من 1، مع استثناء الأرقام المستخدمة والمحجوزة</small>
          </span>
        </label>

        <label className="wc-number-radio">
          <input type="radio" name="wc-number-mode"
            checked={mode==="range"}
            onChange={()=>setMode("range")}/>
          <span>
            <strong>مجال محدد</strong>
            <small>اختار من أي رقم يبدأ الترقيم وينتهي</small>
          </span>
        </label>
      </fieldset>

      {mode==="range" && <div className="wc-customer-number-range">
        <label>من رقم
          <input type="number" min="0" max="99999999" required
            value={start}
            onChange={e=>setStart(e.target.value)}/>
        </label>
        <label>إلى رقم
          <input type="number" min="0" max="99999999" required
            value={end}
            onChange={e=>setEnd(e.target.value)}/>
        </label>
      </div>}

      <details className="wc-number-advanced">
        <summary>خيارات متقدمة — تخصيص البلاد والأرقام القديمة</summary>

        <div className="wc-number-advanced-content">
          <label>
            الإعدادات لأي بلد؟
            <select value={scope} onChange={e=>setScope(e.target.value)}>
              <option value="">كل البلاد — الافتراضي</option>
              {names.map(name=>
                <option key={name} value={name}>{name}</option>
              )}
            </select>
          </label>

          <small>
            {scope
              ? hasOverride
                ? "هاي البلد إلها إعداداتها الخاصة."
                : "هاي البلد حاليًا بتستخدم إعدادات كل البلاد."
              : "هاي الإعدادات بتطبق على البلاد اللي ما إلها تخصيص."}
          </small>

          <label>
            الأرقام القديمة المحجوزة
            <textarea rows="2" dir="ltr"
              placeholder="1-150, 205, 208-220"
              value={reserved}
              onChange={e=>setReserved(e.target.value)}/>
          </label>

          <small>
            مثال: 1-150 بحجز كل الأرقام من 1 لغاية 150.
            الأرقام المسجلة بالمواعيد ما بنعيد اقتراحها.
          </small>

          {scope && hasOverride && <button type="button"
            className="wc-number-reset"
            disabled={busy}
            onClick={resetTown}>
            استخدام إعدادات كل البلاد لهالبلد
          </button>}
        </div>
      </details>

      <div className="wc-number-footer">
        <span className="wc-number-summary">
          {scope || "كل البلاد"}
          {" · "}
          {mode==="automatic"
            ? "ترقيم تلقائي"
            : "من "+start+" إلى "+end}
        </span>
        <button type="submit" disabled={busy || !settings}>
          {busy ? "جارٍ الحفظ…" : "حفظ الإعدادات"}
        </button>
      </div>

      {message && <p role="status"
        className="wc-number-feedback"
        data-error={error}>{message}</p>}

      {!settings && <p role="status">
        بانتظار الاتصال بإعدادات Firebase.
      </p>}

      <small className="wc-number-safety-note">
        الرقم المقترح مش حجز نهائي.
        منع التكرار بين جهازين لسه بحاجة لمرحلة حماية Firebase.
      </small>
    </form>
  </details>;
}

`;

code = code.slice(0,start)+replacement+code.slice(end);

css += String.raw`

/* lumora-number-settings-ux-v2 */
.wc .wc-number-ux > summary {
  display:flex;
  flex-direction:column;
  gap:4px;
  padding:14px 16px;
  cursor:pointer;
}

.wc .wc-number-ux > summary::marker {
  color:#53725c;
}

.wc .wc-number-title {
  font-size:15px;
  font-weight:800;
  color:#182b23;
}

.wc .wc-number-ux > summary small {
  color:#667568;
  font-weight:500;
  font-size:12px;
}

.wc .wc-number-intro {
  display:grid;
  gap:5px;
  padding:12px;
  border:1px solid #dfe9df;
  border-radius:12px;
  background:#f4f8f3;
  color:#213b29;
}

.wc .wc-number-intro span {
  font-size:13px;
  line-height:1.6;
}

.wc .wc-number-choice {
  min-width:0;
  display:grid;
  gap:8px;
  margin:0;
  padding:0;
  border:0;
}

.wc .wc-number-choice legend {
  padding:0 0 8px;
  font-weight:750;
}

.wc .wc-number-choice label.wc-number-radio {
  display:flex;
  flex-direction:row;
  align-items:center;
  gap:12px;
  min-height:62px;
  padding:10px 12px;
  border:1px solid #dce5df;
  border-radius:12px;
  background:white;
  cursor:pointer;
}

.wc .wc-number-radio input[type=radio] {
  width:20px;
  height:20px;
  min-width:20px;
  min-height:20px;
  accent-color:#285c3e;
}

.wc .wc-number-radio span {
  display:grid;
  gap:3px;
}

.wc .wc-number-radio small {
  font-size:12px;
  color:#617064;
  font-weight:450;
}

.wc .wc-number-advanced {
  border:1px solid #dce5df;
  border-radius:12px;
  background:#fff;
  overflow:hidden;
}

.wc .wc-number-advanced > summary {
  padding:13px;
  min-height:46px;
  font-size:13px;
  font-weight:750;
  cursor:pointer;
}

.wc .wc-number-advanced-content {
  display:grid;
  gap:10px;
  padding:12px;
  border-top:1px solid #e8eee9;
}

.wc .wc-number-advanced-content small {
  line-height:1.5;
  color:#657468;
}

.wc .wc-number-footer {
  display:grid;
  gap:10px;
}

.wc .wc-number-summary {
  font-size:12px;
  color:#597161;
  font-weight:700;
}

.wc .wc-number-reset {
  padding:10px;
  min-height:44px;
  border:1px solid #cfded3;
  border-radius:10px;
  background:#fff;
  color:#305741;
}

.wc .wc-number-feedback {
  margin:0;
  font-size:13px;
  color:#285c3e;
}

.wc .wc-number-feedback[data-error=true] {
  color:#a13737;
}

.wc .wc-number-safety-note {
  line-height:1.5;
  color:#69726c;
}

`;

fs.writeFileSync(jsxPath,code,"utf8");
fs.writeFileSync(cssPath,css,"utf8");
console.log("UX_PATCH=PASS");