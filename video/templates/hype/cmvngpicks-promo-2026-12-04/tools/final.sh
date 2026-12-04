set -e
cd /home/user/cmv-alphascanner
S=/tmp/claude-0/-home-user-cmv-alphascanner/9da965d5-a1fd-5015-a86d-55dc14de3b8c/scratchpad; O=video/out/cmvngpicks-promo-2026-12-04
for f in cmvng_9x16 cmvng_16x9; do
  n=$(ffmpeg -nostdin -v error -i $O/$f.mp4 -f null - 2>&1 | wc -l); echo "$f decode errors: $n"; [ "$n" = 0 ]
  ffprobe -v error -select_streams v:0 -count_packets -show_entries stream=nb_read_packets,width,height -show_entries format=duration,size -of compact $O/$f.mp4
  ffmpeg -nostdin -v error -y -i $O/$f.mp4 -map 0:v -c:v copy -an -movflags +faststart $O/${f}_no-music.mp4
  python3 -I video/lib/preflight.py $O/$f.mp4 --kind music-led --music 90001 --cover $O/cmvng_cover.png | grep -E "^(ok|FAIL|WARN)|FAIL,"
done
python3 -I $S/en/tools/halfsec.py $O/cmvng_16x9.mp4 $S/cp/look/half_w | tail -1
python3 -I $S/en/tools/halfsec.py $O/cmvng_9x16.mp4 $S/cp/look/half_v2 | tail -1
ls -la $O
echo FINAL DONE
