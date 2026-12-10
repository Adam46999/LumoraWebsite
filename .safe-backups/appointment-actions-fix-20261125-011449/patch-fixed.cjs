const fs = require("node:fs");
const esbuild = require("esbuild");

const [sourceJsx,sourceCss,outJsx,outCss] = process.argv.slice(2);

let jsx = fs.readFileSync(sourceJsx,"utf8");
let css = fs.readFileSync(sourceCss,"utf8");

const marker = "lumora-appointment-actions-icons-v1";

if (jsx.includes(marker) || css.includes(marker)) {
  throw Error("This design is already installed.");
}

const managePattern =
  /<details\s+className="wc-manage">[\s\S]*?<\/details>/g;

const sections = [...jsx.matchAll(managePattern)];

const candidates = sections.filter(match=>
  match[0].includes("تأجيل الموعد") &&
  match[0].includes("تعديل الموعد") &&
  match[0].includes("إلغاء الموعد")
);

if(candidates.length!==1) {
  throw Error("Expected one appointment management section; found "+
    candidates.length);
}

let section = candidates[0][0];

const icons = {
  postpone: `<svg aria-hidden="true" viewBox="0 0 24 24"
      width="21" height="21" fill="none" stroke="currentColor"
      strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="5" width="18" height="16" rx="3"/>
      <path d="M7 3v4m10-4v4M3 10h18"/>
      <circle cx="15.5" cy="16" r="3.5" fill="currentColor"
        stroke="none" opacity=".12"/>
      <path d="M15.5 13.5v2.5l1.5 1"/>
    </svg>`,
  edit: `<svg aria-hidden="true" viewBox="0 0 24 24"
      width="21" height="21" fill="none" stroke="currentColor"
      strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 20h9"/>
      <path d="M16 4a2.2 2.2 0 0 1 3.1 3.1L9 17.2 5 18l.8-4L16 4Z"/>
      <path d="m14.5 5.5 4 4"/>
    </svg>`,
  cancel: `<svg aria-hidden="true" viewBox="0 0 24 24"
      width="21" height="21" fill="none" stroke="currentColor"
      strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 7h16M10 3h4l1 4H9l1-4Z"/>
      <path d="m6 7 1 13h10l1-13M10 11v5m4-5v5"/>
    </svg>`
};

const buttonPattern = /<button\b[^>]*>[\s\S]*?<\/button>/g;

const definitions = [
  {label:"تأجيل الموعد",key:"postpone",handler:"beginPostpone(r)"},
  {label:"تعديل الموعد",key:"edit",handler:"edit(r)"},
  {label:"إلغاء الموعد",key:"cancel",handler:"cancel(r)"}
];

for (const def of definitions) {
  const buttons = [...section.matchAll(buttonPattern)]
    .filter(match => match[0].includes(def.label));

  if(buttons.length!==1) {
    throw Error("Expected one button for "+def.label);
  }

  const oldButton=buttons[0][0];

  if(!oldButton.includes(def.handler)) {
    throw Error("Unexpected action handler: "+def.label);
  }

  if(!oldButton.includes("disabled=")) {
    throw Error("Expected disabled protection: "+def.label);
  }

  const labelAt=oldButton.lastIndexOf(def.label);
  const openingEnd=oldButton.lastIndexOf(">",labelAt);

  if(labelAt<0 || openingEnd<0) {
    throw Error("Cannot locate button opening: "+def.label);
  }

  let opening=oldButton.slice(0,openingEnd+1);

  if(!opening.startsWith("<button") ||
     !opening.endsWith(">") ||
     !opening.includes(def.handler)) {
    throw Error("Unexpected button structure: "+def.label);
  }

  if(opening.includes("data-action=")) {
    throw Error("Action already modified: "+def.label);
  }

  opening=opening.slice(0,-1)+
    ' data-action="'+def.key+'">';

  const replacement=opening+
    `<span className="wc-manage-choice-icon">${icons[def.key]}</span>`+
    `<span className="wc-manage-choice-label">${def.label}</span>`+
    `</button>`;

  section=section.replace(oldButton,replacement);
}

