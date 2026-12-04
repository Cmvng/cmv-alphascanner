# stills of the film page in one shape, laid out on one sheet:  bash stills.sh <v|w> <out dir> <times>
S=/tmp/claude-0/-home-user-cmv-alphascanner/9da965d5-a1fd-5015-a86d-55dc14de3b8c/scratchpad; P=$S/cp/page; SH=$1; D=$2; TS=$3
cd /home/user/cmv-alphascanner; rm -rf $D
if [ "$SH" = v ]; then VW=1080 VH=1920 HS='#v'; else VW=1920 VH=1080 HS=''; fi
VIEW_W=$VW VIEW_H=$VH HASH=$HS timeout 400 node video/templates/art-series/unveil/render.mjs $P/cp.html $P/plan.json --stills $TS $D 2>&1 | grep -v "^\s*at " | head -5
python3 -I - "$D" "$SH" <<'PY'
import sys, glob
from PIL import Image, ImageDraw
D, SH = sys.argv[1], sys.argv[2]
fs = sorted(glob.glob(f'{D}/still_*.png'), key=lambda f: float(f.split('_')[-1][:-4]))
w, h, cols = (270, 480, 9) if SH == 'v' else (480, 270, 5)
rows = (len(fs) + cols - 1) // cols; sh = Image.new('RGB', (cols * w, rows * (h + 24)), 'white'); d = ImageDraw.Draw(sh)
for i, f in enumerate(fs):
    x, y = (i % cols) * w, (i // cols) * (h + 24); sh.paste(Image.open(f).convert('RGB').resize((w, h)), (x, y + 24)); d.text((x + 6, y + 5), f.split('_')[-1][:-4], fill='black')
sh.save(f'{D}/sheet.jpg', quality=86); print(len(fs), 'stills')
PY
