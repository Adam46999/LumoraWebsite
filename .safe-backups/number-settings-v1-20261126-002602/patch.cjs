const fs = require("fs");

const jsxPath = process.argv[2];
const cssPath = process.argv[3];

let code = fs.readFileSync(jsxPath, "utf8");
let css = fs.readFileSync(cssPath, "utf8");

function replaceOnce(oldText, newText, label) {
  const first = code.indexOf(oldText);
  if (first < 0 || code.indexOf(oldText, first + 1) >= 0) {
    throw Error("Unexpected source structure: " + label);
  }
  code = code.slice(0, first) + newText +
    code.slice(first + oldText.length);
}

function insertBefore(anchor, text, label) {
  replaceOnce(anchor, text + anchor, label);
}

const helpers = String.raw`
/* lumora-number-settings-phase1 */

const defaultCustomerNumbers = {
  start: 1,
  end: 99999999,
  reserved: "",
  perTown: {},
  rev: 0
};

function normalizedTown(value) {
  return String(value || "").normalize("NFKC")
    .trim().replace(/\s+/g, " ").toLocaleLowerCase();
}

function numberIntervals(text) {
  const source = digits(String(text || "")).trim();

  if (!source) return [];
  if (source.length > 1500) {
    throw Error("قائمة الأرقام المحجوزة طويلة.");
  }

  const ranges = source.split(",").map(item => {
    const match = item.trim().match(/^(\d{1,8})(?:\s*-\s*(\d{1,8}))?$/);
    if (!match) throw Error("افحص صيغة الأرقام المحجوزة.");

    const from = Number(match[1]);
    const to = Number(match[2] || match[1]);

    if (from > to) throw Error("مجال محجوز غير صحيح.");
    return [from, to];
  });

  ranges.sort((a,b) => a[0]-b[0]);
  return ranges;
}

function customerNumberPolicy(settings, town) {
  const base = settings || defaultCustomerNumbers;
  const specific = Object.entries(base.perTown || {})
    .find(([name]) => normalizedTown(name) === normalizedTown(town));

  return specific ? specific[1] : base;
}

function nextCustomerNumber(town, appointments, settings) {
  if (!town || !settings) return "";

  const policy = customerNumberPolicy(settings,town);
  const start = Number(policy.start);
  const end = Number(policy.end);

  if (!Number.isSafeInteger(start) ||
      !Number.isSafeInteger(end) ||
      start < 0 || end > 99999999 || start > end) return "";

  let ranges;
  try {
    ranges = numberIntervals(policy.reserved);
  } catch {
    return "";
  }

  // Existing numbers from all historical appointments remain occupied.
  const used = new Set();

  for (const row of appointments) {
    if (normalizedTown(row.town) !== normalizedTown(town)) continue;

    const raw = digits(String(row.number || ""));
    if (/^\d{1,8}$/.test(raw)) used.add(Number(raw));
  }

  // Jump over reserved intervals rather than scanning them one by one.
  let candidate = start;
  let rangeIndex = 0;

  while (candidate <= end) {
    while (rangeIndex < ranges.length &&
           ranges[rangeIndex][1] < candidate) rangeIndex++;

    const range = ranges[rangeIndex];

    if (range && range[0] <= candidate) {
      candidate = range[1] + 1;
      continue;
    }

    if (used.has(candidate)) {
      candidate++;
      continue;
    }

    return String(candidate);
  }

  return "";
}

function CustomerNumberSettings({uid, names}) {
  const [settings,setSettings] = React.useState(null);
  const [selectedTown,setSelectedTown] = React.useState("");
  const [start,setStart] = React.useState("1");
  const [end,setEnd] = React.useState("99999999");
  const [reserved,setReserved] = React.useState("");
  const [busy,setBusy] = React.useState(false);
  const [message,setMessage] = React.useState("");

  React.useEffect(() => {
    return onSnapshot(
      doc(db,"lumora_calendar",uid,"settings","customer-numbers"),
      {includeMetadataChanges:true},
      snapshot => {
        if (snapshot.metadata.fromCache) {
          setSettings(null);
          return;
        }

        setSettings(snapshot.exists()
          ? snapshot.data() : defaultCustomerNumbers);
      },
      () => {
        setSettings(null);
        setMessage("إعدادات الأرقام بحاجة لصلاحيات Firebase.");
      }
    );
  },[uid]);

  React.useEffect(() => {
    if (!settings) return;

    const policy = selectedTown
      ? settings.perTown?.[selectedTown] || settings
      : settings;

    setStart(String(policy.start ?? 1));
    setEnd(String(policy.end ?? 99999999));
    setReserved(policy.reserved || "");
    setMessage("");
  },[settings,selectedTown]);

  async function saveSettings(event) {
    event.preventDefault();

    if (busy || !settings) return;

    const fromText = digits(start);
    const toText = digits(end);

    if (!/^\d{1,8}$/.test(fromText) ||
        !/^\d{1,8}$/.test(toText) ||
        Number(fromText)>Number(toText)) {
      setMessage("افحص بداية مجال الأرقام ونهايته.");
      return;
    }

    try {
      numberIntervals(reserved);
    } catch (error) {
      setMessage(error.message);
      return;
    }

    setBusy(true);
    setMessage("");

    try {
      const ref = doc(
        db,"lumora_calendar",uid,"settings","customer-numbers"
      );

      await runTransaction(db,async tx => {
        const snapshot = await tx.get(ref);
        const old = snapshot.exists()
          ? snapshot.data() : defaultCustomerNumbers;

        if ((old.rev || 0) !== (settings.rev || 0)) {
          throw Error("الإعدادات تغيّرت من جهاز ثاني.");
        }

        const values = {
          start:Number(fromText),
          end:Number(toText),
          reserved:reserved.trim()
        };

        const next = {
          ...old,
          rev:(old.rev || 0)+1,
          perTown:{...(old.perTown || {})}
        };

        if (selectedTown) {
          next.perTown[selectedTown] = values;
        } else {
          Object.assign(next,values);
        }

        tx.set(ref,next);
      });

      setMessage("تم حفظ إعدادات الأرقام.");
    } catch (error) {
      setMessage(error.code
        ? "تعذّر الحفظ. افحص قواعد Firebase."
        : error.message);
    } finally {
      setBusy(false);
    }
  }

  return <details className="wc-customer-number-settings">
    <summary>🔢 إعدادات أرقام الزباين</summary>

    <form onSubmit={saveSettings}>
      <p>هالإعدادات بتنحفظ لكل المواعيد، مش لكل حجز لحاله.</p>

      <label>
        إعدادات أي بلد؟
        <select value={selectedTown}
          onChange={event=>setSelectedTown(event.target.value)}>
          <option value="">كل البلاد — الافتراضي</option>
          {names.map(name=>
            <option key={name} value={name}>{name}</option>
          )}
        </select>
      </label>

      <div className="wc-customer-number-range">
        <label>
          من رقم
          <input type="number" min="0" max="99999999"
            required value={start}
            onChange={event=>setStart(event.target.value)}/>
        </label>

        <label>
          إلى رقم
          <input type="number" min="0" max="99999999"
            required value={end}
            onChange={event=>setEnd(event.target.value)}/>
        </label>
      </div>

      <label>
        أرقام ومجالات محجوزة للزباين القدامى
        <textarea rows="2" dir="ltr"
          placeholder="1-150, 205, 208-220"
          value={reserved}
          onChange={event=>setReserved(event.target.value)}/>
      </label>

      <small>
        الأرقام المحجوزة ما رح تظهر كأرقام مقترحة لزبائن جدد.
      </small>

      <button type="submit" disabled={busy || !settings}>
        {busy ? "جارٍ الحفظ…" : "حفظ إعدادات الأرقام"}
      </button>

      {message && <p role="status">{message}</p>}
      {!settings && <p role="status">
        بانتظار الاتصال بإعدادات Firebase.
      </p>}
    </form>
  </details>;
}

`;

