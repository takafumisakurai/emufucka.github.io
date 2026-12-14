#!/usr/bin/env python3
"""Check the built bilingual site offline. Run with python3 scripts/check-site.py."""

from collections import Counter, defaultdict
from html.parser import HTMLParser
import json
from pathlib import Path
import re
import sys
from urllib.parse import unquote, urljoin, urlsplit
import xml.etree.ElementTree as ET


ROOT = Path(__file__).resolve().parents[1]
SITE = 'https://www.emufucka.com'
LAUNCH = 'https://assets.adobedtm.com/launch-EN55cd23628bbd44698a353b23d0bac718.min.js'
REFERRAL = SITE + '/javascripts/ai-referral.js'
NS = '{http://www.sitemaps.org/schemas/sitemap/0.9}'


class Page(HTMLParser):
    def __init__(self, source):
        super().__init__()
        self.tags = defaultdict(list)
        self.text = defaultdict(list)
        self.ids = Counter()
        self.links = []  # (URL, is crawlable navigation, line number)
        self.capture = None
        self.feed(source)
        self.close()

    def handle_starttag(self, tag, attrs):
        a = {key: value or '' for key, value in attrs}
        self.tags[tag].append(a)
        if 'id' in a:
            self.ids[a['id']] += 1
        if tag in ('h1', 'title') or (tag == 'script' and a.get('type') == 'application/ld+json'):
            self.capture = tag
            self.text[tag].append('')
        if 'href' in a or (tag == 'link' and 'stylesheet' in a.get('rel', '').lower().split()):
            self.links.append((a.get('href', ''), tag in ('a', 'area'), self.getpos()[0]))
        for key in ('src', 'poster'):
            if key in a or (key == 'src' and tag == 'img' and 'srcset' not in a):
                self.links.append((a.get(key, ''), False, self.getpos()[0]))
        if tag == 'meta' and (a.get('property') == 'og:image' or a.get('name') == 'twitter:image'):
            self.links.append((a.get('content', ''), False, self.getpos()[0]))
        for image in re.findall(r"""url\(\s*['"]?([^'")]+)['"]?\s*\)""", a.get('style', '')):
            self.links.append((image.strip(), False, self.getpos()[0]))

    def handle_endtag(self, tag):
        if tag == self.capture:
            self.capture = None

    def handle_data(self, data):
        if self.capture:
            self.text[self.capture][-1] += data


def schema_errors(path, blocks):
    """Resolve mainEntity references against nodes in the same document."""
    nodes = []
    for block in blocks:
        try:
            payload = json.loads(block)
        except ValueError as exc:
            yield f'invalid JSON-LD: {exc}'
            continue
        for item in payload if isinstance(payload, list) else [payload]:
            graph = item.get('@graph', [item]) if isinstance(item, dict) else None
            if not isinstance(graph, list) or not all(isinstance(n, dict) for n in graph):
                yield 'expected a JSON-LD object or @graph array of objects'
                continue
            nodes.extend(graph)
    if not any(n.get('@type') for n in nodes):
        yield 'missing typed JSON-LD nodes'
    if path not in ('/profile/', '/ja/profile/'):
        return

    def has_type(node, name):
        types = node.get('@type')
        return name in types if isinstance(types, list) else types == name

    profiles = [n for n in nodes if has_type(n, 'ProfilePage')]
    if len(profiles) != 1:
        yield 'expected one ProfilePage node'
        return
    entity = profiles[0].get('mainEntity')
    entity = entity if isinstance(entity, dict) else {'@id': entity}
    ref = entity.get('@id')
    candidates = [entity]
    if isinstance(ref, str) and ref:
        target = urljoin(SITE + path, ref)
        candidates.extend(n for n in nodes if isinstance(n.get('@id'), str)
                          and urljoin(SITE + path, n['@id']) == target)
    if not any(has_type(n, 'Person') and (n.get('name') or n.get('alternateName')) for n in candidates):
        yield 'ProfilePage.mainEntity must identify a named Person'


