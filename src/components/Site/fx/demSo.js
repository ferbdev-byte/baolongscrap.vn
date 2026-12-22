/** True when a fact value has digits to count ("An Giang" stays as text). */
export function coSo(value) {
  return /\d/.test(value);
}

/**
 * The value as shown at time progress k (0..1, clamped), eased to slow down near the end.
 * Every digit run counts from 0; runs with a leading zero ("00") keep their width, so "8:00–17:00" keeps its format.
 */
export function soLuc(value, k) {
  const t = Math.min(1, Math.max(0, k));
  const e = 1 - Math.pow(1 - t, 4);
  return value.replace(/\d+/g, s => {
    const v = String(Math.round(Number(s) * e));
    return s[0] === '0' ? v.padStart(s.length, '0') : v;
  });
}
