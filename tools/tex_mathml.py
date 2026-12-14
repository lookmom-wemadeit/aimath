#!/usr/bin/env python3
"""LaTeX -> native HTML5 MathML, plus a small Markdown -> semantic HTML renderer for hosted papers.

Pure standard library. No fonts, scripts or external resources are referenced by the output.
"""
import html as html_lib
import re

MATHML_NS = 'http://www.w3.org/1998/Math/MathML'
THIN = '<mspace width="0.1667em"></mspace>'


class TexError(ValueError):
    pass


def esc(s):
    return s.replace('&', '&amp;').replace('<', '&lt;').replace('>', '&gt;')


class N(str):
    """A rendered MathML fragment that remembers what it is (for spacing decisions)."""

    def __new__(cls, s, kind='other', alt=None, limits=None):
        o = str.__new__(cls, s)
        o.kind = kind
        o.alt = alt
        o.limits = limits
        return o


def mo(ch, kind='mo', attrs='', alt=None, limits=None):
    return N('<mo%s>%s</mo>' % (attrs, esc(ch)), kind, alt, limits)


def mi(ch, normal=False, kind='mi'):
    return N('<mi%s>%s</mi>' % (' mathvariant="normal"' if normal else '', esc(ch)), kind)


def mn(s):
    return N('<mn>%s</mn>' % esc(s), 'mn')


def space(em):
    return N('<mspace width="%sem"></mspace>' % em, 'sp')


