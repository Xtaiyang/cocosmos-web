"""Offline checks for a built WebGL directory and its customization options."""
import json
import re
import subprocess
import unittest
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
        for name in ("src/system.js", "src/named.js", "src/cocos-js/cc.js",
                     "src/chunks/bundle.js", "assets/main/index.js", "assets/cosmos/index.js"):
            self.assertGreater((DIST / name).stat().st_size, 0)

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
        self.assertTrue(any(DIST.rglob("*.ccon")))
        for path in DIST.rglob("*"):
            self.assertNotIn(path.suffix, {".hap", ".so", ".astc", ".pkm"})
            if path.suffix == ".json":
                self.assertNotIn("沪ICP备2023035167号", path.read_text(encoding="utf-8"))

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