insertBefore(
  "function CalendarTownSettings(",
  helpers,
  "settings component"
);

// Insert new number settings inside the existing town settings dialog.
const start = code.indexOf("function CalendarTownSettings(");
const end = code.indexOf("\nfunction CalendarBody(",start);

if (start < 0 || end < 0) {
  throw Error("Cannot locate settings component boundaries.");
}

let settingsComponent = code.slice(start,end);
const endings = [...settingsComponent.matchAll(/<\/dialog>\s*;/g)];

if (endings.length !== 1) {
  throw Error("Cannot safely locate town settings dialog ending.");
}

settingsComponent = settingsComponent.replace(
  /<\/dialog>\s*;/,
  '<CustomerNumberSettings uid={uid} names={names}/></dialog>;'
);

code = code.slice(0,start)+settingsComponent+code.slice(end);

// Subscribe to number settings without modifying the appointment save path.
insertBefore(
  "const [bookingTowns,setBookingTowns] = useState(towns);",
  String.raw`const [numberSettings,setNumberSettings] = useState(null);
  const autoNumberRef = useRef(null);
  const autoTownRef = useRef(null);

  useEffect(() => {
    return onSnapshot(
      doc(db,"lumora_calendar",uid,"settings","customer-numbers"),
      {includeMetadataChanges:true},
      snapshot => setNumberSettings(
        snapshot.metadata.fromCache ? null :
        snapshot.exists() ? snapshot.data() : defaultCustomerNumbers
      ),
      () => setNumberSettings(null)
    );
  },[uid]);

  `,
  "number settings subscription"
);

