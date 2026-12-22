import { cheDoChuyenDong } from '../chuyenDong';

const win = matches => ({ matchMedia: q => ({ matches: matches.includes(q) }) });
const REDUCE = '(prefers-reduced-motion: reduce)';
const MOUSE = '(hover: hover) and (pointer: fine)';

describe('cheDoChuyenDong', () => {
  it('turns every effect off when reduced motion is on, even with a mouse', () => {
    expect(cheDoChuyenDong(win([REDUCE, MOUSE]))).toBe('tat');
  });
  it('turns effects off when the browser has no matchMedia', () => {
    expect(cheDoChuyenDong({})).toBe('tat');
  });
  it('picks mouse effects for a real mouse', () => {
    expect(cheDoChuyenDong(win([MOUSE]))).toBe('chuot');
  });
  it('picks touch effects when there is no fine pointer', () => {
    expect(cheDoChuyenDong(win([]))).toBe('cham');
  });
});
