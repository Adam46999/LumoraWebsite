const fs = require("fs");

const jsxPath = process.argv[2];
const cssPath = process.argv[3];

let code = fs.readFileSync(jsxPath, "utf8");
let css = fs.readFileSync(cssPath, "utf8");

function once(find, replace, label) {
  const first = code.indexOf(find);
  if (first < 0 || code.indexOf(find, first + find.length) >= 0) {
    throw Error("Unsafe anchor: " + label);
  }
  code = code.replace(find, replace);
}

function replacePattern(pattern, replacement, label) {
  const matches = [...code.matchAll(pattern)];
  if (matches.length !== 1) {
    throw Error("Unsafe match: " + label + " (" + matches.length + ")");
  }
  code = code.replace(pattern, replacement);
}

const helpers = `
/* lumora-customer-numbering-v1 */
const numberDefault = {
  rev: 0,
  start: 1,
  end: 99999999,
  reserved: "",
  perTown: {}
};

function normalTown(value) {
  return String(value || "").normalize("NFKC")
    .trim().replace(/\\s+/g, " ").toLocaleLowerCase();
}

function numberRange(raw) {
  const text = digits(String(raw || "")).trim();
  if (!text) return [];
  if (text.length > 1500) throw Error("قائمة الأرقام المحجوزة طويلة جدًا.");
  return text.split(",").map(part => {
    const match = part.trim().match(/^(\\d{1,8})(?:\\s*-\\s*(\\d{1,8}))?$/);
    if (!match) throw Error("افحص صيغة الأرقام المحجوزة.");
    const from = Number(match[1]);
    const to = Number(match[2] || match[1]);
    if (from > to) throw Error("بداية المجال المحجوز أكبر من نهايته.");
    return [from, to];
  }).sort((a,b) => a[0] - b[0]);
}

function numberPolicy(config, town) {
  const policy = config || numberDefault;
  return policy.perTown?.[town] || {
    start: policy.start ?? 1,
    end: policy.end ?? 99999999,
    reserved: policy.reserved || ""
  };
}

function suggestCustomerNumber(town, rows, config, currentId = null) {
  if (!town) return "";
  const p = numberPolicy(config, town);
  const start = Number(p.start);
  const end = Number(p.end);
  if (!Number.isSafeInteger(start) || !Number.isSafeInteger(end) ||
      start < 0 || end > 99999999 || start > end) return "";

  const occupied = new Set();
  for (const row of rows) {
    if (row.id !== currentId && normalTown(row.town) === normalTown(town)) {
      const n = Number(digits(String(row.number || "")));
      if (Number.isSafeInteger(n)) occupied.add(n);
    }
  }

  const blocked = numberRange(p.reserved || "");
  let candidate = start;

  while (candidate <= end) {
    const range = blocked.find(([a,b]) => candidate >= a && candidate <= b);
    if (range) {
      candidate = range[1] + 1;
      continue;
    }
    if (occupied.has(candidate)) {
      candidate++;
      continue;
    }
    return String(candidate);
  }
  return "";
}

function NumberSettings({uid, names}) {
  const [config, setConfig] = React.useState(null);
  const [choice, setChoice] = React.useState("");
  const [start, setStart] = React.useState("1");
  const [end, setEnd] = React.useState("99999999");
  const [reserved, setReserved] = React.useState("");
  const [busy, setBusy] = React.useState(false);
  const [message, setMessage] = React.useState("");

  React.useEffect(() => {
    return onSnapshot(
      doc(db, "lumora_calendar", uid, "settings", "customer-numbers"),
      {includeMetadataChanges: true},
      snapshot => {
        if (snapshot.metadata.fromCache) {
          setConfig(null);
          return;
        }
        setConfig(snapshot.exists() ? snapshot.data() : numberDefault);
      },
      () => setConfig(null)
    );
  }, [uid]);

  React.useEffect(() => {
    if (!config) return;
    const p = choice
      ? config.perTown?.[choice] || {
          start: config.start,
          end: config.end,
          reserved: config.reserved
        }
      : config;
    setStart(String(p.start ?? 1));
    setEnd(String(p.end ?? 99999999));
    setReserved(p.reserved || "");
    setMessage("");
  }, [config, choice]);

  async function saveSettings(event) {
    event.preventDefault();
    if (busy || !config) return;

    const from = Number(digits(start));
    const to = Number(digits(end));
    if (!/^\\d{1,8}$/.test(digits(start)) ||
        !/^\\d{1,8}$/.test(digits(end)) ||
        from > to || from < 0 || to > 99999999) {
      setMessage("افحص بداية المجال ونهايته.");
      return;
    }

    try {
      numberRange(reserved);
    } catch (error) {
      setMessage(error.message);
      return;
    }

    setBusy(true);
    setMessage("");

    try {
      const ref = doc(db, "lumora_calendar", uid, "settings", "customer-numbers");

      await runTransaction(db, async transaction => {
        const snapshot = await transaction.get(ref);
        const existing = snapshot.exists() ? snapshot.data() : numberDefault;
        if ((existing.rev || 0) !== (config.rev || 0)) {
          throw Error("الإعدادات تغيّرت من جهاز ثاني. حدّث الصفحة.");
        }

        const updated = {
          ...existing,
          rev: (existing.rev || 0) + 1
        };

        if (choice) {
          updated.perTown = {
            ...(existing.perTown || {}),
            [choice]: {start: from, end: to, reserved: reserved.trim()}
          };
        } else {
          updated.start = from;
          updated.end = to;
          updated.reserved = reserved.trim();
        }

        transaction.set(ref, updated);
      });

      setMessage("تم حفظ إعدادات الأرقام.");
    } catch (error) {
      setMessage(error.code
        ? "تعذّر الحفظ. افحص صلاحيات Firebase."
        : error.message);
    } finally {
      setBusy(false);
    }
  }

  return <details className="wc-number-settings">
    <summary>🔢 إعدادات أرقام الزباين</summary>
    <form onSubmit={saveSettings}>
      <p>اضبط الأرقام مرة واحدة. الحجز بيستخدمها تلقائيًا.</p>

      <label>الإعدادات الخاصة بـ</label>
      <select value={choice} onChange={event => setChoice(event.target.value)}>
        <option value="">كل البلاد (الافتراضي)</option>
        {names.map(name =>
          <option key={name} value={name}>{name}</option>
        )}
      </select>

      <div className="wc-number-range-grid">
        <label>من رقم
          <input type="number" min="0" max="99999999"
            required value={start}
            onChange={event => setStart(event.target.value)}/>
        </label>
        <label>إلى رقم
          <input type="number" min="0" max="99999999"
            required value={end}
            onChange={event => setEnd(event.target.value)}/>
        </label>
      </div>

      <label>أرقام الزباين القدامى المحجوزة
        <textarea dir="ltr" rows="2"
          placeholder="1-150, 205, 208-220"
          value={reserved}
          onChange={event => setReserved(event.target.value)}/>
      </label>

      <small>اكتب الأرقام المنفردة أو المجالات، وافصل بينها بفاصلة.</small>

      <button type="submit" disabled={busy || !config}>
        {busy ? "جارٍ الحفظ…" : "حفظ إعدادات الأرقام"}
      </button>

      {message && <p role="status">{message}</p>}
      {!config && <p role="status">بانتظار الاتصال بإعدادات Firebase.</p>}
    </form>
  </details>;
}
`;

