'use client';
import { useEffect, useState } from 'react';
import { useReducedMotion } from 'framer-motion';

// framer's useReducedMotion is null on the server but true on the client's first render when the
// OS asks for less motion; branching the tree on it breaks hydration (React #418/#423).
// Report false until mounted so the first client render matches the server HTML.
export default function useReducedMotionSafe() {
  const reduce = useReducedMotion();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  return mounted && !!reduce;
}
