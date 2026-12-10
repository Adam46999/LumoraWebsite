const fs = require("node:fs");
const esbuild = require("esbuild");

try {
  const source = fs.readFileSync(process.argv[2], "utf8");

  esbuild.transformSync(source, {
    loader: "jsx",
    jsx: "automatic",
    sourcefile: "WorkCalendar.jsx"
  });

  console.log("JSX_SYNTAX=PASS");
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
}