# ---------------------------------------------------------------- symbol tables
GREEK_LOWER = {
    'alpha': 'α', 'beta': 'β', 'gamma': 'γ', 'delta': 'δ', 'epsilon': 'ϵ', 'varepsilon': 'ε',
    'zeta': 'ζ', 'eta': 'η', 'theta': 'θ', 'vartheta': 'ϑ', 'iota': 'ι', 'kappa': 'κ',
    'varkappa': 'ϰ', 'lambda': 'λ', 'mu': 'μ', 'nu': 'ν', 'xi': 'ξ', 'omicron': 'ο', 'pi': 'π',
    'varpi': 'ϖ', 'rho': 'ρ', 'varrho': 'ϱ', 'sigma': 'σ', 'varsigma': 'ς', 'tau': 'τ',
    'upsilon': 'υ', 'phi': 'ϕ', 'varphi': 'φ', 'chi': 'χ', 'psi': 'ψ', 'omega': 'ω',
}
GREEK_UPPER = {
    'Gamma': 'Γ', 'Delta': 'Δ', 'Theta': 'Θ', 'Lambda': 'Λ', 'Xi': 'Ξ', 'Pi': 'Π',
    'Sigma': 'Σ', 'Upsilon': 'Υ', 'Phi': 'Φ', 'Psi': 'Ψ', 'Omega': 'Ω',
}
LETTER_SYMBOLS = {
    'ell': 'ℓ', 'hbar': 'ℏ', 'imath': 'ı', 'jmath': 'ȷ', 'aleph': 'ℵ', 'beth': 'ℶ',
    'Re': 'ℜ', 'Im': 'ℑ', 'wp': '℘', 'partial': '∂', 'nabla': '∇', 'infty': '∞',
    'emptyset': '∅', 'varnothing': '∅', 'angle': '∠', 'top': '⊤', 'bot': '⊥', 'triangle': '△',
    'square': '□', 'Box': '□', 'blacksquare': '■',
}
ORD_OPS = {  # -> unary/ordinary operators rendered as <mo>
    'forall': '∀', 'exists': '∃', 'nexists': '∄', 'neg': '¬', 'lnot': '¬', 'prime': '′',
    'dagger': '†', 'ddagger': '‡', 'bullet': '∙', 'dots': '…', 'ldots': '…', 'cdots': '⋯',
    'vdots': '⋮', 'ddots': '⋱', 'cdotp': '⋅', 'backslash': '\\', 'ast': '∗', 'star': '⋆',
    'sharp': '♯', 'flat': '♭', 'natural': '♮', 'checkmark': '✓',
}
BIN_OPS = {
    'times': '×', 'div': '÷', 'pm': '±', 'mp': '∓', 'otimes': '⊗', 'oplus': '⊕', 'ominus': '⊖',
    'odot': '⊙', 'oslash': '⊘', 'wedge': '∧', 'land': '∧', 'vee': '∨', 'lor': '∨', 'cup': '∪',
    'cap': '∩', 'setminus': '∖', 'sqcup': '⊔', 'sqcap': '⊓', 'uplus': '⊎', 'cdot': '⋅',
    'circ': '∘', 'wr': '≀', 'amalg': '⨿', 'diamond': '⋄', 'bigtriangleup': '△', 'triangleleft': '◁',
    'triangleright': '▷', 'ltimes': '⋉', 'rtimes': '⋊',
}
RELATIONS = {
    'le': '≤', 'leq': '≤', 'leqslant': '⩽', 'ge': '≥', 'geq': '≥', 'geqslant': '⩾', 'ne': '≠',
    'neq': '≠', 'equiv': '≡', 'approx': '≈', 'sim': '∼', 'simeq': '≃', 'cong': '≅', 'ncong': '≇',
    'subset': '⊂', 'subseteq': '⊆', 'supset': '⊃', 'supseteq': '⊇', 'subsetneq': '⊊',
    'supsetneq': '⊋', 'nsubseteq': '⊈', 'in': '∈', 'notin': '∉', 'ni': '∋', 'to': '→',
    'rightarrow': '→', 'leftarrow': '←', 'gets': '←', 'leftrightarrow': '↔', 'longrightarrow': '⟶',
    'longleftarrow': '⟵', 'longleftrightarrow': '⟷', 'mapsto': '↦', 'longmapsto': '⟼',
    'implies': '⟹', 'Rightarrow': '⇒', 'Leftarrow': '⇐', 'Longrightarrow': '⟹', 'iff': '⟺',
    'Leftrightarrow': '⇔', 'uparrow': '↑', 'downarrow': '↓', 'hookrightarrow': '↪',
    'twoheadrightarrow': '↠', 'lesssim': '≲', 'gtrsim': '≳', 'll': '≪', 'gg': '≫', 'asymp': '≍',
    'propto': '∝', 'mid': '∣', 'nmid': '∤', 'parallel': '∥', 'perp': '⊥', 'vdash': '⊢',
    'models': '⊨', 'prec': '≺', 'succ': '≻', 'preceq': '⪯', 'succeq': '⪰', 'sqsubseteq': '⊑',
    'sqsupseteq': '⊒', 'doteq': '≐', 'coloneqq': '≔', 'triangleq': '≜', 'lt': '<', 'gt': '>',
    'nleq': '≰', 'ngeq': '≱', 'nless': '≮', 'ngtr': '≯', 'nsim': '≁',
}
OPEN_DELIMS = {
    'lfloor': '⌊', 'lceil': '⌈', 'langle': '⟨', 'lbrace': '{', 'lbrack': '[', '\\{': '{',
}
CLOSE_DELIMS = {
    'rfloor': '⌋', 'rceil': '⌉', 'rangle': '⟩', 'rbrace': '}', 'rbrack': ']', '\\}': '}',
}
FENCE_DELIMS = {
    'vert': '|', 'Vert': '‖', 'lvert': '|', 'rvert': '|', 'lVert': '‖', 'rVert': '‖', '\\|': '‖',
}
BIG_OPS = {  # name -> (char, limits)
    'sum': ('∑', 'op'), 'prod': ('∏', 'op'), 'coprod': ('∐', 'op'),
    'bigcup': ('⋃', 'op'), 'bigcap': ('⋂', 'op'), 'bigoplus': ('⨁', 'op'),
    'bigotimes': ('⨂', 'op'), 'bigodot': ('⨀', 'op'), 'bigsqcup': ('⨆', 'op'),
    'bigvee': ('⋁', 'op'), 'bigwedge': ('⋀', 'op'), 'biguplus': ('⨄', 'op'),
    'int': ('∫', None), 'iint': ('∬', None), 'iiint': ('∭', None), 'oint': ('∮', None),
}
LIMIT_FUNCS = {  # movable-limit named operators
    'lim': 'lim', 'limsup': 'lim\u2009sup', 'liminf': 'lim\u2009inf', 'max': 'max', 'min': 'min',
    'sup': 'sup', 'inf': 'inf', 'det': 'det', 'gcd': 'gcd', 'Pr': 'Pr', 'argmax': 'arg\u2009max',
    'argmin': 'arg\u2009min', 'varlimsup': 'lim sup',
}
PLAIN_FUNCS = [
    'log', 'ln', 'lg', 'exp', 'sin', 'cos', 'tan', 'cot', 'sec', 'csc', 'sinh', 'cosh', 'tanh',
    'coth', 'arcsin', 'arccos', 'arctan', 'arg', 'deg', 'dim', 'ker', 'hom', 'rank', 'rad', 'Hom',
    'id', 'tr', 'mod', 'sgn', 'Gal', 'Aut', 'End', 'Spec', 'Pic', 'Ext', 'Tor', 'im', 'coker', 'vol',
]
ACCENTS = {  # name -> (char, stretchy, under)
    'tilde': ('˜', False, False), 'widetilde': ('˜', True, False), 'hat': ('^', False, False),
    'widehat': ('^', True, False), 'bar': ('¯', False, False), 'overline': ('‾', True, False),
    'underline': ('_', True, True), 'vec': ('→', False, False), 'dot': ('˙', False, False),
    'ddot': ('¨', False, False), 'acute': ('´', False, False), 'grave': ('`', False, False),
    'breve': ('˘', False, False), 'check': ('ˇ', False, False), 'mathring': ('˚', False, False),
    'overrightarrow': ('→', True, False), 'overleftarrow': ('←', True, False),
}
BIG_SIZES = {'big': '1.2em', 'Big': '1.8em', 'bigg': '2.4em', 'Bigg': '3em'}
SPACES = {',': '0.1667', ':': '0.2222', ';': '0.2778', '!': '-0.1667', ' ': '0.2778',
          '>': '0.2222', 'quad': '1', 'qquad': '2', 'enspace': '0.5', 'thinspace': '0.1667',
          'medspace': '0.2222', 'thickspace': '0.2778', 'negthinspace': '-0.1667'}
ESCAPED_CHARS = {'#': '#', '%': '%', '&': '&', '_': '_', '$': '$'}

# ---------------------------------------------------------------- Unicode math alphabets
def _alpha(upper, lower, digits=None, ex_upper=None, ex_lower=None):
    m = {}
    for i in range(26):
        m[chr(65 + i)] = chr(upper + i)
        m[chr(97 + i)] = chr(lower + i)
    for k, v in (ex_upper or {}).items():
        m[k] = v
    for k, v in (ex_lower or {}).items():
        m[k] = v
    if digits:
        for i in range(10):
            m[str(i)] = chr(digits + i)
    return m


