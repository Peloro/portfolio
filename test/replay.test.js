import test from 'node:test';
import assert from 'node:assert/strict';
import { replay } from '../src/scripts/replay.js';

const last = (...plays) => replay(plays).at(-1);

test('correcting an early play changes everything after it', () => {
  assert.deepEqual(replay(['single', 'out', 'walk', 'double', 'out']).map((s) => s.runs), [0, 0, 0, 1, 1]);
  assert.deepEqual(replay(['single', 'homer', 'walk', 'double', 'out']).map((s) => s.runs), [0, 2, 2, 2, 2]);
});

test('walks only force runners when the bases behind them are full', () => {
  assert.equal(last('walk', 'walk', 'walk').runs, 0);
  assert.equal(last('walk', 'walk', 'walk', 'walk').runs, 1);
  assert.equal(last('double', 'walk', 'double').runs, 1);
});

test('a homer clears the bases and the third out ends the inning', () => {
  assert.equal(last('walk', 'walk', 'walk', 'homer').runs, 4);
  assert.deepEqual(replay(['out', 'out', 'out', 'homer']).at(-1), null);
});
