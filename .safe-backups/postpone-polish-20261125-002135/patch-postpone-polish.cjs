const fs = require("node:fs");

const jsxPath = "src/components/admin/WorkCalendar.jsx";
const cssPath = "src/components/admin/WorkCalendar.css";

let jsx = fs.readFileSync(jsxPath, "utf8");
let css = fs.readFileSync(cssPath, "utf8");

const marker = "lumora-postpone-polish-v1";

if (jsx.includes(marker) || css.includes(marker)) {
  throw new Error("Postpone polish already installed.");
}

function replaceOne(source, oldText, newText, label) {
  const index = source.indexOf(oldText);
  if (index < 0) throw new Error("Missing anchor: " + label);
  if (source.indexOf(oldText, index + oldText.length) >= 0) {
    throw new Error("Duplicate anchor: " + label);
  }
  return source.slice(0, index) + newText + source.slice(index + oldText.length);
}

if (!jsx.includes('wc-postpone-v2')) {
  throw new Error("Dedicated postpone screen not found.");
}

/* 1) Add today marker to the main calendar */
if (!jsx.includes('data-today={key===today()}')) {
  const oldMain = 'data-selected={key===date}';
  const newMain = 'data-selected={key===date} data-today={key===today()}';
  jsx = replaceOne(jsx, oldMain, newMain, 'Main calendar today marker');
}

/* 2) Add today marker to postpone calendar */
if (!jsx.includes('data-today={key===today()}')) {
  throw new Error("Today marker insertion failed in main calendar.");
}

if (!jsx.includes('data-old={key===postpone.original.date}')) {
  throw new Error("Postpone day anchor not found.");
}

if (!jsx.includes('data-old={key===postpone.original.date}\n        data-today={key===today()}')) {
  jsx = replaceOne(
    jsx,
    'data-old={key===postpone.original.date}',
    'data-old={key===postpone.original.date}\n        data-today={key===today()}',
    'Postpone calendar today marker'
  );
}

/* 3) Light copy cleanup for clarity */
jsx = jsx.replace('اختار اليوم الجديد', 'اختر اليوم الجديد');
jsx = jsx.replace('اختار الساعة الجديدة', 'اختر الساعة الجديدة');

