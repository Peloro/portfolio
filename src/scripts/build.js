// Milliseconds for one diamond to reach an element and to build one of average size. Raise both to slow everything down.
const TRAVEL = 340;
const TRACE = 680;

/** How much work a piece is: 1 for an average one, less for a button, more for a panel. */
export const effort = ({ w, h }) => Math.min(2, Math.max(0.5, Math.sqrt(w * h) / 250));

/**
 * Hands each piece, in order, to whoever is free first, and fits the whole stage within `limit` ms.
 * `holders` has, per piece, the index of the earlier piece that must be finished first; -1 for none.
 */
export function plan(efforts, crew, limit, pace = 1, holders = []) {
  // Staggered starts, so the crew does not set off in step.
  const free = Array.from({ length: crew }, (_, i) => (i * TRAVEL * pace) / crew);
  const ends = [];
  const jobs = efforts.map((size, i) => {
    const worker = free.indexOf(Math.min(...free));
    const start = Math.max(free[worker], (ends[holders[i]] ?? 0) - TRAVEL * pace);
    const trace = start + TRAVEL * pace;
    const end = trace + TRACE * pace * size;
    free[worker] = ends[i] = end;
    return { worker, start, trace, end };
  });
  const scale = Math.min(1, limit / Math.max(...jobs.map((job) => job.end), 1));
  return jobs.map(({ worker, start, trace, end }) => ({ worker, start: start * scale, trace: trace * scale, end: end * scale }));
}

const overlaps = (a, b) => a.x < b.x + b.w && b.x < a.x + a.w && a.y < b.y + b.h && b.y < a.y + a.h;

/** First place around `box` where a label of `size` touches nothing in `taken` and stays inside `area`; null if none. */
export function freeSpot(box, size, taken, area) {
  const gap = 3;
  const left = box.x;
  const right = box.x + box.w - size.w;
  const above = box.y - size.h - gap;
  const below = box.y + box.h + gap;
  return (
    [
      [left, above],
      [right, above],
      [box.x + box.w + gap, box.y],
      [box.x + box.w + gap, box.y + box.h - size.h],
      [left, below],
      [right, below],
      [box.x - size.w - gap, box.y],
    ]
      .map(([x, y]) => ({ x, y, ...size }))
      .find((spot) => spot.x >= area.x && spot.y >= area.y && spot.x + spot.w <= area.x + area.w && spot.y + spot.h <= area.y + area.h && !taken.some((other) => overlaps(spot, other))) ?? null
  );
}

/** Share of each row's turn spent moving forward; the rest is the trip back to the next row. */
export const FORWARD = 0.85;

/**
 * clip-path keyframes that uncover an element in reading order, row by row.
 * `rows` are bottom edges from top to bottom and `steps` is, per row, how many even jumps it takes,
 * or the x of each stop, so text is uncovered a whole letter at a time.
 */
export function readingOrder(rows, width, height, steps) {
  const right = width + 8;
  const shape = (x, top, bottom) =>
    `polygon(-8px -8px, ${right}px -8px, ${right}px ${top}px, ${x}px ${top}px, ${x}px ${bottom}px, -8px ${bottom}px)`;
  return rows.flatMap((row, i) => {
    const top = i === 0 ? -8 : rows[i - 1];
    const bottom = i === rows.length - 1 ? height + 8 : row;
    const from = i / rows.length;
    const to = i === rows.length - 1 ? 1 : (i + FORWARD) / rows.length;
    const end = { offset: to, clipPath: shape(right, top, bottom), easing: 'step-end' };
    if (!Array.isArray(steps[i])) return [{ offset: from, clipPath: shape(-8, top, bottom), easing: `steps(${Math.max(1, steps[i])})` }, end];
    // The last stop is the row's end; every earlier one holds until the next.
    const stops = steps[i].slice(0, -1);
    return [
      { offset: from, clipPath: shape(-8, top, bottom), easing: 'step-end' },
      ...stops.map((x, k) => ({ offset: from + ((k + 1) / (stops.length + 1)) * (to - from), clipPath: shape(x, top, bottom), easing: 'step-end' })),
      end,
    ];
  });
}
