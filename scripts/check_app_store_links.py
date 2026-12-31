#!/usr/bin/env python3
"""Fail if any apps.apple.com URL in a Hugo build lacks pt=128504759.

Sitemaps are excluded. The Safari smart banner meta tag is not an
apps.apple.com URL and is left unchecked.
"""

from __future__ import annotations

import argparse
import html
import os
import re
import sys
from urllib.parse import parse_qs, urlparse

PROVIDER_TOKEN = "128504759"
MEDIA_TYPE = "8"
URL_RE = re.compile(
    r"https?://(?:[a-z0-9-]+\.)*apps\.apple\.com/[^\s\"'<>\\]*",
    re.IGNORECASE,
)
SKIP_SUFFIXES = {".png", ".jpg", ".jpeg", ".webp", ".gif", ".woff", ".woff2", ".ico"}


def is_sitemap(rel_path: str) -> bool:
    name = os.path.basename(rel_path).lower()
    return name == "sitemap.xml" or name.endswith("-sitemap.xml")


def decode_text(raw: str) -> str:
    text = html.unescape(raw)
    text = text.replace("\\/", "/")
    text = text.replace("\\u0026", "&")
    return text


def inspect_url(url: str) -> list[str]:
    parsed = urlparse(url)
    query = parse_qs(parsed.query, keep_blank_values=True)
    problems = []

    pts = query.get("pt", [])
    cts = query.get("ct", [])
    mts = query.get("mt", [])

    if pts != [PROVIDER_TOKEN]:
        problems.append(f"pt must be {PROVIDER_TOKEN} exactly once, got {pts!r}")
    if len(cts) != 1 or not cts[0]:
        problems.append(f"ct must be present exactly once, got {cts!r}")
    if mts != [MEDIA_TYPE]:
        problems.append(f"mt must be {MEDIA_TYPE} exactly once, got {mts!r}")
    return problems


def scan(root: str) -> tuple[int, list[str]]:
    failures: list[str] = []
    count = 0

    for dirpath, _, filenames in os.walk(root):
        for filename in filenames:
            path = os.path.join(dirpath, filename)
            rel = os.path.relpath(path, root)
            if is_sitemap(rel):
                continue
            if os.path.splitext(filename)[1].lower() in SKIP_SUFFIXES:
                continue
            try:
                with open(path, encoding="utf-8") as fh:
                    raw = fh.read()
            except (UnicodeDecodeError, OSError):
                continue

            text = decode_text(raw)
            for match in URL_RE.finditer(text):
                url = match.group(0).rstrip(").,;]")
                count += 1
                problems = inspect_url(url)
                if problems:
                    failures.append(f"{rel}: {url} ({'; '.join(problems)})")

    return count, failures


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument(
        "root",
        nargs="?",
        default="public",
        help="Built site directory (default: public)",
    )
    args = parser.parse_args()

    if not os.path.isdir(args.root):
        print(f"check_app_store_links: directory not found: {args.root}", file=sys.stderr)
        return 2

    count, failures = scan(args.root)
    if count == 0:
        print("check_app_store_links: no apps.apple.com links found", file=sys.stderr)
        return 1
    if failures:
        print(
            f"check_app_store_links: {len(failures)} of {count} apps.apple.com links "
            f"failed (need pt={PROVIDER_TOKEN}, one ct, mt={MEDIA_TYPE}):",
            file=sys.stderr,
        )
        for failure in failures:
            print(f"  {failure}", file=sys.stderr)
        return 1

    print(
        f"check_app_store_links: {count} apps.apple.com links have "
        f"pt={PROVIDER_TOKEN}, ct, and mt={MEDIA_TYPE} exactly once"
    )
    return 0


if __name__ == "__main__":
    sys.exit(main())
