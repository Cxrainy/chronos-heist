# 21 TIME-CRACKS: THE CHRONOS HEIST

[![make.fun · best-spot-the-difference-game-20261216-0400](https://make.fun/badge/best-spot-the-difference-game-20261216-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/Cxrainy/chronos-heist/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/Cxrainy/chronos-heist/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)

Built for the make.fun bounty [Make the best spot the difference game](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400) ($100 USDC).

A spot-the-difference game set inside a museum where time itself is fraying. Three wings hold paintings, dioramas, and artifacts that have been quietly altered by anachronisms: a wristwatch in a medieval hall, a jet contrail over a Renaissance harbor. Find all 21 before the timeline closes.

## Features

- **3 museum wings**: Ancient, Medieval, and Modern, each with its own scene and palette.
- **21 anachronisms**: 7 per wing, each a single visual change between the original and altered panels.
- **3 hint sparks**: Limited hints per run. Each spark lights a soft glow around one unfound difference.
- **Streak scoring**: Consecutive correct finds build a multiplier (x1 up to x5). A wrong click resets the streak.
- **Keyboard and mouse**: Full play with either input. Mouse clicks, or arrow keys to move a cursor and Enter or Space to select.
- **WebAudio**: Procedurally generated ambience and sound effects for finds, misses, hints, and wing completion. No audio files required.

## How to Play

1. Start a run from the title screen.
2. Pick a wing. Compare the left panel (original) with the right panel (altered).
3. Click the right panel where you see a difference. Each correct find marks a crack on the frame.
4. A miss costs your streak. Use a hint spark (`H`) if you are stuck.
5. Find all 7 differences in a wing to unlock the next. Clear all 3 wings to finish the heist.

Your score combines base points per find, the streak multiplier, and a bonus for unused hint sparks.

## Controls

| Action | Mouse | Keyboard |
|---|---|---|
| Select difference | Click right panel | `Enter` / `Space` |
| Move cursor | Hover | Arrow keys |
| Use hint spark | Click hint icon | `H` |
| Pause | Click pause icon | `Esc` |
| Mute audio | Click speaker icon | `M` |

## Running Locally

Requirements: Node.js 23.6 or newer (native TypeScript type stripping). On Node 22.6+, use `node --experimental-strip-types serve.ts`.

```bash
git clone https://github.com/Cxrainy/chronos-heist.git
cd chronos-heist
node serve.ts
```

Then open `http://localhost:3000` in your browser.

## License

MIT
