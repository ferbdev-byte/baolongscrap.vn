'use client'
import Link from 'next/link';
import { trackBlogClick } from '@/src/utils/analytics';
import { trackEvent } from '@/src/utils/localAnalytics';

const BlogCard = ({ blog, index }) => {
  const handleBlogClick = () => {
    // Track with old analytics system
    trackBlogClick(blog.title, blog.url);
    
    // Track with new local analytics
    trackEvent('blog_click', {
      blogTitle: blog.title,
      blogUrl: blog.url,
      position: index + 1
    });
  };

  return (
    <Link 
      href={blog.url} 
      target="_blank" 
      rel="noopener noreferrer" 
      className={`bg-white/90 dark:bg-slate-800/90 p-6 rounded-2xl border border-slate-200 dark:border-slate-700 hover:scale-105 transition-all duration-500 group animate-fade-scale delay-${(index + 1) * 200} shadow-lg backdrop-blur-sm`}
      onClick={handleBlogClick}
    >
      <div className="mb-4">
        <span className="px-3 py-1 bg-blue-100 dark:bg-blue-900/50 text-blue-700 dark:text-blue-300 text-sm rounded-full font-medium">
          {blog.tags?.[0] || 'Tin tức'}
        </span>
      </div>
      <h3 className="text-xl font-bold text-slate-800 dark:text-white mb-3 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
        {blog.title}
      </h3>
      <p className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed mb-4 font-medium">
        {blog.description}
      </p>
      <div className="flex items-center justify-between">
        <div className="flex items-center text-xs text-slate-500 dark:text-slate-400">
          <span className="mr-2">📅</span>
          <span className="font-medium">
            {new Date(blog.publishedAt).toLocaleDateString('vi-VN')}
          </span>
        </div>
        <div className="flex items-center text-blue-600 dark:text-blue-400 text-sm font-medium group-hover:translate-x-1 transition-transform">
          <span className="mr-1">Xem chi tiết</span>
          <span>→</span>
        </div>
      </div>
    </Link>
  );
};

export default BlogCard;
