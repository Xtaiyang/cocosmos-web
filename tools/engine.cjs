const path = require("node:path");
const { realpathSync } = require("node:fs");
const engine = realpathSync(path.resolve(__dirname, "../.upstream/cocos-engine"));
const { buildEngine } = require("@cocos/ccbuild");
const { modules } = require("../cocos-project/settings/v2/packages/engine.json");

buildEngine({
  engine,
  moduleFormat: "system",
  mode: "BUILD",
  platform: "HTML5",
  features: modules.includeModules.filter(x => x !== "meshopt"),
  out: path.resolve(__dirname, "../dist/src/cocos-js"),
  compress: true,
  sourceMap: false,
  targets: { chrome: "85", safari: "14" }
}).then(result => {
  if (!result.exports.cc || result.hasCriticalWarns) process.exitCode = 1;
  console.log(result.exports);
});
