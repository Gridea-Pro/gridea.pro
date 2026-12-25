"""Synthetic negative tests for the generated-site verification gate."""
import runpy
import tempfile
import unittest
from pathlib import Path

verify = runpy.run_path(str(Path(__file__).resolve().parents[1] / "scripts" / "verify-site.py"))["verify"]
ROUTES = ("/", "/docs/", "/download/", "/themes/", "/changelog/", "/about/", "/en/", "/en/about/")


class SiteGateTest(unittest.TestCase):
    def setUp(self):
        self.temp = tempfile.TemporaryDirectory()
        self.addCleanup(self.temp.cleanup)
        self.root = Path(self.temp.name)
        for route in ROUTES:
            file = self.root / route.lstrip("/") / "index.html"
            file.parent.mkdir(parents=True, exist_ok=True)
            lang = "en" if route.startswith("/en/") else "zh-CN"
            file.write_text(
                f'<html lang="{lang}"><head><title>Test</title><meta name="description" content="Demo">'
                f'<link rel="canonical" href="https://gridea.pro{route}">'
                '<script type="application/ld+json">{"@type":"WebPage"}</script></head>'
                '<body><h1 id="heading">Demo</h1><main><a href="/docs/#heading">Docs</a></main></body></html>',
                encoding="utf-8",
            )
        download = self.root / "download/index.html"
        choices = "".join(f'<a href="#download-{os}">{os}</a><section id="download-{os}">'
                          f'<a href="https://github.com/Gridea-Pro/gridea-pro/releases/download/v1/example-{os}" aria-label="Download {os}">Download</a></section>'
                          for os in ("macos", "windows", "linux"))
        download.write_text(download.read_text().replace("</main>", choices + "</main>"), encoding="utf-8")
        ns = "http://www.sitemaps.org/schemas/sitemap/0.9"
        (self.root / "sitemap-index.xml").write_text(
            f'<sitemapindex xmlns="{ns}"><sitemap><loc>https://gridea.pro/sitemap-0.xml</loc></sitemap></sitemapindex>'
        )
        (self.root / "sitemap-0.xml").write_text(
            f'<urlset xmlns="{ns}">' + "".join(f'<url><loc>https://gridea.pro{r}</loc></url>' for r in ROUTES) + "</urlset>"
        )
        (self.root / "pagefind").mkdir()
        for file in ("404.html", "llms.txt", "pagefind/pagefind.js", "pagefind/pagefind-entry.json"):
            (self.root / file).write_text("fixture")

    def update(self, file, old, new):
        path = self.root / file
        path.write_text(path.read_text().replace(old, new))

    def test_valid(self):
        self.assertEqual(verify(self.root), [])

    def test_canonical(self):
        self.update("docs/index.html", "https://gridea.pro/docs/", "https://wrong.example/docs/")
        self.assertTrue(any("canonical must be" in e for e in verify(self.root)))

    def test_anchor(self):
        self.update("docs/index.html", "#heading", "#bogus")
        self.assertTrue(any("missing anchor" in e for e in verify(self.root)))

    def test_language(self):
        self.update("en/index.html", 'lang="en"', 'lang="zh-CN"')
        self.assertTrue(any("incorrect lang" in e for e in verify(self.root)))

    def test_structured_data(self):
        self.update("docs/index.html", '{"@type":"WebPage"}', '{broken')
        self.assertTrue(any("invalid JSON-LD" in e for e in verify(self.root)))

    def test_sitemap(self):
        self.update("sitemap-0.xml", "<url><loc>https://gridea.pro/docs/</loc></url>", "")
        self.assertTrue(any("Sitemap differs" in e for e in verify(self.root)))

    def test_download_choices(self):
        self.update("download/index.html", 'href="#download-macos"', 'href="#heading"')
        self.assertTrue(any("missing explicit static platform choices" in e for e in verify(self.root)))

    def test_download_asset_labels(self):
        self.update("download/index.html", 'aria-label="Download macos"', 'aria-label="Download windows"')
        self.assertTrue(any("distinct accessible download names" in e for e in verify(self.root)))

    def test_search(self):
        (self.root / "pagefind/pagefind.js").unlink()
        self.assertTrue(any("pagefind/pagefind.js" in e for e in verify(self.root)))


if __name__ == "__main__":
    unittest.main()
