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
        self.scripts = []
        self.styles = []
        self.videos = []
    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        if tag == "html":
            self.lang = attrs.get("lang")
        if tag == "a" and attrs.get("href"):
            self.links.append(attrs["href"])
        if tag == "img" and attrs.get("src"):
            self.links.append(attrs["src"])
        if tag == "video":
            self.videos.append(attrs)
            if attrs.get("poster"):
                self.links.append(attrs["poster"])
            if attrs.get("src"):
                self.links.append(attrs["src"])
        if tag == "source" and attrs.get("src"):
            self.links.append(attrs["src"])
        if tag == "script" and attrs.get("src"):
            self.scripts.append(attrs["src"])
        if tag == "link" and attrs.get("href") and attrs.get("rel") == "stylesheet":
            self.styles.append(attrs["href"])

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
        # Check that both generated language editions load the social styling and
        # local anthem player, using the same relative audio resolution as JS.
        expected = ("stylesheets/social.css", "stylesheets/pony-hymne-v5.css", "javascripts/pony-hymne-v5.js")
        custom = []
        for name in expected:
            found = [url for url in page.styles + page.scripts if urlsplit(url).path.endswith(name)]
            if not found:
                errors.append(f"Missing custom asset on {path}: {name}")
            else:
                custom.extend(found)
                if name.endswith(".js"):
                    audio_url = urljoin(urljoin(page_url, found[0]), "../assets/audio/oneeightpony-hymne.mp3")
                    custom.append(audio_url)
        if "https://www.instagram.com/oneeightpony/" not in page.links:
            errors.append(f"Missing Instagram profile link on {path}")
        if entry == "index.md":
            silent = [v for v in page.videos if "pb-hero-ride-video" in v.get("class", "").split()]
            if len(silent) != 1 or any(k not in silent[0] for k in ("muted", "autoplay", "loop", "playsinline", "controls")):
                errors.append(f"Expected silent loop with controls on {path}")
            for ext in ("mp4", "jpg"):
                asset = BASE + ("assets/videos/ponybook-hero-ride-v2.mp4" if ext == "mp4" else "assets/videos/ponybook-hero-ride.jpg")
                if not any(urljoin(page_url, l) == asset for l in page.links):
                    errors.append(f"Missing hero asset on {path}: {ext}")
            expected_social_url = BASE + ("en/" if lang == "en" else "") + "12-community/"
            if not any(urljoin(page_url, link) == expected_social_url for link in page.links):
                errors.append(f"Missing same-language Instagram chapter link on {path}")
        if entry == "12-community/index.md":
            reel = "https://www.instagram.com/oneeightpony/reel/DhOdB9fhgGw/"
            if reel not in page.links:
                errors.append(f"Missing original Instagram reel on {path}")
            if len(page.videos) != 1 or any("autoplay" in v or "controls" not in v for v in page.videos):
                errors.append(f"Expected one opt-in video on {path}")
            for ext in ("mp4", "jpg"):
                asset = BASE + f"assets/videos/oneeightpony-redline-diva-reel.{ext}"
                if not any(urljoin(page_url, l) == asset for l in page.links):
                    errors.append(f"Missing reel asset on {path}: {ext}")
        for link in page.links + custom:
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
