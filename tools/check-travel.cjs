const assert = require('node:assert/strict');
const vm = require('node:vm');
const script = require('node:fs').readFileSync(0, 'utf8');
const zoom = Number(process.argv[2]);
const sun = {config: {diam: 0.01392}};
const visit = {center: sun, centerName: 'Sun'};
let magnification = 10;
let target, click, startupStep, completion;
const cosmos = {
  pow10: -4,
  zoomToBy(dest, step, rotate, event) {
    target = dest;
    startupStep = step;
    completion = event;
  },
  zoomToDur(dest) { target = dest; },
  notify(event, name, type, dest) { if (event === 'visit') target = dest; }
};
const modules = {
  'cosmos-proxy': {cosmos, CosmosProxy: {Scopes: {Solar: [-99, -1.4, -5]}, Bases: {}}},
  'solar-proxy': {solar: {getMagnified: () => magnification}},
  'visit-proxy': {visit},
  'ui-proxy': {ui: {}},
  notifications2: {UI: {Labels: {}, VISIT: 'visit'}, View: {Transform: {VISIT_OVER: 'done'}}}
};
const element = {
  querySelector() { return this; },
  querySelectorAll() { return []; },
  addEventListener(event, handler) { if (event === 'click') click = handler; },
  focus() {}
};
const context = {
  document: element, setTimeout() {},
  System: {get: name => modules[name.split('/').pop().replace('.ts', '')]}
};
vm.runInNewContext(script.slice(0, script.indexOf('async function launch')), context);
context.enableTravel({getComponentInChildren: () => ({
  settingList: {}, panelLayer: {children: []}
})});

function checkTarget() {
  const nearest = -5 + Math.log10(sun.config.diam * magnification);
  assert.ok(Math.abs(target - Math.max(zoom, nearest)) < 1e-10);
}
checkTarget();
assert.ok(startupStep > 0);
assert.equal(completion, 'done');
for (const centerName of ['Sun', 'Earth']) {
  visit.centerName = centerName;
  if (centerName === 'Earth') visit.center = {};
  magnification *= 2;
  target = undefined;
  click({target: {dataset: {dest: 'Sun'}}});
  checkTarget();
}
