import { flattenGround, makeRng, pieceCount, dropIn, jolt, rollOff, step, TICK } from '../physics';

describe('scrap pile physics', () => {
  it('draws the same pile on every load: the random numbers come from a fixed seed', () => {
    const a = makeRng(7);
    const b = makeRng(7);
    const first = [a(), a(), a()];
    expect([b(), b(), b()]).toEqual(first);
    first.forEach(n => expect(n > 0 && n < 1).toBe(true));
  });

  it('scales the piece count with the area, between 14 and 70', () => {
    expect(pieceCount(360, 200)).toBe(14);
    expect(pieceCount(4000, 2000)).toBe(70);
    expect(pieceCount(1440, 500)).toBeGreaterThan(pieceCount(1024, 500));
  });

  it('turns holes inside a word and the gap to the next word into a floor at cap height, keeping the accent bump', () => {
    // 10 columns of 2 px; letters cap at y=40, an accent rises to y=30 in column 2, a counter (hole) drops to y=90
    const cols = [100, 40, 30, 90, 40, 100, 100, 40, 40, 100];
    const words = [
      [2, 9, 40], // first word: x 2..9 px -> columns 1..4
      [14, 19, 40], // next word on the same line: the gap (column 5, 6) becomes floor too
    ];
    expect(flattenGround(cols, words)).toEqual([100, 40, 30, 40, 40, 40, 40, 40, 40, 40]);
  });

  it('leaves no piece inside the letters, the floor or the edges once the pile settles', () => {
    const W = 200;
    const H = 120;
    // ground: floor at y=110, a block (a letter) from x=60 to x=120 whose top is y=70
    const ground = Array.from({ length: W / 2 }, (_, c) =>
      c * 2 >= 60 && c * 2 <= 120 ? 70 : 110
    );
    const rng = makeRng(3);
    const pieces = Array.from({ length: 12 }, () => ({ r: 9, cham: 0 }));
    pieces.forEach(p => dropIn(p, W, rng));
    for (let i = 0; i < 1500; i++) step(pieces, ground, W, H);

    for (const p of pieces) {
      expect(p.x).toBeGreaterThanOrEqual(p.r - 0.5);
      expect(p.x).toBeLessThanOrEqual(W - p.r + 0.5);
      expect(p.y).toBeLessThanOrEqual(H - p.r + 0.5);
      for (let c = 0; c < ground.length; c++) {
        const gx = c * 2;
        const gy = ground[c];
        if (Math.abs(gx - p.x) >= p.r) continue;
        // centre above the ground point: at least r away from it; centre below it would mean the piece sank in
        expect(p.y).toBeLessThan(gy);
        expect(Math.hypot(p.x - gx, p.y - gy)).toBeGreaterThan(p.r - 1);
      }
    }
  });
});

describe('living pile', () => {
  const W = 200;
  const H = 120;
  const flat = (y = 100) => Array.from({ length: W / 2 }, () => y);
  // a piece of radius 10 sitting still on the ground line y=floor
  const resting = (x, born, floor = 100) => ({
    vao: true,
    cham: 3,
    r: 10,
    x,
    y: floor - 10,
    px: x,
    py: floor - 10,
    born,
  });

  it('rolls off the earliest-dropped settled piece that nothing rests on, toward the nearer edge, after a little hop', () => {
    const under = resting(100, 0); // dropped first, but another piece rests on it
    const onTop = { ...resting(100, 4), y: 71, py: 71 };
    const sliding = { ...resting(60, 1), px: 59 };
    const oldest = resting(30, 2);
    const pieces = [onTop, under, sliding, resting(160, 3), oldest];

    expect(rollOff(pieces, flat(), W, 300, makeRng(1))).toBe(oldest);
    expect(pieces.filter(p => p.rolling)).toEqual([oldest]);
    expect(oldest.vroll).toBe(-300);
    expect(oldest.py).toBeGreaterThan(oldest.y); // moving up: the hop
  });

  it('rolls toward the side with less to climb, and leaves a piece walled in by tall letters where it is', () => {
    // a letter 60 px taller stands between the piece and the nearer (left) edge
    const tall = flat().map((g, c) => (c >= 10 && c <= 15 ? 40 : g));
    const m = resting(80, 0);
    expect(rollOff([m], tall, W, 300, makeRng(1))).toBe(m);
    expect(m.vroll).toBe(300);

    // 140 px to climb either way
    const pit = Array.from({ length: W / 2 }, (_, c) => (c < 20 || c > 80 ? 60 : 200));
    expect(rollOff([resting(100, 0, 200)], pit, W, 300, makeRng(1))).toBeNull();
  });

  it('rolls a piece touching the top of the frame off first, so the pile never grows out of the frame', () => {
    const ground = flat().map((g, c) => (c >= 70 && c <= 80 ? 25 : g)); // reaches almost to the top
    const oldest = resting(30, 0);
    const high = resting(150, 9, 25); // its top is 5 px under the frame's top
    expect(rollOff([oldest, high], ground, W, 300, makeRng(1))).toBe(high);
  });

  it('keeps a rolling piece at a steady speed, passing in front of the pile and out past the edge', () => {
    const ground = flat();
    const still = resting(150, 1);
    const roller = { ...resting(100, 0), rolling: 1, vroll: 240 };
    const pieces = [roller, still];
    for (let i = 1; i <= 60; i++) {
      step(pieces, ground, W, H);
      expect(roller.x).toBeCloseTo(100 + 240 * TICK * i, 0);
    }
    expect(roller.x).toBeGreaterThan(W);
    expect(still.x).toBeCloseTo(150, 1);
    expect(still.y).toBeCloseTo(90, 1);
  });

  it('hops a rolling piece over a step in the letters instead of sticking to it', () => {
    const ledge = flat().map((g, c) => (c >= 60 ? 70 : g)); // a letter 30 px taller from x=120 on
    const roller = { ...resting(100, 0), rolling: 1, vroll: 240 };
    for (let i = 0; i < 150; i++) step([roller], ledge, W, H);
    expect(roller.x).toBeGreaterThan(W);
  });

  it('throws settled pieces up on a scroll jolt and leaves falling and rolling ones alone', () => {
    const ground = Array.from({ length: W / 2 }, (_, c) =>
      c * 2 >= 60 && c * 2 <= 120 ? 70 : 110
    );
    const rng = makeRng(3);
    const pile = Array.from({ length: 12 }, () => ({ r: 9, cham: 0 }));
    pile.forEach(p => dropIn(p, W, rng));
    for (let i = 0; i < 1500; i++) step(pile, ground, W, H);
    const falling = { vao: true, cham: 0, r: 9, x: 50, y: 10, px: 50, py: 8 };
    const roller = { ...resting(30, 0), rolling: 2, vroll: 240 };

    jolt([...pile, falling, roller], 160, makeRng(5));
    expect(falling.py).toBe(8);
    expect(roller.py).toBe(roller.y);
    expect(pile.filter(p => p.py - p.y > 1).length).toBeGreaterThan(3);
  });

  it('never throws a piece past the top of the frame', () => {
    const ground = flat(40); // a ledge close to the top
    const high = resting(100, 0, 40);
    jolt([high], 160, () => 0.5);
    expect(high.py).toBeGreaterThan(high.y);
    let top = Infinity;
    for (let i = 0; i < 120; i++) {
      step([high], ground, W, H);
      top = Math.min(top, high.y - high.r);
    }
    expect(top).toBeGreaterThanOrEqual(0);
  });
});
