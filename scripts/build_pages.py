"""Empaqueta el juego estático y valida las rutas que se servirán en Pages."""
from pathlib import Path
import re
import shutil

ROOT = Path(__file__).resolve().parents[1]
OUTPUT = ROOT / "_site"
CHAPTERS = ("capitulo1", "capitulo2")
# Rutas locales literales en HTML, CSS y plantillas de los capítulos.
RESOURCE = re.compile(r"""['"`(]((?:\.\./compartido/|assets/|vendor/)?[\w.-]+\.(?:js|css|webp|svg|woff2|png))['"`)?]""")


def validate():
    referenced = set()
    for chapter in CHAPTERS:
        folder = ROOT / chapter
        if not (folder / "index.html").is_file():
            raise SystemExit(f"Falta {chapter}/index.html")
        for source in folder.iterdir():
            if source.suffix not in {".js", ".css", ".html"}:
                continue
            for name in RESOURCE.findall(source.read_text(encoding="utf-8")):
                path = (folder / name).resolve()
                if not path.is_file() or not path.stat().st_size:
                    raise SystemExit(f"{chapter}/{source.name} necesita {name}")
                referenced.add(path)
    return referenced


def build():
    files = validate()
    files.add(ROOT / "index.html")
    for chapter in CHAPTERS:
        folder = ROOT / chapter
        files.add(folder / "index.html")
        files.update((folder / "vendor").glob("*LICENSE.txt"))

    if OUTPUT.exists():
        shutil.rmtree(OUTPUT)
    OUTPUT.mkdir()
    (OUTPUT / ".nojekyll").touch()
    for source in files:
        dest = OUTPUT / source.relative_to(ROOT)
        dest.parent.mkdir(parents=True, exist_ok=True)
        shutil.copyfile(source, dest)
    size = sum(path.stat().st_size for path in files)
    print(f"GitHub Pages · {len(files)} archivos · {size / 1e6:.2f} MB · {OUTPUT}")


if __name__ == "__main__":
    build()
