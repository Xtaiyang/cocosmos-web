"""Build a static WebGL edition using only the portable project assets."""
from base64 import b64encode
from hashlib import sha256
from pathlib import Path
from struct import pack
from uuid import UUID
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
changes = [
    "assets/main/index.js — built from local TypeScript; Web UI, Chinese default and automatic entry",
    "assets/cosmos/index.js — built from local TypeScript; proportional wheel input and faster zoom",
    "assets/stories/index.js — built from local TypeScript",
]


def import_id(path):
    # Creator stores ordinary UUIDs in config as two hex digits plus 15 base64-encoded bytes.
    if len(path.stem) == 36:
        return path.stem[:2] + b64encode(UUID(path.stem).bytes[1:]).decode()
    return path.stem


def pack_images(directory, config, paths):
    # PackManager.unpackJson maps each ImageAsset document to the same index in packs.
    if len(paths) < 2:
        return
    pack_id = "web-images-" + config["name"]
    config["packs"][pack_id] = [config["uuids"].index(import_id(path)) for path in paths]
    images = [json.loads(path.read_bytes()) for path in paths]
    target = directory / pack_id[:2] / (pack_id + ".json")
    target.parent.mkdir(exist_ok=True)
    target.write_text(json.dumps({"type": "cc.ImageAsset", "data": images}))
    changes.append(f"{config['name']} — grouped {len(images)} image descriptors")


def pack_animation(path):
    # Cocos 3.8.3 serialization/ccon.ts: v1 header, JSON, then 8-byte-aligned chunks.
    clip = json.loads(path.read_bytes())
    if clip["version"] != 1 or clip["chunks"] != [".bin"]:
        raise ValueError(f"Unexpected animation format: {path}")
    document = json.dumps(clip["document"], separators=(",", ":")).encode()
    chunk = path.with_suffix(".bin").read_bytes()
    padding = bytes(-len(document) % 8)
    size = 16 + len(document) + len(padding) + 4 + len(chunk)
    header = pack("<4sIII", b"CCON", 1, size, len(document))
    path.with_suffix(".cconb").write_bytes(header + document + padding + pack("<I", len(chunk)) + chunk)
    path.unlink()
    path.with_suffix(".bin").unlink()


hap = UP / "openharmony/entry-default-signed.hap"
digest = sha256()
with hap.open("rb") as stream:
    for block in iter(lambda: stream.read(1024 * 1024), b""):
        digest.update(block)
if digest.hexdigest() != "59377e98955e11cca7241fa00fff112f841aa348acdc35c664319f79bd262728":
    raise SystemExit("上游资源包与已验证版本不符，停止构建。")

(OUT / "src/chunks/bundle.js").unlink(missing_ok=True)
manifests = []
image_imports = {}
animations = []
with ZipFile(hap) as bundle:
    for item in bundle.namelist():
        if not item.startswith(PREFIX):
            continue
        name = item[len(PREFIX):]
        if not (name.startswith("assets/") or name == "src/settings.json"):
            continue
        dest = OUT / name.replace("/cc.config.json", "/config.json")
        if not dest.resolve().is_relative_to(OUT.resolve()):
            raise ValueError(f"异常资源路径：{item}")
        dest.parent.mkdir(parents=True, exist_ok=True)
        if dest.suffix in (".astc", ".pkm", ".js"):
            continue
        if dest.suffix == ".mp3":
            audio.append(str(dest))
            changes.append(name + " — new synthesized audio")
            continue
        data = bundle.read(item)
        if dest.suffix == ".json" and data.startswith(b'{"version":1,"document"') and b'"chunks":' in data:
            dest = dest.with_suffix(".ccon")
            animations.append(dest)
        elif dest.name == "config.json":
            manifests.append(dest)
        elif dest.suffix == ".json" and data.startswith(b'[1,0,0,["cc.ImageAsset"],'):
            image_imports.setdefault(dest.parent.parent, []).append(dest)
        if name == "src/settings.json":
            cfg = json.loads(data)
            cfg["CocosEngine"] = "3.8.3"
            cfg["engine"]["platform"] = "web-mobile"
            cfg["scripting"]["scriptPackages"] = []
            cfg["engine"]["macros"]["SUPPORT_TEXTURE_FORMATS"] = [".webp",".jpg",".jpeg",".png"]
            cfg["screen"]["orientation"] = "landscape"
            cfg["splashScreen"] = {"totalTime":0}
            cfg["_modified"] = MOD + "Web platform and startup screen"
            data = json.dumps(cfg).encode()
            changes.append(name + " — Web settings")
        if b'ICP' in data and dest.suffix == ".json" and "沪ICP备2023035167号".encode() in data:
            doc = json.loads(data.replace("沪ICP备2023035167号".encode(), b""))
            # These compact scene arrays are positional; preserve the array schema.
            data = json.dumps(doc, ensure_ascii=False).encode()
            changes.append(name + " — removed previous site's registration number")
        dest.write_bytes(data)

for path in animations:
    pack_animation(path)
for manifest in manifests:
    config = json.loads(manifest.read_bytes())
    imports = manifest.parent / config["importBase"]
    pack_images(imports, config, image_imports.get(imports, []))
    extensions = config["extensionMap"]
    if ".ccon" in extensions:
        # Bundle redirects can refer to a clip stored in another bundle.
        extensions[".cconb"] = extensions.pop(".ccon")
    manifest.write_text(json.dumps(config, separators=(",", ":")))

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
    (ROOT/"node_modules/default-passive-events/LICENSE", "default-passive-events.txt"),
    (ROOT/"credits.txt", "credits.txt")
]:
    shutil.copyfile(src, OUT/dst)
(OUT/"changes.txt").write_text(MOD + "\n" + "\n".join(changes) +
    "\nindex.html — new WebGL loader, initial viewpoint and quick travel controls.\n" +
    "\ncc.config.json → config.json; combined animation JSON and chunks into .cconb; omitted ASTC/PKM and native files.\n")
