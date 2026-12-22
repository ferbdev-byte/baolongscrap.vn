'use client';

import { useEffect, useRef, useState } from 'react';
import { COMPANY } from '@/src/data/localPages';

const hour = text => parseInt(text, 10);
const OPENS = hour(COMPANY.hours.opens);
const CLOSES = hour(COMPANY.hours.closes);

/**
 * Open or closed now, Monday to Saturday OPENS-CLOSES, Vietnam time. Vietnam is UTC+7 all year (no summer time),
 * so the answer comes from UTC and is right on a visitor's machine in any time zone.
 * shortcut: public holidays and Tết are not known; add the company's closed days here when it has a list.
 */
export function openState(now) {
  const d = new Date(now + 7 * 3600e3);
  const day = d.getUTCDay();
  const minute = d.getUTCHours() * 60 + d.getUTCMinutes();
  const workday = day >= 1 && day <= 6;
  if (workday && minute >= OPENS * 60 && minute < CLOSES * 60)
    return { open: true, text: `Đang mở cửa đến ${CLOSES}:00` };
  if (workday && minute < OPENS * 60)
    return { open: false, text: `Đã đóng cửa, mở lại ${OPENS}:00 sáng nay` };
  if (day === 6) return { open: false, text: `Đã đóng cửa, mở lại ${OPENS}:00 sáng thứ 2` };
  return { open: false, text: `Đã đóng cửa, mở lại ${OPENS}:00 sáng mai` };
}

/** The footer's open or closed line, worked out on the visitor's machine (the server HTML keeps its room, hidden). */
export default function OpenStatus() {
  const [state, setState] = useState(null);
  const ref = useRef(null);

  useEffect(() => {
    const update = () => setState(openState(Date.now()));
    update();
    const timer = setInterval(update, 30000);
    // the dot's pulse and the map's ripple rest while the footer is off screen
    const footer = ref.current.closest('footer');
    const io = new IntersectionObserver(([e]) =>
      footer.classList.toggle('nghi', !e.isIntersecting)
    );
    io.observe(footer);
    return () => {
      clearInterval(timer);
      io.disconnect();
    };
  }, []);

  const cls = state ? (state.open ? 'cuoi-trang mo' : 'cuoi-trang dong') : 'cuoi-trang';
  return (
    <p className={cls} ref={ref}>
      <i />
      <span>{state?.text}</span>
    </p>
  );
}
