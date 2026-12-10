const fs = require("fs");

const path = process.argv[2];
let source = fs.readFileSync(path, "utf8");

const start = source.indexOf("function BookingTown(");
const end = source.indexOf("/* lumora-number-settings-phase1 */", start);

if (start < 0 || end < 0) {
  throw Error("BookingTown boundaries not found.");
}

let code = source.slice(start, end);

if (code.includes("lumora-town-dropdown-fix-v3")) {
  throw Error("Fix already installed.");
}

function replace(oldText, newText, label) {
  const first = code.indexOf(oldText);

  if (first < 0 || code.indexOf(oldText, first + oldText.length) >= 0) {
    throw Error("Unsafe patch location: " + label);
  }

  code = code.slice(0, first) + newText +
    code.slice(first + oldText.length);
}

replace(
  'const [open,setOpen] = useState(false);',
  `/* lumora-town-dropdown-fix-v3 */
  const [open,setOpen] = useState(false);
  const [showAll,setShowAll] = useState(false);`,
  "new state"
);

replace(
  `const matches = query
    ? names.filter(name => normalize(name).includes(query)).slice(0,7)
    : names.slice(0,12);`,
  `const matches = showAll
    ? names
    : query
      ? names.filter(name => normalize(name).includes(query)).slice(0,7)
      : names.slice(0,12);`,
  "dropdown filtering"
);

replace(
  `function choose(name) {
    onChange(name);
    setOpen(false);`,
  `function choose(name) {
    onChange(name);
    setOpen(false);
    setShowAll(false);`,
  "select town"
);

replace(
  `function edit(value) {
    onChange(value);
    setOpen(true);`,
  `function edit(value) {
    onChange(value);
    setShowAll(false);
    setOpen(true);`,
  "type town"
);

replace(
  `onBlur={event => {
      if (event.currentTarget.contains(event.relatedTarget)) return;
      setOpen(false);`,
  `onBlur={event => {
      if (event.currentTarget.contains(event.relatedTarget)) return;
      setOpen(false);
      setShowAll(false);`,
  "close on outside blur"
);

replace(
  `onFocus={() => {
          setOpen(true);
          setActive(0);
        }}
        onChange=`,
  `onChange=`,
  "prevent opening on input focus"
);

replace(
  `if (event.key === "ArrowDown") {
            event.preventDefault();
            setOpen(true);`,
  `if (event.key === "ArrowDown") {
            event.preventDefault();
            setShowAll(false);
            setOpen(true);`,
  "keyboard down"
);

replace(
  `} else if (event.key === "ArrowUp") {
            event.preventDefault();
            setOpen(true);`,
  `} else if (event.key === "ArrowUp") {
            event.preventDefault();
            setShowAll(false);
            setOpen(true);`,
  "keyboard up"
);

replace(
  `} else if (event.key === "Escape") {
            setOpen(false);`,
  `} else if (event.key === "Escape") {
            setOpen(false);
            setShowAll(false);`,
  "escape key"
);

replace(
  `onClick={() => {
          setOpen(previous=>!previous);
          setActive(0);
        }}>`,
  `onClick={() => {
          if (open && showAll) {
            setOpen(false);
            setShowAll(false);
          } else {
            setShowAll(true);
            setOpen(true);
          }
          setActive(0);
          setAsk(false);
        }}>`,
  "arrow toggle"
);

source = source.slice(0,start) + code + source.slice(end);

fs.writeFileSync(path,source,"utf8");

console.log("PATCH=PASS");
console.log("ARROW=ALL_SAVED_TOWNS");
console.log("TYPING=FILTERED_RESULTS");
console.log("FOCUS=DOES_NOT_OPEN");