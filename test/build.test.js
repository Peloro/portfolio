import test from 'node:test';
import assert from 'node:assert/strict';
import { freeSpot, plan, readingOrder } from '../src/scripts/build.js';

test('every piece gets built, close to the limit, and no worker is in two places', () => {
  const jobs = plan(17, 3, 1500);
  assert.equal(jobs.length, 17);
  assert.ok(Math.max(...jobs.map((job) => job.end)) < 1500 * 1.1);
  for (const worker of [0, 1, 2]) {
    const own = jobs.filter((job) => job.worker === worker);
    own.slice(1).forEach((job, i) => assert.ok(job.start >= own[i].end));
  }
  assert.deepEqual(plan(0, 3, 1500), []);
});

test('rounding never makes a worker start before finishing, which browsers reject', () => {
  for (const crew of [2, 4]) for (let count = 1; count <= 40; count += 1) {
    const jobs = plan(count, crew, 2800);
    jobs.forEach((job, i) => {
      assert.ok(job.start <= job.trace && job.trace <= job.end);
      if (jobs[i + crew]) assert.ok(jobs[i + crew].start >= job.end, `${count} pieces, crew of ${crew}`);
    });
  }
});

test('a label moves away from neighbours and is dropped when there is no room', () => {
  const area = { w: 400, h: 300 };
  const box = { x: 50, y: 60, w: 200, h: 20 };
  const size = { w: 60, h: 12 };
  assert.deepEqual(freeSpot(box, size, [box], area), { x: 50, y: 45, w: 60, h: 12 });
  const heading = { x: 50, y: 35, w: 80, h: 22 };
  assert.deepEqual(freeSpot(box, size, [box, heading], area), { x: 190, y: 45, w: 60, h: 12 });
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
