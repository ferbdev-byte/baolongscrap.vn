'use client';
import { sortBlogs } from '@/src/utils';
import OptimizedImage from '../Shared/OptimizedImage';
import Link from 'next/link';
import React, { useState, useEffect } from 'react';
import Tag from '../Elements/Tag';
import { slug } from 'github-slugger';

const HomeCoverSection = ({ blogs }) => {
  const [isVisible, setIsVisible] = useState(false);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  const sortedBlogs = sortBlogs(blogs);
  const blog = sortedBlogs[0];

  useEffect(() => {
    setIsVisible(true);
  }, []);

  useEffect(() => {
    // DISABLED: Mouse tracking was causing cursor overlay issues
    // const handleMouseMove = (e) => {
    //   setMousePosition({
    //     x: e.clientX,
    //     y: e.clientY,
    //   });
    // };
    //
    // window.addEventListener("mousemove", handleMouseMove);
    // return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <div className="w-full inline-block relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute w-96 h-96 rounded-full opacity-10 blur-3xl animate-float"
          style={{
            background: 'radial-gradient(circle, rgba(6,182,212,0.4) 0%, transparent 70%)',
            left: '20%',
            top: '10%',
          }}
        />
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-gradient-to-r from-primary/20 to-primary-hover/20 rounded-full blur-3xl animate-float animation-delay-2000" />
        <div className="absolute bottom-1/4 right-1/4 w-48 h-48 bg-gradient-to-r from-primary/20 to-primary-hover/20 rounded-full blur-3xl animate-float animation-delay-4000" />
      </div>

      <article
        className={`flex flex-col items-start justify-end mx-5 sm:mx-10 relative h-[60vh] sm:h-[85vh] transition-all duration-1000 ${isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-95'}`}
      >
        {/* Enhanced gradient overlay */}
        <div
          className="absolute top-0 left-0 bottom-0 right-0 h-full
          bg-gradient-to-b from-transparent from-0% via-slate-900/30 to-slate-900/90 rounded-3xl z-0
          backdrop-blur-[1px]
        "
        />

        {/* Glass border effect */}
        <div className="absolute top-0 left-0 bottom-0 right-0 h-full border border-white/10 rounded-3xl z-0" />

        <OptimizedImage
          src={blog.image.filePath.replace('../public', '')}
          alt={blog.title}
          fill
          className="w-full h-full object-center object-cover rounded-3xl -z-10 transition-transform duration-700 hover:scale-105"
          sizes="100vw"
          priority
        />

        <div className="w-full lg:w-3/4 p-6 sm:p-8 md:p-12 lg:p-16 flex flex-col items-start justify-center z-10 text-foreground">
          {/* Enhanced Tag with glassmorphism */}
          <div className="relative mb-6">
            <Tag link={`/categories/${slug(blog.tags[0])}`} name={blog.tags[0]} />
          </div>

          <Link href={blog.url} className="mt-6 group">
            <h1 className="font-bold capitalize text-lg sm:text-xl md:text-3xl lg:text-4xl leading-tight">
              <span
                className="bg-gradient-to-r from-primary to-primary-hover dark:from-cyan-300 dark:to-primary-hover bg-[length:0px_6px]
                hover:bg-[length:100%_6px] bg-left-bottom bg-no-repeat transition-[background-size] duration-500 
                group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-cyan-300 group-hover:to-primary-hover"
              >
                {blog.title}
              </span>
            </h1>
          </Link>

          {/* Enhanced description */}
          <p
            className="hidden sm:inline-block mt-6 md:text-lg lg:text-xl font-in text-gray-200 leading-relaxed max-w-3xl
            backdrop-blur-sm bg-white/5 p-4 rounded-2xl border border-white/10"
          >
            {blog.description}
          </p>

          {/* Call to action button */}
          <Link href={blog.url} className="mt-8 group">
            <button className="btn-primary relative overflow-hidden">
              <span className="relative z-10">Đọc Thêm</span>
              <div className="absolute inset-0 bg-gradient-to-r from-primary to-primary-hover opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </button>
          </Link>

          {/* Decorative elements */}
          <div className="absolute bottom-8 right-8 flex space-x-2 opacity-60">
            <div className="w-2 h-2 bg-cyan-400 rounded-full animate-pulse" />
            <div className="w-2 h-2 bg-blue-400 rounded-full animate-pulse animation-delay-500" />
            <div className="w-2 h-2 bg-cyan-300 rounded-full animate-pulse animation-delay-1000" />
          </div>
        </div>

        {/* Floating action indicators */}
        <div className="absolute top-6 right-6 flex flex-col space-y-3 opacity-80">
          <div className="w-12 h-12 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full flex items-center justify-center hover:bg-white/20 transition-all duration-300 cursor-pointer group">
            <svg
              className="w-5 h-5 text-white group-hover:scale-110 transition-transform duration-300"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
              />
            </svg>
          </div>
          <div className="w-12 h-12 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full flex items-center justify-center hover:bg-white/20 transition-all duration-300 cursor-pointer group">
            <svg
              className="w-5 h-5 text-white group-hover:scale-110 transition-transform duration-300"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.367 2.684 3 3 0 00-5.367-2.684z"
              />
            </svg>
          </div>
        </div>
      </article>
    </div>
  );
};

export default HomeCoverSection;
