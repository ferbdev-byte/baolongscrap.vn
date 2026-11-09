import { cx } from '@/src/utils';

const SIZES = {
  sm: 'h-9 w-9 rounded-xl [&>svg]:h-4 [&>svg]:w-4',
  md: 'h-12 w-12 rounded-2xl [&>svg]:h-5 [&>svg]:w-5',
  lg: 'h-16 w-16 rounded-3xl [&>svg]:h-7 [&>svg]:w-7',
};

/**
 * The one icon treatment for the site: a lucide icon (stroke 1.75) in a
 * neon-tinted glass tile. `solid` fills it with the brand neon.
 *
 *   <IconTile icon={Truck} />
 */
export default function IconTile({ icon: Icon, size = 'md', solid = false, className }) {
  return (
    <span
      aria-hidden="true"
      className={cx(
        'inline-flex flex-shrink-0 items-center justify-center border transition-all duration-300',
        SIZES[size],
        solid
          ? 'border-transparent bg-primary text-primary-foreground shadow-[var(--glow)]'
          : 'border-primary/25 bg-primary/10 text-primary group-hover:border-primary/60 group-hover:shadow-[var(--glow)]',
        className
      )}
    >
      <Icon strokeWidth={1.75} />
    </span>
  );
}
