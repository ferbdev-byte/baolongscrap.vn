/**
 * Which motion the page may play: 'tat' when the visitor asks for reduced motion (or the browser cannot tell),
 * 'chuot' for a real mouse (hover + fine pointer), 'cham' for touch screens. Every fx/ effect starts from this.
 */
export function cheDoChuyenDong(win = window) {
  if (!win.matchMedia || win.matchMedia('(prefers-reduced-motion: reduce)').matches) return 'tat';
  return win.matchMedia('(hover: hover) and (pointer: fine)').matches ? 'chuot' : 'cham';
}
