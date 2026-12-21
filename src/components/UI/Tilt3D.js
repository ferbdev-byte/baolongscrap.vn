'use client';
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useSpring,
  useTransform,
} from 'framer-motion';
import { cx } from '@/src/utils';
import useReducedMotionSafe from '@/src/hooks/useReducedMotionSafe';

/**
 * Mouse-driven 3D tilt with a neon glare. Touch and reduced-motion users get a static box.
 * `as` lets the wrapper keep the caller's semantics (li, article...).
 */
export default function Tilt3D({ children, className, max = 8, glare = true, as = 'div' }) {
  const reduce = useReducedMotionSafe();
  const x = useMotionValue(0.5);
  const y = useMotionValue(0.5);
  const sx = useSpring(x, { stiffness: 180, damping: 18 });
  const sy = useSpring(y, { stiffness: 180, damping: 18 });
  const rotateY = useTransform(sx, [0, 1], [-max, max]);
  const rotateX = useTransform(sy, [0, 1], [max, -max]);
  const gx = useTransform(sx, (v) => v * 100);
  const gy = useTransform(sy, (v) => v * 100);
  const glareBg = useMotionTemplate`radial-gradient(circle at ${gx}% ${gy}%, hsl(var(--primary) / 0.22), transparent 55%)`;

  const Tag = motion[as];

  if (reduce) {
    const Plain = as;
    return <Plain className={cx('relative', className)}>{children}</Plain>;
  }

  const onPointerMove = (e) => {
    if (e.pointerType !== 'mouse') return;
    const r = e.currentTarget.getBoundingClientRect();
    x.set((e.clientX - r.left) / r.width);
    y.set((e.clientY - r.top) / r.height);
  };
  const reset = () => {
    x.set(0.5);
    y.set(0.5);
  };

  return (
    <Tag
      onPointerMove={onPointerMove}
      onPointerLeave={reset}
      style={{ rotateX, rotateY, transformPerspective: 1000 }}
      className={cx('group/tilt relative will-change-transform', className)}
    >
      {children}
      {glare && (
        <motion.span
          aria-hidden="true"
          style={{ background: glareBg }}
          className="pointer-events-none absolute inset-0 z-20 rounded-[inherit] opacity-0 transition-opacity duration-300 group-hover/tilt:opacity-100"
        />
      )}
    </Tag>
  );
}
