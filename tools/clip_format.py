"""Inspect the non-fragmented fast-start MP4s produced by render_clips.py."""

import hashlib
import mmap
from pathlib import Path
from struct import unpack_from

UHD = (3840, 2160)
HD = (1920, 1080)


def _boxes(data, start, end):
    # Our films fit in a single Pages asset and always use 32-bit box lengths.
    while start < end:
        if end - start < 8:
            raise ValueError('truncated MP4 box')
        size, kind = unpack_from('>I4s', data, start)
        if size < 8 or start + size > end:
            raise ValueError('invalid MP4 box size')
        yield kind, start + 8, start + size
        start += size


def _sample_entry(data, start, end):
    for child in (b'mdia', b'minf', b'stbl', b'stsd'):
        for kind, left, right in _boxes(data, start, end):
            if kind == child:
                start, end = left, right
                break
        else:
            raise ValueError('missing MP4 sample table')
    # stsd is a FullBox with a 32-bit entry count. Read the codec's sample
    # description, not tkhd: the latter can scale a lower-resolution track.
    if end - start < 16 or unpack_from('>I', data, start + 4)[0] != 1:
        raise ValueError('expected one MP4 sample description per track')
    entry, = _boxes(data, start + 8, end)
    return entry


def validate_clip(path, size):
    """Return the content digest only for a film of the requested dimensions."""
    path = Path(path)
    if path.is_symlink() or not path.is_file():
        raise ValueError('missing regular share film')
    length = path.stat().st_size
    if length > 25 << 20:
        raise ValueError('exceeds the Pages asset limit')
    if length < 32:
        raise ValueError('truncated MP4')
    with path.open('rb') as src, mmap.mmap(src.fileno(), 0, access=mmap.ACCESS_READ) as data:
        boxes = list(_boxes(data, 0, length))
        if ([b[0] for b in boxes[:2]] != [b'ftyp', b'moov'] or
                not any(kind == b'mdat' and right > left for kind, left, right in boxes[2:])):
            raise ValueError('not a fast-start MP4')
        _, start, end = boxes[1]
        tracks = [_sample_entry(data, a, b) for kind, a, b in _boxes(data, start, end) if kind == b'trak']
        if sorted(t[0] for t in tracks) != [b'avc1', b'mp4a']:
            raise ValueError('expected one H.264 and one AAC track')
        _, start, end = next(t for t in tracks if t[0] == b'avc1')
        if end - start < 78:
            raise ValueError('truncated video sample description')
        width, height = unpack_from('>HH', data, start + 24)
        if (width, height) != size:
            raise ValueError(f'expected {size[0]}×{size[1]} video, found {width}×{height}')
        return hashlib.sha256(data).hexdigest()
