#!/usr/bin/env python3
"""Check private illustration reviews against a built site, without publishing them."""
import argparse
import hashlib
import json
import math
from pathlib import Path
import re
import sys


def unique_object(pairs):
    obj = dict(pairs)
    if len(obj) != len(pairs):
        raise ValueError('duplicate JSON field')
    return obj


def load(path):
    with path.open(encoding='utf-8') as source:
        data = json.load(source, object_pairs_hook=unique_object)
    if not isinstance(data, dict) or not isinstance(data.get('plates'), list):
        raise ValueError('expected plates array')
    return data


def number(value):
    return type(value) is int or (type(value) is float and math.isfinite(value))


def catalogue(site):
    data = load(site / 'api' / 'plates.json')
    durations = {}
    for plate in data['plates']:
        key, duration = plate['id'], plate['duration_sec']
        if not re.fullmatch(r'[a-zA-Z0-9_-]+', key) or key in durations:
            raise ValueError('invalid site ID')
        if not number(duration) or duration <= 0:
            raise ValueError('invalid duration')
        durations[key] = duration
    if not durations or data.get('count', len(durations)) != len(durations):
        raise ValueError('invalid site count')
    return durations


def digest(path, image=False):
    if not path.is_file():
        raise ValueError('expected a file')
    with path.open('rb') as source:
        head = source.read(33)
        if image:
            ext = path.suffix.lower()
            png = (ext == '.png' and head.startswith(b'\x89PNG\r\n\x1a\n\0\0\0\rIHDR')
                   and len(head) == 33 and all(int.from_bytes(head[i:i+4], 'big') for i in (16, 20)))
            jpeg = (ext in ('.jpeg', '.jpg') and head.startswith(b'\xff\xd8\xff')
                    and len(head) >= 6 and 0xc0 <= head[3] <= 0xfe and not 0xd0 <= head[3] <= 0xd9
                    and 2 <= int.from_bytes(head[4:6], 'big') <= path.stat().st_size - 4)
            if not (png or jpeg):
                raise ValueError('invalid image header')
        sha = hashlib.sha256(head)
        for block in iter(lambda: source.read(131072), b''):
            sha.update(block)
        return sha.hexdigest()


def proof_digest(name, root, site):
    if not isinstance(name, str) or '\\' in name or ':' in name:
        raise ValueError('expected a local path')
    relative = Path(name)
    if relative.is_absolute() or '..' in relative.parts:
        raise ValueError('expected a relative path')
    path = root / relative
    resolved = path.resolve(strict=True)
    if root not in resolved.parents or site in path.parents or site in resolved.parents:
        raise ValueError('proof outside private directory')
    return digest(resolved, image=True)


def text(value):
    return ' '.join(value.casefold().split()) if isinstance(value, str) else ''


def check(data, root, site, durations, site_hash, strict):
    seen, pictures, verified, lifts = set(), {}, set(), {}
    errors = []
    if data.get('site_sha256') != site_hash:
        errors.append('Missing or stale site hash.')
    for row in data['plates']:
        key = row.get('id') if isinstance(row, dict) else None
        if not isinstance(key, str) or key not in durations:
            errors.append('Unknown or missing plate ID.')
            continue
        if key in seen:
            errors.append(f'{key}: duplicate review.')
        seen.add(key)
        needs_change = False
        for stage in ('before', 'after'):
            review = row.get(stage)
            if not isinstance(review, dict):
                errors.append(f'{key}: missing {stage} review.')
                continue
            reasons = set()
            for axis in ('math', 'art'):
                score = review.get(axis)
                if not number(score) or not 0 <= score <= 12:
                    errors.append(f'{key}: invalid {stage} {axis} score.')
                elif score < 12:
                    if stage == 'before':
                        needs_change = True
                    else:
                        lifts.setdefault(key, set()).add(axis)
                reason = text(review.get('why' + axis.title()))
                if not reason or reason in reasons:
                    errors.append(f'{key}: missing or repeated {stage} {axis} reason.')
                reasons.add(reason)
        change = row.get('change')
        if not isinstance(change, str) or (needs_change and text(change).strip(' .-') in
                ('', 'none', 'unchanged', 'no change', 'no changes', 'n/a', 'todo', 'pending')):
            errors.append(f'{key}: missing change description.')
        cue = row.get('cue')
        if not number(cue) or not 0 <= cue <= durations[key]:
            errors.append(f'{key}: invalid verification cue.')
        for field in ('previous', 'proof'):
            try:
                sha = proof_digest(row.get(field), root, site)
            except (OSError, ValueError, RuntimeError):
                errors.append(f'{key}: missing, unsafe, unreadable or invalid {field} image.')
                continue
            if sha in pictures:
                errors.append(f'{key}: {field} image reused from {pictures[sha]}.')
            else:
                pictures[sha] = f'{key} {field}'
            if row.get(field + '_sha256') != sha:
                errors.append(f'{key}: missing or stale {field} hash.')
            else:
                verified.add(sha)

    for key in durations:
        if key not in seen:
            errors.append(f'{key}: missing review.')
        if key in lifts:
            print(f'{key}: needs another lift ({", ".join(sorted(lifts[key]))}).')
    for error in errors:
        print(error, file=sys.stderr)
    print(f'{len(seen)}/{len(durations)} plates represented; {len(verified)} verified distinct pictures; '
          f'{len(errors)} errors; {len(lifts)} plates below target.')
    return 1 if errors or (strict and lifts) else 0


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('evidence', type=Path, metavar='PATH_TO_PRIVATE_JSON')
    parser.add_argument('--site', type=Path, default=Path('dist'))
    parser.add_argument('--strict', action='store_true', help='Fail on either after score below 12.')
    args = parser.parse_args()
    try:
        site = args.site.resolve(strict=True)
        durations = catalogue(site)
        site_hash = digest(site / 'index.html')
    except (OSError, ValueError, RuntimeError, KeyError, TypeError):
        return 'Cannot read a valid site catalogue and index.'
    try:
        path = args.evidence.resolve(strict=True)
        if site in path.parents or site in args.evidence.absolute().parents or not path.is_file():
            return 'Expected private evidence outside the site.'
        data = load(path)
    except (OSError, ValueError, RuntimeError):
        return 'Cannot read a valid private review file.'
    return check(data, path.parent, site, durations, site_hash, args.strict)


if __name__ == '__main__':
    sys.exit(main())
