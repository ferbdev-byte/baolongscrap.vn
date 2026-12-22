import { act } from 'react-dom/test-utils';
import { hydrateRoot } from 'react-dom/client';
// the Node build: jsdom would pick the browser one, which needs TextEncoder
import { renderToString } from 'react-dom/server.node';
import DaiChu from '../DaiChu';
import DaiLogo from '../DaiLogo';
import { PARTNERS } from '@/src/data/partners';

// Server HTML, then hydrate it on the client: a mismatch would log a console error.
function hydrate(el) {
  const box = document.createElement('div');
  box.innerHTML = renderToString(el);
  const html = box.innerHTML;
  const err = jest.spyOn(console, 'error').mockImplementation(() => {});
  act(() => {
    hydrateRoot(box, el);
  });
  expect(err).not.toHaveBeenCalled();
  err.mockRestore();
  expect(box.innerHTML).toBe(html);
  return box;
}

describe('DaiChu', () => {
  it('is hidden from screen readers and repeats identical copies for a seamless loop', () => {
    const strip = hydrate(<DaiChu />).querySelector('.chay');
    expect(strip.getAttribute('aria-hidden')).toBe('true');
    const copies = strip.querySelectorAll('.chay-bo');
    expect(copies.length).toBeGreaterThan(1);
    expect(copies[0].textContent).toContain('Chất thải y tế');
    copies.forEach(c => expect(c.innerHTML).toBe(copies[0].innerHTML));
  });

  it('never animates when reduced motion is on', () => {
    const mm = window.matchMedia;
    window.matchMedia = q => ({ matches: q === '(prefers-reduced-motion: reduce)' });
    window.requestIdleCallback = f => f();
    Element.prototype.animate = jest.fn();
    hydrate(<DaiChu />);
    expect(Element.prototype.animate).not.toHaveBeenCalled();
    window.matchMedia = mm;
    delete window.requestIdleCallback;
    delete Element.prototype.animate;
  });
});

describe('DaiLogo', () => {
  it('shows every partner logo, lazy, with fixed size and empty alt', () => {
    const box = hydrate(<DaiLogo partners={PARTNERS} />);
    expect(box.querySelector('.doi-chay').getAttribute('aria-hidden')).toBe('true');
    const imgs = [...box.querySelector('.doi-chay-bo').querySelectorAll('img')];
    expect(imgs.map(i => [i.getAttribute('width'), i.getAttribute('height')])).toEqual(
      PARTNERS.map(p => [String(p.w), String(p.h)])
    );
    imgs.forEach(img => {
      expect(img.getAttribute('alt')).toBe('');
      expect(img.getAttribute('loading')).toBe('lazy');
    });
  });
});