def page_errors(path, page, paths):
    lang = 'ja' if path.startswith('/ja/') else 'en'
    english = path[3:] if lang == 'ja' else path
    if [t.get('lang') for t in page.tags['html']] != [lang]:
        yield f'expected html lang="{lang}"'
    for key in ('title', 'h1'):
        if len(page.text[key]) != 1 or not page.text[key][0].strip():
            yield f'expected one nonempty <{key}>'
    descriptions = [a.get('content', '').strip() for a in page.tags['meta']
                    if a.get('name', '').lower() == 'description']
    if len(descriptions) != 1 or not descriptions[0]:
        yield 'expected one nonempty meta description'
    for a in page.tags['meta']:
        if a.get('name', '').lower() in ('robots', 'googlebot') and re.search(
                r'\b(?:noindex|none)\b', a.get('content', ''), re.I):
            yield 'sitemap page marked noindex'
    for key, count in page.ids.items():
        if not key or count > 1:
            yield f'invalid id {key!r} ({count} occurrences)'
    canonical, alternates = [], []
    for a in page.tags['link']:
        rel = a.get('rel', '').lower().split()
        if 'canonical' in rel:
            canonical.append(a.get('href'))
        if 'alternate' in rel and 'hreflang' in a:
            alternates.append((a['hreflang'].lower(), a.get('href')))
    if canonical != [SITE + path]:
        yield f'expected one self-canonical, got {canonical}'
    expected = {'en': SITE + english, 'ja': SITE + '/ja' + english, 'x-default': SITE + english}
    if len(alternates) != len(expected) or dict(alternates) != expected:
        yield f'incorrect hreflang set: {alternates}'
    for partner in (english, '/ja' + english):
        if partner not in paths:
            yield f'alternate missing from sitemap: {partner}'

    scripts = [(urljoin(SITE + path, a['src']).split('?')[0], a)
               for a in page.tags['script'] if 'src' in a]
    urls = [url for url, attrs in scripts]
    if urls.count(LAUNCH) != 1 or urls.count(REFERRAL) != 1:
        yield 'expected one ai-referral.js and one production Adobe Launch script'
    else:
        index = urls.index(REFERRAL)
        attrs = scripts[index][1]
        if index >= urls.index(LAUNCH) or 'async' in attrs or 'defer' in attrs or attrs.get('type') == 'module':
            yield 'ai-referral.js must run synchronously before Adobe Launch'
    yield from schema_errors(path, page.text['script'])


def main():
    errors = []
    sitemap = ET.parse(ROOT / 'sitemap.xml').getroot()
    paths = set()
    for entry in sitemap.findall(NS + 'url'):
        loc = entry.findtext(NS + 'loc', '').strip()
        path = urlsplit(loc).path
        if loc != SITE + path or not path.endswith('/') or urljoin(SITE, path) != loc:
            errors.append(f'invalid sitemap URL: {loc!r}')
        elif path in paths:
            errors.append(f'duplicate sitemap URL: {loc}')
        else:
            paths.add(path)
    if '/' not in paths:
        errors.append('missing homepage in sitemap')

    pages = {}
    edges = defaultdict(set)
    for path in sorted(paths):
        file = ROOT / unquote(path).lstrip('/') / 'index.html'
        if not file.resolve().is_relative_to(ROOT) or not file.is_file():
            errors.append(f'{path}: missing index.html')
            continue
        pages[path] = Page(file.read_text(encoding='utf-8'))
        errors.extend(f'{path}: {error}' for error in page_errors(path, pages[path], paths))

    for path, page in pages.items():
        for href, navigation, line in page.links:
            url = urlsplit(urljoin(SITE + path, href.strip()))
            if url.scheme not in ('http', 'https') or url.hostname != urlsplit(SITE).hostname:
                continue
            target = unquote(url.path) or '/'
            file = ROOT / target.lstrip('/')
            if not file.resolve().is_relative_to(ROOT) or not href.strip():
                errors.append(f'{path}:{line}: invalid link {href!r}')
                continue
            if file.is_dir():
                file = file / 'index.html'
            if not file.is_file():
                errors.append(f'{path}:{line}: broken link {href!r}')
                continue
            if file.suffix != '.html':
                continue
            target = '/' + file.relative_to(ROOT).as_posix()
            if file.name == 'index.html':
                target = target.removesuffix('index.html')
            if navigation:
                edges[path].add(target)
            fragment = unquote(url.fragment.split(':~:')[0])
            if fragment:
                destination = pages.get(target) or Page(file.read_text(encoding='utf-8'))
                if fragment not in destination.ids:
                    errors.append(f'{path}:{line}: missing fragment {href!r}')

    # Do not let canonical, hreflang or asset URLs hide pages with no internal links.
    seen, pending = set(), ['/']
    while pending:
        path = pending.pop()
        if path not in seen:
            seen.add(path)
            pending.extend(edges[path] - seen)
    for path in sorted(paths - seen):
        errors.append(f'{path}: unreachable from / via HTML anchors')
    for error in errors:
        print(error, file=sys.stderr)
    print(f'{len(pages)} pages checked, {len(paths & seen)}/{len(paths)} sitemap URLs reachable, '
          f'{len(errors)} errors.')
    return 1 if errors else 0


if __name__ == '__main__':
    sys.exit(main())
