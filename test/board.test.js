import test from 'node:test';
import assert from 'node:assert/strict';
import { SLOTS, initial, reduce, statusOf } from '../src/scripts/board.js';

const run = (...actions) => actions.reduce(reduce, initial);

test('plays recorded without signal wait on the phone, then sync', () => {
  const offline = run('record');
  assert.deepEqual(offline, { online: false, recorded: 4, synced: 0 });
  assert.equal(statusOf(offline), 'pending');
  const online = reduce(offline, 'toggle');
  assert.equal(online.synced, 4);
  assert.equal(statusOf(online), 'synced');
});

test('losing the signal keeps what was already synced', () => {
  const state = run('toggle', 'toggle', 'record');
  assert.deepEqual(state, { online: false, recorded: 4, synced: 3 });
});

test('the board never overflows and can be cleared', () => {
  const full = run('toggle', ...Array(20).fill('record'));
  assert.equal(full.recorded, SLOTS);
  assert.equal(full.synced, SLOTS);
  assert.equal(statusOf(reduce(full, 'reset')), 'empty');
});
