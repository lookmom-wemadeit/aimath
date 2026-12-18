#!/usr/bin/env python3
"""Fetch the release films pinned in v2/share_films.json into clips/."""

from concurrent.futures import ThreadPoolExecutor
from http.client import HTTPException
import json
import os
from pathlib import Path
import re
from tempfile import NamedTemporaryFile
from urllib.parse import urlsplit
from urllib.request import HTTPRedirectHandler, ProxyHandler, build_opener

from clip_format import HD, UHD, validate_clip


ROOT = Path(__file__).resolve().parents[1]
MANIFEST = ROOT / 'v2' / 'share_films.json'
CLIPS = ROOT / 'clips'
BASE = 'https://github.com/lookmom-wemadeit/aimath/releases/download'
LIMIT = 25 << 20
SLUG = r'[a-z0-9]+(?:[-_][a-z0-9]+)*'


def unique_object(pairs):
    obj = dict(pairs)
    if len(obj) != len(pairs):
        raise ValueError('duplicate manifest key')
    return obj


def release_files():
    if MANIFEST.parent.is_symlink() or MANIFEST.is_symlink() or CLIPS.is_symlink():
        raise ValueError('expected local manifest and clips directory, not symlinks')
    releases = json.loads(MANIFEST.read_text(encoding='utf-8'), object_pairs_hook=unique_object)
    if not isinstance(releases, dict) or not releases:
        raise ValueError('expected a nonempty release manifest')
    seen = set()
    for tag, files in releases.items():
        if not re.fullmatch(SLUG, tag) or not isinstance(files, dict) or not files:
            raise ValueError('invalid release tag or file list')
        for name, digest in files.items():
            if not re.fullmatch(SLUG + r'-(dark|light)(-1080p)?\.mp4', name):
                raise ValueError('invalid film filename')
            if name in seen:
                raise ValueError(f'duplicate film: {name}')
            seen.add(name)
            if not isinstance(digest, str) or not re.fullmatch(r'[0-9a-f]{64}', digest):
                raise ValueError(f'invalid SHA-256 for {name}')
            yield tag, name, digest


def films():
    for tag, name, digest in release_files():
        path = CLIPS / name
        size = HD if name.endswith('-1080p.mp4') else UHD
        if path.is_symlink() or path.exists():
            if validate_clip(path, size) != digest:
                raise ValueError(f'refusing to replace {name}: SHA-256 mismatch')
        else:
            yield tag, path, size, digest


class ReleaseRedirect(HTTPRedirectHandler):
    def redirect_request(self, req, fp, code, msg, headers, newurl):
        url = urlsplit(newurl)
        if url.scheme != 'https' or not re.fullmatch(r'github\.com|[a-z0-9-]+\.githubusercontent\.com', url.netloc):
            raise ValueError('unexpected release redirect')
        return super().redirect_request(req, fp, code, msg, headers, newurl)


def fetch(job):
    tag, path, size, digest = job
    opener = build_opener(ProxyHandler({}), ReleaseRedirect())
    with NamedTemporaryFile(dir=CLIPS) as tmp:
        try:
            with opener.open(f'{BASE}/{tag}/{path.name}', timeout=60) as response:
                length = response.headers.get('Content-Length')
                remaining = LIMIT if length is None else int(length)
                if response.status != 200 or not 0 < remaining <= LIMIT:
                    raise ValueError('invalid release response')
                while remaining:
                    block = response.read(min(remaining, 256 << 10))
                    if not block:
                        if length is not None:
                            raise ValueError('truncated release asset')
                        break
                    tmp.write(block)
                    remaining -= len(block)
                if length is None and not remaining:
                    raise ValueError('cannot establish asset size within limit')
        except (OSError, HTTPException, ValueError) as error:
            # Redirect errors can contain signed asset URLs.
            raise ValueError(f'{path.name}: download failed ({type(error).__name__})') from None
        tmp.flush()
        if validate_clip(tmp.name, size) != digest:
            raise ValueError(f'{path.name}: downloaded SHA-256 mismatch')
        os.link(tmp.name, path)


def main():
    pending = list(films())
    CLIPS.mkdir(exist_ok=True)
    with ThreadPoolExecutor(max_workers=4) as pool:
        for _ in pool.map(fetch, pending):
            pass
    print(f'Downloaded {len(pending)} films. All pinned films verified.')


if __name__ == '__main__':
    try:
        main()
    except (ValueError, OSError) as error:
        raise SystemExit(f'fetch_clips: {error}') from None
