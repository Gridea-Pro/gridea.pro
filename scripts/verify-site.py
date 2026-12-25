#!/usr/bin/env python3
"""Read-only structural checks for the generated static site; no network or extra dependencies."""
from __future__ import annotations

import argparse
import json
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import unquote, urljoin, urlsplit
from xml.etree import ElementTree

ORIGIN = "https://gridea.pro"
NS = {"s": "http://www.sitemaps.org/schemas/sitemap/0.9"}


class Page(HTMLParser):
    def __init__(self, source: str) -> None:
        super().__init__(convert_charrefs=True)
        self.ids: set[str] = set()
        self.links: list[str] = []
        self.release_assets: list[tuple[str, str]] = []
        self.canonical: list[str] = []
        self.alternates: dict[str, str] = {}
        self.lang = ""
        self.description = ""
        self.noindex = False
        self.headings = 0
        self.title = ""
        self._title = False
        self._ld: list[str] | None = None
        self.jsonld: list[str] = []
        self.feed(source)

    def handle_starttag(self, tag: str, attrs: list[tuple[str, str | None]]) -> None:
        a = dict(attrs)
        if a.get("id"):
            self.ids.add(a["id"])
        if tag == "html":
            self.lang = a.get("lang") or ""
        elif tag == "h1":
            self.headings += 1
        elif tag == "title":
            self._title = True
        elif tag == "a" and a.get("href"):
            self.links.append(a["href"])
            destination = urlsplit(a["href"])
            if destination.netloc == "github.com" and destination.path.startswith("/Gridea-Pro/gridea-pro/releases/download/"):
                self.release_assets.append((a["href"], a.get("aria-label") or ""))
        elif tag == "meta" and a.get("name") == "description":
            self.description = a.get("content") or ""
        elif tag == "meta" and (a.get("name") or "").lower() == "robots":
            self.noindex = "noindex" in (a.get("content") or "").lower().replace(" ", "").split(",")
        elif tag == "link":
            rel = (a.get("rel") or "").split()
            if "canonical" in rel:
                self.canonical.append(a.get("href") or "")
            if "alternate" in rel and a.get("hreflang"):
                self.alternates[a["hreflang"]] = a.get("href") or ""
        elif tag == "script" and a.get("type") == "application/ld+json":
            self._ld = []

    def handle_data(self, data: str) -> None:
        if self._title:
            self.title += data
        if self._ld is not None:
            self._ld.append(data)

    def handle_endtag(self, tag: str) -> None:
        if tag == "title":
            self._title = False
        elif tag == "script" and self._ld is not None:
            self.jsonld.append("".join(self._ld))
            self._ld = None


def sitemap_urls(root: Path) -> set[str]:
    index = ElementTree.parse(root / "sitemap-index.xml")
    urls: set[str] = set()
    for loc in index.findall(".//s:sitemap/s:loc", NS):
        target = urlsplit(loc.text or "")
        path = root / target.path.lstrip("/")
        if target.netloc != urlsplit(ORIGIN).netloc or not path.resolve().is_relative_to(root):
            raise ValueError(f"Invalid sitemap location: {loc.text}")
        for page in ElementTree.parse(path).findall(".//s:url/s:loc", NS):
            if not page.text or page.text in urls:
                raise ValueError("Missing or duplicate sitemap URL")
            urls.add(page.text)
    return urls


def verify(root: Path) -> list[str]:
    root = root.resolve()
    errors: list[str] = []
    pages: dict[str, Page] = {}
    for path in sorted(root.rglob("index.html")):
        url = "/" + path.relative_to(root).as_posix().removesuffix("index.html")
        pages[url] = Page(path.read_text(encoding="utf-8"))
    if not pages:
        return ["No built pages found"]
    for url in ("/", "/docs/", "/download/", "/themes/", "/changelog/", "/about/", "/en/", "/en/about/"):
        if url not in pages:
            errors.append(f"Missing core route: {url}")
    urls = set(pages)
    for path, page in pages.items():
        expected = ORIGIN + path
        if page.canonical != [expected]:
            errors.append(f"{path}: canonical must be {expected}")
        if not page.title.strip() or not page.description.strip() or page.headings != 1:
            errors.append(f"{path}: title, description, or single H1 missing")
        expected_lang = "en" if path.startswith("/en/") else "zh-cn"
        allowed_langs = {"en", "en-us", "en-gb"} if expected_lang == "en" else {"zh-cn"}
        if page.lang.lower() not in allowed_langs:
            errors.append(f"{path}: incorrect lang {page.lang!r}")
        if not page.jsonld:
            errors.append(f"{path}: JSON-LD missing")
        for blob in page.jsonld:
            try:
                json.loads(blob)
            except json.JSONDecodeError as exc:
                errors.append(f"{path}: invalid JSON-LD: {exc}")
        for href in page.links:
            target = urlsplit(urljoin(expected, href))
            if target.netloc != urlsplit(ORIGIN).netloc or target.scheme not in ("http", "https"):
                continue
            route = unquote(target.path)
            if route not in urls and route + "/" in urls:
                route += "/"
            if route in pages:
                if target.fragment and unquote(target.fragment) not in pages[route].ids:
                    errors.append(f"{path}: missing anchor {href}")
            elif route.endswith("/") or not (root / route.lstrip("/")).resolve().is_relative_to(root) or not (root / route.lstrip("/")).is_file():
                errors.append(f"{path}: missing internal target {href}")
        if page.alternates:
            for lang, address in page.alternates.items():
                target = urlsplit(address)
                if target.netloc != urlsplit(ORIGIN).netloc or target.path not in pages:
                    errors.append(f"{path}: missing hreflang target {address}")
                elif lang != "x-default":
                    peer = pages[target.path]
                    if expected not in peer.alternates.values():
                        errors.append(f"{path}: nonreciprocal hreflang {address}")
                    if peer.lang.lower().split("-")[0] != lang.lower().split("-")[0]:
                        errors.append(f"{path}: hreflang language mismatch {address}")
                    if page.noindex or peer.noindex:
                        errors.append(f"{path}: hreflang points to noindex page {address}")
    if download := pages.get("/download/"):
        platforms = {"download-macos", "download-windows", "download-linux"}
        if not platforms <= download.ids or not {f"#{name}" for name in platforms} <= set(download.links):
            errors.append("/download/: missing explicit static platform choices")
        labels = [label for _, label in download.release_assets]
        if not labels or any(not label.strip() for label in labels) or len(set(labels)) != len(labels):
            errors.append("/download/: release assets need distinct accessible download names")
    try:
        actual = sitemap_urls(root)
        expected = {ORIGIN + path for path, page in pages.items() if not page.noindex}
        if actual != expected:
            errors.append(f"Sitemap differs: missing={sorted(expected-actual)}, extra={sorted(actual-expected)}")
    except (OSError, ValueError, ElementTree.ParseError) as exc:
        errors.append(f"Sitemap invalid: {exc}")
    for file in ("404.html", "llms.txt", "pagefind/pagefind.js", "pagefind/pagefind-entry.json"):
        if not (root / file).is_file() or not (root / file).stat().st_size:
            errors.append(f"{file}: missing or empty")
    print(f"Checked {len(pages)} public routes, internal links, metadata, alternates, sitemap and search artifacts.")
    return errors


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--root", type=Path, default=Path(".vercel/output/static"))
    args = parser.parse_args()
    errors = verify(args.root)
    for error in errors:
        print(error)
    print(f"{len(errors)} errors." if errors else "Website checks passed.")
    return int(bool(errors))


if __name__ == "__main__":
    raise SystemExit(main())