ALPHABETS = {
    'bb': _alpha(0x1D538, 0x1D552, 0x1D7D8, {'C': 'ℂ', 'H': 'ℍ', 'N': 'ℕ', 'P': 'ℙ', 'Q': 'ℚ', 'R': 'ℝ', 'Z': 'ℤ'}),
    'frak': _alpha(0x1D504, 0x1D51E, None, {'C': 'ℭ', 'H': 'ℌ', 'I': 'ℑ', 'R': 'ℜ', 'Z': 'ℨ'}),
    'cal': _alpha(0x1D49C, 0x1D4B6, None,
                  {'B': 'ℬ', 'E': 'ℰ', 'F': 'ℱ', 'H': 'ℋ', 'I': 'ℐ', 'L': 'ℒ', 'M': 'ℳ', 'R': 'ℛ'},
                  {'e': 'ℯ', 'g': 'ℊ', 'o': 'ℴ'}),
    'bf': _alpha(0x1D400, 0x1D41A, 0x1D7CE),
    'bi': _alpha(0x1D468, 0x1D482),
    'it': _alpha(0x1D434, 0x1D44E, None, None, {'h': 'ℎ'}),
    'sf': _alpha(0x1D5A0, 0x1D5BA, 0x1D7E2),
    'tt': _alpha(0x1D670, 0x1D68A, 0x1D7F6),
}
FONT_CMDS = {
    'mathbb': 'bb', 'mathfrak': 'frak', 'mathcal': 'cal', 'mathscr': 'cal', 'mathbf': 'bf',
    'boldsymbol': 'bi', 'bm': 'bi', 'mathit': 'it', 'mathsf': 'sf', 'mathtt': 'tt', 'mathrm': 'rm',
    'textrm': 'rm', 'textbf': 'bf', 'textit': 'it', 'mathnormal': 'it',
}
GREEK_OFFSETS = {'bf': (0x1D6A8, 0x1D6C2), 'bi': (0x1D71C, 0x1D736), 'it': (0x1D6E2, 0x1D6FC)}


def map_char(font, ch):
    if font in ALPHABETS and ch in ALPHABETS[font]:
        return ALPHABETS[font][ch]
    return ch


def map_greek(font, ch):
    if font in GREEK_OFFSETS:
        up, lo = GREEK_OFFSETS[font]
        o = ord(ch)
        if 0x391 <= o <= 0x3A9:
            return chr(up + o - 0x391)
        if 0x3B1 <= o <= 0x3C9:
            return chr(lo + o - 0x3B1)
    return ch


# ---------------------------------------------------------------- tokenizer
def tokenize(s):
    toks = []
    i, n = 0, len(s)
    while i < n:
        c = s[i]
        if c == '\\':
            if i + 1 >= n:
                raise TexError('dangling backslash')
            if s[i + 1].isalpha():
                j = i + 1
                while j < n and s[j].isalpha():
                    j += 1
                toks.append(s[i:j])
                i = j
            else:
                toks.append(s[i:i + 2])
                i += 2
        elif c.isspace():
            while i < n and s[i].isspace():
                i += 1
            toks.append(' ')
        else:
            toks.append(c)
            i += 1
    return toks


MATRIX_ENVS = {
    'pmatrix': ('(', ')'), 'bmatrix': ('[', ']'), 'Bmatrix': ('{', '}'), 'vmatrix': ('|', '|'),
    'Vmatrix': ('‖', '‖'), 'matrix': (None, None), 'smallmatrix': (None, None),
}
ALIGN_ENVS = {'aligned', 'align', 'align*', 'split', 'alignat', 'eqnarray', 'flalign', 'flalign*'}
CENTER_ENVS = {'gathered', 'gather', 'gather*', 'array', 'subarray'}


