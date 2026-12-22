import { buocSang } from '../buocSang';

describe('buocSang', () => {
  it('keeps the current step while it still touches the line', () => {
    expect(buocSang([true, true, false, false], 1)).toBe(1);
  });
  it('moves to the step on the line', () => {
    expect(buocSang([false, false, true, false], 1)).toBe(2);
  });
  it('keeps the current step when no step is on the line (above or below the list)', () => {
    expect(buocSang([false, false, false, false], 3)).toBe(3);
    expect(buocSang([], 0)).toBe(0);
  });
});
