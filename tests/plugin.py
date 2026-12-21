"""Build the upload ZIP and smoke-test the plugin in an isolated Claude profile."""
import argparse
import io
import json
import os
from pathlib import Path
import subprocess
import tempfile
import zipfile

ROOT = Path(__file__).resolve().parents[1]
ARCHIVE = ROOT / "dist/mindwork.zip"
MANIFEST = Path(".claude-plugin/plugin.json")
MARKET = Path(".claude-plugin/marketplace.json")
SKILLS = ("mindwork-review", "talk")
FILES = [MANIFEST] + [Path("skills") / name / "SKILL.md" for name in SKILLS]


def pack():
    # Explicit file list keeps local files, test output and journals out of the ZIP.
    data = io.BytesIO()
    with zipfile.ZipFile(data, "w") as archive:
        for path in FILES:
            item = zipfile.ZipInfo(path.as_posix(), date_time=(2026, 12, 21, 0, 0, 0))
            item.create_system = 3
            item.external_attr = 0o100644 << 16
            archive.writestr(item, (ROOT / path).read_bytes())
    return data.getvalue()


def smoke_test(directory):
    config = directory / "config"
    config.mkdir()
    env = dict(os.environ, HOME=str(directory), CLAUDE_CONFIG_DIR=str(config),
               CLAUDE_CODE_DISABLE_NONESSENTIAL_TRAFFIC="1", NO_COLOR="1")

    def plugin(*args):
        return subprocess.run(["claude", "plugin", *args], cwd=directory, env=env,
                              check=True, stdout=subprocess.PIPE, text=True).stdout

    candidate = directory / "upload"
    with zipfile.ZipFile(ARCHIVE) as archive:
        archive.extractall(candidate)
    plugin("validate", "--strict", candidate / MANIFEST)
    plugin("validate", "--strict", ROOT / MARKET)
    plugin("marketplace", "add", ROOT)
    plugin("install", "mindwork@mindwork")
    details = plugin("details", "mindwork")
    inventory = next(line for line in details.splitlines() if "Skills (" in line)
    for name in SKILLS:
        if name not in inventory:
            raise SystemExit(f"Missing skill {name}")
    print(details)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--build", action="store_true", help="Refresh dist/mindwork.zip")
    args = parser.parse_args()
    manifest = json.loads((ROOT / MANIFEST).read_text())
    market = json.loads((ROOT / MARKET).read_text())
    if market["plugins"][0] != dict(manifest, source="./", category="productivity"):
        raise SystemExit("Plugin and marketplace disagree")
    if manifest["version"] != market["metadata"]["version"]:
        raise SystemExit("Version mismatch")
    data = pack()
    if args.build:
        ARCHIVE.parent.mkdir(exist_ok=True)
        ARCHIVE.write_bytes(data)
    if ARCHIVE.read_bytes() != data:
        raise SystemExit("Stale plugin ZIP. Run python3 tests/plugin.py --build")
    with tempfile.TemporaryDirectory() as tmp:
        smoke_test(Path(tmp))
    print("Upload archive, strict manifests and isolated marketplace install passed.")


if __name__ == "__main__":
    main()
