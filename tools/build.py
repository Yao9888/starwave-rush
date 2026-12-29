"""Bundle the game for local file:// playback without any network requests."""
import base64
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
SRC = ROOT / "src"
# Classic scripts share a lexical scope. The bootstrap must run last.
MODULES = (
    "economy concerts simulation dashboard almanac campaign characters "
    "drawing sky venue music controls main"
).split()


def build():
    files = sorted((ROOT / "assets/music").glob("*.mp3"))
    if [p.name[:3] for p in files] != [f"{i:02}-" for i in range(27)]:
        raise ValueError("Expected tracks 00–26 in playback order")
    tracks = [base64.b64encode(p.read_bytes()).decode("ascii") for p in files]
    scripts = ["const tracks = " + json.dumps(tracks) + ";"]
    for name in MODULES:
        source = (SRC / (name + ".js")).read_text(encoding="utf-8")
        scripts.append(f"// src/{name}.js\n{source}")
    page = (SRC / "page.html").read_text(encoding="utf-8")
    css = (SRC / "game.css").read_text(encoding="utf-8")
    for marker in ("<!-- CSS -->", "<!-- GAME -->"):
        if page.count(marker) != 1:
            raise ValueError(f"Missing or duplicate template marker {marker}")
    page = page.replace("<!-- CSS -->", "<style>\n" + css + "</style>")
    page = page.replace("<!-- GAME -->", "<script>\n" + "\n;\n".join(scripts) + "</script>")
    output = ROOT / "Starwave-Rush.html"
    output.write_bytes(page.encode("utf-8"))
    print(f"Built {output.name} ({output.stat().st_size:,} bytes)")


if __name__ == "__main__":
    build()
