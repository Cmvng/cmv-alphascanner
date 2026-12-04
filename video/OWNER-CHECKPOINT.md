# The owner's checkpoint: what they like, what they will not accept

One file. It is loaded at the start of every session (`CLAUDE.md`). Follow it without being asked. When the owner says
something new, add it here the same day with the date and their words; that is the only step needed for it to hold.
**Where an older note anywhere in `video/` disagrees with this file, this file wins.** The long history is in
`video/templates/REVIEWS.md`; the detail for each kind of video is in the `cmvng-video` skill.

The owner: a sports and crypto creator in Lagos. Handle **@Cmv_ng** (art: **@i_am_vickyd**). They ask in plain,
often voice-typed words ("Gundam" meant Gamdom, "Begu" is Bagel). They want the finished video, done properly, without
going back and forth.

**The follow line on X: "Follow @i_am_vickyd on X".** 12 Nov, while the meme coin video was being made: "And its
follow @i_am_vickyd on X". That video carries @i_am_vickyd on the opening tag, the follow button, the end card and
the cover. **4 Dec, asked once for football** (the cmvngpicks.com motion video): they chose **@i_am_vickyd** over
@Cmv_ng. So football and app videos carry "Follow @i_am_vickyd on X" too.

## Before you start (settle these four, in this order)
1. **What did they send, and what is it for?** Their words are the brief. If they sent reels, templates or pictures,
   those are the brief too: their soundtrack, their editing style, their images.
2. **The soundtrack.** Choose it now, from "Sound" below. A track they have not heard goes to them as a 10-second
   sample before the build.
3. **The real material.** Which real screens, logos, footage and dated facts the video will show. If a real screen
   cannot be had, say so once, plainly, with the best real option, before building.
4. **The format.** Built from the owner's samples (`video/templates/STYLE-LIBRARY.md`: at least three of them, never
   one), different from the last videos of the same kind (its ledger, and `IDEAS.md`), one bold idea, and the
   shape for where it will be posted (upright for TikTok, Instagram and their own phone footage).

## Sound
- **Music they like:** cinematic film score with a quiet build and a hard drop. Named: **"A New Life"** (Mixkit 543).
  4 Oct: "The soundtrack was captivating." 6 Oct: "Remember the type of sound tracks I like… sound tracks that keep
  people wowed." On explainers they also liked "New Bass 01" (720) and "Sparta" (370).
- **`video/lib/music.json` holds their verdict on each track:** `"owner": "approved"` or `"rejected"`. No mark means
  they have never judged it. `"wow": true` is only a measurement (it sounds like "A New Life" on paper).
- **Music from their own samples comes first.** 4 Nov: the stock track was "very poor"; use the music from the reels
  they sent. 22 Oct: "Why did you not use any soundtrack for what I sent to you? I gave you templates."
- **The track has to fit the video, not only be one they like.** 11 Nov, on "A New Life" under their own funny,
  practical recording (the groundnut test): "The sound track doesn't fit the video." That track was praised on match
  analyses (slow, suspenseful). Under their own talking recordings the samples they sent are voice-led with a light,
  quiet bed that matches the mood of what they are saying. (The match to mood is my reading of their words.)
- **Never a track they have not heard, chosen by its numbers.** 10 Nov, on a dark bed 20 dB under their voice: "What
  about weird soundtrack did you add?… are you not seeing the quality soundtracks that are playing?" Send a 10-second
  sample first. Say plainly that you cannot hear.
- **Never again:** "Sonor 01" (558) and "Fragments Of Bangkok" (625), both rejected by ear; "A Love Theme" (542),
  which got a Short blocked on YouTube (Content ID claim, 11 Oct).
- **Trending sound:** songs by top artists are copyrighted. Give a copyright-free track in that style and a second
  file with no music, so they can add a trending sound in the app (told to the owner 9 Nov; no objection).
- **Any soundtrack, chosen for fit, not for being copyright-free.** 27 Nov, asking for a motion design of their X
  profile: "Make sure to use any soundtrack even if there are copyright issues there". So the pick is no longer
  limited to copyright-free tracks: released songs and the music in the reels they send are allowed. (My reading:
  they want the sound of the quality reels they see, not stock music.) What stays: a copy with no music goes with
  every music-led video, so a post that gets muted or claimed can be re-posted with another sound. Songs are not
  pulled off streaming sites from here; a song they name is used from the file or the reel they send.