class Parser:
    def __init__(self, toks):
        self.t = toks
        self.p = 0
        self.font = None

    # -- token helpers
    def peek(self):
        return self.t[self.p] if self.p < len(self.t) else None

    def next(self):
        if self.p >= len(self.t):
            raise TexError('unexpected end of input')
        tok = self.t[self.p]
        self.p += 1
        return tok

    def ws(self):
        while self.p < len(self.t) and self.t[self.p] == ' ':
            self.p += 1

    def expect(self, tok):
        self.ws()
        got = self.next()
        if got != tok:
            raise TexError('expected %r, got %r' % (tok, got))

    # -- assembly
    def join(self, nodes):
        out = []
        for i, nd in enumerate(nodes):
            if nd.kind == 'bin' and nd.alt and (i == 0 or nodes[i - 1].kind in ('open', 'rel', 'bin', 'punct', 'bigop')):
                out.append(nd.alt)
            else:
                out.append(str(nd))
            if nd.kind == 'fn' and i + 1 < len(nodes) and nodes[i + 1].kind not in (
                    'open', 'close', 'rel', 'bin', 'punct', 'sp', 'fence', 'lr', 'post'):
                out.append(THIN)
        return ''.join(out)

    def row(self, nodes):
        if len(nodes) == 1:
            return nodes[0]
        return N('<mrow>' + self.join(nodes) + '</mrow>', 'other')

    def until(self, stops):
        nodes = []
        while True:
            self.ws()
            tok = self.peek()
            if tok is None or tok in stops:
                return nodes
            if tok == '}':
                raise TexError('unbalanced }')
            if tok in ('\\displaystyle', '\\textstyle', '\\scriptstyle', '\\scriptscriptstyle'):
                self.p += 1
                rest = self.until(stops)
                ds = 'true' if tok == '\\displaystyle' else 'false'
                nodes.append(N('<mstyle displaystyle="%s">%s</mstyle>' % (ds, self.join(rest)), 'other'))
                return nodes
            nodes.append(self.scripts(self.atom()))

    def arg(self):
        self.ws()
        if self.peek() == '{':
            self.p += 1
            nodes = self.until({'}'})
            self.expect('}')
            return self.row(nodes) if nodes else N('<mrow></mrow>', 'other')
        tok = self.peek()
        if tok is not None and len(tok) == 1 and tok.isdigit():
            self.p += 1
            return mn(map_char(self.font, tok))
        return self.atom()

    def group_raw(self):
        """Return the text content of a {...} group (for \\text, \\operatorname, \\begin names)."""
        self.expect('{')
        depth, out = 1, []
        while True:
            tok = self.next()
            if tok == '{':
                depth += 1
            elif tok == '}':
                depth -= 1
                if depth == 0:
                    return ''.join(out)
            elif tok[0] == '\\':
                name = tok[1:]
                if name in ESCAPED_CHARS or name in ('{', '}'):
                    out.append(name)
                elif name in (' ', ',', ';', ':', 'quad', 'qquad', 'enspace'):
                    out.append(' ')
                elif name == '\\':
                    out.append(' ')
                elif name == 'ldots' or name == 'dots':
                    out.append('…')
                else:
                    raise TexError('unsupported command in text: ' + tok)
            else:
                out.append(tok)

    def plain_group(self):
        """If the next {group} holds only plain characters, consume and return them; else None."""
        self.ws()
        if self.peek() != '{':
            return None
        j = self.p + 1
        chars = []
        while j < len(self.t) and self.t[j] != '}':
            tok = self.t[j]
            if len(tok) != 1 or tok in '{^_\\':
                return None
            if tok != ' ':
                chars.append(tok)
            j += 1
        if j >= len(self.t):
            raise TexError('unbalanced {')
        self.p = j + 1
        return ''.join(chars)

    # -- scripts
    def scripts(self, base):
        sub = sup = None
        primes = 0
        limits = base.limits
        while True:
            self.ws()
            tok = self.peek()
            if tok == '_' and sub is None:
                self.p += 1
                sub = self.arg()
            elif tok == '^' and sup is None:
                self.p += 1
                sup = self.arg()
            elif tok == "'":
                self.p += 1
                primes += 1
            elif tok == '\\limits':
                self.p += 1
                limits = 'op'
            elif tok == '\\nolimits':
                self.p += 1
                limits = None
            else:
                break
        if primes:
            pm = mo({1: '′', 2: '″', 3: '‴'}.get(primes, '′' * primes))
            sup = pm if sup is None else N('<mrow>%s%s</mrow>' % (pm, sup), 'other')
        if sub is None and sup is None:
            return base
        kind = base.kind if base.kind in ('fn', 'bigop') else 'other'
        if limits == 'op' or (limits == 'under' and sup is None) or (limits == 'over' and sub is None):
            if sub is not None and sup is not None:
                return N('<munderover>%s%s%s</munderover>' % (base, sub, sup), kind)
            if sub is not None:
                return N('<munder>%s%s</munder>' % (base, sub), kind)
            return N('<mover>%s%s</mover>' % (base, sup), kind)
        if sub is not None and sup is not None:
            return N('<msubsup>%s%s%s</msubsup>' % (base, sub, sup), kind)
        if sub is not None:
            return N('<msub>%s%s</msub>' % (base, sub), kind)
        return N('<msup>%s%s</msup>' % (base, sup), kind)

    # -- atoms
    def letter(self, ch):
        f = self.font
        if f == 'rm':
            return mi(ch, True)
        if f in ALPHABETS:
            return mi(map_char(f, ch), True)
        return mi(ch)

    def number(self, first):
        s = first
        while self.peek() is not None and self.peek().isdigit() and len(self.peek()) == 1:
            s += self.next()
        if (self.peek() == '.' and self.p + 1 < len(self.t) and len(self.t[self.p + 1]) == 1
                and self.t[self.p + 1].isdigit()):
            s += self.next()
            while self.peek() is not None and len(self.peek()) == 1 and self.peek().isdigit():
                s += self.next()
        f = self.font
        if f in ALPHABETS:
            s = ''.join(map_char(f, c) for c in s)
        return mn(s)

    def delim(self):
        """Read a delimiter token for \\left/\\right/\\big; returns (char, side) or (None, None)."""
        self.ws()
        tok = self.next()
        if tok == '.':
            return None, None
        if tok in '([<' and len(tok) == 1:
            return {'<': '⟨'}.get(tok, tok), 'open'
        if tok in ')]>' and len(tok) == 1:
            return {'>': '⟩'}.get(tok, tok), 'close'
        if tok in ('|', '/'):
            return tok, 'fence'
        name = tok[1:]
        if tok in OPEN_DELIMS:
            return OPEN_DELIMS[tok], 'open'
        if name in OPEN_DELIMS:
            return OPEN_DELIMS[name], 'open'
        if tok in CLOSE_DELIMS:
            return CLOSE_DELIMS[tok], 'close'
        if name in CLOSE_DELIMS:
            return CLOSE_DELIMS[name], 'close'
        if tok in FENCE_DELIMS:
            return FENCE_DELIMS[tok], 'fence'
        if name in FENCE_DELIMS:
            return FENCE_DELIMS[name], 'fence'
        if tok in ('\\backslash',):
            return '\\', 'fence'
        if name in ('uparrow', 'downarrow'):
            return RELATIONS[name], 'fence'
        raise TexError('bad delimiter ' + tok)

    def atom(self):
        tok = self.next()
        if tok == '{':
            nodes = self.until({'}'})
            self.expect('}')
            if not nodes:
                return N('<mrow></mrow>', 'other')
            if len(nodes) == 1:
                return nodes[0]
            return self.row(nodes)
        if tok[0] == '\\':
            return self.command(tok)
        if len(tok) == 1 and tok.isdigit():
            return self.number(tok)
        if tok.isalpha():
            return self.letter(tok)
        if tok in '+-':
            ch = '+' if tok == '+' else '−'
            return mo(ch, 'bin', alt=('<mo form="prefix">%s</mo>' % ch))
        if tok == '=':
            return mo('=', 'rel')
        if tok in '<>':
            return mo(tok, 'rel')
        if tok in '([':
            return mo(tok, 'open', ' stretchy="false"')
        if tok in ')]':
            return mo(tok, 'close', ' stretchy="false"')
        if tok == '|':
            return mo('|', 'fence', ' stretchy="false"')
        if tok in ',;':
            return mo(tok, 'punct')
        if tok == ':':
            return mo(':', 'rel')
        if tok == '!':
            return mo('!', 'post')
        if tok == '*':
            return mo('∗', 'bin')
        if tok == '/':
            return mo('/', 'bin', ' stretchy="false"')
        if tok == '.':
            return mo('.', 'punct')
        if tok == '~':
            return space('0.3333')
        if tok == '?':
            return mo('?', 'punct')
        if tok in ('^', '_', '&'):
            raise TexError('unexpected ' + tok)
        return mi(tok, True)

    def command(self, tok):
        name = tok[1:]
        # --- spacing and escapes
        if name in SPACES:
            return space(SPACES[name])
        if name in ESCAPED_CHARS:
            return mi(ESCAPED_CHARS[name], True)
        if tok in ('\\{', '\\}', '\\|'):
            ch, side = {'\\{': ('{', 'open'), '\\}': ('}', 'close'), '\\|': ('‖', 'fence')}[tok]
            return mo(ch, side, ' stretchy="false"')
        # --- symbols
        if name in GREEK_LOWER:
            ch = GREEK_LOWER[name]
            if self.font in GREEK_OFFSETS:
                return mi(map_greek(self.font, ch), True)
            return mi(ch)
        if name in GREEK_UPPER:
            ch = GREEK_UPPER[name]
            if self.font in GREEK_OFFSETS:
                return mi(map_greek(self.font, ch), True)
            return mi(ch, True)
        if name in LETTER_SYMBOLS:
            return mi(LETTER_SYMBOLS[name], name in ('infty', 'emptyset', 'varnothing', 'nabla'))
        if name in ORD_OPS:
            return mo(ORD_OPS[name], 'mo')
        if name in BIN_OPS:
            return mo(BIN_OPS[name], 'bin')
        if name in RELATIONS:
            return mo(RELATIONS[name], 'rel')
        if name in OPEN_DELIMS:
            return mo(OPEN_DELIMS[name], 'open', ' stretchy="false"')
        if name in CLOSE_DELIMS:
            return mo(CLOSE_DELIMS[name], 'close', ' stretchy="false"')
        if name in FENCE_DELIMS:
            return mo(FENCE_DELIMS[name], 'fence', ' stretchy="false"')
        if name in BIG_OPS:
            ch, lim = BIG_OPS[name]
            attrs = ' largeop="true"' + (' movablelimits="true"' if lim else '')
            return mo(ch, 'bigop', attrs, limits=lim)
        if name in LIMIT_FUNCS:
            return N('<mo movablelimits="true">%s</mo>' % esc(LIMIT_FUNCS[name]), 'fn', limits='op')
        if name in PLAIN_FUNCS:
            return N('<mi>%s</mi>' % name, 'fn')
        if name in ACCENTS:
            return self.accent(name)
        if name in FONT_CMDS:
            return self.fontcmd(FONT_CMDS[name])
        # --- structures
        if name in ('frac', 'dfrac', 'tfrac', 'cfrac'):
            a, b = self.arg(), self.arg()
            f = '<mfrac>%s%s</mfrac>' % (a, b)
            if name == 'dfrac' or name == 'cfrac':
                f = '<mstyle displaystyle="true" scriptlevel="0">%s</mstyle>' % f
            elif name == 'tfrac':
                f = '<mstyle displaystyle="false" scriptlevel="0">%s</mstyle>' % f
            return N(f, 'other')
        if name == 'binom' or name in ('dbinom', 'tbinom'):
            a, b = self.arg(), self.arg()
            return N('<mrow><mo>(</mo><mfrac linethickness="0">%s%s</mfrac><mo>)</mo></mrow>' % (a, b), 'other')
        if name == 'sqrt':
            self.ws()
            if self.peek() == '[':
                self.p += 1
                depth_start = self.p
                while self.peek() != ']':
                    self.next()
                inner = Parser(self.t[depth_start:self.p])
                inner.font = self.font
                idx = inner.row(inner.until(set()))
                self.p += 1
                body = self.arg()
                return N('<mroot>%s%s</mroot>' % (body, idx), 'other')
            return N('<msqrt>%s</msqrt>' % self.arg(), 'other')
        if name in ('text', 'mbox', 'textnormal', 'hbox'):
            raw = self.group_raw()
            raw = re.sub(r' +', ' ', raw).replace(' ', '\u00a0') if raw.strip() == '' else (
                ('\u00a0' if raw[:1] == ' ' else '') + re.sub(r' +', ' ', raw.strip())
                + ('\u00a0' if raw[-1:] == ' ' else ''))
            return N('<mtext>%s</mtext>' % esc(raw), 'other')
        if name == 'operatorname' or name == 'operatorname*':
            starred = False
            if self.peek() == '*':
                self.p += 1
                starred = True
            raw = self.group_raw().replace(' ', '')
            if starred:
                return N('<mo movablelimits="true">%s</mo>' % esc(raw), 'fn', limits='op')
            return N('<mi>%s</mi>' % esc(raw) if len(raw) > 1 else '<mi mathvariant="normal">%s</mi>' % esc(raw), 'fn')
        if name == 'pmod':
            a = self.arg()
            return N('<mrow><mspace width="1em"></mspace><mo stretchy="false">(</mo><mi>mod</mi>%s%s<mo stretchy="false">)</mo></mrow>' % (THIN, a), 'other')
        if name == 'bmod':
            return N('<mrow><mspace width="0.2778em"></mspace><mi>mod</mi><mspace width="0.2778em"></mspace></mrow>', 'other')
        if name == 'mod':
            return N('<mrow><mspace width="1em"></mspace><mi>mod</mi>%s</mrow>' % THIN, 'other')
        if name in ('left',):
            return self.left_right()
        if name == 'middle':
            ch, _ = self.delim()
            return mo(ch or '', 'fence', ' fence="true" stretchy="true" symmetric="true"')
        if name in ('right',):
            raise TexError('unbalanced \\right')
        sized = re.match(r'^(big|Big|bigg|Bigg)([lrm]?)$', name)
        if sized:
            ch, side = self.delim()
            sz = BIG_SIZES[sized.group(1)]
            return mo(ch, side, ' fence="true" stretchy="true" symmetric="true" minsize="%s" maxsize="%s"' % (sz, sz))
        if name == 'begin':
            return self.environment()
        if name in ('overbrace', 'underbrace'):
            body = self.arg()
            if name == 'overbrace':
                return N('<mover>%s<mo stretchy="true">⏞</mo></mover>' % body, 'other', limits='over')
            return N('<munder>%s<mo stretchy="true">⏟</mo></munder>' % body, 'other', limits='under')
        if name in ('overset', 'stackrel'):
            a, b = self.arg(), self.arg()
            return N('<mover>%s%s</mover>' % (b, a), 'other')
        if name == 'underset':
            a, b = self.arg(), self.arg()
            return N('<munder>%s%s</munder>' % (b, a), 'other')
        if name in ('xrightarrow', 'xleftarrow', 'xRightarrow', 'xmapsto'):
            under = None
            self.ws()
            if self.peek() == '[':
                self.p += 1
                st = self.p
                while self.peek() != ']':
                    self.next()
                sub = Parser(self.t[st:self.p])
                under = sub.row(sub.until(set()))
                self.p += 1
            over = self.arg()
            arrow = {'xrightarrow': '→', 'xleftarrow': '←', 'xRightarrow': '⇒', 'xmapsto': '↦'}[name]
            a = '<mo stretchy="true">%s</mo>' % arrow
            if under is not None:
                return N('<munderover>%s%s%s</munderover>' % (a, under, over), 'rel')
            return N('<mover>%s%s</mover>' % (a, over), 'rel')
        if name == 'substack':
            self.expect('{')
            rows = self.table_rows({'}'}, 'center')
            self.expect('}')
            return N(rows, 'other')
        if name in ('phantom', 'hphantom', 'vphantom'):
            return N('<mphantom>%s</mphantom>' % self.arg(), 'other')
        if name in ('mathop', 'mathrel', 'mathbin', 'mathord'):
            return self.arg()
        if name in ('limits', 'nolimits'):
            return N('<mrow></mrow>', 'other')
        if name == 'not':
            nxt = self.atom()
            return N('<mrow>%s<mo>\u0338</mo></mrow>' % nxt, 'rel')
        if name in ('\\', 'cr'):
            raise TexError('unexpected row break')
        raise TexError('unsupported command ' + tok)

    def accent(self, name):
        ch, stretchy, under = ACCENTS[name]
        body = self.arg()
        attr = ' stretchy="true"' if stretchy else ' stretchy="false"'
        if under:
            return N('<munder>%s<mo%s>%s</mo></munder>' % (body, attr, esc(ch)), 'other')
        return N('<mover accent="true">%s<mo%s>%s</mo></mover>' % (body, attr, esc(ch)), 'other')

    def fontcmd(self, font):
        raw = self.plain_group()
        if raw is not None:
            if font == 'rm':
                text = raw
            else:
                text = ''.join(map_char(font, c) for c in raw)
            if raw.replace('.', '').isdigit() and raw:
                return mn(text)
            return N('<mi mathvariant="normal">%s</mi>' % esc(text), 'mi')
        saved = self.font
        self.font = font
        try:
            body = self.arg()
        finally:
            self.font = saved
        return body

    def left_right(self):
        lch, _ = self.delim()
        inner = self.until({'\\right'})
        self.expect('\\right')
        rch, _ = self.delim()
        parts = []
        if lch:
            parts.append('<mo fence="true" stretchy="true" symmetric="true">%s</mo>' % esc(lch))
        if inner:
            parts.append(str(self.row(inner)))
        if rch:
            parts.append('<mo fence="true" stretchy="true" symmetric="true">%s</mo>' % esc(rch))
        return N('<mrow>' + ''.join(parts) + '</mrow>', 'lr')

    # -- environments
    def table_rows(self, stops, align, spacing=''):
        rows, cur, cell = [], [], []
        end = set(stops) | {'&', '\\\\'}
        while True:
            nodes = self.until(end)
            tok = self.peek()
            cur.append(nodes)
            if tok == '&':
                self.p += 1
                continue
            rows.append(cur)
            cur = []
            if tok == '\\\\':
                self.p += 1
                self.ws()
                if self.peek() == '[':  # optional vertical skip
                    while self.next() != ']':
                        pass
                continue
            break
        # drop a trailing empty row (from a closing \\)
        if rows and all(not c for c in rows[-1]):
            rows.pop()
        out = []
        for r in rows:
            cells = []
            for k, c in enumerate(r):
                if c and c[0].kind == 'rel' and align.startswith('right'):
                    c = [space('0.2778')] + c
                cells.append('<mtd>%s</mtd>' % (self.join(c) if c else ''))
            out.append('<mtr>%s</mtr>' % ''.join(cells))
        attrs = ' columnalign="%s"' % align
        if align.startswith('right'):
            attrs += ' displaystyle="true" columnspacing="0em"'
        attrs += ' rowspacing="0.4em"' + spacing
        return '<mtable%s>%s</mtable>' % (attrs, ''.join(out))

    def environment(self):
        env = self.group_raw().strip()
        if env in MATRIX_ENVS:
            tbl = self.table_rows({'\\end'}, 'center', ' columnspacing="1em"')
            self.expect('\\end')
            self.group_raw()
            lft, rgt = MATRIX_ENVS[env]
            if lft is None:
                return N(tbl, 'other')
            return N('<mrow><mo fence="true" stretchy="true">%s</mo>%s<mo fence="true" stretchy="true">%s</mo></mrow>'
                     % (esc(lft), tbl, esc(rgt)), 'lr')
        if env == 'cases':
            tbl = self.table_rows({'\\end'}, 'left left', ' columnspacing="1em"')
            self.expect('\\end')
            self.group_raw()
            return N('<mrow><mo fence="true" stretchy="true">{</mo>%s</mrow>' % tbl, 'lr')
        if env in ALIGN_ENVS:
            tbl = self.table_rows({'\\end'}, 'right left right left right left')
            self.expect('\\end')
            self.group_raw()
            return N(tbl, 'other')
        if env in CENTER_ENVS:
            align = 'center'
            if env == 'array':
                self.ws()
                if self.peek() == '{':
                    spec = self.group_raw()
                    letters = [{'l': 'left', 'c': 'center', 'r': 'right'}[c] for c in spec if c in 'lcr']
                    align = ' '.join(letters) or 'center'
            tbl = self.table_rows({'\\end'}, align)
            self.expect('\\end')
            self.group_raw()
            return N(tbl, 'other')
        raise TexError('unsupported environment ' + env)


