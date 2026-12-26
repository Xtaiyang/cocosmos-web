"""Fetch the pinned source trees locally without copying them into Git."""
from pathlib import Path
from tempfile import TemporaryDirectory
import shutil
import subprocess

ROOT = Path(__file__).resolve().parents[1]
CACHE = ROOT / ".upstream"


def checkout(name, url, revision):
    target = CACHE / name
    if not target.exists():
        with TemporaryDirectory(dir=CACHE) as temp:
            subprocess.run(["git", "init", "-q", temp], check=True)
            subprocess.run(["git", "fetch", "--depth=1", url, revision], cwd=temp, check=True)
            subprocess.run(["git", "checkout", "-q", "--detach", revision], cwd=temp, check=True)
            Path(temp).rename(target)
    current = subprocess.check_output(["git", "rev-parse", "HEAD"], cwd=target, text=True)
    if current.strip() != revision:
        raise SystemExit(f"{target} 不是指定版本，请先备份并移走该目录。")
    print(f"{name}: {revision}")


for command in ("git", "node", "ffmpeg"):
    if not shutil.which(command):
        raise SystemExit(f"请先安装 {command}")
CACHE.mkdir(exist_ok=True)
checkout("xkswz", "https://gitcode.com/cocos_projects/xkswz.git",
         "8cba60886f0edaaf30045d45b4281ea799ea3d07")
checkout("cocos-engine", "https://github.com/cocos/cocos-engine.git",
         "7087c23f72a26709a2431d709a16c2275dec237f")
subprocess.run(["node", "scripts/build-debug-infos.js"], cwd=CACHE / "cocos-engine", check=True)