- **Two samples sent, the choice left to us.** 27 Nov, on the 10-second samples of "Royalty" and "No Rival" (NCS) for
  the profile film: "Choose any song or send both". So when both samples suit, send the video on our pick with the
  other as a second version, rather than wait. (My reading: the sample step stays; a yes can be this short.)
- **Level:** the music is clearly music: about 12 dB under the voice while they speak, the drop in the first seconds,
  full level on the end card (`remix.py` in the 10 Nov Bagel template). The whole mix at -14 LUFS, EXCEPT under the
  owner's own recorded voice: that is never squashed to reach a number. There the mix gets one plain gain up to a
  peak of -1 dBTP and stays at whatever loudness that gives (about -20 LUFS on the 11 Nov Primus recording), with
  the music 12 to 15 dB under the voice (`mix_raw.py`). Older notes that say 20 to 25 dB under the voice are out of date.
- **No made sounds.** No whooshes, swells, risers or hits. 22 Oct: "your slop AI transition sound."
- **Their own voice:** their recorded sound first (11 Nov: the original sound "was top quality"; see "Look"). Cleaned
  (echo, then noise) only where that is clearly better than the raw by a side-by-side; clear and forward, never pitch- or tempo-shifted. 3 Oct: "the voice
  should be more audible." Cut only at real silences; never clip or drop a word.
- **Background sound in their recording is taken out.** 28 Nov, on the Entropy video: "remove the noise, the background
  noise… There is background sound music that is playing in the video, and it's making the version of no music to sound
  somehow… so that it's the video sound is very clean and very audible… Can't you hear the screeching sound that is
  going on in the background?" Measured: no music in the recording (Demucs found nothing to separate), but a room hiss
  between the words (-64 dBFS), a sizzle riding on every word (6 to 10 kHz only 9 dB under the 1 to 3 kHz voice band on
  Entropy, 5 dB on Gambit; clean speech sits 20 dB or more under) and a 19.2 kHz whine through 83% of the take. So every
  recording of theirs now gets, before mixing: DeepFilterNet3 (speech enhancement, `tools/dfclean.py`), then a gentle
  de-ess, a 5 dB soft cut above 7 kHz and nothing above 15 kHz (`tools/clean_rebuild.sh` in
  `video/templates/talking-head/camera-entropy-2026-11-28/`). Still no compressor or limiter, plain gain only. That voice
  goes in both the music and the no-music versions; the music's highs stay 11 dB or more under the voice's 4 to 12 kHz.
  Checks: `voice_check.py` (no word down more than about 6 dB), hear-back (every caption heard). I cannot hear: the
  numbers decide, and the message says what was done.
- **The narrator** is "Lara" on ElevenLabs (the owner pays; voice `vChnJZ1Cu89g2XXumPfT`, `eleven_v4`, one generation).
  Never change her pitch or tempo, never generate twice to retry, hear every take back before using it. Say what a
  long script will cost before generating. The free house voice only when the owner chooses it to save credits, and
  never pitched down on a first-person script (27 Oct: "It sounds so rubbish").
- **No narrator on a "fun" or "dope" video:** those are music-led. Never the owner's photo or a male voice as the
  presenter (2 Oct: "I don't like the video with my image there").

