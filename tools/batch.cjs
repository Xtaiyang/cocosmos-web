const fs = require("node:fs");
const ts = require("typescript");

// The native build compiles the Web UI update function out entirely.
const source = fs.readFileSync(".upstream/xkswz/cocos-project/assets/cfw/utils/cc/batch.ts", "utf8")
  .replace("import { JSB } from 'cc/env';", "const JSB = false;")
  .replace("../../core/boot", "./boot.ts")
  .replace("../../configs", "./notifications.ts");
const result = ts.transpileModule(source, {
  moduleName: "chunks:///_virtual/batch.ts",
  compilerOptions:{target:ts.ScriptTarget.ES2020,module:ts.ModuleKind.System}
});
process.stdout.write("// Modified for WebGL: JSB=false; imports mapped to the project bundle.\n" + result.outputText);