def _convert(tex):
    p = Parser(tokenize(tex))
    nodes = p.until(set())
    if p.peek() is not None:
        raise TexError('trailing tokens: %r' % p.peek())
    return p.join(nodes)


def tex_to_mathml(tex, display=False):
    """Convert a LaTeX math fragment to an HTML5 <math> element with the TeX kept as an annotation."""
    tex = tex.strip()
    body = _convert(tex)
    return ('<math xmlns="%s" display="%s"><semantics><mrow>%s</mrow>'
            '<annotation encoding="application/x-tex">%s</annotation></semantics></math>'
            % (MATHML_NS, 'block' if display else 'inline', body, html_lib.escape(tex, quote=False)))


# ---------------------------------------------------------------- markdown rendering
CODE_RE = re.compile(r'(`+)(.+?)(?<!`)\1(?!`)')
DISPLAY_INLINE_RE = re.compile(r'\$\$(.+?)\$\$')
MATH_RE = re.compile(r'\$(?![\s$])((?:\\.|[^$\\])+?)(?<![\s\\])\$(?!\d)')
LINK_RE = re.compile(r'\[([^\]]+)\]\((<[^>]+>|[^)\s]+)\)')
URL_RE = re.compile(r'https?://[^\s<>|`]+')
BOLD_RE = re.compile(r'\*\*(?=\S)(.+?)(?<=\S)\*\*')
ITALIC_RE = re.compile(r'(?<![*\w])\*(?![\s*])(.+?)(?<![\s*])\*(?![*\w])')
PLACE_RE = re.compile('\x00(\\d+)\x01')