## Look
- **Their recording is the standard. The edit must never look or sound worse than what they sent.** 11 Nov, after
  four edits of one recording: "the original quality of the video, the sound of the video was top quality. But when
  you made the edit and every single thing, it was just poor… it's more or less like you are not even improving my
  videos at all. Like you are making it worse." Start from their original picture and sound, untouched. Any
  processing (voice clean-up, blur, regrade, sharpening, re-encoding) stays only if it is clearly better than the raw
  in a side-by-side; otherwise it comes off. Measured the same day on the Primus recording, against the raw:
  - the picture went from 60 frames a second to 30, and from 17.8 to 10 Mbit/s;
  - the face kept about half its fine detail (a deblock and a denoise pass, then four encodes in a row);
  - the face came out darker and bluer (a navy shade over the frame and a regrade);
  - the voice's natural loud-and-soft range went from 7.2 to 4.0 LU (compressor, then +10 dB into a limiter), and
    the music sat only 6 dB under the voice in the 4 to 12 kHz band, where the consonants are.
  **The fifth version (their picture and sound untouched, the cuts, graphics and quiet music on top) is the way.**
  11 Nov, on receiving it: "why didn't you do it like this one you just sent me now?" What they had expected from
  the first version, in their words: "okay, the blur was not good enough and you made it to be a little bit more
  blurred, increase the quality of the video… and just like add the motion, graphic design and everything. So it
  come out better." (My reading: build ON what they shot, a little better where it can honestly be better, with
  motion graphics added; never rework it. Their phone had already blurred the room.) Start every edit of their own
  recording from this version's tools (`render_raw.mjs`, `mix_raw.py`, `versus_quality.py`), not from an older one.
  **So, for their own recordings:** keep the frame rate, the colour and the sharpness of the original; no deblock,
  denoise, sharpen, regrade or shade on their picture; ONE encode, straight from the original, at its bitrate or
  more. Their voice track as recorded: no echo or noise removal on a recording that is already clean, no compressor,
  no limiter; make it louder by plain gain only as far as the peaks allow. Keep the music's highs off the voice.
- **Colour, 28 Nov:** on the Gambit recording: "you [have] free expression to use any color palette... You don't need to
  use the blue again lete see how creative you can be". So for that video (and, my reading, from now on unless they
  say otherwise) the palette is ours to choose for the subject; still never a black background.
- **Colour:** "my style is light or shades of blue" (6 Oct). Light or blue backgrounds, blue accents. The subject keeps
  its own colours (a project's brand, a team's kit). Green and red only where they mean something. No yellow accents.
  Never a black background, cold opens included; deep navy or royal blue is fine.