/* 4) Add polish CSS */
css += `

/* lumora-postpone-polish-v1 */

/* General today style in both calendars */
.wc [data-today="true"] {
  border-color: #e6a7a3 !important;
}

.wc [data-today="true"] strong,
.wc [data-today="true"] b,
.wc [data-today="true"] .wc-day-number,
.wc [data-today="true"] {
  color: #c73a32 !important;
}

/* Postpone page cleanup */
.wc .wc-postpone-v2 {
  box-sizing: border-box;
  gap: 16px;
  padding: 12px 12px 132px;
  color: #182038;
}

.wc .wc-postpone-info {
  display: grid;
  gap: 8px;
  padding: 16px;
  border: 1px solid #e5e9f0;
  border-radius: 18px;
  background: #ffffff;
  box-shadow: 0 4px 16px rgba(15, 23, 42, 0.05);
  line-height: 1.7;
}

.wc .wc-postpone-info strong {
  font-size: 18px;
  font-weight: 800;
}

.wc .wc-postpone-info span {
  font-size: 13px;
  color: #5b687c;
}

.wc .wc-postpone-v2 h3 {
  margin: 0;
  font-size: 16px;
  font-weight: 800;
  color: #182038;
}

.wc .wc-postpone-month-nav {
  position: sticky;
  top: 0;
  z-index: 4;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  padding: 6px 0 8px;
  background: #f7f8f4;
}

.wc .wc-postpone-month-nav button {
  min-height: 46px;
  min-width: 92px;
  padding: 0 12px;
  border: 1px solid #dbe2eb;
  border-radius: 12px;
  background: #ffffff;
  color: #182038;
  font-size: 13px;
  font-weight: 750;
  touch-action: manipulation;
  box-shadow: 0 1px 0 rgba(15, 23, 42, 0.03);
}

.wc .wc-postpone-month-nav strong {
  flex: 1;
  text-align: center;
  font-size: 17px;
  font-weight: 800;
  color: #182038;
}

.wc .wc-postpone-grid {
  display: grid;
  grid-template-columns: repeat(7, minmax(0, 1fr));
  gap: 6px;
}

.wc .wc-postpone-weekday {
  text-align: center;
  font-size: 11px;
  font-weight: 700;
  color: #738094;
  padding-bottom: 2px;
}

.wc .wc-postpone-day {
  min-width: 0;
  min-height: 64px;
  padding: 6px 2px;
  border: 1px solid #e2e8f0;
  border-radius: 14px;
  background: #ffffff;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: 3px;
  color: #182038;
  box-shadow: 0 1px 0 rgba(15, 23, 42, 0.03);
  touch-action: manipulation;
  -webkit-tap-highlight-color: transparent;
}

.wc .wc-postpone-day strong {
  font-size: 15px;
  font-weight: 800;
}

.wc .wc-postpone-day small {
  font-size: 10px;
  color: #6a7688;
}

.wc .wc-postpone-day[data-selected="true"] {
  border: 2px solid #2f6d47;
  background: #eef7f0;
  box-shadow: 0 4px 12px rgba(47, 109, 71, 0.08);
}

.wc .wc-postpone-day[data-old="true"]:not([data-selected="true"]) {
  background: #f3f5f8;
}

.wc .wc-postpone-day:disabled {
  opacity: 0.35;
  cursor: not-allowed;
}

.wc .wc-postpone-time {
  display: grid;
  gap: 10px;
  padding: 14px;
  border: 1px solid #e5e9f0;
  border-radius: 18px;
  background: #ffffff;
  box-shadow: 0 4px 16px rgba(15, 23, 42, 0.04);
}

.wc .wc-postpone-result {
  display: grid;
  gap: 6px;
  padding: 15px;
  border: 1px solid #dfe8e2;
  border-radius: 16px;
  background: #f2f8f3;
}

.wc .wc-postpone-result span {
  font-size: 12px;
  color: #556a59;
}

.wc .wc-postpone-result strong {
  font-size: 17px;
  font-weight: 800;
  color: #1f3d2b;
}

.wc .wc-postpone-buttons {
  position: sticky;
  bottom: 0;
  z-index: 3;
  display: grid;
  gap: 10px;
  padding-top: 12px;
  padding-bottom: 24px;
  background: linear-gradient(180deg, rgba(247,248,244,0) 0%, #f7f8f4 18%, #f7f8f4 100%);
}

.wc .wc-postpone-buttons .wc-primary,
.wc .wc-postpone-buttons button:not(.wc-primary) {
  min-height: 52px;
  border-radius: 14px;
  font-size: 15px;
  font-weight: 800;
  touch-action: manipulation;
}

.wc .wc-postpone-buttons .wc-primary {
  box-shadow: 0 6px 16px rgba(24, 32, 56, 0.14);
}

.wc .wc-postpone-buttons button:not(.wc-primary) {
  background: #ffffff;
  border: 1px solid #dce3ec;
  color: #182038;
}

@media (max-width: 380px) {
  .wc .wc-postpone-v2 {
    padding-inline: 8px;
  }

  .wc .wc-postpone-grid {
    gap: 4px;
  }

  .wc .wc-postpone-day {
    min-height: 58px;
    border-radius: 12px;
  }

  .wc .wc-postpone-month-nav button {
    min-width: 84px;
    font-size: 12px;
  }
}

`;
fs.writeFileSync(jsxPath, jsx, "utf8");
fs.writeFileSync(cssPath, css, "utf8");
console.log("POSTPONE_POLISH=APPLIED");