once(
  "function CalendarTownSettings(",
  helpers + "\nfunction CalendarTownSettings(",
  "number settings component"
);

const settingsStart = code.indexOf("function CalendarTownSettings(");
const settingsEnd = code.indexOf("\nfunction CalendarBody(", settingsStart);

if (settingsEnd < 0) throw Error("Settings boundary not found.");

let settingsPart = code.slice(settingsStart, settingsEnd);

if (!settingsPart.includes("</dialog>;")) {
  throw Error("Settings dialog ending not found.");
}

settingsPart = settingsPart.replace(
  "</dialog>;",
  '<NumberSettings uid={uid} names={names}/></dialog>;'
);

code = code.slice(0,settingsStart) + settingsPart +
       code.slice(settingsEnd);

// Subscribe to saved numbering settings.
once(
  'const [bookingTowns,setBookingTowns] = useState(towns);',
  'const [bookingTowns,setBookingTowns] = useState(towns);' +
  '\\n  const [numberConfig,setNumberConfig] = useState(null);' +
  '\\n  const numberManualRef = useRef(null);' +
  '\\n  const numberAutoRef = useRef(null);' +
  '\\n  const returningCustomerRef = useRef(null);' +
  '\\n  useEffect(() => onSnapshot(' +
  '\\n    doc(db,"lumora_calendar",uid,"settings","customer-numbers"),' +
  '\\n    {includeMetadataChanges:true}, snap => {' +
  '\\n      setNumberConfig(snap.metadata.fromCache ? null :' +
  '\\n        snap.exists() ? snap.data() : numberDefault);' +
  '\\n    },()=>setNumberConfig(null)' +
  '\\n  ),[uid]);',
  "numbering subscription"
);

