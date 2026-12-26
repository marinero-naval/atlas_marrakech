#!/usr/bin/env python3
"""Actualiza service-worker.js con los archivos de la guía. Ejecutar antes de cada commit."""
import hashlib, json, re
from pathlib import Path
ROOT = Path(__file__).resolve().parent
files = ['index.html', 'manifest.json']
for pattern in ('css/*.css', 'js/*.js', 'data/*.js', 'fonts/*.ttf', 'audio/*.mp3', 'images/*/*.webp', 'images/icono-*.png'):
    files += sorted(f.relative_to(ROOT).as_posix() for f in ROOT.glob(pattern))
# De los JPEG originales solo se usan el patio del riad y los que cita scenes.js.
used = {1} | {int(n) for n in re.findall(r'modern:(\d+)', (ROOT / 'data/scenes.js').read_text())}
files += [f'images/{n:03}.jpg' for n in sorted(used)]
version = hashlib.sha256(b''.join(f.encode() + (ROOT / f).read_bytes() for f in files)).hexdigest()[:12]
sw = ROOT / 'service-worker.js'
text = sw.read_text()
text = re.sub(r"(const CACHE=PREFIX\+)'.*'", rf"\1'{version}'", text)
text = re.sub(r'(const FILES=).*', lambda m: m[1] + json.dumps(['./'] + files), text)
sw.write_text(text)
print(len(files), 'archivos, versión', version)
