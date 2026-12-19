"""Package both standalone chapters for GitHub Pages."""
from pathlib import Path
import re
import shutil

ROOT = Path(__file__).resolve().parents[1]
OUTPUT = ROOT / "_site"

if not (ROOT / "dist" / "index.html").is_file():
    raise SystemExit("Falta dist/index.html")

OUTPUT.mkdir(exist_ok=True)
chapter = OUTPUT / "capitulo1"
if chapter.exists():
    shutil.rmtree(chapter)
chapter.mkdir()
sources = [p for p in (ROOT / "dist").iterdir() if p.is_file()]
text = "\n".join(p.read_text() for p in sources if p.suffix in {".js", ".css", ".html"})
# Includes filenames in JS template expressions as well as ordinary asset URLs.
referenced = set(re.findall(r"[A-Za-z0-9_-]+\.(?:png|svg|webp|jpg|jpeg|woff2?)", text))
for source in sources:
    shutil.copy2(source, chapter / source.name)
(chapter / "assets").mkdir()
for asset in (ROOT / "dist" / "assets").iterdir():
    if asset.is_file() and asset.name in referenced:
        shutil.copy2(asset, chapter / "assets" / asset.name)
shutil.copy2(ROOT / "index.html", OUTPUT / "index.html")
(OUTPUT / ".nojekyll").touch()

lonja = OUTPUT / "capitulo2"
if lonja.exists():
    shutil.rmtree(lonja)
shutil.copytree(ROOT / "capitulo2", lonja, ignore=shutil.ignore_patterns(".DS_Store"))
# Keep the second chapter portable so it can also be opened offline in class.
(lonja / "assets").mkdir()
for page in [lonja / "index.html", lonja / "lonja.css"]:
    source = page.read_text()
    for asset in re.findall(r"\.\./dist/assets/([\w.-]+)", source):
        shutil.copy2(ROOT / "dist" / "assets" / asset, lonja / "assets" / asset)
    page.write_text(source.replace("../dist/assets/", "assets/"))
print(f"GitHub Pages: {OUTPUT} (/capitulo1/ y /capitulo2/)")
