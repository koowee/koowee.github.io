#!/usr/bin/env python3
"""Checks the Lataamo price supplement (public/lataamo/hintalisa.json) against the operators' own pages."""
import argparse, html, json, re, sys, urllib.request

def page_text(raw: str) -> str:
    raw = re.sub(r"(?is)<(script|style)\b.*?</\1>", " ", raw)
    return re.sub(r"\s+", " ", html.unescape(re.sub(r"<[^>]+>", " ", raw))).strip()

def fetch(url: str) -> str:
    req = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0 (Lataamo price check)"})
    with urllib.request.urlopen(req, timeout=30) as r:
        return r.read().decode("utf-8", "replace")

def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--dump", metavar="URL")
    a = ap.parse_args()
    if a.dump:
        print(page_text(fetch(a.dump)))

if __name__ == "__main__":
    sys.exit(main())
