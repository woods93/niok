#!/usr/bin/env python3
"""Make a QR code (SVG for print, PNG for screens) for every promo in src/_data/promos.json.

Each code points at the short link  <SITE>/go/<code>/  which forwards to the shop page.
Usage:   pip install segno   then   python3 scripts/qr.py [https://theniok.com] [source-tag]
Output:  src/assets/qr/<CODE>.svg and <CODE>.png  (published at /assets/qr/ after the next deploy)
"""
import json, os, sys
import segno

site = (sys.argv[1] if len(sys.argv) > 1 else "https://theniok.com").rstrip("/")
src = sys.argv[2] if len(sys.argv) > 2 else ""
here = os.path.dirname(os.path.abspath(__file__))
root = os.path.dirname(here)
out = os.path.join(root, "src", "assets", "qr")
os.makedirs(out, exist_ok=True)
with open(os.path.join(root, "src", "_data", "promos.json"), encoding="utf-8") as fh:
    promos = json.load(fh)
for code in promos:
    url = "%s/go/%s/%s" % (site, code.lower(), ("?src=" + src) if src else "")
    q = segno.make(url, error="m")
    name = code + (("-" + src) if src else "")
    q.save(os.path.join(out, name + ".svg"), scale=10, border=4, dark="#000000", light="#ffffff",
           xmldecl=False, svgns=True, title="QR code for " + code)
    q.save(os.path.join(out, name + ".png"), scale=12, border=4)
    print("%-12s v%s  %s" % (code, q.version, url))
