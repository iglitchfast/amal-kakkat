#!/usr/bin/env python3
"""Optional: inline all CSS, JS and images into ONE file -> dist/portfolio.html
Handy for sharing or pasting into a single-file host.   Run:  python3 tools/bundle.py"""
import re, base64, mimetypes, pathlib
root = pathlib.Path(__file__).resolve().parent.parent
html = (root / "index.html").read_text(encoding="utf8")
read = lambda p: (root / p).read_text(encoding="utf8")
def uri(p):
    mime = mimetypes.guess_type(p)[0] or "application/octet-stream"
    return f"data:{mime};base64," + base64.b64encode((root / p).read_bytes()).decode()
html = re.sub(r'<link rel="stylesheet" href="(css/[^"]+)">', lambda m: "<style>" + read(m.group(1)) + "</style>", html)
html = re.sub(r'<script src="((?:js|data)/[^"]+)"></script>', lambda m: "<script>" + read(m.group(1)) + "</script>", html)
html = re.sub(r'(["\'])(assets/[^"\']+)\1', lambda m: m.group(1) + uri(m.group(2)) + m.group(1), html)
out = root / "dist"; out.mkdir(exist_ok=True)
(out / "portfolio.html").write_text(html, encoding="utf8")
print("wrote", out / "portfolio.html", f"({len(html)//1024} KB)")
