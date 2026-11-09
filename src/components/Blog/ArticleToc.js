'use client';
import { useEffect, useState } from 'react';
import { ListTree } from 'lucide-react';
import { cx } from '@/src/utils';

/** Sticky table of contents that highlights the section being read. */
export default function ArticleToc({ toc }) {
  const [active, setActive] = useState(toc[0]?.slug);

  useEffect(() => {
    const headings = toc.map((h) => document.getElementById(h.slug)).filter(Boolean);
    if (!headings.length) return;
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting);
        if (visible.length) setActive(visible[0].target.id);
      },
      { rootMargin: '-15% 0px -70% 0px' }
    );
    headings.forEach((h) => observer.observe(h));
    return () => observer.disconnect();
  }, [toc]);

  if (!toc.length) return null;

  return (
    <nav aria-label="Mục lục bài viết" className="glass p-5">
      <p className="mb-4 flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-primary">
        <ListTree className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
        Nội dung chính
      </p>
      <ol className="relative space-y-0.5 border-l border-white/10 text-sm">
        {toc.map((h) => {
          const isActive = h.slug === active;
          return (
            <li key={h.slug}>
              <a
                href={`#${h.slug}`}
                aria-current={isActive ? 'location' : undefined}
                className={cx(
                  '-ml-px block border-l py-1.5 leading-snug transition-colors duration-300',
                  h.level === 'three' ? 'pl-7 text-[13px]' : 'pl-4 font-medium',
                  isActive
                    ? 'border-primary text-primary'
                    : 'border-transparent text-muted-foreground hover:border-white/30 hover:text-foreground'
                )}
              >
                {h.text}
              </a>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
