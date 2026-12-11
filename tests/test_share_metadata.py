import json
import pathlib
import struct
import unittest
from html.parser import HTMLParser

ROOT = pathlib.Path(__file__).resolve().parents[1]
BASE = "https://sillydev2026.github.io/Mw4Camo.io/"

class MetadataParser(HTMLParser):
    def __init__(self):
        super().__init__()
        self.meta = {}
        self.canonical = None
    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        if tag == "meta":
            key = a.get("property") or a.get("name")
            if key:
                self.meta.setdefault(key, []).append(a.get("content"))
        if tag == "link" and a.get("rel") == "canonical":
            self.canonical = a.get("href")

class ShareMetadataTests(unittest.TestCase):
    def test_metadata(self):
        for file, url in [("index.html", BASE), ("universal-camo.html", BASE+"universal-camo.html")]:
            p = MetadataParser()
            p.feed((ROOT / file).read_text(encoding="utf-8"))
            for key in ("description", "og:title", "og:description", "og:url", "og:image", "twitter:card", "twitter:title", "twitter:description", "twitter:image"):
                self.assertEqual(len(p.meta[key]), 1, key)
                self.assertTrue(p.meta[key][0])
            self.assertEqual(p.canonical, url)
            self.assertEqual(p.meta["og:url"], [url])
            self.assertEqual(p.meta["og:image"], [BASE+"assets/social-preview-v1.png"])
            self.assertEqual(p.meta["twitter:image"], p.meta["og:image"])
            self.assertEqual(p.meta["twitter:card"], ["summary_large_image"])
            self.assertEqual(p.meta["og:description"], p.meta["description"])
    def test_preview_png(self):
        import zlib
        data = (ROOT / "assets/social-preview-v1.png").read_bytes()
        self.assertEqual(data[:8], b"\x89PNG\r\n\x1a\n")
        self.assertEqual(struct.unpack(">II", data[16:24]), (1200, 630))
        offset = 8
        payload = bytearray()
        while offset < len(data):
            n = struct.unpack(">I", data[offset:offset+4])[0]
            kind = data[offset+4:offset+8]
            value = data[offset+8:offset+8+n]
            self.assertEqual(zlib.crc32(kind+value), struct.unpack(">I", data[offset+8+n:offset+12+n])[0])
            if kind == b"IDAT":
                payload.extend(value)
            offset += 12+n
        self.assertEqual(len(zlib.decompress(payload)), 1201*630)

if __name__ == "__main__":
    unittest.main()
