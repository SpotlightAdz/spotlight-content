# Director's checklist for Spotlight reels

Read this before scripting a reel, and again before the full render. It is distilled from the vendored skills
below; open them when a decision needs more depth. It sits above STYLE.md: STYLE says how our pieces look,
this says how to decide what a good video is.

Sources (all MIT or CC0, text only, vendored 4 Dec 2026):
- `motion-direction/` (iart-ai): `motion-art-direction` (motion language, restraint), `shot-composition`
  (focal point, depth layers, camera), `beat-sync-editing`, `animation-principles`, `color-motion`,
  `motion-background`.
- `video-editor/` (kmilo93sd): pacing and cuts, hook and retention, on-screen text, audio and SFX,
  `review-checklist.md`. Its 52 MB CC0 sound library is not vendored: `git clone --depth 1
  https://github.com/kmilo93sd/agent-video-editor` at run time and read `library/LICENSES.md` before using a file.
- `lottie-motion/` (LottieFiles): `director/` (decision framework, emotion mapping, choreography, Disney principles).
- `cinematic-film/` (PKSMR): creative direction, motion techniques, storyboard and QA templates.
- `howseen-motion/` (Howseen): a code-only motion pipeline's lessons, including the two-critic review.
- `awesome-video-skills/` (CC0): an index of 180 video skill repos, graded, for looking further.

## 1. Before any frame: the direction brief (write it in the reel's header comment)

1. **One message** in one Darija sentence, and who should receive it when it is sent ("mol r-restaurant").
2. **Tone cell**: calm or kinetic × soft or sharp. Pick one and commit. Our defaults: results and offers =
   calm-soft ("Premium"); mistakes and POV = kinetic-sharp ("Energetic"); BTS = kinetic-soft.
3. **Motion language**, one choice per row, reused in every shot:
   | Row | Premium | Energetic |
   |---|---|---|
   | Easing | `bezier(0.4,0,0.2,1)` in, `(0.16,1,0.3,1)` out | expo-out, small overshoot |
   | Base unit | 0.4 s (big moves 0.8 s, micro 0.2 s) | 0.2 s (big 0.4 s) |
   | Transition family | match cut + crossfade / camera push through | hard cut + whip |
   | Stagger | 80 ms | 50 ms |
   | Intensity | travel ≤ 40 px, scale 0.96→1, no overshoot | travel ≤ 120 px, overshoot ≤ 15% |
   | Hold | ≥ 0.4 s still after each landing | ≥ 0.2 s |
   Two eases maximum. A third must justify itself.
4. **Energy map** across the timeline: low open is NOT allowed on Reels (frame 0 is the hook), so: hook peak →
   dip (problem) → build (beats) → peak (payoff) → settled CTA hold.
5. **Chapter colours**: give the problem and the solution different grades (e.g. charcoal + red glow for the
   problem, cream/lavender for the answer). The colour change tells the story before the words do.

## 2. Each shot

- **One hero per frame.** Rank every element hero / support / texture. If two compete, demote one.
- **≤ 3 elements on screen** besides captions and the brand chip. Characters, 3D blobs, stamps, tags and
  glass cards are all elements. Subtraction is the senior move: list what stays still.
- **Focal point on a thirds power point** (33% / 67%), not everything centred. Negative space is an element.
- **Depth**: background = ambient (0.1–0.3× parallax, low contrast, may blur), midground = support (0.5–0.7×),
  foreground = hero (1.0–1.5×). Text can sit between layers (behind a cloud, in front of the field).
- **One camera move per beat** (push, pull, pan or parallax), 0.8–2 s, eased in-out. Never push + pan + rotate
  together; never zoom in then out back-to-back.
- **Enter and exit directions mean something**: forward = right-to-left in our RTL world; things that leave
  exit faster than they entered (×1.5).
- **No frozen frame except the final hold**: keep a micro drift alive. The next shot enters already moving.
- **On-screen text lasts ≥ max(1.5 s, words × 0.33 s + 0.5 s)**, ≥ 40 px tall, contrast ≥ 4.5:1, inside the
  safe zone. Never loop-animate text someone is still reading.
- **One "wow" moment per reel.** A second one cancels the first.

## 3. Edit and pace

- Something new every 2–3 s (cut, punch-in, graphic, text); a shot that carries text never < 2 s, none > 4 s
  unless it is the payoff hold. Vary it: quick runs, then one longer hold where the point lands.
- A cut must remove dead time, change the information or follow an action. Otherwise it is noise.
- Cut on the voice's pauses (we already do) and land the key visual on a music beat or the drop.
- Elements appear when the voice names them and leave soon after their last phrase.

## 4. Sound

- Voice intelligible everywhere; music ≥ 15 dB under the voice while it speaks (editor practice is 18–25 dB;
  social reels run a bit hotter, never under 12). -14 LUFS, true peak ≤ -1 dBTP.
- SFX confirm something on screen, never cover a key word, and the same sound never more than 3 times in a row.
- Music never drops to digital silence except the deliberate pre-CTA drop-out.

## 5. Review: two critics, default reject

After the key-frame stills (and again on a draft render, judging rhythm not sharpness), start **two separate
read-only sub-agents that did not make the reel**:
- **Motion critic**: gets the contact sheet + one frame every 0.5 s around each cut and the direction brief.
  Checks the motion language is obeyed, one hero per frame, holds, stillness, pacing against section 3.
- **Design critic**: gets the key frames + STYLE.md. Checks hierarchy, ≤ 3 elements, focal point, type, colour
  chapters, safe zones, text read time.
Both start from "reject" and must name what would make them accept. Fix, re-render stills, ask again. Then
compare side by side with the current reference reel (the "dreamworld" AI-script reel the owner shared on
4 Dec 2026: dreamy plates, text between depth layers, design-tool chips, one idea per beat). If ours looks
busier or flatter, it is not done.