if(!section.includes("<div>")) {
  throw Error("Management button container not found.");
}

section=section.replace(
  "<div>",
  '<div className="wc-manage-choice-grid">'
);

jsx=jsx.replace(candidates[0][0],
  "/* "+marker+" */\n"+section);

// The comment above must be valid inside JSX.
jsx=jsx.replace(
  "/* "+marker+" */\n<details",
  "{/* "+marker+" */}\n<details"
);

css += `

/* lumora-appointment-actions-icons-v1 */

.wc .wc-manage .wc-manage-choice-grid {
  display:grid !important;
  grid-template-columns:repeat(2,minmax(0,1fr)) !important;
  gap:9px !important;
  padding:8px 0 3px;
  align-items:stretch;
}

.wc .wc-manage .wc-manage-choice-grid > button {
  box-sizing:border-box;
  display:flex !important;
  flex-direction:column !important;
  align-items:center !important;
  justify-content:center !important;
  gap:8px !important;
  width:100% !important;
  min-width:0;
  min-height:88px !important;
  margin:0 !important;
  padding:12px 7px !important;
  border:1px solid #e1e7e9 !important;
  border-radius:15px !important;
  background:#fff !important;
  color:#26334b !important;
  box-shadow:none !important;
  font-size:13px !important;
  font-weight:750 !important;
  line-height:1.35;
  text-align:center;
  cursor:pointer;
  touch-action:manipulation;
  -webkit-tap-highlight-color:transparent;
}

.wc .wc-manage .wc-manage-choice-icon {
  width:35px;
  height:35px;
  display:grid;
  place-items:center;
  flex-shrink:0;
  border-radius:11px;
  background:#f0f4f6;
  color:#405b70;
}

.wc .wc-manage [data-action="postpone"]
.wc-manage-choice-icon {
  background:#ebf4ed;
  color:#37704e;
}

.wc .wc-manage .wc-manage-choice-label {
  display:block;
  font-size:13px;
  font-weight:800;
  white-space:normal;
}

.wc .wc-manage .wc-manage-choice-grid >
button[data-action="cancel"] {
  grid-column:1 / -1;
  flex-direction:row !important;
  min-height:51px !important;
  gap:9px !important;
  border-color:#f0d7d4 !important;
  background:#fff8f7 !important;
  color:#a43b33 !important;
}

.wc .wc-manage [data-action="cancel"]
.wc-manage-choice-icon {
  width:28px;
  height:28px;
  background:transparent;
  color:#a43b33;
}

.wc .wc-manage .wc-manage-choice-grid >
button:active:not(:disabled) {
  transform:scale(.98);
  background:#f4f7f6 !important;
}

.wc .wc-manage .wc-manage-choice-grid >
button:focus-visible {
  outline:2px solid #407b57;
  outline-offset:3px;
}

.wc .wc-manage .wc-manage-choice-grid >
button:disabled {
  opacity:.45;
  cursor:not-allowed;
}

@media(max-width:360px) {
  .wc .wc-manage .wc-manage-choice-grid {
    gap:7px !important;
  }
  .wc .wc-manage .wc-manage-choice-grid > button {
    min-height:82px !important;
    padding:10px 5px !important;
  }
  .wc .wc-manage .wc-manage-choice-label {
    font-size:12px;
  }
}

`;

esbuild.transformSync(jsx,{
  loader:"jsx",
  jsx:"automatic",
  sourcefile:"WorkCalendar.jsx"
});

fs.writeFileSync(outJsx,jsx,"utf8");
fs.writeFileSync(outCss,css,"utf8");

console.log("PATCH=PASS");
console.log("JSX_SYNTAX=PASS");
console.log("ACTIONS=3");