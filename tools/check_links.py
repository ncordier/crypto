#!/usr/bin/env python3
import os
import re
import sys
import urllib.parse

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
HTML_EXT = ('.html', '.htm')
SKIP_PREFIXES = ('http://', 'https://', '//', 'mailto:', 'data:', 'javascript:', 'ftp:', '#')
ATTR_RE = re.compile(
    r'(?:src|href)\s*=\s*(?:"([^"]*)"|\'([^\']*)\'|([^\s>]+))',
    re.IGNORECASE,
)


def html_files():
    for dirpath, dirnames, filenames in os.walk(ROOT):
        dirnames[:] = [d for d in dirnames if d not in ('.git', 'node_modules')]
        for name in sorted(filenames):
            if name.lower().endswith(HTML_EXT):
                yield os.path.join(dirpath, name)


def main():
    broken = []
    checked = 0
    pages = 0
    for path in html_files():
        pages += 1
        with open(path, encoding='utf-8', errors='replace') as f:
            content = f.read()
        for match in ATTR_RE.finditer(content):
            raw = next(g for g in match.groups() if g is not None).strip()
            if not raw or raw.lower().startswith(SKIP_PREFIXES):
                continue
            target = urllib.parse.unquote(raw.split('#')[0].split('?')[0])
            if not target:
                continue
            checked += 1
            resolved = os.path.normpath(os.path.join(os.path.dirname(path), target))
            if not os.path.exists(resolved):
                broken.append((os.path.relpath(path, ROOT), raw))

    for page, url in broken:
        print(f'{page}: ressource introuvable: {url}')
    print(f'{pages} pages analysées, {checked} liens/ressources locales vérifiés, {len(broken)} cassé(s).')
    return 1 if broken else 0


if __name__ == '__main__':
    sys.exit(main())
