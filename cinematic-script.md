# Harry Potter — Teaser Cinematic Script ("Skyfire")

A scroll-scrubbable atmospheric **teaser**: a lone student on a broom flees across the
Hogwarts sky, dragons close in, one rushes the camera and engulfs the frame in fire,
everything burns to ash and pitch black — and **Dobby** rises from the dark.

Built with the script-first, keyframe-chained Kling i2v pipeline
(`references/scripted-kling-cinematic.md`). 6 shots, ~32–38s, ~$3–5.

---

## STYLE BIBLE (paste into every prompt)
> Dark fantasy, cinematic film still, photoreal, dusk over a vast Gothic castle of
> spires and towers on a cliff (Hogwarts-inspired), heavy volumetric mist and low
> cloud, moody teal-and-amber color, dramatic rim light, deep shadows, subtle film
> grain, anamorphic, 16:9. Dragon = massive black wyvern with bronze horns and a
> bronze-spiked crest down its neck and tail, leathery bat wings, yellow cat-slit
> eyes (Hungarian Horntail). Student = young wizard in dark school robes on a sleek
> wooden racing broomstick, small/silhouetted.

- Render target: **1280×720** (normalize every keyframe to this).
- Audio: OFF (site supplies score).
- Motion rule: slow + singular per clip; same camera for shots 1→2 (real chase).

---

## KEYFRAME LIST (N clips = 6 → these stills)
| ID | File | Moment |
|----|------|--------|
| KF1 | `keyframes/01-sky-establish.png` | Wide twilight sky over the castle, empty (broom just entering low) |
| KF2 | `keyframes/02-broom-recede.png` | Tiny student on broom receding into mid-sky |
| KF3a | `keyframes/03-chase-enter.png` | Dragon huge in foreground seen FROM BEHIND, just swept in over the camera, boy small ahead |
| KF3b | `keyframes/03-chase-far.png` | Dragon (from behind) receding deeper, chasing the boy toward the castle; 3rd dragon in far bg |
| KF4 | `keyframes/04-lunge-enter.png` | Horntail entering from LEFT, mid-distance, banking toward lens |
| KF5 | `keyframes/05-jaws.png` | Horntail HUGE, jaws wide open at camera, fire building in throat |
| KF6a | `keyframes/06-fire-erupt.png` | Dragon blasting a torrent of fire from its mouth at the lens |
| KF6b | `keyframes/06-fire-fill.png` | Whole frame engulfed in roaring fire, near-white hot core |
| KF7 | `keyframes/07-ash-black.png` | Drifting embers/ash on near-black, settling to pitch black |
| KF8 | `keyframes/08-dobby.png` | Dobby rising from bottom-left on black, huge eyes catching light |

---

## SHOT-BY-SHOT

### Shot 1 — "The Flight"  (locked wide, ~6s)
- **Camera:** locked high wide, looking across the sky; castle low in frame.
- **Start → End:** KF1 → KF2.
- **Motion:** the student on the broom glides AWAY from camera, shrinking into the
  misty distance. Clouds drift. Nothing else yet.
- **Prompt:** `<STYLE BIBLE> A lone young wizard on a broom flies away from camera,
  receding into a vast misty twilight sky above a distant Gothic castle. Slow,
  graceful gliding motion, drifting clouds, cinematic, no other creatures yet.`

### Shot 2 — "The Chase"  (SAME locked wide / camera BEHIND the dragon, ~6s)
- **Camera:** behind the action, same world as Shot 1. We see the dragon's BACK and
  wings as it flies away into depth — so it reads as a real chase, not a morph.
- **Entrance:** the dragon comes from BEHIND the viewer and sweeps over/past the
  camera into the frame (hide the Shot 1→2 join with a quick whoosh/whip).
- **Start → End:** KF3a (dragon huge in foreground, from behind) → KF3b (dragon
  smaller, deeper, chasing the boy toward the castle).
- **Motion:** the dragon powers forward and recedes after the tiny fleeing wizard;
  both shrink toward the castle; wings beating. 3rd dragon drifts in the far bg.
- **Prompt:** `<STYLE BIBLE> Seen from behind, a massive black bronze-crested dragon
  beats its wings and surges away from camera into a misty twilight sky, chasing a
  tiny distant wizard on a broom toward a far Gothic castle; both recede into depth,
  a second dragon silhouette drifts across the far background. Cinematic chase.`

### Shot 3 — "The Lunge"  (new framing — planned CUT, ~5s)
- **Camera:** lower, closer; the Horntail enters frame LEFT and banks toward lens.
- **Start → End:** KF4 → KF5.
- **Motion:** the dragon rushes from left toward the camera, growing huge, jaws
  beginning to open. Ends with jaws WIDE at the lens.
- **Prompt:** `<STYLE BIBLE> A huge black Hungarian Horntail dragon rushes in from
  the left straight toward the camera, growing enormous, mouth opening wide, yellow
  eyes blazing, bronze horns flaring, leathery wings filling the frame. Menacing,
  fast approach.`

### Shot 4 — "The Fire"  (continues from KF5, ~5s)
- **Camera:** locked on the open maw.
- **Start → End:** chain from Shot 3 last frame → KF6.
- **Motion:** fire ERUPTS from the open jaws and rushes the lens until the whole
  frame is roaring flame with a near-white core. Heat distortion, embers.
- **Prompt:** `<STYLE BIBLE> Roaring fire erupts from the dragon's open mouth toward
  the camera and completely engulfs the frame in flames, embers and smoke, blazing
  near-white hot core, intense heat distortion.`

### Shot 5 — "Ash to Black"  (THE SEAM, ~5s)
- **Camera:** locked.
- **Start → End:** chain from Shot 4 last frame (fire) → KF7.
- **Motion:** the flames die into a storm of drifting orange embers and grey ash
  that settles and fades to PITCH BLACK. This is where any imperfection in the join
  is hidden.
- **Prompt:** `<STYLE BIBLE> The flames burn down into a slow drift of glowing
  orange embers and falling grey ash on a darkening screen, everything fading and
  settling into pure pitch black. Quiet, smoky, dying light.`

### Shot 6 — "Dobby"  (on black, wide, ~5s)
- **Camera:** locked wide on the black void.
- **Start → End:** KF7 (pitch black) → KF8 (Dobby walked into the bottom-left).
- **Motion:** out of the darkness, a tiny full-body **Dobby** walks in from the
  bottom-left corner — small (~10–20% of frame height), rim-lit, mid-stride, a single
  ember drifting near him. The vast black frame dwarfs him. Hold. End.
- **Prompt:** `Cinematic close shot on pitch black. A small house-elf with brown
  skin, enormous round glassy green eyes the size of tennis balls, long pencil-thin
  nose and big bat-like pointed ears slowly rises into frame from the bottom-left,
  lit by a soft rim light, looking up with wide innocent eyes. A single ember drifts.
  Photoreal, moody, shallow depth of field.`

---

## TRANSITIONS / EDIT NOTES
- Shots 1→2: butt-join (same camera, frames pre-matched).
- Shots 2→3: hard cut on the dragon entrance (or a quick whip) — camera changes.
- Shots 3→4→5: chained frames; continuous burn.
- Shots 5→6: fade through black (free seam).
- One grade + grain across all; then scrub-encode (dense keyframes) for the site.

## COST
6 clips × ~$0.42 (5s, audio off) ≈ **$2.5** clean; budget **$4–6** with re-rolls.
Validate Shots 1–2 first before committing the rest.
