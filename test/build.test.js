import test from 'node:test';
import assert from 'node:assert/strict';
import { effort, freeSpot, plan, readingOrder } from '../src/scripts/build.js';

const mixed = (count) => Array.from({ length: count }, (_, i) => [0.5, 1, 2, 0.7][i % 4]);

test('every piece gets built within the limit', () => {
  const jobs = plan(mixed(17), 3, 1500);
  assert.equal(jobs.length, 17);
  assert.ok(Math.max(...jobs.map((job) => job.end)) < 1500.001);
  assert.deepEqual(plan([], 3, 1500), []);
});

test('rounding never makes a worker start before finishing, which browsers reject', () => {
  for (const crew of [1, 2, 4, 7]) for (let count = 1; count <= 40; count += 1) {
    const jobs = plan(mixed(count), crew, 2800);
    for (let worker = 0; worker < crew; worker += 1) {
      const own = jobs.filter((job) => job.worker === worker);
      own.forEach((job, i) => {
        assert.ok(job.start <= job.trace && job.trace <= job.end);
        if (i) assert.ok(job.start >= own[i - 1].end, `${count} pieces, crew of ${crew}`);
      });
    }
  }
});

test('bigger pieces take longer, and whoever finishes first takes the next one', () => {
  assert.ok(effort({ w: 150, h: 45 }) < effort({ w: 600, h: 400 }));
  const jobs = plan([2, 0.5, 0.5], 2, 9000);
  assert.ok(jobs[0].end - jobs[0].trace > jobs[1].end - jobs[1].trace);
  assert.deepEqual(jobs.map((job) => job.worker), [0, 1, 1]);
});

test('nothing inside a container starts before the container is open', () => {
  const holders = [-1, -1, 1, 1, 3, 3, -1];
  for (const crew of [1, 3, 7]) {
    const jobs = plan([1, 2, 0.5, 1, 0.5, 0.7, 1], crew, 1500, 1, holders);
    holders.forEach((holder, i) => assert.ok(holder === -1 || jobs[i].trace >= jobs[holder].end - 0.001));
    assert.ok(Math.max(...jobs.map((job) => job.end)) < 1500.001);
  }
});

test('a label moves away from neighbours and is dropped when there is no room', () => {
  const area = { x: 0, y: 0, w: 400, h: 300 };
  const box = { x: 50, y: 60, w: 200, h: 20 };
  const size = { w: 60, h: 12 };
  assert.deepEqual(freeSpot(box, size, [box], area), { x: 50, y: 45, w: 60, h: 12 });
  const heading = { x: 50, y: 35, w: 80, h: 22 };
  assert.deepEqual(freeSpot(box, size, [box, heading], area), { x: 190, y: 45, w: 60, h: 12 });
  assert.deepEqual(freeSpot(box, size, [box], { x: 45, y: 55, w: 300, h: 200 }), { x: 253, y: 60, w: 60, h: 12 });
  assert.equal(freeSpot(box, size, [{ x: 0, y: 0, w: 400, h: 300 }], area), null);
});

test('reading order covers the whole element and keeps its keyframes in order', () => {
  const frames = readingOrder([20, 40, 60], 100, 60, [5, 5, 0]);
  assert.equal(frames.length, 6);
  assert.equal(frames[0].offset, 0);
  assert.equal(frames.at(-1).offset, 1);
  frames.slice(1).forEach((frame, i) => assert.ok(frame.offset >= frames[i].offset));
  assert.match(frames.at(-1).clipPath, /108px 68px/);
  assert.equal(frames[4].easing, 'steps(1)');
});

test('reading order can stop at given edges, so no letter is shown cut', () => {
  const frames = readingOrder([30], 120, 30, [[20, 55, 70, 110]]);
  const xs = frames.map((frame) => Number(frame.clipPath.split(', ')[3].split('px')[0]));
  assert.deepEqual(xs, [-8, 20, 55, 70, 128]);
  frames.slice(1).forEach((frame, i) => assert.ok(frame.offset > frames[i].offset));
  assert.equal(frames.at(-1).offset, 1);
});
