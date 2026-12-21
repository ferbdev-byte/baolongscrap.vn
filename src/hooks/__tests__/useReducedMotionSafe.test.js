import { act } from 'react-dom/test-utils';
import { createRoot } from 'react-dom/client';
import useReducedMotionSafe from '../useReducedMotionSafe';

jest.mock('framer-motion', () => ({ useReducedMotion: () => true }));

function Probe() {
  return useReducedMotionSafe() ? 'reduce' : 'motion';
}

describe('useReducedMotionSafe', () => {
  it('server HTML ignores the OS setting so hydration matches', () => {
    global.TextEncoder ??= require('util').TextEncoder; // jsdom lacks it; react-dom/server needs it
    const { renderToString } = require('react-dom/server');
    expect(renderToString(<Probe />)).toBe('motion');
  });

  it('reports reduced motion once mounted on the client', () => {
    global.IS_REACT_ACT_ENVIRONMENT = true;
    const el = document.createElement('div');
    act(() => createRoot(el).render(<Probe />));
    expect(el.textContent).toBe('reduce');
  });
});