// Make number input manually editable without the auto-fill overwriting it.
replacePattern(
  /function set\(key,val\) \{ setForm\(f => \(\{\.\.\.f,\[key\]:val\}\)\); say\(""\); \}/g,
  `function set(key,val) {
    if (key === "number") numberManualRef.current = form?.id;
    if (key === "town") {
      numberManualRef.current = null;
      returningCustomerRef.current = null;
    }
    setForm(f => ({...f,[key]:val}));
    say("");
  }`,
  "form set handler"
);

// Auto-number after town selection, using locally loaded booked history.
const peopleMarker = "const customerNames = useMemo(";
if (!code.includes(peopleMarker)) throw Error("Customer history anchor missing.");

const autoEffect = `
  useEffect(() => {
    if (!form || form.rev || !form.town || !numberConfig || !ready) return;
    if (numberManualRef.current === form.id) return;

    const previous = numberAutoRef.current;
    if (form.number &&
        !(previous?.id === form.id && previous.number === form.number)) {
      return;
    }

    const suggested = suggestCustomerNumber(form.town, rows, numberConfig, form.id);
    if (!suggested) return;

    if (form.number !== suggested) {
      numberAutoRef.current = {id:form.id,number:suggested};
      setForm(current => current?.id === form.id &&
        !current.rev && current.town === form.town
          ? {...current,number:suggested} : current);
    }
  }, [form?.id, form?.town, form?.number, form?.rev, rows, numberConfig, ready]);

`;

once(peopleMarker, autoEffect + peopleMarker, "number suggestion hook");

// Track a returning customer chosen via existing customer lookup.
const returningAnchor =
  'setForm(f=>({...f,town:p.town,number:p.number,phone:p.phone || "",location:p.location || ""}));';

once(
  returningAnchor,
  'returningCustomerRef.current = {id:form.id,sourceId:p.id};' +
  '\\n              numberManualRef.current = form.id;' +
  '\\n              ' + returningAnchor,
  "returning customer selection"
);

// Reset automatic number state on opening a new booking.
const editAnchor = 'const draft={...r,items:{...r.items}};';

once(
  editAnchor,
  'if (!r.rev) {' +
  '\\n      numberManualRef.current=null;' +
  '\\n      numberAutoRef.current=null;' +
  '\\n      returningCustomerRef.current=null;' +
  '\\n    }' +
  '\\n    ' + editAnchor,
  "new booking initialization"
);

// New bookings must reserve the selected customer number atomically.
const saveStart = code.indexOf("function save() {");
const saveEnd = code.indexOf("\n  function cancel(",saveStart);
if (saveStart < 0 || saveEnd < 0) throw Error("Booking save boundary not found.");

let savePart = code.slice(saveStart,saveEnd);

if (!savePart.includes("const r = validate(form);") ||
    !savePart.includes("const old = (await tx.get(ref)).data();") ||
    !savePart.includes("tx.set(ref,{...r,rev:r.rev+1,updatedAt:Date.now()});")) {
  throw Error("Booking transaction changed; patch cancelled.");
}

savePart = savePart.replace(
  "const ref = refFor(r.id);",
  `const ref = refFor(r.id);
      const customerRef = doc(db,"lumora_calendar",uid,"customer-numbers",
        encodeURIComponent(normalTown(r.town))+"~"+digits(String(r.number)));
      const numberingRef = doc(db,"lumora_calendar",uid,"settings","customer-numbers");`
);

