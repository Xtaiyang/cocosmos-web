"""Build a static WebGL edition using only the portable project assets."""
from hashlib import sha256
from pathlib import Path
from zipfile import ZipFile
import json, shutil, subprocess

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / "dist"
UP = ROOT / ".upstream/xkswz"
ENGINE = ROOT / ".upstream/cocos-engine"
SYS = ROOT / "node_modules/systemjs"
PREFIX = "resources/rawfile/Resources/"
MOD = "Modified for this unofficial WebGL port: "
audio = []
changes = []

hap = UP / "openharmony/entry-default-signed.hap"
digest = sha256()
with hap.open("rb") as stream:
    for block in iter(lambda: stream.read(1024 * 1024), b""):
        digest.update(block)
if digest.hexdigest() != "59377e98955e11cca7241fa00fff112f841aa348acdc35c664319f79bd262728":
    raise SystemExit("上游资源包与已验证版本不符，停止构建。")

with ZipFile(hap) as bundle:
    for item in bundle.namelist():
        if not item.startswith(PREFIX):
            continue
        name = item[len(PREFIX):]
        if not (name.startswith("assets/") or name in ["src/settings.json", "src/chunks/bundle.js"]):
            continue
        dest = OUT / name.replace("/cc.config.json", "/config.json")
        if not dest.resolve().is_relative_to(OUT.resolve()):
            raise ValueError(f"异常资源路径：{item}")
        dest.parent.mkdir(parents=True, exist_ok=True)
        if dest.suffix in (".astc", ".pkm"):
            continue
        if dest.suffix == ".mp3":
            audio.append(str(dest))
            changes.append(name + " — new synthesized audio")
            continue
        data = bundle.read(item)
        if dest.suffix == ".json" and data.startswith(b'{"version":1,"document"') and b'"chunks":' in data:
            dest = dest.with_suffix(".ccon")
        if name == "src/settings.json":
            cfg = json.loads(data)
            cfg["CocosEngine"] = "3.8.3"
            cfg["engine"]["platform"] = "web-mobile"
            cfg["engine"]["macros"]["SUPPORT_TEXTURE_FORMATS"] = [".webp",".jpg",".jpeg",".png"]
            cfg["screen"]["orientation"] = "landscape"
            cfg["splashScreen"] = {"totalTime":0}
            cfg["_modified"] = MOD + "Web platform and startup screen"
            data = json.dumps(cfg).encode()
            changes.append(name + " — Web settings")
        if name == "assets/main/index.js":
            text = data.decode()
            def replace(before, after):
                global text
                assert text.count(before) == 1, before
                text = text.replace(before, after)
            replace('"zh-cn"===(navigator?.language??"").toLowerCase()', 'true')
            replace('this.btnEnter.active=!0,this.tipLabel.node.active=!1',
                    'this.clickEnter()')
            replace('this.logo.setProgress(n)', 'this.logo.setProgress(n),window.setProgress(n)')
            start = text.index('System.register("chunks:///_virtual/batch.ts"')
            end = text.index('System.register(',start+1)
            web_ui = subprocess.check_output(["node","tools/batch.cjs"], cwd=ROOT).decode()
            text = text[:start] + "\n" + web_ui + "\n" + text[end:]
            data = ("// " + MOD + "Web UI batcher, Chinese default, automatic entry and progress UI\n" + text).encode()
            changes.append(name + " — rebuilt batch.ts for Web, Chinese default and launch flow")
        if name == "assets/cosmos/index.js":
            text = data.decode()
            speed = 'O.TRANS_SPEED_ZOOM_UP=1,O.TRANS_SPEED_ZOOM_IN=.5'
            assert text.count(speed) == 1
            text = text.replace(speed, 'O.TRANS_SPEED_ZOOM_UP=2,O.TRANS_SPEED_ZOOM_IN=2')
            data = ("// " + MOD + "faster interplanetary camera transitions\n" + text).encode()
            changes.append(name + " — faster camera transitions")
        if b'ICP' in data and dest.suffix == ".json" and "沪ICP备2023035167号".encode() in data:
            doc = json.loads(data.replace("沪ICP备2023035167号".encode(), b""))
            # These compact scene arrays are positional; preserve the array schema.
            data = json.dumps(doc, ensure_ascii=False).encode()
            changes.append(name + " — removed previous site's registration number")
        dest.write_bytes(data)

assert len(audio) == 6 and '25216f9c' in audio[0]
subprocess.run(["node","-e","process.argv.slice(1).forEach(require('./tools/sound.cjs'))",*audio],
               cwd=ROOT, check=True)
for src, dst in [
    (SYS/"dist/system.min.js", "src/system.js"),
    (SYS/"dist/extras/named-register.min.js", "src/named.js"),
    (SYS/"LICENSE", "SystemJS.txt"),
    (UP/"license", "Apache-2.0.txt"),
    (ROOT/"NOTICE", "NOTICE.txt"),
    (ENGINE/"LICENSE.md", "Cocos-Engine.txt"),
    (ENGINE/"licenses/zlib.js_license.txt", "zlib.js_license.txt"),
    (UP/"cocos-project/node_modules/default-passive-events/LICENSE", "default-passive-events.txt"),
    (ROOT/"credits.txt", "credits.txt")
]:
    shutil.copyfile(src, OUT/dst)
(OUT/"changes.txt").write_text(MOD + "\n" + "\n".join(changes) +
    "\nindex.html — new WebGL loader, initial viewpoint and quick travel controls.\n" +
    "\ncc.config.json → config.json; animation JSON → .ccon; omitted ASTC/PKM and native files.\n")
