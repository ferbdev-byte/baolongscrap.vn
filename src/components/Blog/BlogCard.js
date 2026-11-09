'use client';
import Link from 'next/link';
import { ArrowUpRight, CalendarDays } from 'lucide-react';

const BlogCard = ({ blog }) => {
  return (
    <Link
      href={blog.url}
      target="_blank"
      rel="noopener noreferrer"
      className="glass card-hover group relative flex h-full flex-col overflow-hidden p-6"
    >
      {/* Neon sweep on hover */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 h-48 w-48 rounded-full bg-primary/0 blur-3xl transition-colors duration-700 group-hover:bg-primary/25"
      />

      <span className="eyebrow mb-5 self-start">{blog.tags?.[0] || 'Tin tức'}</span>

      <h3 className="mb-3 line-clamp-2 font-jakarta text-xl font-bold tracking-tight text-foreground transition-colors duration-300 group-hover:text-primary">
        {blog.title}
      </h3>

      <p className="mb-6 line-clamp-3 text-sm leading-relaxed text-muted-foreground">
        {blog.description}
      </p>

      <div className="mt-auto flex items-center justify-between border-t border-white/10 pt-4">
        <span className="flex items-center gap-2 text-xs text-muted-foreground">
          <CalendarDays className="h-4 w-4 text-primary" strokeWidth={1.75} aria-hidden="true" />
          <span className="font-mono" suppressHydrationWarning>
            {new Date(blog.publishedAt).toLocaleDateString('vi-VN')}
          </span>
        </span>
        <span className="flex items-center gap-1 text-sm font-semibold text-primary">
          Xem chi tiết
          <ArrowUpRight
            className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            strokeWidth={1.75}
            aria-hidden="true"
          />
        </span>
      </div>
    </Link>
  );
};

export default BlogCard;
