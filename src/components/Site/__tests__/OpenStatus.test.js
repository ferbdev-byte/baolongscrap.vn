import { openState } from '../OpenStatus';

// Vietnam time written as UTC+7, whatever the test machine's time zone
const vn = iso => Date.parse(`${iso}+07:00`);

describe('footer open or closed line, Vietnam time', () => {
  it.each([
    ['2026-12-21T08:00:00', true, 'Đang mở cửa đến 17:00'], // Monday 8:00
    ['2026-12-26T16:59:00', true, 'Đang mở cửa đến 17:00'], // Saturday
    ['2026-12-22T07:59:00', false, 'Đã đóng cửa, mở lại 8:00 sáng nay'],
    ['2026-12-22T17:00:00', false, 'Đã đóng cửa, mở lại 8:00 sáng mai'],
    ['2026-12-26T17:00:00', false, 'Đã đóng cửa, mở lại 8:00 sáng thứ 2'], // Saturday evening
    ['2026-12-27T10:00:00', false, 'Đã đóng cửa, mở lại 8:00 sáng mai'], // Sunday
  ])('%s', (iso, open, text) => {
    expect(openState(vn(iso))).toEqual({ open, text });
  });
});
