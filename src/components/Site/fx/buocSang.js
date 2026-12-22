/**
 * Which step is lit. `tren[i]`: step i touches the reading line (a thin band mid-screen).
 * Keep the current step while it still touches the line, so the border between two steps never flickers;
 * otherwise the first step that does; outside the list, keep the current one. Always exactly one.
 */
export function buocSang(tren, hien) {
  if (tren[hien]) return hien;
  const i = tren.findIndex(Boolean);
  return i < 0 ? hien : i;
}
