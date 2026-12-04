# "350 games in. One code out." (cmvngpicks.com motion film, 4 Dec 2026): 0:46, upright and wide, music-led

The owner, 4 Dec: "I want to create a motion video using any music background even with copyright for my football
prediction app Cmvngpicks.com". Asked once (the checkpoint's open question): the handle is **@i_am_vickyd**; the music
is **"Royalty"** (picked from four options, heard before on the X profile film). Out folder:
`video/out/cmvngpicks-promo-2026-12-04/`. Sources: `sources.md`. Post kit: `post-kit.md`.

## The idea
**"350 games in. One code out."** The film acts out what the app does every morning, in the app's own look (navy,
royal blue `#1F5FDB`, sky `#7CC4F8`, green only for wins; Barlow Condensed headings, Manrope, JetBrains Mono, the
logo from `favicon.svg`), with nothing but its real public pages:
1. **0:00 to 0:06 (the build):** one dot per upcoming game counts up to 350 ("upcoming games read · 77 countries"),
   45 grey out (305 ready to price), the real "complete read · 10 steps" card lights its ten steps, and every dot
   funnels into one point.
2. **0:06 (the drop):** the real matchday ticket (5 odds, 5.36) bursts out of that point, the 305 dots burst away,
   ONE CODE. behind it, the app's own line "Every code, every day." Then the ticket flies into the phone and lands on
   the same ticket in Today's Picks (a match cut).
3. **0:09 to 0:18:** the phone, the app acted out with taps: Today's codes, Best 10 (surest first, scrolled), the
   builder with "a safe 2 odds for tonight" typed letter by letter into its real field, the Bank (title race ringed).
4. **0:18 (the lift):** 78% (of 3162 picks landed · last 8 days) with the home card and "Every pick is graded in
   public, won or lost." ringed; then the receipts: the real "5 Odds · Mon 30 Nov 2026 · WON" code, its nine ticks
   landing one a beat, 5.24x ringed, a tilted WON stamp, "Every code, won and lost, is on the Results page."
5. **0:30:** free game open to all, the whole app for ₦7,500 a month (the Naira plan, tap on Create free account),
   daily free slips on Telegram (tap on Join); **0:39** the ticket again, 350 GAMES IN. / ONE CODE OUT.
6. **0:42 (the last hit):** the end card: logo, cmvngpicks.com, Follow @i_am_vickyd on X, 18+ · Predictions, not
   guarantees.

**Moves and their samples** (`video/templates/STYLE-LIBRARY.md`): the product acted out with a camera that follows the
taps, a strict palette (S6, Fungo Labs); whisper and shout, hold then a burst, the hook number big (S4); a brand cold
open with a date chip, cards that carry their source (S3); a tilted stamp (S2).

## Sound
"Royalty" (Instrumental), Egzod, Maestro Chives & Neoni (NCS), from ncs.io's own page (the current file is 223.6 s, 4.3 s
longer than the 27 Nov file; its drop is at 168.045 s, 13 ms later). Excerpt: 162.045 to 178.553 + 190.545 to 220.3,
an 8 ms crossfade, fade over the last 1 s: 46.3 s, the drop at 6.0, the lift at 18.0, a section at 30.0, the last hit
at 42.0 (160 bpm, a bar is 1.5 s). As mastered, no other processing. A copy with no music goes with it.

## Build
```bash
CP=<scratch>/cp; T=video/templates/hype/cmvngpicks-promo-2026-12-04; WB=video/templates/talking-head/camera-entropy-2026-11-28/tools/wordboxes.js
WB=$WB node $T/tools/ccap.cjs $CP/cap home=https://cmvngpicks.com/ picks=… results=… codes=… board=… builder=… bank=… match=https://cmvngpicks.com/m/5931373 plans=… reviews=… catalogue=…
WB=$WB node $T/tools/cstates.cjs $CP/cap          # the builder question typed letter by letter (bld_00..25), home full
WB=$WB node $T/tools/cnaira.cjs $CP/cap           # plans in Naira: the switch is #plSw (clicking the label does nothing)
# crops (img/): tk (the codes ticket cut out along its edge, its page shadow removed), tg, c78, won, lite, read, cat, free
ffmpeg -i royalty_instrumental.mp3 -filter_complex "[0:a]atrim=162.045:178.553,asetpts=PTS-STARTPTS[a];[0:a]atrim=190.545:220.3,asetpts=PTS-STARTPTS[b];[a][b]acrossfade=d=0.008:c1=tri:c2=tri,afade=t=out:st=45.3:d=1.0,apad=whole_dur=46.3,atrim=0:46.3" -ar 48000 -c:a pcm_s24le royalty_46s.wav
bash $T/tools/stills.sh v <dir> <times>; bash $T/tools/stills.sh w <dir> <times>
bash $T/tools/render_both.sh                      # one sequential pass per shape, MBLUR=12 BLUR_STEP=6, crf 16
node video/templates/talking-head/camera-flop-xo-2026-11-13/cover.mjs $T/cover.html video/out/cmvngpicks-promo-2026-12-04/cmvng
```
- **Never chunked.** `determinism.mjs` found frames that differ by the order they are drawn in (Chromium keeps the
  raster of scaled images and text from the frame before; removing `will-change` halved it but did not end it). A
  single pass in order draws every frame the same way it plays, so there is no chunk start to flicker at.
- The page draws the shared text layers (`big`, `wh`, `say`, `src`, `lbl`) hidden at the start of every frame; each
  scene shows its own. Rings and taps are placed on the real pixels of each screen (`onEl`).

## Checks done
Stills of both shapes at every scene (three rounds); the cover cut to 3:4, 1:1, 7:8 and 16:9; the finished files
probed, decoded whole, sheeted every half second; preflight.
