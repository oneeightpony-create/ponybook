"""Check both languages and local links in the built PonyBook."""
from html.parser import HTMLParser
from pathlib import Path
import re
from urllib.parse import unquote, urljoin, urlsplit

ROOT = Path("site")
BASE = "https://oneeightpony-create.github.io/ponybook/"
DOCS = Path("docs")

class Page(HTMLParser):
    def __init__(self):
        super().__init__()
        self.lang = None
        self.links = []
    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        if tag == "html":
            self.lang = attrs.get("lang")
        if tag == "a" and attrs.get("href"):
            self.links.append(attrs["href"])
        if tag == "img" and attrs.get("src"):
            self.links.append(attrs["src"])

def read_page(path):
    parser = Page()
    parser.feed(path.read_text(encoding="utf-8"))
    return parser

errors = []
checked = 0
nav = Path("mkdocs.yml").read_text(encoding="utf-8").split("\nnav:\n", 1)[1].split("\nplugins:\n", 1)[0]
nav_entries = re.findall(r"^\s*-\s+[^:\n]+:\s+([\w/-]+\.md)\s*$", nav, re.MULTILINE)
if not nav_entries:
    raise SystemExit("No navigation entries detected in mkdocs.yml")
for entry in nav_entries:
    original = DOCS / entry
    english = original.with_name(original.stem + ".en.md")
    if not english.exists():
        errors.append(f"Missing EN file: {english}")
        continue
    rel = original.relative_to(DOCS)
    page_name = rel.with_suffix("") / "index.html" if rel.name != "index.md" else rel.with_suffix(".html")
    for lang in ("de", "en"):
        path = ROOT / (page_name if lang == "de" else Path("en") / page_name)
        if not path.is_file():
            errors.append(f"Missing {lang} built page: {path}")
            continue
        page = read_page(path)
        if page.lang != lang:
            errors.append(f"Unexpected language on {path}: {page.lang}")
        page_url = BASE + path.relative_to(ROOT).parent.as_posix().strip(".") + "/"
        if path.parent == ROOT:
            page_url = BASE
        for link in page.links:
            target = urlsplit(urljoin(page_url, link))
            if target.hostname != "oneeightpony-create.github.io":
                continue
            if not target.path.startswith("/ponybook/"):
                errors.append(f"Internal link outside project: {path}: {link}")
                continue
            dest = ROOT / unquote(target.path.removeprefix("/ponybook/"))
            if dest.is_dir():
                dest = dest / "index.html"
            if not dest.is_file():
                errors.append(f"Broken link in {path}: {link} -> {dest}")
            checked += 1
if errors:
    raise SystemExit("\n".join(errors))
print(f"Verified DE/EN generated pages and {checked} local links")