def inline(text):
    stash = []

    def hold(s):
        stash.append(s)
        return '\x00%d\x01' % (len(stash) - 1)

    text = CODE_RE.sub(lambda m: hold('<code>%s</code>' % html_lib.escape(m.group(2).strip(), quote=False)), text)
    text = DISPLAY_INLINE_RE.sub(lambda m: hold(tex_to_mathml(m.group(1), True)), text)
    text = MATH_RE.sub(lambda m: hold(tex_to_mathml(m.group(1), False)), text)

    def link(m):
        url = m.group(2).strip('<>')
        return hold('<a href="%s">%s</a>' % (html_lib.escape(url, quote=True), inline(m.group(1))))

    text = LINK_RE.sub(link, text)

    def bare(m):
        url = m.group(0)
        tail = ''
        while url and url[-1] in '.,;:)!?\'"':
            tail = url[-1] + tail
            url = url[:-1]
        return hold('<a href="%s">%s</a>' % (html_lib.escape(url, quote=True), html_lib.escape(url, quote=False))) + tail

    text = URL_RE.sub(bare, text)
    text = html_lib.escape(text, quote=False)
    text = BOLD_RE.sub(r'<strong>\1</strong>', text)
    text = ITALIC_RE.sub(r'<em>\1</em>', text)
    while PLACE_RE.search(text):
        text = PLACE_RE.sub(lambda m: stash[int(m.group(1))], text)
    return text