- **The owner on camera: their own picture, exactly as recorded. Never cut them out onto a replaced backdrop.**
  11 Nov, on the cut-out look: "this is the worst video ever… See the way you cut the main character from the
  background. See the way it looks so muddled up." They suggested blurring the room instead, and the blurred
  versions were then rejected too: making the blur re-made every frame and cost half the detail on their face
  ("you are making it worse"). So the default is no blur and no "look" at all: the final video is made straight from
  their recording (`render_raw.mjs` in the 11 Nov Primus template). Their outline may be used for ONE thing: hiding
  the part of a graphic that falls behind their head (`matte60.py`), which does not touch their picture. Blur the
  room only if they ask for it. Never crop into their face (4 Oct: "make sure no part is cut out, half of my face is
  cut out").
- **Their whole picture stays in view, as they framed it. Never zoom in, push it down or cover what they are showing.**
  11 Nov, when a panel pushed their picture down and a zoom cropped the sides, so the bottle they held up was out of
  frame: "You cut what I'm actually trying to show. You cut it and everything just looks so weird… Are you not seeing
  what you are creating?" If graphics need room, make their whole picture smaller; never crop it (`PP_FULL=1`).
- **A screen recording with their camera in it:** the screen is the main picture and their camera sits in a small
  corner. 5 Oct: "put my main video in the small corner… I cannot even see the main things on the screen."
- **Their art footage is never restyled** unless they ask. 22 Oct: "why did you change the color?"
- **Upright (9:16)** for their own phone footage and anything for TikTok or Instagram; make both shapes for
  music-led films.
- **Cast a story with what the story is about.** 10 Nov: "Why did you use chess pieces for the primus lab video.. It
  makes it look weird." Chess pieces belong to the football tactics board only.
- **Rendered to the quality of what sits beside it.** 9 Nov, on a flat board: "It was not quality… just flat… not
  really clean." No flat home-made graphics next to a project's polished art.
- **Every video gets its own cover and thumbnail** (8 Oct: "why is there no unique cover image?"; 13 Oct: a "clean
  and mini cover").
- **A cover must still be whole when the app cuts it.** 12 Nov, on an upright cover with its title at the top and
  its logos at the bottom: "The cover does not work well on X, like as if it's not aligned on X." X, TikTok and
  Instagram show an upright picture cut to its middle (3:4 or 1:1) in the feed and on the profile. So: the title,
  the face and the handle sit inside the middle square (y 420 to 1500 of 1080×1920), and nothing readable lies
  across a cut edge. Send three pictures and say which is for where: the upright cover (the video's own shape), a
  square for the post itself (the cover's middle square; X shows a square whole), and the wide one for YouTube
  only. Before sending, cut the cover to 3:4, 1:1, 7:8 and 16:9 from the middle and look at each
  (`cover.html` and `cover.mjs` in the 12 Nov meme coin template).

## Real material
- **Real screens only, shown whole.** Never redraw an app's or a brand's interface. 27 Oct: "use the actual graphic
  from the website itself." 29 Oct, on redrawn screens: "This is the worst ever… I just wasted 3hrs of my time on this
  rubbish."
- **Get the real thing yourself.** 27 Oct: "If I can do it myself without connecting a wallet, you can also do it."
  Public pages, store listings and media kits are fetched, not asked for. Ask the owner only for what needs their
  login or their phone.
- **An app screen sits whole inside the frame,** all its edges in view; zoom only for a short push-in on the thing
  being named. 29 Oct: "the screen recording part is actually like almost bigger than the screen."
- Never zoom a photo past its own pixels. Use a project's own logo and art, at its quality.
- **Facts only from dated sources,** two where it matters (fixtures, prices). Say what could not be confirmed.
- **Their script is theirs.** 27 Oct: "It has been fact checked… Make sure you do this well." Keep their wording; put
  a doubt in the message to them, never in a rewrite.
- **Bagel and Polymarket:** "Same markets. Same liquidity." (the owner's wording, 8 Nov). Bagel is its own app built
  on Polymarket's markets; never "100% Polymarket", no Polymarket logo, no wording that suggests a partnership.

## Reactions (their own sticker clips)
- **At most three a video** (one or two in the body, plus the sign-off), as die-cut stickers. 29 Oct: "There are too
  many reactions." 4 Nov: "I like the reaction when it's in sticker form… It makes it look more real." 7 Nov: "You
  have to be clean and simple… if you have too many reactions, it makes it to be looking too disjointed."
- **Mix the grey T-shirt set and the shirtless set.** 7 Nov: "I have two separate reaction videos. I don't know why
  you're not mixing them together."
- **Each one fits its line** (7 Nov: "the reaction have to fit the context of the video") and flows with the video
  ("intertwined… Not a case whereby it just shows up and goes away"). Its peak about a second after the line. None
  over the hook.
- When the owner is on camera for the whole video: none, unless they ask.

## Creativity
- **Never generic.** 5 Oct: "it's important not to keep on making generic videos. The social media algo doesn't like
  it." "The videos have to be very creative." A different format each time, one bold idea, a moment worth sharing.
- 8 Oct, on a flat hype edit: "This is like a 1/10." "Just looks normal." Build in the project's own medium.
- **What they loved:** the cold open ("the punchline, the aura that will keep people excited"); the slow, suspenseful
  pace of the analysis; the "20 hours" reel they sent (9 Nov: "I loved it… it looks super cool").
- **Characters that talk.** 17 Nov, sending @0xgiwax's Primus explainer (an illustrated character who talks and changes
  pose on each line, beside the real pages): "Can't you make videos like this with characters talking or explaining
  stuff...???" (My reading: they want talking characters as presenters on explainers. The way: one character designed
  once and kept, a pose per line, lip-synced to the voice on ElevenLabs (OmniHuman and similar), composited beside the
  real screens. The 2 Oct rule still holds: no male voice as the presenter unless they ask, so Lara voices the
  character. It costs far more credits than a voice-only video; quote it before generating.)
  Same day, on the cost: "Without using eleven labs.. Can't I get you the images of the characters and it works like
  that. Or you have to use ekevn labs to make the characters??" So: use the character images they send, as sent; make
  them talk without ElevenLabs video credits (pose per line, mouth shapes timed to every word in our own page, or a free
  talking-head model on Hugging Face once it is tested on their character).
  Same day: "Use the character inspiration of my own videos of me... So the character looks like me". So the
  character is a cartoon of the owner (from their videos: dark skin, short black hair, a full black beard and
  moustache, a big grin, the grey T-shirt), made by them from our prompts (`video/templates/characters/pose-prompts.md`)
  with their own photo attached. This is their choice and changes the 2 Oct "not my image" note for this format only:
  a cartoon of them, never their photo pasted in. The mouths are drawn by us for free (their choice, 17 Nov: "You make
  them for free"; `video/templates/characters/talking/`).
  **The character's voice is a man's: their own, or a male voice.** 17 Nov, after first choosing Lara: "Sorry use my
  own voice or a male voice". Never Lara or any woman's voice on their character. Their own recorded voice comes first
  (a voice note of the script, free). Otherwise a male ElevenLabs voice in Nigerian English, chosen by them by ear. The
  three closest to their voice on 17 Nov, measured against their recordings, were Chigemezu, Olawale and Chinedu.
  Lara stays the narrator of the other formats.
  **What the character shows must be clearly visible, right beside it, and its pose changes must be smooth.** 17 Nov,
  on the character demo: "make sure that what you are trying to describe is clearly shown on the screen. Like the
  distance between the character and what it's trying to show is kind of too large, and there's no way you can
  actually see what you're actually trying to show on the screen… and the transition of the character needs to be
  worked on also. It's kind of too off." So:
  - The screen is large: its text is readable at 1080p, at its own pixels or a close-up cut from a sharper capture.
  - The character stands right at its edge, the pointing hand reaching it.
  - The poses are lined up on the body, so it never jumps sideways.
  - A pose change moves like the character is moving (a dip and a spring back), never a jump cut.
- **The one exception:** when they say to reuse a template, do exactly that (17 Oct: "Use the same templates, cos my
  credits have almost finished").

- **A motion design of their own profile is a show-piece.** 27 Nov: "I want to do a state of the art motion design of
  my X profile @i_am_vickyd. Take your time and deliver me a master piece". (My reading: music-led, no narrator,
  built from the real profile: their avatar, banner, bio, numbers and posts.)

## By kind of video
- **Match analysis:** every match on the slate (21 Oct: "do the analysis for all the matches, not some, cos I see you
  keep on doing only 5"); on a very big slate, the top matches in depth and the rest briefly (10 Oct). A spoken
  verdict on every game (7 Oct: "You didn't give your take on the matches"). Each team's own stadium and its players
  (8 Oct: "The stadiums have to be the stadiums of the teams"). What it must contain is the 1 Oct template ("This is
  the template now… save it and study it"); how it looks changes every time.
- **The write-up goes in the message itself,** not as a path (8 Oct: "Where is the write up"), written like a
  professional preview (9 Oct: "a clean writeup that is without AI slop").
- **Post-match:** the presenter format: the lady at the mic, the commentary, the stadiums, the players. 13 Oct, on a
  graphics-only board: "I expected something creative."
- **Learn from ALL the samples they sent, and improve on them. Never copy one, never reuse the last video's shape.**
  11 Nov, on an edit that followed a single sample: "I've sent you different several video ideas, quality video
  ideas… You just took the last video and use that template… I've sent different videos and styles. Why have you not
  learned? Why have you not taken put things in your notes?" Every sample and its moves are in
  **`video/templates/STYLE-LIBRARY.md`**, with a ledger of what each video used. Before designing, read it; take moves
  from at least three samples; make at least two main moves different from the last video of the same kind; add
  a row to the ledger when the video goes out. A new sample gets its entry there the day it arrives.
- **Their own recording is edited like the talking-head samples they sent** (the library, S1 to S4): they stay full
  screen, type and graphics sit behind and around their head, the captions move word by word. 11 Nov, on a panel-and-slides layout with a receipt and a
  box diagram: "Its poor video editing… The motion graphics is bad. Like didn't you study all the video samples I
  sent why is this so mid?!!" Before building, open the samples again and write down which one the edit follows.
- **Everything lines up.** 11 Nov: "Some part of the video still are not aligned." Check the lips against the voice,
  each caption and graphic against its word, and every box against the frame and against the others.
- **Their own recording:** their picture and their sound exactly as recorded (see "Look"), the real screens of what they talk about, real dated
  facts beside their words, no reactions, music by the rules above. Their example is illustrated step by step, in
  the order they tell it (11 Nov: "the illustration… done properly and sequenced in a good way… in layers… the right
  order that a professional will approve 10/10").
- **"An illustration video" of their own recording means THEIR video with illustrations around their words, never
  the cartoon.** 20 Nov, on their Probly recording, after I started the cartoon in their voice and then stopped to ask
  about it: "What are you doing.. I made my video I said create an illustration around what I am talking about what
  are you doing? Or didn't you read what I said you should do". So: their picture and sound untouched (the 11 Nov
  way), the illustrations built around what they say, in their order. A fact of theirs that is off does not stop the
  build: their words stay, the real page goes on screen, and the doubt goes in the message with the finished video.
  The cartoon is for their written briefs and posts, not for a video they filmed.
- **Where they look down at their screen while recording, their face is not shown.** 28 Nov, on their Entropy
  recording: "There are some parts where I'm actually looking at the screen while talking… that's where you actually
  like showcase what I'm actually talking about… the opportunities from their Discord… what creators are saying… their
  website, what the team said, how to position… But once I'm looking at the screen, you will not show my face anymore
  again, because basically it will make it look as if I'm doing an unprofessional video." So: find those stretches
  (eye direction on every few frames, checked by eye), and there the real material fills the whole frame, captions
  still running; their face comes back when they look at the camera, with the talking-head moves of their samples.
  Reference: `video/templates/talking-head/camera-entropy-2026-11-28/`.
  Same day, on the first version (real posts and our own card of the six plans on a light panel): "those parts where
  I'm looking at the screen and explaining… You'll be displaying the app, the application. You'll be displaying the
  features of the app. You'll be describing. You'll be showing what I'm actually explaining on… I did not say you can't
  put one of our stupid mock photo or something… as if… I'm recording a video now and I'm not attaching a screenshot or
  a screen recording." So the screen parts are a screen recording WE make of the project's real app: its own pages in
  motion (scrolling, tapping, typing the amounts they say into the real fields), on the feature they are explaining,
  in their order, the phone screen filling the frame. No card of ours standing in for the app.
- **Their own take on a market or a coin:** show what they are talking about. 12 Nov, on a recording about meme
  coins: "adding motion effects, showing memes I'm talking about, the charts, references to it in the video, and make
  what I'm talking about illustrative… make sure that you look at your notes of the things I talked about previously."
  So: each coin they name appears with its own logo on its word; real charts and dated numbers sit beside each claim
  (public data APIs, the source on the card); an example they only describe gets real, dated ones, and the message
  says which were added. Reference: `video/templates/talking-head/camera-memecoins-2026-11-12/`.
  13 Nov, on a recording about Bitcoin after the Binance hack: "attach real chart, show the current price. Make sure
  it's well highlighted about everything I say... Showing the decline of bitcoin during the bybit hack and what could
  possibly happen". So on a market take: the live price (fetched minutes before the final render, its time on
  screen), the real candles of the event they compare with, and their own scenario drawn as a labelled dashed line,
  never a forecast of ours. Reference: `video/templates/talking-head/camera-btc-binance-2026-11-13/`.
- **A project (Bagel, Primus Labs, Gamdom…):** its own screens, logo, art and colours. On a crypto video the coin
  itself is the showcase: live price, change and candles.
  13 Nov, on a recording explaining RNT Protocol with their own Mr A / Mr B example: "Do an extensive research and
  make sure the video is 10/10". So: their example acted out step by step in the order they tell it, and every number
  they say checked on the project's own app and ringed there on their word (real pages, dated; rates from the public
  API the site itself uses); what could not be checked (audits, who holds the token) goes in the message, not on
  screen. Reference: `video/templates/talking-head/camera-rnt-protocol-2026-11-13/`.
- **Their own story, told with their own posts:** 13 Nov, on a recording about one of their flops with nine
  screenshots of their posts on X: "the pictures are what are the things I was talking about... it's just me talking
  about my flops". So: their posts, whole, arrive on the words that name them (all of them on a dated timeline; the one
  they quote pushed in on its line); every number is their own word and labelled as theirs; what could not be checked
  goes in the message. Reference: `video/templates/talking-head/camera-flop-xo-2026-11-13/`.
- **Art (@i_am_vickyd):** their footage and templates as sent, their music, a clean story. 22 Oct: "You only tell the
  story with the templates."
- **Picks and Polymarket plays:** a straight conversion of the app's picks, nothing added or dropped. Never "sure",
  "banker", "guaranteed", "fixed" or "lock".

## Wording
- Never "AI Analyst". It is "the analysis".
- Monetised football videos (X, YouTube): no betting words at all, no link to cmvngpicks.com.
- Judging a verdict: only "Called it" or "Missed it", never "half right". 9 Oct: "if it happened, that means you
  called it." The result decides: if the winner we called won, it is called.
- Captions carry the owner's own words. If a fact they say is off, keep their words and tell them; never put a number
  on screen that contradicts them.

## How to work with them
- **No excuses.** 29 Oct: "Stop giving me excuses. All of this information is on the internet." Do the work; say once
  what is truly not possible.
- **No back and forth.** 4 Nov: "I need the best quality work… not going back and forth." Fewer, surer versions.
- **Tell them early what is coming and how long.** 29 Oct: "It took forever." 7 Nov: "Why is this taking so long?"
  Run heavy renders one at a time; several at once make each three times slower.
- **Be fast, without dropping the standard.** 11 Nov: "be fast with it. Don't take too much time… last time like you
  took forever", and in the same message "take your time to do the right job." Start the long step first (the
  outline for graphics behind the head, only on the stretches that need it) and do the light work beside it (cut
  plan, sound, real screens, the page, the cover); check the page on stills over the recording's own frames, so
  there is one final render, straight from the recording.
- **Check before they do.** 27 Oct: "Didn't you cross check what you did?" Every half second on sheets, every caption
  against the sound, real screens at full size. **And watch it move:** consecutive frames at every fast hand movement,
  at full size. On 11 Nov the half-second sheets looked clean while every fast hand broke into blocks in motion.
- **Do what they asked, and nothing that can go wrong on top.** 11 Nov: "I will tell you to do something, you will do
  worse. If I edited this video myself, it will never be like this." An effect they did not ask for is either
  flawless in motion or left out.
- **Study each finished video** and write what to change in `video/templates/REVIEWS.md` (6 Oct: "You need to study
  each video after you create them").
- **A file too big for the chat** goes on a private download page as well as a smaller chat copy (7 Oct: "Why didn't
  you send me the site to download the high quality version").
- **"Take your time" means get it right,** not go quiet: short updates while long steps run.
- **When they say stop, stop.** 11 Nov: "Don't explain to me. Don't do anything. Don't explain to me the problems."
  No explanation, no new version, no list of causes. Wait for them.

## Before you send
- The soundtrack is one they approved, or they said yes to its sample for this video.
- Nothing on screen is a redrawn interface; every app or page shot shows its edges.
- Every fact on screen has a dated source; anything the owner said that is off has been noted for them.
- No made transition sounds. The music is audible under the voice and does not fight it.
- The first frame is a whole picture. No black background. Blue or light, the subject in its own colours.
- At most three reactions; none when they are on camera throughout.
- The owner's face is whole in every shot; a screen they are showing is the main picture.
- The owner is not cut out of their room and their picture is not re-made. Every graphic behind their head was watched
  at full size across its whole time on screen, and frame by frame where they move fastest: no halo, fringe or
  flicker, and nothing from the room showing through it.
- The file is whole: its length and its frame count are what was planned, and the last second was looked at.
- Put next to the raw recording at every moment they hold something up or point: all of it is still in the picture.
- Measured against the raw recording: the same frame rate; the face keeps at least 90% of its fine detail; no
  colour shift; the voice's loudness range within 1 LU of the original.
- It has its own cover and thumbnail, and it is not the same format as the last video of its kind. The cover was cut
  to 3:4, 1:1, 7:8 and 16:9 from the middle and looked at: the title, the face and the handle are whole in each.
- Its main moves come from at least three of the owner's samples, and the style library's ledger has its row.
- Looked at every half second of the finished file, and listened back to every caption.
- The message to the owner says plainly what is real, what is not from today, and what you could not check; an
  analysis carries its write-up in the message.
