'use client';
import { motion } from 'framer-motion';
import useReducedMotionSafe from '@/src/hooks/useReducedMotionSafe';

const OFFSETS = {
  up: { y: 24 },
  down: { y: -24 },
  left: { x: 24 },
  right: { x: -24 },
  none: {},
};

/**
 * Fades/slides children in when they scroll into view (once).
 * <Reveal stagger> animates each direct <RevealItem> child in turn.
 */
export function Reveal({
  as = 'div',
  direction = 'up',
  delay = 0,
  stagger = false,
  className,
  children,
  ...rest
}) {
  const reduce = useReducedMotionSafe();
  const Tag = motion[as];

  if (reduce) {
    const Plain = as;
    return (
      <Plain className={className} {...rest}>
        {children}
      </Plain>
    );
  }

  return (
    <Tag
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: '0px 0px -10% 0px' }}
      variants={{
        hidden: { opacity: 0, ...OFFSETS[direction] },
        show: {
          opacity: 1,
          x: 0,
          y: 0,
          transition: {
            duration: 0.6,
            ease: [0.22, 1, 0.36, 1],
            delay,
            ...(stagger && { staggerChildren: 0.08, delayChildren: delay }),
          },
        },
      }}
      {...rest}
    >
      {children}
    </Tag>
  );
}

export function RevealItem({ as = 'div', className, children, ...rest }) {
  const reduce = useReducedMotionSafe();
  const Tag = reduce ? as : motion[as];
  const motionProps = reduce
    ? {}
    : {
        variants: {
          hidden: { opacity: 0, y: 20, scale: 0.98 },
          show: {
            opacity: 1,
            y: 0,
            scale: 1,
            transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
          },
        },
      };
  return (
    <Tag className={className} {...motionProps} {...rest}>
      {children}
    </Tag>
  );
}

export default Reveal;
