'use strict';

function hasFound(foundIds, id) {
  if (Array.isArray(foundIds)) {
    return foundIds.includes(id);
  }
  if (foundIds instanceof Set) {
    return foundIds.has(id);
  }
  return false;
}

function hitTest(diffs, x, y, foundIds) {
  if (
    !Array.isArray(diffs) ||
    !Number.isFinite(x) ||
    !Number.isFinite(y) ||
    x < 0 ||
    x > 1000 ||
    y < 0 ||
    y > 1000
  ) {
    return null;
  }

  let nearest = null;
  let nearestDistance = Infinity;

  for (let i = 0; i < diffs.length; i += 1) {
    const diff = diffs[i];
    if (diff == null || hasFound(foundIds, diff.id)) {
      continue;
    }

    const dx = x - diff.x;
    const dy = y - diff.y;
    const distance = Math.sqrt(dx * dx + dy * dy);

    if (
      distance <= diff.r &&
      (nearest === null || distance < nearestDistance)
    ) {
      nearest = diff;
      nearestDistance = distance;
    }
  }

  return nearest;
}

function remaining(diffs, foundIds) {
  if (!Array.isArray(diffs)) {
    return 0;
  }

  let count = 0;
  for (let i = 0; i < diffs.length; i += 1) {
    const diff = diffs[i];
    const id = diff == null ? undefined : diff.id;
    if (!hasFound(foundIds, id)) {
      count += 1;
    }
  }
  return count;
}

function scoreFor(streak) {
  return 100 + 25 * Math.min(Math.max(streak, 0), 8);
}

function validateScenes(scenes) {
  if (!Array.isArray(scenes)) {
    return ['scenes must be an array'];
  }

  const errors = [];

  for (let sceneIndex = 0; sceneIndex < scenes.length; sceneIndex += 1) {
    const scene = scenes[sceneIndex];
    const diffs = scene == null ? undefined : scene.diffs;
    const sceneNumber = sceneIndex + 1;

    if (!Array.isArray(diffs) || diffs.length !== 7) {
      errors.push(`Scene ${sceneNumber} must have exactly 7 diffs`);
    }

    if (!Array.isArray(diffs)) {
      continue;
    }

    const seenIds = new Set();

    for (let diffIndex = 0; diffIndex < diffs.length; diffIndex += 1) {
      const diff = diffs[diffIndex] == null ? {} : diffs[diffIndex];
      const prefix = `Scene ${sceneNumber}, diff ${diffIndex + 1}:`;

      if (
        !Number.isFinite(diff.x) ||
        diff.x < 0 ||
        diff.x > 1000
      ) {
        errors.push(`${prefix} x must be a finite number between 0 and 1000`);
      }

      if (
        !Number.isFinite(diff.y) ||
        diff.y < 0 ||
        diff.y > 1000
      ) {
        errors.push(`${prefix} y must be a finite number between 0 and 1000`);
      }

      if (
        !Number.isFinite(diff.r) ||
        diff.r < 40 ||
        diff.r > 120
      ) {
        errors.push(`${prefix} r must be a finite number between 40 and 120`);
      }

      if (seenIds.has(diff.id)) {
        errors.push(`${prefix} duplicate id`);
      } else {
        seenIds.add(diff.id);
      }

      if (
        typeof diff.label !== 'string' ||
        diff.label.trim().length === 0
      ) {
        errors.push(`${prefix} label must be a non-empty string`);
      }
    }
  }

  return errors;
}

const Logic = {
  hitTest,
  remaining,
  scoreFor,
  validateScenes,
  MISS_PENALTY: 5,
  HINTS: 3
};

if (typeof window !== 'undefined') {
  window.Logic = Logic;
}

globalThis.Logic = Logic;

if (typeof module !== 'undefined' && module.exports) {
  module.exports = Logic;
}
