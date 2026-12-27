#!/usr/bin/env python3
"""Rebuild the small icon font the website ships.

The full Material Symbols font is about 500 KB. This keeps only the icons whose names appear
somewhere in src/, which is about a tenth of that. Run it after adding a new icon:

    pip install "fonttools[woff]"
    python scripts/subset-icons.py

`npm test` fails when an icon used in the code is missing from the list this writes.
"""
import re
from pathlib import Path

from fontTools import subset
from fontTools.ttLib import TTFont

ROOT = Path(__file__).resolve().parent.parent
SOURCE = ROOT / 'assets-source' / 'material-symbols-full.woff2'
OUTPUT = ROOT / 'public' / 'fonts' / 'material-symbols-ui.woff2'
NAMES = ROOT / 'public' / 'fonts' / 'material-symbols-ui.txt'

# Every word in the source files is a candidate, so icon names held in variables are found too.
words = set()
for path in (ROOT / 'src').rglob('*'):
    if path.suffix in {'.js', '.jsx', '.css', '.json', '.html'}:
        words.update(re.findall(r'[a-z0-9_]+', path.read_text(encoding='utf-8')))

font = TTFont(SOURCE)
char_of = {glyph: chr(code) for code, glyph in font.getBestCmap().items()}
ligatures, variants = {}, {}
for lookup in font['GSUB'].table.LookupList.Lookup:
    for table in lookup.SubTable:
        kind = lookup.LookupType
        if kind == 7:  # "extension" wrapper
            kind, table = table.ExtensionLookupType, table.ExtSubTable
        if kind == 4:
            for first, entries in table.ligatures.items():
                for entry in entries:
                    parts = [first, *entry.Component]
                    if all(part in char_of for part in parts):
                        ligatures[''.join(char_of[part] for part in parts)] = entry.LigGlyph
        elif kind == 1:  # the filled form of an icon
            variants.update(table.mapping)

used = sorted(words & ligatures.keys())
glyphs = {ligatures[name] for name in used}
glyphs |= {variants[glyph] for glyph in glyphs if glyph in variants}

options = subset.Options()
options.flavor = 'woff2'
options.layout_features = ['*']
options.layout_closure = False  # otherwise the letters would pull every icon back in
subsetter = subset.Subsetter(options)
subsetter.populate(glyphs=sorted(glyphs), text='abcdefghijklmnopqrstuvwxyz0123456789_')
subsetter.subset(font)
subset.save_font(font, OUTPUT, options)
NAMES.write_text('\n'.join(used) + '\n', encoding='utf-8', newline='\n')
print(f'{len(used)} icons, {OUTPUT.stat().st_size // 1024} KB')
