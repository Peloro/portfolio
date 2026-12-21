import test from 'node:test';
import assert from 'node:assert/strict';
import { SLOTS, initial, reduce } from '../src/scripts/sync.js';

test('the server merges both phones in game order and ignores a repeated send', () => {
  let state = reduce(initial, 'send', 0);
  assert.deepEqual(state.server, [1, 2, 4]);
  state = reduce(state, 'send', 1);
  assert.deepEqual(state.server, [1, 2, 3, 4]);
  assert.deepEqual(state.phones[1], [1, 2, 3, 4]);
  assert.deepEqual(state.phones[0], [1, 2, 4]);
  const again = reduce(state, 'send', 1);
  assert.deepEqual(again.server, state.server);
  assert.equal(again.status, 'repeated');
});

test('recording stops when the demo runs out of plays', () => {
  let state = initial;
  for (let i = 0; i < 20; i += 1) state = reduce(state, 'record', i % 2);
  assert.equal(Math.max(...state.phones.flat()), SLOTS);
  assert.equal(new Set(state.phones.flat()).size, SLOTS);
});
