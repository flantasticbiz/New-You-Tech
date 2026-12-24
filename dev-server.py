#!/usr/bin/env python3
"""Local server for the You-Tech Africa website.

Serves the site/ folder and applies the same page rewrites as site/_redirects,
so http://localhost:3000/about/ shows site/pages/about/index.html exactly as
Netlify does. No dependencies beyond the Python standard library.

Usage:  python3 dev-server.py [port]     (default port 3000)
"""
import functools
import http.server
import os
import sys

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'site')
PAGES = {'/': 'home', '/about': 'about', '/services': 'services',
         '/projects': 'projects', '/contact': 'contact'}


class Handler(http.server.SimpleHTTPRequestHandler):
    def translate_path(self, path):
        clean = path.split('?')[0].split('#')[0].rstrip('/') or '/'
        if clean in PAGES:
            return os.path.join(ROOT, 'pages', PAGES[clean], 'index.html')
        return super().translate_path(path)

    def end_headers(self):
        # Never cache locally, so an edited stylesheet or script shows on the next reload.
        # (On Netlify, site/_headers sets the real cache rules.)
        self.send_header('Cache-Control', 'no-store')
        super().end_headers()

    def log_message(self, fmt, *args):
        sys.stdout.write("%s %s\n" % (self.command, self.path))


if __name__ == '__main__':
    port = int(sys.argv[1]) if len(sys.argv) > 1 else 3000
    print(f"Serving {ROOT} at http://localhost:{port}/  (Ctrl+C to stop)")
    http.server.ThreadingHTTPServer(('', port), functools.partial(Handler, directory=ROOT)).serve_forever()
