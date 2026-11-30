"""Generate lightweight display copies; keep original images for zoom and backup."""
from pathlib import Path
import json
import subprocess

target = Path('assets/optimized')
target.mkdir(exist_ok=True)
dimensions = {}
for source in [Path(f'assets/{i}.webp') for i in range(1, 27)]:
    probe = subprocess.check_output(['ffprobe', '-v', 'error', '-show_entries',
        'stream=width,height', '-of', 'json', str(source)])
    stream = json.loads(probe)['streams'][0]
    dimensions[source.name] = [stream['width'], stream['height']]
    for width in [480, 960]:
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', str(source),
            '-vf', f'scale=min({width}\\,iw):-1', '-frames:v', '1',
            '-c:v', 'libwebp', '-quality', '82', '-compression_level', '6',
            str(target / f'{source.stem}-{width}.webp')], check=True)
source = Path('assets/colecao-natal-poster.webp')
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', str(source), '-vf',
    'scale=480:-1', '-frames:v', '1', '-c:v', 'libwebp', '-quality', '82',
    str(target / source.name)], check=True)
Path('assets/optimized/dimensions.json').write_text(json.dumps(dimensions, indent=2))
original = sum(Path(f'assets/{i}.webp').stat().st_size for i in range(1, 27))
for width in [480, 960]:
    size = sum((target / f'{i}-{width}.webp').stat().st_size for i in range(1, 27))
    print(f'{width}px: {original} -> {size} bytes ({100 * (1 - size/original):.1f}% smaller)')