savePart = savePart.replace(
  "const old = (await tx.get(ref)).data();",
  `const oldSnap = await tx.get(ref);
        const old = oldSnap.data();
        const identitySnap = !r.rev ? await tx.get(customerRef) : null;
        const policySnap = !r.rev ? await tx.get(numberingRef) : null;`
);

savePart = savePart.replace(
  'tx.set(ref,{...r,rev:r.rev+1,updatedAt:Date.now()});',
  `if (!r.rev) {
          const currentConfig = policySnap.exists()
            ? policySnap.data() : numberDefault;
          const p = numberPolicy(currentConfig,r.town);
          const n = Number(digits(String(r.number)));
          const reserved = numberRange(p.reserved || "");
          const inRange = Number.isSafeInteger(n) &&
            n >= p.start && n <= p.end;
          const blocked = reserved.some(([a,b]) => n >= a && n <= b);
          const returning = returningCustomerRef.current?.id === r.id
            ? returningCustomerRef.current : null;
          const previousCustomer = rows.find(row =>
            normalTown(row.town) === normalTown(r.town) &&
            digits(String(row.number)) === digits(String(r.number))
          );
          if (!inRange || (blocked && !returning)) {
            throw Error("الرقم خارج المجال أو محجوز لزبون قديم.");
          }
          if (previousCustomer &&
              (!returning || returning.sourceId !== previousCustomer.id)) {
            throw Error("رقم الزبون مستخدم بالفعل. اختار زبون راجع أو رقم ثاني.");
          }
          if (identitySnap.exists()) {
            const owner = identitySnap.data().sourceId;
            if (!returning || owner !== returning.sourceId) {
              throw Error("الرقم انحجز بالفعل. اختار رقم ثاني.");
            }
          } else {
            tx.set(customerRef,{
              town:normalTown(r.town),
              number:digits(String(r.number)),
              sourceId:returning?.sourceId || r.id,
              createdAt:Date.now()
            });
          }
        }
        tx.set(ref,{...r,rev:r.rev+1,updatedAt:Date.now()});`
);

code = code.slice(0,saveStart) + savePart + code.slice(saveEnd);

// Explicit number suggestion status, without exposing settings in booking.
const numberFieldAnchor = 'field("number","رقم الزبون بالبلد","text",{';
if (!code.includes(numberFieldAnchor)) {
  throw Error("Customer number field changed.");
}

code = code.replace(
  numberFieldAnchor,
  'field("number","رقم الزبون بالبلد","text",{'
);

// Require a confirmed Firestore settings read before creating a customer.
savePart = null;
const preValidation = "const r = validate(form);";
once(
  preValidation,
  'if (!form.rev && !numberConfig) throw Error("بانتظار الاتصال بإعدادات الأرقام.");' +
  '\\n      ' + preValidation,
  "online numbering requirement"
);

fs.writeFileSync(jsxPath,code,"utf8");
fs.writeFileSync(cssPath,css + `
/* lumora-customer-numbering-v1 */
.wc .wc-number-settings {
  margin-top:14px;
  border:1px solid #dde5df;
  border-radius:15px;
  background:#f7f9f6;
  overflow:hidden;
}
.wc .wc-number-settings > summary {
  min-height:50px;
  padding:14px;
  font-weight:800;
  color:#182038;
  cursor:pointer;
}
.wc .wc-number-settings > form {
  display:grid;
  gap:12px;
  padding:14px;
  border-top:1px solid #e4eae5;
}
.wc .wc-number-settings label {
  display:grid;
  gap:6px;
  font-size:13px;
  font-weight:700;
}
.wc .wc-number-settings input,
.wc .wc-number-settings select,
.wc .wc-number-settings textarea {
  width:100%;
  min-width:0;
  min-height:46px;
  padding:10px;
  font-size:16px;
  border:1px solid #dce4de;
  border-radius:11px;
  background:#fff;
}
.wc .wc-number-range-grid {
  display:grid;
  grid-template-columns:1fr 1fr;
  gap:9px;
}
.wc .wc-number-settings button[type=submit] {
  min-height:46px;
  border-radius:11px;
  background:#182038;
  color:#fff;
  font-weight:800;
}
`, "utf8");

console.log("SOURCE_PATCH=PASS");