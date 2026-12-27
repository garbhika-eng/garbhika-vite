#!/usr/bin/env python3
"""Make the phone-sized (768px wide) copy of every large photograph.

Run after adding or replacing a photo in public/garbhika-home/:

    pip install pillow
    python scripts/make-photo-copies.py

`npm test` fails when a photo used in the code has no copy.
"""
from pathlib import Path

from PIL import Image

FOLDER = Path(__file__).resolve().parent.parent / 'public' / 'garbhika-home'
SUBFOLDERS = ['', 'gallery-3x2', 'new-photos/landscape-3x2', 'new-photos/portrait-2x3']

made = 0
for folder in SUBFOLDERS:
    for path in sorted((FOLDER / folder).glob('*.webp')):
        if path.stem.endswith(('-768', '-2048')) or path.stem.startswith(('motherhood-stages', 'stage-')):
            continue
        image = Image.open(path)
        target = path.with_name(f'{path.stem}-768.webp')
        if image.width < 1000 or (target.exists() and target.stat().st_mtime >= path.stat().st_mtime):
            continue
        small = image.convert('RGB').resize((768, round(768 * image.height / image.width)), Image.LANCZOS)
        small.save(target, 'WEBP', quality=80, method=6, icc_profile=image.info.get('icc_profile'))
        made += 1
print(f'{made} copies written')
