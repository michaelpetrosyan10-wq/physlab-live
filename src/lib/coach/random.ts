/** Random choices that can be repeated: the same seed always gives the same problem. */
export interface Random {
  /** A whole number from `low` to `high`, both included. */
  int: (low: number, high: number) => number;
  pick: <T>(list: readonly T[]) => T;
  /** Several different ones. */
  some: <T>(list: readonly T[], count: number) => T[];
  shuffle: <T>(list: readonly T[]) => T[];
  /** 1 or -1. */
  sign: () => 1 | -1;
  chance: (share: number) => boolean;
  /** A whole number that is none of the ones to avoid, such as 0 or 1. */
  not: (low: number, high: number, avoid: readonly number[]) => number;
}

export function random(seed: number): Random {
  let state = (seed ^ 0x9e3779b9) >>> 0;
  const next = () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = state;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  const int = (low: number, high: number) => low + Math.floor(next() * (high - low + 1));
  const shuffle = <T>(list: readonly T[]): T[] => {
    const out = [...list];
    for (let i = out.length - 1; i > 0; i--) { const j = int(0, i); [out[i], out[j]] = [out[j], out[i]]; }
    return out;
  };
  return {
    int, shuffle,
    pick: (list) => list[int(0, list.length - 1)],
    some: (list, count) => shuffle(list).slice(0, count),
    sign: () => (next() < 0.5 ? -1 : 1),
    chance: (share) => next() < share,
    not: (low, high, avoid) => {
      const free = Array.from({ length: high - low + 1 }, (_, i) => low + i).filter((n) => !avoid.includes(n));
      if (!free.length) throw new Error("nothing left to choose from");
      return free[int(0, free.length - 1)];
    },
  };
}
