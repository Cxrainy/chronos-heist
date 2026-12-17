# 21 TIME-CRACKS: THE CHRONOS HEIST — contract (round 2, 2026-12-17)

Theme: museum anachronism heist. 3 scenes x 7 differences = 21. All English.
Repo: Cxrainy/chronos-heist. Bounty: best-spot-the-difference-game-20261216-0400.

## Architecture (classic scripts, globals, zero deps, zero network)
- game/index.html — HUD/UI/CSS, loads src/logic.js, src/render.js, src/scenes.js, src/main.js
- game/src/logic.js — pure logic, window.Logic + module.exports guard for node tests
- game/src/render.js — window.Art primitives (Canvas 2D)
- game/src/scenes.js — window.SCENES data + paint functions
- game/src/main.js — state machine, input, timer, hints, audio, ?shot= modes

## Coordinates
Diff coords normalized 0..1000 x/y inside one panel; r = radius (normalized, 55..95).
Panel canvas internal size 560x540 each.

## Logic API (logic.js)
Logic.hitTest(diffs, x, y, foundIds) -> diff or null (nearest within r, skip found)
Logic.remaining(diffs, foundIds) -> number
Logic.scoreFor(streak) -> points (100 + 25*streak capped)
Logic.MISS_PENALTY = 5 (seconds), Logic.HINTS = 3

## Art primitives (render.js) — all take ctx first, flat bold shapes, thick outlines
Art.rr(ctx,x,y,w,h,r,fill,stroke) rounded rect
Art.circle(ctx,x,y,r,fill,stroke)
Art.tri(ctx,x1,y1,x2,y2,x3,y3,fill,stroke)
Art.line(ctx,x1,y1,x2,y2,w,color)
Art.text(ctx,str,x,y,size,color,align,weight)
Art.trex(ctx,x,y,s,mode) mode 'bone'|'cyber'|'stone' — big T-Rex profile facing right, s=height px
Art.thief(ctx,x,y,s,pose) scarlet thief with sack, pose 'run'|'hide'
Art.egg(ctx,x,y,s,mode) mode 'gold'|'stone'|'cracked'
Art.sarcophagus(ctx,x,y,s,open)
Art.statue(ctx,x,y,s,mode) mode 'marble'|'vr'|'gold'
Art.pyramid(ctx,x,y,s)
Art.plane(ctx,x,y,s,mode) mode 'daVinci'|'jet'
Art.laser(ctx,x1,y1,x2,y2,on)
Art.spot(ctx,x,y,s,on) ceiling spotlight cone
Art.plant(ctx,x,y,s,mode) mode 'fern'|'cactus'|'palm'
Art.sign(ctx,x,y,w,text,bg,fg)

## Scenes (scenes.js)
window.SCENES = [ {id:'prehistoric', name:'PREHISTORIC WING', sub:'...', diffs:[{id,x,y,r,label} x7], paint(ctx,w,h,variant,t)} x3 ]
variant 0 = left/original, 1 = right/changed. Same paint fn both panels; 7 anachronism
differences switch on variant at diff locations. Big elements, high contrast:
S1 Prehistoric: yellow wall, giant T-Rex center (bone vs cyber = diff 1), thief, egg, lasers.
S2 Egyptian: teal/gold tomb, sarcophagus vs cryo-pod, scarabs vs drones, hieroglyphs vs code.
S3 Renaissance: plum gallery, statues, da Vinci plane vs jet, paintings.
Diff labels English story beats. Diffs spread across panel, r>=55.

## Main (main.js)
States: title -> play -> sceneClear -> win. HUD: scene name, found x/7, remaining counter,
timer, score, streak, hints left. Click either panel: hit -> cyan ring markers BOTH panels +
burst + sound; miss -> red X shake, -5s. H hint (pulse unfound), P pause, arrows+Enter keyboard
cursor, 1/2/3 scene select on title, R restart. WebAudio synth blips. localStorage best.
?shot=title|play|late|win deterministic staged states: play = scene1 found 3 remaining 4;
late = scene3 found 6 remaining 1; win = results. No randomness in shot mode.

## Screenshots
1280x800, <200KiB: 1-play.jpg cover (scene1, 3 found rings, remaining 4), 2-title.jpg,
3-late.jpg, 4-win.jpg.