## 6. Upgrade, 11 Dec 2026: measured motion + real sound (read this first now)

The owner judged the Dec w3 reels "mid". Measured with `motionmaxxing/scripts/look.py`, they average **0.7–1.0/255 frame-to-frame motion; human-made films sit at 4.4–9.8** (median 6.8). Most of our cuts are not even detected as cuts (same cream ground, whip + flash blur them together). So: too static, too slide-like, scenes assembled instead of connected. New vendored skills (licences in each folder):

| Folder | Licence | Use it for |
|---|---|---|
| `motionmaxxing/` | Apache-2.0 | **The judgment + craft laws + gates.** Read `SKILL.md` (never-ship list, 12 craft laws, gates G0–G5) and `references/motion.md` (12 measured eases, land fast/long tail, arrive from oversize), `transitions.md` (carried objects, T15 ground flips by act), `type.md` (words at speech rhythm, the key word acts out its meaning), `world.md` (ground + light + depth), `slop.md`. Measured on 16:9 films; 9:16 numbers are practice. Its HyperFrames/GSAP runtime is NOT vendored: we build in Remotion. |
| `motionmaxxing/scripts/look.py` | Apache-2.0 | Run on every draft and final: `python3 -I tools/skills/motionmaxxing/scripts/look.py <mp4> --out <dir> --expect <s> --expect-audio`. Gates G0/G2/G3 + motion band + cut-to-sound sync. Quote the numbers; motion below 4.4 = not done. |
| `iart-motion/` | MIT | `explainer-video` ("a film, not slides": subject fills ~80% of the width, one stage), `talking-head-b-roll` (for the owner's camera footage), refreshed `motion-art-direction`, `animation-principles`. |
| `claude-motion/` | MIT | Remotion-native: persistent objects instead of cuts, overlapping scenes, velocity motion trails, `review-loop`. `lib.ts` = helpers. |
| `arabic-motion/` | MIT | Arabic RTL: kashida/tatweel for emphasis, never letter-space Arabic, "kinetic collage" camera across one big canvas, iris + directional-blur push transitions (Remotion templates). |
| `video-motion-craft/` | MIT (+Apache parts) | `motion-laws.md` ("the first version is always one notch too fast"), shot vocabulary, beat sync, review checklist. |
| `motion-critique/critique.md` | MIT | The critic prompt for the two-critic review (section 5). |
| `sound/add-sound/` | MIT | How to source real music/SFX (Openverse: CC0/CC-BY only, verify per file, CREDITS) and edit it to picture (`references/craft.md`). Openverse/Freesound hosts are blocked by this workspace's network allowlist until the owner allows them. |
| `../sfx/cc0-library/` | CC0 per file (`LICENSES.md`, `catalog.json`), code MIT | 113 SFX (real Kenney/OGA recordings: impacts, paper, coins, keys, stamps, pops) + 15 CC0 music tracks, pre-measured (SFX −22 LUFS, music −16 LUFS). |

### Sound rules (from the sound skills, replacing mix7's flat ducking)
1. Real recorded SFX from `sfx/cc0-library` before synth; real music (CC0 library, or Instagram licensed audio via Metricool `audioConfiguration` with a VO-only mix) before the synth bed.
2. Music sits 18–20 dB under the voice and ducks a further 6–12 dB only while the voice speaks (attack 10–50 ms, release 250–700 ms); SFX duck ~9 dB under speech or sit in the pauses.
3. Peak targets by sound type: hit −4, whoosh −9, riser −12, click/pop −14, ambience −24 dBFS; match loudness within a type.
4. Place fast sounds by their arrival (first 60 ms within 6 dB of peak), risers by their end on the cut frame; sync within ±2 frames. Vary repeats ±1–3 semitones and ±1.5 dB. 1–3 hero hits per reel, silence before the hit.
5. Edit music to picture: drum entry on the first big cut, cuts on hard cuts with 10–20 ms fades, end on the track's own tail. Master −14 LUFS, ≤ −1 dBTP, re-measured after the AAC encode.

### The loop, every reel (no skipping)
1. Direction brief (section 1) + motionmaxxing's "every beat buys one belief" table + the screenshot-worthy hero moment.
2. Build the hardest beat first; stills; look.
3. Draft render at half scale → `look.py` → **two critics** (motion + design, `motion-critique/critique.md`), default reject → fix → repeat until motion is inside the human band and both accept.
4. Sound to picture (rules above), final render, `look.py --expect-audio` again, numbers into the reel's header comment.

### Owner decisions (11 Dec 2026)
- **Switch fully** to the motionmaxxing rules: no chrome (progress bar, brand chip, scene index), no kicker chips, no Backdrop3D blobs, no "new medium every scene". One connected world per reel, a carried object across cuts, one camera group. Keep the Sunlit palette, Darija VO and captions (now `Captions band`: solid ink band, hidden while a kinetic word is on screen).
- **Music = Instagram's licensed audio** through Metricool `instagramData.audioConfiguration` (`audioVolume` 15, `videoVolume` 100); the baked mix is voice + real SFX only (`mix8.py`). Search terms return candidate lists; pass the numeric `audioId`. Facebook gets the voice + SFX mix.
- Reference build: `src/reels/WebLeaveFilm.tsx` + `src/film/motion.ts`. Its look.py: motion 2.2 (light page; both critics accepted 2–3 for this look), G0/G2/G3 pass, cut-to-sound sync 57%, −14.0 LUFS, −3.0 dBTP. The two critics' round-1 notes that made the biggest difference: keep the page magnified (s ≥ 1.3) so its edges never show, make the thumb cause every scroll, never let a beat sit still > 1 s, end on the page itself (no web-footer CTA).
