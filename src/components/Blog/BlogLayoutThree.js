import { format } from 'date-fns';
import Image from 'next/image';
import Link from 'next/link';
import React from 'react';

const BlogLayoutThree = ({ blog }) => {
  return (
    <div className="group flex flex-col items-center text-dark dark:text-light h-full p-4 rounded-2xl hover:bg-gradient-to-b hover:from-cyan-50/30 hover:to-blue-50/30 dark:hover:from-cyan-900/20 dark:hover:to-blue-900/20 transition-all duration-500 cursor-pointer">
      {/* Image container with enhanced effects */}
      <Link href={blog.url} className="h-full rounded-xl overflow-hidden relative w-full">
        {/* Glowing border effect */}
        <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-cyan-400/40 to-blue-500/40 opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-md -z-10" />

        <Image
          src={blog.image.filePath.replace('../public', '')}
          placeholder="blur"
          blurDataURL={blog.image.blurhashDataUrl}
          alt={blog.title}
          width={blog.image.width}
          height={blog.image.height}
          className="aspect-[4/3] w-full h-full object-cover object-center group-hover:scale-110 transition-all ease duration-500 rounded-xl"
          sizes="(max-width: 640px) 100vw,(max-width: 1024px) 50vw, 33vw"
        />

        {/* Overlay effect on hover */}
        <div className="absolute inset-0 bg-gradient-to-t from-dark/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-xl" />

        {/* Read more indicator */}
        <div className="absolute bottom-4 right-4 opacity-0 group-hover:opacity-100 transition-all duration-500 transform translate-y-2 group-hover:translate-y-0">
          <div className="bg-white/20 backdrop-blur-sm rounded-full p-2">
            <svg
              className="w-4 h-4 text-white"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M17 8l4 4m0 0l-4 4m4-4H3"
              />
            </svg>
          </div>
        </div>
      </Link>

      {/* Content section with enhanced styling */}
      <div className="flex flex-col w-full mt-4 space-y-2">
        <span className="uppercase text-cyan-600 dark:text-cyan-400 font-semibold text-xs sm:text-sm group-hover:text-cyan-500 dark:group-hover:text-cyan-300 transition-colors duration-300">
          {blog.tags[0]}
        </span>

        <Link href={blog.url} className="inline-block my-1">
          <h2 className="font-semibold capitalize text-base sm:text-lg group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors duration-300 line-clamp-2">
            <span className="bg-gradient-to-r from-cyan-400/40 to-blue-500/40 bg-[length:0px_3px] group-hover:bg-[length:100%_3px] bg-left-bottom bg-no-repeat transition-[background-size] duration-500">
              {blog.title}
            </span>
          </h2>
        </Link>

        <span className="capitalize text-gray-600 dark:text-gray-400 font-medium text-sm sm:text-base group-hover:text-gray-800 dark:group-hover:text-gray-200 transition-colors duration-300">
          {format(new Date(blog.publishedAt), 'MMMM dd, yyyy')}
        </span>
      </div>

      {/* Bottom gradient accent */}
      <div className="w-0 h-0.5 bg-gradient-to-r from-cyan-400 to-blue-500 mt-4 group-hover:w-full transition-all duration-500" />
    </div>
  );
};

export default BlogLayoutThree;
