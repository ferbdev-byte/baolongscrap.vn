'use client';
import Link from 'next/link';

const BlogCard = ({ blog, index }) => {
  return (
    <Link
      href={blog.url}
      target="_blank"
      rel="noopener noreferrer"
      className={`flex flex-col h-full bg-white/90 dark:bg-slate-800/90 p-6 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-lg backdrop-blur-sm animate-fade-scale delay-${(index + 1) * 200} card-interactive hover-glow focus-ring group transition-all duration-300`}
    >
      <div className="mb-4">
        <span className="inline-block px-3 py-1 bg-blue-100 dark:bg-blue-900/50 text-blue-700 dark:text-blue-300 text-sm rounded-full font-medium transition-colors duration-200 group-hover:bg-blue-200 dark:group-hover:bg-blue-800/70">
          {blog.tags?.[0] || 'Tin tức'}
        </span>
      </div>

      <h3 className="text-xl font-bold text-slate-800 dark:text-white mb-3 transition-colors duration-300 group-hover:text-blue-600 dark:group-hover:text-blue-400 line-clamp-2">
        {blog.title}
      </h3>

      <p className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed mb-4 font-medium line-clamp-3 group-hover:text-slate-700 dark:group-hover:text-slate-200 transition-colors duration-200">
        {blog.description}
      </p>

      <div className="flex items-center justify-between mt-auto">
        <div className="flex items-center text-xs text-slate-500 dark:text-slate-400 transition-colors duration-200 group-hover:text-slate-600 dark:group-hover:text-slate-300">
          <span className="mr-2 group-hover:scale-110 transition-transform duration-200">📅</span>
          <span className="font-medium" suppressHydrationWarning>
            {new Date(blog.publishedAt).toLocaleDateString('vi-VN')}
          </span>
        </div>

        <div className="flex items-center text-blue-600 dark:text-blue-400 text-sm font-medium group-hover:text-blue-700 dark:group-hover:text-blue-300 transition-all duration-300">
          <span className="mr-2 group-hover:mr-3 transition-all duration-300">Xem chi tiết</span>
          <span className="transform group-hover:translate-x-1 group-hover:scale-110 transition-all duration-300">
            →
          </span>
        </div>
      </div>

      {/* Subtle gradient overlay on hover */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-purple-500/5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
    </Link>
  );
};

export default BlogCard;
