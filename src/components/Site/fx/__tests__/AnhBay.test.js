import { act } from 'react-dom/test-utils';
import { createRoot } from 'react-dom/client';
import AnhBay from '../AnhBay';

const REDUCE = '(prefers-reduced-motion: reduce)';
const MOUSE = '(hover: hover) and (pointer: fine)';
const WIDE = '(min-width: 861px)';
globalThis.IS_REACT_ACT_ENVIRONMENT = true;

function setup(matches) {
  document.body.innerHTML =
    '<section id="dich-vu"><ul class="dv-ds"><li><a href="/a"><img src="/a.jpg"></a></li><li><a href="/b"><img src="/b.jpg"></a></li></ul></section>';
  window.matchMedia = q => ({ matches: matches.includes(q) });
  window.requestIdleCallback = f => f();
  window.IntersectionObserver = jest.fn(cb => ({
    observe: jest.fn(),
    unobserve: jest.fn(),
    disconnect: jest.fn(),
    cb,
  }));
  // @testing-library/react is not usable here (its @testing-library/dom peer is not installed).
  const root = createRoot(
    document.querySelector('#dich-vu').appendChild(document.createElement('div'))
  );
  act(() => root.render(<AnhBay />));
  return { unmount: () => act(() => root.unmount()) };
}

afterEach(() => {
  delete window.requestIdleCallback;
  delete window.IntersectionObserver;
});

describe('AnhBay', () => {
  it('does nothing under reduced motion', () => {
    setup([REDUCE, MOUSE, WIDE]);
    expect(window.IntersectionObserver).not.toHaveBeenCalled();
    expect(document.querySelector('.ab-anh')).toBeNull();
  });

  it('slides photos in on touch and hides only rows not yet on screen', () => {
    setup([WIDE]);
    expect(window.IntersectionObserver).toHaveBeenCalledTimes(1);
    const [a, b] = document.querySelectorAll('.dv-ds li');
    window.IntersectionObserver.mock.results[0].value.cb([
      { target: a, isIntersecting: true },
      { target: b, isIntersecting: false },
    ]);
    expect(a.className).toBe('');
    expect(b.classList.contains('ab-an')).toBe(true);
  });

  it('shows an aria-hidden floating photo on mouse hover and removes it on unmount', () => {
    const { unmount } = setup([MOUSE, WIDE]);
    const li = document.querySelectorAll('.dv-ds li')[1];
    const e = new MouseEvent('pointermove', { bubbles: true, clientX: 10, clientY: 10 });
    Object.defineProperty(e, 'pointerType', { value: 'mouse' });
    li.querySelector('a').dispatchEvent(e);
    const anh = document.querySelector('body > .ab-anh');
    expect(anh).toHaveAttribute('aria-hidden', 'true');
    expect(li.classList.contains('ab-chon')).toBe(true);
    unmount();
    expect(document.querySelector('.ab-anh')).toBeNull();
  });
});
