const fs = require("node:fs");
const esbuild = require("esbuild");
for (const file of process.argv.slice(2)) {
  esbuild.transformSync(fs.readFileSync(file, "utf8"), {
    loader: file.endsWith(".jsx") ? "jsx" : "js",
    jsx: "automatic",
    sourcefile: file
  });
}
console.log("SOURCE_SYNTAX=PASS");