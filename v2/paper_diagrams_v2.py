#!/usr/bin/env python3
"""Dispatch for the 53 new-plate illustrations: one d_<id>() per id across the five batch modules."""
import figures_pre2026
import figures_jul_aug
import figures_sep_oct
import figures_nov
import figures_dec

_BATCHES = (figures_pre2026, figures_jul_aug, figures_sep_oct, figures_nov, figures_dec)

_FIGURES = {}
for _mod in _BATCHES:
    for _name, _fn in vars(_mod).items():
        if _name.startswith('d_') and callable(_fn) and getattr(_fn, '__module__', None) == _mod.__name__:
            if _name[2:] in _FIGURES:
                raise ValueError('duplicate figure id: ' + _name[2:])
            _FIGURES[_name[2:]] = _fn


def get_paper_diagram(plate_id):
    """Return the figure HTML for a new plate id; KeyError for any other id."""
    return _FIGURES[plate_id]()
