# SPEC: 21 TIME-CRACKS: THE CHRONOS HEIST

## 1. Overview

A browser-based spot-the-difference game. The player inspects paired panels in three museum wings and locates 21 anachronisms. Target: a single-session game of 10 to 15 minutes.

## 2. Goals

- Clear, readable differences that reward close looking, not guesswork.
- Fair difficulty curve: wing 1 is easiest, wing 3 is hardest.
- Full playability with keyboard only or mouse only.
- Zero external asset dependencies; audio is synthesized with WebAudio.

## 3. Scenes

| Wing | Scene | Theme | Palette | Differences | Difficulty |
|---|---|---|---|---|---|
| 1 | Ancient Hall | Egyptian and Greek antiquities | Ochre, sand, teal | 7 | Easy |
| 2 | Medieval Gallery | Tapestries, armor, manuscripts | Crimson, gold, slate | 7 | Medium |
| 3 | Modern Atrium | Industrial and 20th-century art | Steel, neon, grey | 7 | Hard |

Each scene is a pair of 1280x800 images: `original` and `altered`. The altered image differs only at the 7 defined anachronism regions.

## 4. Diff List Summary

Each anachronism is defined as a region (x, y, width, height), a type, and a short label used for accessibility text. Types: `added`, `removed`, `recolored`, `shifted`.

| Wing | Count | Types present | Examples |
|---|---|---|---|
| Ancient | 7 | added, recolored, removed | Wristwatch on a statue, neon-coloured scarab, missing torch |
| Medieval | 7 | added, shifted, recolored | Wall clock in a tapestry, knight's visor swapped, banner colour change |
| Modern | 7 | removed, shifted, added | Missing gallery placard, bowl moved off plinth, extra ceiling lamp |

Total: 21 anachronisms. Each region has a tolerance margin of 12 px around its bounds to make clicks forgiving without making regions overlap.

## 5. Gameplay Rules

- **Find**: A click inside an unfound region counts as a find. Awards base points times the current streak multiplier.
- **Miss**: A click outside all regions resets the streak to x1 and plays a miss sound. Misses carry no point penalty.
- **Streak**: Multiplier increases by 1 every 2 consecutive finds, capped at x5.
- **Hint spark**: 3 per run. Lights a glow around one random unfound region for 3 seconds. Using a spark ends the current streak bonus for that find.
- **Wing completion**: Finding all 7 regions in a wing unlocks the next. Wing bonus = 100 times the wing number.
- **Final score**: Sum of find points + wing bonuses + 50 points per unused hint spark.

## 6. Controls

- **Mouse**: Click panel to select. Hover shows cursor. Click HUD icons for hint, pause, mute.
- **Keyboard**: Arrow keys move the cursor across the right panel. `Enter` or `Space` selects. `H` hint, `Esc` pause, `M` mute.
- **Focus**: The cursor is always visible during keyboard play. Switching to mouse hides it until the next key press.

## 7. Audio (WebAudio)

- Ambient drone: two detuned oscillators with slow LFO, volume 0.05.
- Find: rising two-note chime.
- Miss: short low buzz.
- Hint: soft bell.
- Wing complete: four-note arpeggio.
- All sounds are generated at runtime. Audio starts only after the first user gesture to satisfy browser autoplay rules.

## 8. Screenshot Plan

For the README and the make.fun submission:

1. Title screen with the wing map.
2. Ancient Hall split view with two differences found (crack marks visible).
3. Medieval Gallery with a hint spark glow active.
4. Modern Atrium with the streak multiplier at x5.
5. Wing-complete overlay with score breakdown.
6. Keyboard cursor highlighting a region on the right panel.

Capture at 1280x800, PNG, no browser chrome. Store in `docs/screenshots/`.

## 9. Architecture

```
chronos-heist/
├── serve.ts              # Static file server (Node.js, TypeScript)
├── index.html            # Entry page, canvas container, HUD markup
├── src/
│   ├── main.ts           # Bootstrap, game loop, screen state machine
│   ├── scenes.ts         # Scene definitions and wing order
│   ├── diffs.ts          # 21 anachronism regions and types
│   ├── input.ts          # Mouse and keyboard handling, cursor state
│   ├── scoring.ts        # Find points, streak, hints, wing bonuses
│   ├── hints.ts          # Hint spark selection and glow rendering
│   ├── audio.ts          # WebAudio context, ambient drone, SFX
│   └── render.ts         # Panel drawing, crack marks, HUD
├── assets/
│   ├── ancient-original.png
│   ├── ancient-altered.png
│   ├── medieval-original.png
│   ├── medieval-altered.png
│   ├── modern-original.png
│   └── modern-altered.png
├── docs/
│   └── screenshots/
├── README.md
└── SPEC.md
```

Notes:
- No build step. `serve.ts` serves the project root directly.
- Modules use ES imports and load in the browser as `type="module"`.
- Game state lives in `main.ts`; other modules are pure functions or hold narrow state.
