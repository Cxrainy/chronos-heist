import test from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const Logic = require('../game/src/logic.js');

const diffs = [
  { id: 'a', x: 100, y: 100, r: 50, label: 'Difference A' },
  { id: 'b', x: 140, y: 100, r: 50, label: 'Difference B' },
  { id: 'c', x: 500, y: 500, r: 80, label: 'Difference C' }
];

function makeScene() {
  return {
    label: 'Test scene',
    diffs: Array.from({ length: 7 }, function (_, index) {
      return {
        id: 'diff-' + index,
        x: 100 + index * 10,
        y: 200,
        r: 50,
        label: 'Difference ' + index
      };
    })
  };
}

test('exports the miss penalty and hint count', () => {
  assert.equal(Logic.MISS_PENALTY, 5);
  assert.equal(Logic.HINTS, 3);
});

test('hitTest returns a diff when the point is at its center', () => {
  const hit = Logic.hitTest(diffs, 500, 500, new Set());
  assert.equal(hit, diffs[2]);
});

test('hitTest includes points exactly on the radius boundary', () => {
  const hit = Logic.hitTest([diffs[0]], 150, 100, new Set());
  assert.equal(hit, diffs[0]);
});

test('hitTest returns null when no diff contains the point', () => {
  assert.equal(Logic.hitTest(diffs, 900, 900, new Set()), null);
});

test('hitTest skips IDs contained in a Set', () => {
  const hit = Logic.hitTest(
    [diffs[0]],
    100,
    100,
    new Set(['a'])
  );
  assert.equal(hit, null);
});

test('hitTest skips IDs contained in an array', () => {
  const hit = Logic.hitTest([diffs[0]], 100, 100, ['a']);
  assert.equal(hit, null);
});

test('hitTest chooses the nearest overlapping diff', () => {
  const hit = Logic.hitTest(diffs, 128, 100, new Set());
  assert.equal(hit.id, 'b');
});

test('hitTest chooses the next nearest diff when the nearest is found', () => {
  const hit = Logic.hitTest(diffs, 110, 100, new Set(['a']));
  assert.equal(hit.id, 'b');
});

test('remaining counts all diffs when none are found', () => {
  assert.equal(Logic.remaining(diffs, new Set()), 3);
  assert.equal(Logic.remaining(diffs), 3);
});

test('remaining excludes found IDs from a Set', () => {
  assert.equal(Logic.remaining(diffs, new Set(['a'])), 2);
});

test('remaining accepts an array and ignores unrelated found IDs', () => {
  assert.equal(Logic.remaining(diffs, ['a', 'c', 'unknown']), 1);
  assert.equal(Logic.remaining(diffs, ['a', 'b', 'c']), 0);
});

test('scoreFor starts at 100 and adds 25 per streak level', () => {
  assert.equal(Logic.scoreFor(0), 100);
  assert.equal(Logic.scoreFor(1), 125);
  assert.equal(Logic.scoreFor(4), 200);
});

test('scoreFor caps the streak bonus at level eight', () => {
  assert.equal(Logic.scoreFor(8), 300);
  assert.equal(Logic.scoreFor(9), 300);
  assert.equal(Logic.scoreFor(100), 300);
});

test('validateScenes accepts a valid scene', () => {
  assert.deepEqual(Logic.validateScenes([makeScene()]), []);
});

test('validateScenes rejects scenes without exactly seven diffs', () => {
  const scene = makeScene();
  scene.diffs.pop();

  const errors = Logic.validateScenes([scene]);
  assert.equal(errors.length, 1);
  assert.match(errors[0], /exactly 7 diffs/i);
});

test('validateScenes rejects coordinates outside 0 through 1000', () => {
  const scene = makeScene();
  scene.diffs[0].x = -1;
  scene.diffs[1].y = 1001;

  const errors = Logic.validateScenes([scene]);
  assert.ok(errors.some((error) => /x must be/.test(error)));
  assert.ok(errors.some((error) => /y must be/.test(error)));
});

test('validateScenes rejects radii outside 40 through 120', () => {
  const scene = makeScene();
  scene.diffs[0].r = 39;
  scene.diffs[1].r = 121;

  const errors = Logic.validateScenes([scene]);
  assert.equal(errors.filter((error) => /r must be/.test(error)).length, 2);
});

test('validateScenes rejects duplicate diff IDs', () => {
  const scene = makeScene();
  scene.diffs[1].id = scene.diffs[0].id;

  const errors = Logic.validateScenes([scene]);
  assert.ok(errors.some((error) => /duplicate id/i.test(error)));
});

test('validateScenes rejects empty and whitespace-only labels', () => {
  const scene = makeScene();
  scene.diffs[0].label = '  \t ';

  const errors = Logic.validateScenes([scene]);
  assert.ok(errors.some((error) => /label must be a non-empty/i.test(error)));
});

test('validateScenes returns an error for a non-array scene collection', () => {
  const errors = Logic.validateScenes(null);
  assert.equal(errors.length, 1);
  assert.match(errors[0], /must be an array/i);
});
