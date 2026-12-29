"""Offline checks for a built WebGL directory and its customization options."""
import base64
import json
import re
import subprocess
import unittest
from struct import unpack_from
from uuid import UUID
from zipfile import ZipFile

from page import ROOT, render

DIST = ROOT / "dist"
CONFIG = json.loads((ROOT / "site.json").read_text(encoding="utf-8"))


class WebPort(unittest.TestCase):
    def test_entry(self):
        page = (DIST / "index.html").read_text(encoding="utf-8")
        self.assertEqual(page, render(CONFIG))
        for script in re.findall(r"<script>(.*?)</script>", page, re.S):
            subprocess.run(["node", "--check"], input=script, text=True, check=True)
        for name in ("src/system.js", "src/named.js", "src/cocos-js/cc.js"):
            self.assertGreater((DIST / name).stat().st_size, 0)

    def test_local_scripts(self):
        settings = json.loads((DIST / "src/settings.json").read_bytes())
        self.assertEqual(settings["scripting"]["scriptPackages"], [])
        self.assertFalse((DIST / "src/chunks/bundle.js").exists())
        registered = []
        for bundle in ("main", "cosmos", "stories", "resources", "internal"):
            path = DIST / "assets" / bundle / "index.js"
            subprocess.run(["node", "--check", path], check=True)
            code = path.read_text(encoding="utf-8")
            self.assertIn(f'System.register("virtual:///prerequisite-imports/{bundle}"', code)
            registered.extend(re.findall(r'_RF\.push\(\{\}, "([^"]+)"', code))
        expected = set()
        for script in (ROOT / "cocos-project/assets").rglob("*.ts"):
            if script.name.endswith(".d.ts"):
                continue
            meta = script.with_suffix(".ts.meta")
            uuid = json.loads(meta.read_bytes())["uuid"].replace("-", "")
            suffix = base64.b64encode(bytes.fromhex(uuid[5:] + "0")).decode()[:18]
            expected.add(uuid[:5] + suffix)
        self.assertCountEqual(registered, expected)

    def test_customization(self):
        page = render(dict(CONFIG, title="A & B", destinations={"Mars": "<火星>"}))
        self.assertIn("<h1>A &amp; B</h1>", page)
        self.assertIn('<button data-dest="Mars">&lt;火星&gt;</button>', page)
        self.assertEqual(page.count("data-dest="), 1)
        for override in ({"zoom": 20}, {"heightAngle": True}, {"title": " "},
                         {"destinations": {}}, {"destinations": {"unknown": "?"}}):
            with self.subTest(override=override), self.assertRaises(ValueError):
                render(dict(CONFIG, **override))

    def check_travel(self, zoom):
        script, = re.findall(r"<script>(.*?)</script>", render(dict(CONFIG, zoom=zoom)), re.S)
        subprocess.run(["node", "tools/check-travel.cjs", str(zoom)], input=script,
                       cwd=ROOT, text=True, check=True)

    def test_solar_limit(self):
        self.check_travel(-9)
        self.check_travel(-4.48)

    def test_stationary_start(self):
        self.check_travel(-4)

    def test_resources(self):
        settings = json.loads((DIST / "src/settings.json").read_bytes())
        self.assertEqual(settings["engine"]["platform"], "web-mobile")
        for bundle in ("main", "cosmos", "internal", "resources", "stories"):
            self.assertEqual(json.loads((DIST / f"assets/{bundle}/config.json").read_bytes())["name"], bundle)
        for path in DIST.rglob("*"):
            self.assertNotIn(path.suffix, {".hap", ".so", ".astc", ".pkm"})
            if path.suffix == ".json":
                self.assertNotIn("沪ICP备2023035167号", path.read_text(encoding="utf-8"))

    def test_image_packs(self):
        count = 0
        for manifest in (DIST / "assets").glob("*/config.json"):
            config = json.loads(manifest.read_bytes())
            imports = manifest.parent / config["importBase"]
            for key, indices in config["packs"].items():
                if not key.startswith("web-images-"):
                    continue
                package = json.loads((imports / key[:2] / (key + ".json")).read_bytes())
                self.assertEqual(package["type"], "cc.ImageAsset")
                self.assertEqual(len(indices), len(package["data"]))
                for index, doc in zip(indices, package["data"]):
                    uid = config["uuids"][index]
                    if len(uid) == 22:
                        uid = str(UUID(uid[:2] + base64.b64decode(uid[2:]).hex()))
                    original = imports / uid[:2] / (uid + ".json")
                    self.assertEqual(doc, json.loads(original.read_bytes()))
                    count += 1
        self.assertEqual(count, 106)

    def test_animation_packs(self):
        clips = list(DIST.rglob("*.cconb"))
        self.assertEqual(len(clips), 40)
        with ZipFile(ROOT / ".upstream/xkswz/openharmony/entry-default-signed.hap") as hap:
            for clip in clips:
                original = "resources/rawfile/Resources/" + clip.relative_to(DIST).with_suffix("").as_posix()
                data = clip.read_bytes()
                magic, version, size, length = unpack_from("<4sIII", data)
                self.assertEqual((magic, version, size), (b"CCON", 1, len(data)))
                self.assertEqual(json.loads(data[16:16 + length]), json.loads(hap.read(original + ".json"))["document"])
                offset = (16 + length + 7) // 8 * 8
                chunk = hap.read(original + ".bin")
                self.assertEqual(unpack_from("<I", data, offset)[0], len(chunk))
                self.assertEqual(data[offset + 4:], chunk)

    def test_audio(self):
        tracks = list(DIST.rglob("*.mp3"))
        self.assertEqual(len(tracks), 6)
        with ZipFile(ROOT / ".upstream/xkswz/openharmony/entry-default-signed.hap") as hap:
            for track in tracks:
                self.assertGreater(track.stat().st_size, 0)
                original = "resources/rawfile/Resources/" + track.relative_to(DIST).as_posix()
                self.assertNotEqual(track.read_bytes(), hap.read(original))

    def test_credits(self):
        self.assertEqual((DIST / "Apache-2.0.txt").read_bytes(), (ROOT / "LICENSE").read_bytes())
        self.assertEqual((DIST / "NOTICE.txt").read_bytes(), (ROOT / "NOTICE").read_bytes())
        self.assertIn("DuskyHuang", (DIST / "credits.txt").read_text(encoding="utf-8"))
        for name in ("Cocos-Engine", "SystemJS", "default-passive-events", "zlib.js_license", "changes"):
            self.assertGreater((DIST / (name + ".txt")).stat().st_size, 0)


if __name__ == "__main__":
    unittest.main()
