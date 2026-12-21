const HIT_BASES = { single: 1, double: 2, homer: 4 };

export const results = ['single', 'double', 'homer', 'walk', 'out'];

// shortcut: on a hit, every runner advances as many bases as the batter; fine for a demo, not for real scoring.
export function replay(plays) {
  let bases = [false, false, false];
  let outs = 0;
  let runs = 0;
  return plays.map((play) => {
    if (outs === 3) return null;
    if (play === 'out') {
      outs += 1;
    } else if (play === 'walk') {
      const free = bases.indexOf(false);
      if (free === -1) runs += 1;
      else bases[free] = true;
    } else {
      const advance = HIT_BASES[play];
      const runners = [true, ...bases];
      bases = [false, false, false];
      runners.forEach((occupied, base) => {
        if (!occupied) return;
        if (base + advance > 3) runs += 1;
        else bases[base + advance - 1] = true;
      });
    }
    return { outs, runs };
  });
}
