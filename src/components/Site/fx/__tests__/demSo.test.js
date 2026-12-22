import { coSo, soLuc } from '../demSo';

describe('coSo', () => {
  it('counts values with digits only', () => {
    expect(coSo('2022')).toBe(true);
    expect(coSo('8:00–17:00')).toBe(true);
    expect(coSo('An Giang')).toBe(false);
  });
});

describe('soLuc', () => {
  it('starts a plain number and a year at 0', () => {
    expect(soLuc('7', 0)).toBe('0');
    expect(soLuc('2022', 0)).toBe('0');
  });
  it('ends exactly on the real value', () => {
    expect(soLuc('7', 1)).toBe('7');
    expect(soLuc('2022', 1)).toBe('2022');
    expect(soLuc('8:00–17:00', 1)).toBe('8:00–17:00');
  });
  it('is eased: past the linear value halfway through', () => {
    expect(Number(soLuc('2022', 0.5))).toBeGreaterThan(1011);
    expect(Number(soLuc('2022', 0.5))).toBeLessThan(2022);
  });
  it('keeps the time format, zero padding and en dash while counting', () => {
    expect(soLuc('8:00–17:00', 0)).toBe('0:00–0:00');
    expect(soLuc('8:00–17:00', 0.5)).toMatch(/^\d:00–\d{1,2}:00$/);
  });
  it('leaves non-numeric values untouched', () => {
    expect(soLuc('An Giang', 0)).toBe('An Giang');
    expect(soLuc('An Giang', 0.5)).toBe('An Giang');
  });
  it('clamps progress outside 0..1', () => {
    expect(soLuc('2022', -0.3)).toBe('0');
    expect(soLuc('2022', 1.7)).toBe('2022');
  });
});