def split_row(line):
    """Split a pipe-table row, ignoring pipes inside code spans, math and escapes."""
    line = line.strip()
    if line.startswith('|'):
        line = line[1:]
    cells, cur, i, n = [], [], 0, len(line)
    while i < n:
        c = line[i]
        if c == '\\' and i + 1 < n and line[i + 1] == '|':
            cur.append('|')
            i += 2
            continue
        if c in '`$':
            m = (CODE_RE if c == '`' else MATH_RE).match(line, i)
            if m:
                cur.append(m.group(0))
                i = m.end()
                continue
        if c == '|':
            cells.append(''.join(cur).strip())
            cur = []
        else:
            cur.append(c)
        i += 1
    tail = ''.join(cur).strip()
    if tail:
        cells.append(tail)
    return cells


def math_block(tex):
    return '<div class="math-block">%s</div>' % tex_to_mathml(tex, True)


LIST_RE = re.compile(r'^(\s*)([-*+]|\d+[.)])\s+(.*)$')
TABLE_SEP_RE = re.compile(r'^\s*\|?\s*:?-{2,}:?\s*(\|\s*:?-{2,}:?\s*)*\|?\s*$')
HEADING_RE = re.compile(r'^(#{1,6})\s+(.*?)\s*#*\s*$')
FENCE_RE = re.compile(r'^\s*(```+|~~~+)\s*([\w+-]*)')


def _is_block_start(line):
    s = line.strip()
    return (not s or s.startswith('$$') or s.startswith('>') or s.startswith('|') or HEADING_RE.match(line)
            or FENCE_RE.match(line) or LIST_RE.match(line) or re.match(r'^(-{3,}|\*{3,})$', s))


