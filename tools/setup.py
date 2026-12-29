"""Restore the pinned contest project and fetch the WebGL engine."""
from hashlib import sha256
from pathlib import Path
from tempfile import TemporaryDirectory
import shutil
import subprocess

ROOT = Path(__file__).resolve().parents[1]
CACHE = ROOT / ".upstream"
PROJECT_REVISION = "8cba60886f0edaaf30045d45b4281ea799ea3d07"
BACKUP_SHA256 = "98f5808e9dd0b9e500acb5b6b8a608a15c8b802e90fc28a5564f5382cfc5bec2"


def project_source(temp):
    bundle = CACHE / "xkswz.bundle"
    if not bundle.exists():
        if not (ROOT / ".git").exists():
            return None
        refs = subprocess.check_output(
            ["git", "for-each-ref", "--format=%(refname)",
             "refs/remotes/origin/upstream/xkswz", "refs/heads/upstream/xkswz"],
            cwd=ROOT, text=True,
        ).splitlines()
        if not refs:
            return None
        bundle = Path(temp) / "xkswz.bundle"
        with bundle.open("wb") as out:
            parts = subprocess.check_output(
                ["git", "ls-tree", "--name-only", refs[0], "backup/"], cwd=ROOT, text=True,
            ).splitlines()
            for name in parts:
                part = f"{refs[0]}:{name}"
                subprocess.run(["git", "cat-file", "blob", part], cwd=ROOT, stdout=out, check=True)
    digest = sha256()
    with bundle.open("rb") as stream:
        for block in iter(lambda: stream.read(1024 * 1024), b""):
            digest.update(block)
    if digest.hexdigest() != BACKUP_SHA256:
        raise SystemExit("原工程备份校验失败，请核对备份文件或分支。")
    print("从本地 Git 备份恢复原工程")
    return bundle


def checkout(name, url, revision):
    target = CACHE / name
    if not target.exists():
        with TemporaryDirectory(dir=CACHE) as temp:
            repo = Path(temp) / name
            bundle = project_source(temp) if name == "xkswz" else None
            subprocess.run(["git", "init", "-q", repo], check=True)
            if bundle:
                subprocess.run(["git", "fetch", bundle, "master"], cwd=repo, check=True)
            else:
                subprocess.run(["git", "fetch", "--depth=1", url, revision], cwd=repo, check=True)
            subprocess.run(["git", "checkout", "-q", "--detach", revision], cwd=repo, check=True)
            repo.rename(target)
    current = subprocess.check_output(["git", "rev-parse", "HEAD"], cwd=target, text=True)
    if current.strip() != revision:
        raise SystemExit(f"{target} 不是指定版本，请先备份并移走该目录。")
    print(f"{name}: {revision}")


for command in ("git", "node", "ffmpeg"):
    if not shutil.which(command):
        raise SystemExit(f"请先安装 {command}")
CACHE.mkdir(exist_ok=True)
checkout("xkswz", "https://gitcode.com/cocos_projects/xkswz.git", PROJECT_REVISION)
checkout("cocos-engine", "https://github.com/cocos/cocos-engine.git",
         "7087c23f72a26709a2431d709a16c2275dec237f")
subprocess.run(["node", "scripts/build-debug-infos.js"], cwd=CACHE / "cocos-engine", check=True)
