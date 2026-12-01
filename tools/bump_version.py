"""Stamp a new ?v= on every CSS/JS reference so browsers never mix old and new files.

Run before each commit that changes js/ or css/:  python -I tools/bump_version.py
All files share one version, so a module imported from two places stays one instance.
"""
import os
import re
import subprocess
import sys
import time

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
subprocess.run([sys.executable, '-I', os.path.join(ROOT, 'tools', 'build_catalog.py')], check=True)
VERSION = time.strftime("%Y%m%d%H%M")

TARGETS = {
    "index.html": [r"(css/app\.css)(\?v=\w+)?", r"(js/[a-z]+\.js)(\?v=\w+)?", r"(data/[a-z0-9/]+\.json)(\?v=\w+)?"],
    "sw.js": [r"(const VERSION = ')\w*(?=';)"],
    "tools/review.html": [r"(\.\./css/app\.css)(\?v=\w+)?", r"(\.\./js/render\.js)(\?v=\w+)?"],
}
for name in os.listdir(os.path.join(ROOT, "js")):
    if name.endswith(".js"):
        TARGETS[f"js/{name}"] = [r"""(\./[a-z]+\.js)(\?v=\w+)?(?=['"])"""]

for rel, patterns in TARGETS.items():
    path = os.path.join(ROOT, rel)
    text = open(path, encoding="utf-8").read()
    new = text
    for pat in patterns:
        if rel == "sw.js":
            new = re.sub(pat, lambda m: f"{m.group(1)}{VERSION}", new)
        else:
            new = re.sub(pat, lambda m: f"{m.group(1)}?v={VERSION}", new)
    if new != text:
        open(path, "w", encoding="utf-8", newline="").write(new)
        print("stamped", rel)
print("version", VERSION)