def render_blocks(lines, fig_state):
    out = []
    i, n = 0, len(lines)
    while i < n:
        line = lines[i]
        s = line.strip()
        if not s:
            i += 1
            continue
        fm = FENCE_RE.match(line)
        if fm:
            fence, lang = fm.group(1), fm.group(2)
            i += 1
            body = []
            while i < n and not lines[i].strip().startswith(fence[:3]):
                body.append(lines[i])
                i += 1
            i += 1
            cls = ' class="language-%s"' % html_lib.escape(lang) if lang else ''
            out.append('<pre><code%s>%s</code></pre>' % (cls, html_lib.escape('\n'.join(body), quote=False)))
            continue
        if s.startswith('$$'):
            rest = s[2:]
            if rest.endswith('$$') and len(rest) >= 2:
                out.append(math_block(rest[:-2]))
                i += 1
                continue
            body = [rest]
            i += 1
            while i < n and '$$' not in lines[i]:
                body.append(lines[i])
                i += 1
            if i < n:
                body.append(lines[i].split('$$')[0])
                i += 1
            out.append(math_block('\n'.join(body)))
            continue
        hm = HEADING_RE.match(line)
        if hm:
            level = max(2, min(len(hm.group(1)), 6))
            title = hm.group(2)
            out.append('<h%d>%s</h%d>' % (level, inline(title), level))
            key = title.strip().lower()
            if fig_state['svg'] and not fig_state['done'] and level == 2:
                if key.startswith('formal mathematical statements') or (
                        key.startswith('proof') and 'construction architecture' in key and not fig_state['has_formal']):
                    out.append(fig_state['svg'])
                    fig_state['done'] = True
            i += 1
            continue
        if re.match(r'^(-{3,}|\*{3,}|_{3,})$', s):
            out.append('<hr>')
            i += 1
            continue
        if s.startswith('|') and i + 1 < n and TABLE_SEP_RE.match(lines[i + 1]):
            head = split_row(line)
            i += 2
            rows = []
            while i < n and lines[i].strip().startswith('|'):
                rows.append(split_row(lines[i]))
                i += 1
            t = ['<div class="table-wrap"><table><thead><tr>']
            t += ['<th>%s</th>' % inline(c) for c in head]
            t.append('</tr></thead><tbody>')
            for r in rows:
                r = r + [''] * (len(head) - len(r))
                t.append('<tr>%s</tr>' % ''.join('<td>%s</td>' % inline(c) for c in r))
            t.append('</tbody></table></div>')
            out.append(''.join(t))
            continue
        if s.startswith('>'):
            quote = []
            while i < n and lines[i].strip().startswith('>'):
                quote.append(re.sub(r'^\s*>\s?', '', lines[i]))
                i += 1
            out.append('<blockquote>%s</blockquote>' % render_blocks(quote, {'svg': '', 'done': True, 'has_formal': True}))
            continue
        lm = LIST_RE.match(line)
        if lm:
            ordered = lm.group(2)[0].isdigit()
            items = []
            while i < n:
                m = LIST_RE.match(lines[i])
                if not m or m.group(2)[0].isdigit() != ordered:
                    # blank line(s) followed by another item of the same list keep the list going
                    j = i
                    while j < n and not lines[j].strip():
                        j += 1
                    nm = LIST_RE.match(lines[j]) if j < n else None
                    if i < n and not lines[i].strip() and nm and nm.group(2)[0].isdigit() == ordered:
                        i = j
                        continue
                    break
                body = [m.group(3)]
                i += 1
                while i < n and lines[i].strip() and not LIST_RE.match(lines[i]) and not HEADING_RE.match(lines[i]) \
                        and not FENCE_RE.match(lines[i]) and not lines[i].strip().startswith(('|', '>')):
                    body.append(lines[i].strip())
                    i += 1
                items.append(body)
            tag = 'ol' if ordered else 'ul'
            out.append('<%s>%s</%s>' % (tag, ''.join('<li>%s</li>' % _item(b) for b in items), tag))
            continue
        para = [s]
        i += 1
        while i < n and not _is_block_start(lines[i]):
            para.append(lines[i].strip())
            i += 1
        out.append('<p>%s</p>' % inline(' '.join(para)))
    return ''.join(out)


def _item(body):
    """List item: plain text lines are merged; '$$...$$' lines become display blocks."""
    parts, text = [], []
    for ln in body:
        if ln.startswith('$$') and ln.endswith('$$') and len(ln) > 4:
            if text:
                parts.append(inline(' '.join(text)))
                text = []
            parts.append(math_block(ln[2:-2]))
        else:
            text.append(ln)
    if text:
        parts.append(inline(' '.join(text)))
    return ''.join(parts)


def render_paper_markdown(md, figure_svg=''):
    """Render a hosted paper's Markdown body to semantic HTML with MathML, inserting the figure."""
    md = md.replace('\r\n', '\n')
    if md.startswith('---\n'):
        end = md.find('\n---', 4)
        if end != -1:
            nl = md.find('\n', end + 1)
            md = md[nl + 1:] if nl != -1 else ''
    lines = md.split('\n')
    k = 0
    while k < len(lines) and not lines[k].strip():
        k += 1
    if k < len(lines) and re.match(r'^#\s+', lines[k]):
        lines = lines[k + 1:]
    svg = figure_svg.strip()
    if svg and not svg.startswith('<figure'):
        svg = '<figure class="paper-fig">%s</figure>' % svg
    has_formal = any(re.match(r'^##\s+Formal Mathematical Statements', ln) for ln in lines)
    state = {'svg': svg, 'done': False, 'has_formal': has_formal}
    return render_blocks(lines, state)
