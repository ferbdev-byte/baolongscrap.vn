import { act } from 'react-dom/test-utils';
import { hydrateRoot } from 'react-dom/client';
// the Node build: jsdom would pick the browser one, which needs TextEncoder
import { renderToString } from 'react-dom/server.node';
import BanDo from '../BanDo';

let host;
let root;
let observed;

// what the page does: server HTML first, then React takes it over
function serveAndHydrate() {
  host = document.body.appendChild(document.createElement('div'));
  host.innerHTML = renderToString(<BanDo />);
  act(() => {
    root = hydrateRoot(host, <BanDo />);
  });
  return host.querySelector('.ban-do-hinh');
}

beforeAll(() => {
  global.IS_REACT_ACT_ENVIRONMENT = true;
});
beforeEach(() => {
  window.matchMedia = () => ({ matches: false });
  window.IntersectionObserver = class {
    constructor(cb) {
      observed = cb;
    }
    observe() {}
    disconnect() {}
  };
});
afterEach(() => {
  act(() => root.unmount());
  host.remove();
  delete window.IntersectionObserver;
  jest.restoreAllMocks();
});

describe('BanDo', () => {
  it('keeps the demo heading, the labelled map and the source line, and hydrates cleanly', () => {
    const error = jest.spyOn(console, 'error');
    serveAndHydrate();
    expect(error).not.toHaveBeenCalled();
    expect(host.querySelector('h2')).toHaveTextContent(
      'Thu mua tại Rạch Giá và khắp tỉnh An Giang'
    );
    const svg = host.querySelector('svg');
    expect(svg).toHaveAttribute('role', 'img');
    expect(svg.querySelector('title#bd-tieu')).not.toBeNull();
    expect(svg).toHaveAttribute('aria-labelledby', 'bd-tieu');
    expect(svg.querySelector('.bd-nguon')).toHaveTextContent('CC BY-IGO');
    expect(svg.querySelectorAll('.bd-song')).toHaveLength(3);
    svg.querySelectorAll('[id]').forEach(el => expect(el.id).toMatch(/^bd-/));
  });

  it('pauses the ripple off-screen and resumes on screen', () => {
    const fig = serveAndHydrate();
    act(() => observed([{ isIntersecting: false }]));
    expect(fig).toHaveClass('bd-dung');
    act(() => observed([{ isIntersecting: true }]));
    expect(fig).not.toHaveClass('bd-dung');
  });

  it('keeps the ripple still under reduced motion', () => {
    window.matchMedia = () => ({ matches: true });
    expect(serveAndHydrate()).toHaveClass('bd-dung');
  });
});
