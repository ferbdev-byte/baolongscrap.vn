// 2D physics of the hero's scrap pile, ported from the approved design prototype: Verlet circles that fall onto the
// top edge of the company name, roll off its ends and jump when the page scrolls. No DOM, no three.js, so it runs the
// same in a test.

const G = 2600;
const DT = 1 / 120;

/** Seeded random numbers: the pile looks the same on every load. */
export function makeRng(seed = 7) {
  let s = seed;
  return () => (s = (s * 16807) % 2147483647) / 2147483647;
}

/** Piece size in px for an area this wide. */
export function pieceSize(W) {
  return W > 900 ? 50 : W > 600 ? 40 : 27;
}

/** Pieces for a W x H area: the pile stays low on the letters and never climbs to the headline. */
export function pieceCount(W, H) {
  const co = pieceSize(W);
  return Math.max(14, Math.min(70, Math.round((W * H * 0.14) / (co * co * 1.15))));
}

/**
 * cols[c] is the top of the letters in the 2 px column c; words are [left, right, capTop] in px.
 * Holes inside a letter and the gap to the next word on the same line become a floor at cap height,
 * so a piece never drops into a counter; only accents rise above it.
 */
export function flattenGround(cols, words) {
  const a = cols.slice();
  for (const w of words) {
    let right = w[1];
    for (const v of words) {
      if (v !== w && Math.abs(v[2] - w[2]) < 2 && v[0] >= w[1] - 2 && v[0] - w[1] < 160)
        right = Math.max(right, v[0]);
    }
    for (let x = Math.max(0, Math.ceil(w[0] / 2)); x * 2 <= right && x < a.length; x++)
      a[x] = Math.min(a[x], Math.round(w[2]));
  }
  return a;
}

/** Drops a piece in just above the area at a random x; born numbers the drops, so the oldest rolls off first. */
export function dropIn(m, W, rng, born = 0) {
  m.vao = true;
  m.born = born;
  m.x = m.r + rng() * (W - 2 * m.r);
  m.y = -m.r - rng() * 60;
  m.px = m.x - (rng() - 0.5) * 2;
  m.py = m.y - 2;
}

// Pushes a piece out of the letters and off the edges
function pushOut(m, ground, W, H) {
  const x0 = Math.max(0, Math.floor((m.x - m.r) / 2));
  const x1 = Math.min(ground.length - 1, Math.ceil((m.x + m.r) / 2));
  let touched = false;
  for (let c = x0; c <= x1; c++) {
    const gx = c * 2;
    const gy = ground[c];
    const dx = m.x - gx;
    const dy = m.y - gy;
    if (gy <= m.y) {
      if (Math.abs(dx) < m.r) {
        // pushed down from above (by the pile): back on top; already beside a letter: the column is a wall
        if (m.py < gy) m.y = gy - Math.sqrt(m.r * m.r - dx * dx);
        else {
          m.x = gx + (dx < 0 ? -m.r : m.r);
          if (m.rolling) {
            // rolling into a step (an accent, a taller letter): hop over it
            const v = Math.sqrt(2 * G * Math.min(160, m.y + m.r - gy + 6)) * DT;
            if (m.py - m.y < v) m.py = m.y + v;
          }
        }
        touched = true;
      }
      continue;
    }
    let d = dx * dx + dy * dy;
    if (d < m.r * m.r) {
      d = Math.sqrt(d) || 1;
      m.x = gx + (dx / d) * m.r;
      m.y = gy + (dy / d) * m.r;
      touched = true;
    }
  }
  if (m.y > H - m.r) {
    m.y = H - m.r;
    touched = true;
  }
  // a rolling piece may leave through the side edges
  if (!m.rolling) {
    if (m.x < m.r) m.x = m.r;
    else if (m.x > W - m.r) m.x = W - m.r;
  }
  if (touched) m.cham = 3;
}