// Only target the local CalendarBody set handler.
const setPattern = /function set\(key,val\) \{\s*setForm\(f => \(\{\.\.\.f,\[key\]:val\}\)\);\s*say\(""\);\s*\}/g;
const setMatches = [...code.matchAll(setPattern)];

if (setMatches.length !== 1) {
  throw Error("Unexpected appointment set handler.");
}

code = code.replace(setPattern,`
function set(key,val) {
  setForm(f => {
    if (!f) return f;

    // Changing a town on a NEW booking invalidates the old suggestion.
    if (key === "town" && !f.rev) {
      if (normalizedTown(val) !== normalizedTown(f.town)) {
        autoNumberRef.current = null;
        autoTownRef.current = null;
        return {...f,town:val,number:""};
      }
    }

    if (key === "number") {
      autoNumberRef.current = {id:f.id,manual:true};
    }

    return {...f,[key]:val};
  });
  say("");
}
`);

// Suggest numbers only when the source is available and the new
// booking's number field is empty. Never overwrite a manual number.
const effectAnchor = "const customerNames = useMemo(";

insertBefore(effectAnchor,String.raw`
  useEffect(() => {
    if (!form || form.rev || !ready || !numberSettings ||
        !form.town || form.number) return;

    if (autoNumberRef.current?.id === form.id &&
        autoNumberRef.current.manual) return;

    const suggested = nextCustomerNumber(
      form.town,rows,numberSettings
    );

    if (!suggested) return;

    autoNumberRef.current = {
      id:form.id,
      manual:false,
      number:suggested
    };

    setForm(current =>
      current && current.id === form.id &&
      !current.rev && !current.number &&
      current.town === form.town
        ? {...current,number:suggested}
        : current
    );
  },[
    form?.id,form?.rev,form?.town,form?.number,
    ready,rows,numberSettings
  ]);

  `,"automatic number suggestion");

// Changing the customer via the returning-customer picker already
// supplies a number. The effect above never overwrites that number.

fs.writeFileSync(jsxPath,code,"utf8");

css += String.raw`

/* lumora-number-settings-phase1 */

.wc .wc-customer-number-settings {
  margin-top: 16px;
  border: 1px solid #dce6df;
  border-radius: 14px;
  background: #f7f9f6;
  overflow: hidden;
}

.wc .wc-customer-number-settings > summary {
  min-height: 50px;
  padding: 14px;
  color: #182038;
  font-weight: 750;
  cursor: pointer;
}

.wc .wc-customer-number-settings > form {
  display: grid;
  gap: 12px;
  padding: 14px;
  border-top: 1px solid #dce6df;
}

.wc .wc-customer-number-settings label {
  display: grid;
  gap: 6px;
  font-size: 14px;
  font-weight: 650;
}

.wc .wc-customer-number-settings input,
.wc .wc-customer-number-settings select,
.wc .wc-customer-number-settings textarea {
  width: 100%;
  min-width: 0;
  min-height: 44px;
  padding: 10px;
  border: 1px solid #dce6df;
  border-radius: 10px;
  background: white;
  font-size: 16px;
}

.wc .wc-customer-number-range {
  display: grid;
  grid-template-columns: minmax(0,1fr) minmax(0,1fr);
  gap: 10px;
}

.wc .wc-customer-number-settings button[type="submit"] {
  min-height: 46px;
  border-radius: 10px;
  background: #203d2b;
  color: white;
  font-weight: 750;
}

.wc .wc-customer-number-settings button:disabled {
  opacity: .5;
}
`;

fs.writeFileSync(cssPath,css,"utf8");

console.log("SOURCE_PATCH=PASS");