import { format, parseISO } from 'date-fns';
import React from 'react';
import ViewCounter from './Analytics/ViewCounter';
import LikeButton from './Analytics/LikeButton';
import ShareButtons from './Analytics/ShareButtons';

const BlogDetails = ({ blog, slug: blogSlug }) => {
  return (
    <div className="flex flex-col gap-5">
      {/* Thông tin bài viết */}
      <div className="flex flex-wrap items-center gap-3 text-sm text-slate-600 dark:text-slate-400 font-medium">
        {/* Tác giả */}
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-full bg-gradient-to-tr from-cyan-500 to-blue-600 flex items-center justify-center text-white text-xs font-bold shadow-sm">
            {blog.author ? blog.author.charAt(0).toUpperCase() : 'A'}
          </div>
          <span className="text-slate-900 dark:text-white font-bold">{blog.author || 'Admin'}</span>
        </div>

        <span className="text-slate-300 dark:text-slate-600/50">•</span>
        <time dateTime={blog.publishedAt}>{format(parseISO(blog.publishedAt), 'dd/MM/yyyy')}</time>

        <span className="text-slate-300 dark:text-slate-600/50">•</span>
        <span>
          {blog.readingTime?.text?.replace('read', 'đọc').replace('min', 'phút') || '3 phút đọc'}
        </span>

        <span className="text-slate-300 dark:text-slate-600/50">•</span>
        <div className="flex items-center text-blue-600 dark:text-blue-400">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-4 w-4 mr-1 opacity-70"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
            />
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
            />
          </svg>
          <ViewCounter slug={blogSlug} title={blog.title} />
        </div>
      </div>

      {/* Hành động (Like & Share) */}
      <div className="flex flex-wrap items-center gap-4 pt-4 border-t border-slate-200/60 dark:border-slate-800/60">
        <LikeButton slug={blogSlug} />
        <ShareButtons slug={blogSlug} title={blog.title} description={blog.description} />
      </div>
    </div>
  );
};

export default BlogDetails;