/** One physics tick: gravity, then four passes of piece-piece and piece-ground constraints. */
export function step(pieces, ground, W, H) {
  const n = pieces.length;
  for (let i = 0; i < n; i++) {
    const a = pieces[i];
    if (!a.vao) continue;
    let vx = (a.x - a.px) * 0.996;
    const vy = (a.y - a.py) * 0.996;
    if (a.rolling)
      vx = a.vroll * DT; // rolling off: a steady speed until it leaves the frame
    else if (a.cham) vx *= 0.9; // friction while resting on a letter or another piece
    if (a.cham) a.cham--;
    a.px = a.x;
    a.py = a.y;
    a.x += vx;
    a.y += vy + G * DT * DT;
  }
  for (let k = 0; k < 4; k++) {
    for (let i = 0; i < n; i++) {
      const a = pieces[i];
      if (!a.vao) continue;
      for (let t = i + 1; t < n; t++) {
        const b = pieces[t];
        // a rolling piece passes in front of the pile, so it neither hits nor snags on other pieces
        if (!b.vao || a.rolling || b.rolling) continue;
        const dx = b.x - a.x;
        const dy = b.y - a.y;
        const rr = a.r + b.r;
        if (dx > rr || dx < -rr || dy > rr || dy < -rr) continue;
        let d = dx * dx + dy * dy;
        if (d >= rr * rr) continue;
        d = Math.sqrt(d) || 0.01;
        const ep = ((rr - d) / d) * 0.5;
        a.x -= dx * ep;
        a.y -= dy * ep;
        b.x += dx * ep;
        b.y += dy * ep;
        if (dy > 0) a.cham = 3;
        else b.cham = 3;
      }
      pushOut(a, ground, W, H);
    }
  }
}

/**
 * Rolls the earliest-dropped settled piece that nothing rests on off an edge, after a little hop: toward the side
 * with less to climb (an accent, a taller letter) and nearer the edge. Returns it, or null.
 */
export function rollOff(pieces, ground, W, speed, rng) {
  // a piece touching the top of the frame goes first, so the pile never grows out of it
  const first = p => p.born - (p.y - p.r < 8 ? 1e6 : 0);
  const free = pieces
    .filter(
      a =>
        a.vao &&
        !a.rolling &&
        a.cham &&
        Math.abs(a.x - a.px) + Math.abs(a.y - a.py) <= 0.3 &&
        !pieces.some(b => {
          const dx = b.x - a.x;
          const dy = b.y - a.y;
          const rr = a.r + b.r + 3;
          return (
            b !== a &&
            b.vao &&
            !b.rolling &&
            dy < 0 &&
            Math.abs(dx) < rr * 0.8 &&
            dx * dx + dy * dy < rr * rr
          );
        })
    )
    .sort((a, b) => first(a) - first(b));
  for (const m of free) {
    const c0 = Math.max(0, Math.min(ground.length - 1, Math.round(m.x / 2)));
    // the climb each way: how far the highest letter top between the piece and that edge rises above its bottom
    const left = Math.max(0, m.y + m.r - Math.min(...ground.slice(0, c0 + 1)));
    const right = Math.max(0, m.y + m.r - Math.min(...ground.slice(c0)));
    const side = m.x + 8 * left < W - m.x + 8 * right ? -1 : 1;
    if ((side < 0 ? left : right) > 120) continue;
    m.rolling = 1;
    m.vroll = side * speed;
    m.py = m.y + (100 + rng() * 90) * DT;
    return m;
  }
  return null;
}

/** A scroll of d px jolts the pile: some settled pieces jump, never past the top of the frame. */
export function jolt(pieces, d, rng) {
  const k = Math.min(1, d / 60); // about one mouse-wheel notch is the hardest jolt
  for (const m of pieces) {
    if (!m.vao || m.rolling || !m.cham || rng() > 0.25 + 0.5 * k) continue;
    // capped at the speed that lifts its centre to 1.6 radii below the top
    const v = Math.min(
      Math.sqrt(2 * G * Math.max(0, m.y - m.r * 1.6)),
      (220 + 480 * k) * (0.55 + rng() * 0.45)
    );
    m.py = m.y + v * DT;
    m.px = m.x + (rng() - 0.5) * v * 0.5 * DT;
  }
}

export const TICK = DT;
