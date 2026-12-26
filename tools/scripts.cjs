const fs = require('node:fs');
const path = require('node:path');
const {transformSync} = require('@babel/core');
const {babelPresetCC} = require('@cocos/creator-programming-babel-preset-cc');
const {rollup} = require('rollup');
const {imports} = require('../cocos-project/import-map.json');

const project = path.resolve(__dirname, '../cocos-project');
const assets = path.join(project, 'assets');
const webEnv = path.join(project, 'web-env.ts');
const entries = {main: [], cosmos: [], stories: []};
const prefix = 'virtual:///prerequisite-imports/';
const modules = new Map();
const identifiers = new Map();

// Scene components use Creator's 23-character form of the script UUID.
function scriptId(filename) {
  const {uuid} = JSON.parse(fs.readFileSync(filename + '.meta', 'utf8'));
  const hex = uuid.replaceAll('-', '');
  if (!/^[a-f0-9]{32}$/i.test(hex)) throw new Error(`Invalid UUID: ${filename}`);
  if (identifiers.has(hex)) throw new Error(`Duplicate UUID: ${filename} and ${identifiers.get(hex)}`);
  identifiers.set(hex, filename);
  return hex.slice(0, 5) + Buffer.from(hex.slice(5) + '0', 'hex').toString('base64').slice(0, 18);
}

for (const name of fs.readdirSync(assets, {recursive: true}).sort()) {
  if (!name.endsWith('.ts') || name.endsWith('.d.ts')) continue;
  const folder = name.split(path.sep)[0];
  const bundle = folder === 'cosmos' || folder === 'stories' ? folder : 'main';
  entries[bundle].push(`import ${JSON.stringify(path.join(assets, name))};`);
}
entries.cosmos.push(
  `export {cosmos, CosmosProxy, solar, visit, ui} from 'proxies';`,
  `export {UI, View} from 'notifications';`
);
for (const [key, lines] of Object.entries(entries)) modules.set(`\0${key}`, lines.join('\n'));

const projectPlugin = {
  name: 'cocos-project',
  resolveId(id, importer) {
    if (modules.has(id)) return id;
    if (id === 'cc/env') return webEnv;
    if (Object.hasOwn(imports, id)) return path.resolve(project, imports[id]);
    if (id === '@dusky/ts-common' || id === 'default-passive-events') return require.resolve(id);
    if (id.startsWith('.')) {
      const base = path.resolve(path.dirname(importer), id);
      for (const candidate of [base + '.ts', path.join(base, 'index.ts')]) {
        if (fs.existsSync(candidate)) return candidate;
      }
    }
    return null;
  },
  load(id) {
    if (modules.has(id)) return modules.get(id);
    if (id.endsWith('.d.ts')) return 'export {};';
    return null;
  },
  transform(source, filename) {
    if (!filename.endsWith('.ts') || filename.endsWith('.d.ts')) return null;
    const {code} = transformSync(source, {
      filename, babelrc: false, configFile: false,
      // Creator 3.8's embedded TS transform predates generic instantiation expressions.
      plugins: [['@babel/plugin-transform-typescript', {allowDeclareFields: true}]],
      presets: [[babelPresetCC, {allowDeclareFields: true, fieldDecorators: [], editorDecorators: []}]]
    });
    if (filename === webEnv) return code;
    const name = JSON.stringify(path.basename(filename, '.ts'));
    return `import {cclegacy as __cc} from 'cc';
      __cc._RF.push({}, "${scriptId(filename)}", ${name}, undefined);
      ${code}
      __cc._RF.pop();`;
  }
};

async function build() {
  const bundle = await rollup({
    input: Object.fromEntries(Object.keys(entries).map(name => [name, `\0${name}`])),
    external: ['cc'],
    plugins: [projectPlugin],
    onwarn(warning, warn) {
      if (warning.code === 'UNRESOLVED_IMPORT') throw new Error(warning.message);
      if (warning.code !== 'CIRCULAR_DEPENDENCY') warn(warning);
    }
  });
  try {
    const {output} = await bundle.generate({format: 'system', entryFileNames: '[name]'});
    const scripts = {main: [], cosmos: [], stories: []};
    for (const name of ['internal', 'resources']) {
      scripts[name] = [`System.register("${prefix}${name}", [], () => ({execute() {}}));`];
    }
    for (const chunk of output) {
      // Register shared modules before any scene imports them.
      const group = chunk.isEntry ? chunk.name : 'main';
      const id = JSON.stringify(prefix + chunk.fileName);
      scripts[group].push(chunk.code.replace(/^System\.register\(/, () => `System.register(${id}, `));
    }
    for (const [name, code] of Object.entries(scripts)) {
      const dir = path.resolve(__dirname, '../dist/assets', name);
      fs.mkdirSync(dir, {recursive: true});
      const notice = '// WebGL port of Cocosmos by DuskyHuang 圣子. See NOTICE.txt and changes.txt.\n';
      fs.writeFileSync(path.join(dir, 'index.js'), notice + code.join('\n'));
    }
  } finally {
    await bundle.close();
  }
}

build().catch(error => {
  console.error(error);
  process.exitCode = 1;
});
