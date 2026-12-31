#!/usr/bin/env python3
"""Unit tests for scripts/check_app_store_links.py."""

from __future__ import annotations

import os
import sys
import tempfile
import unittest

sys.path.insert(0, os.path.dirname(__file__))
import check_app_store_links as check  # noqa: E402


GOOD = (
    "https://apps.apple.com/app/apple-store/id6758587026"
    "?pt=128504759&ct=en-home-hero&mt=8"
)


class CheckAppStoreLinksTest(unittest.TestCase):
    def test_good_url_passes(self):
        self.assertEqual(check.inspect_url(GOOD), [])

    def test_missing_pt_fails(self):
        url = "https://apps.apple.com/app/apple-store/id6758587026?ct=en-home-hero&mt=8"
        problems = check.inspect_url(url)
        self.assertTrue(any("pt must be" in p for p in problems))

    def test_duplicate_pt_fails(self):
        url = GOOD + "&pt=128504759"
        problems = check.inspect_url(url)
        self.assertTrue(any("pt must be" in p for p in problems))

    def test_scan_fails_without_pt(self):
        with tempfile.TemporaryDirectory() as root:
            with open(os.path.join(root, "index.html"), "w", encoding="utf-8") as fh:
                fh.write(
                    '<a href="https://apps.apple.com/app/apple-store/'
                    'id6758587026?ct=en-home-hero&amp;mt=8">Download</a>'
                )
            count, failures = check.scan(root)
            self.assertEqual(count, 1)
            self.assertEqual(len(failures), 1)

    def test_scan_reads_json_ld_escaped_urls(self):
        with tempfile.TemporaryDirectory() as root:
            with open(os.path.join(root, "index.html"), "w", encoding="utf-8") as fh:
                fh.write(
                    '{"downloadUrl":"https:\\/\\/apps.apple.com\\/app\\/apple-store'
                    '\\/id6758587026?pt=128504759&ct=en-home-jsonld&mt=8"}'
                )
            count, failures = check.scan(root)
            self.assertEqual(count, 1)
            self.assertEqual(failures, [])

    def test_scan_skips_sitemaps(self):
        with tempfile.TemporaryDirectory() as root:
            with open(os.path.join(root, "sitemap.xml"), "w", encoding="utf-8") as fh:
                fh.write(
                    "<loc>https://apps.apple.com/app/luen/id6758587026</loc>"
                )
            with open(os.path.join(root, "index.html"), "w", encoding="utf-8") as fh:
                fh.write(f'<a href="{GOOD}">Download</a>')
            count, failures = check.scan(root)
            self.assertEqual(count, 1)
            self.assertEqual(failures, [])


if __name__ == "__main__":
    unittest.main()
