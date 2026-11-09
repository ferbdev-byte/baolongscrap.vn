import { format } from 'date-fns';
import Image from 'next/image';
import Link from 'next/link';
import React from 'react';

const BlogLayoutTwo = ({ blog }) => {
  return (
    <div className="group grid grid-cols-12 gap-6 items-center bg-card p-4 rounded-[2rem] border border-border shadow-sm hover:border-primary/30 hover:shadow-lg transition-all duration-300 cursor-pointer">
      <Link
        href={blog.url}
        className="col-span-12 lg:col-span-5 h-full rounded-[1.5rem] overflow-hidden relative group/image"
      >
        <Image
          src={blog.image.filePath.replace('../public', '')}
          {...(blog.image.blurhashDataUrl
            ? { placeholder: 'blur', blurDataURL: blog.image.blurhashDataUrl }
            : {})}
          alt={blog.title}
          width={blog.image.width}
          height={blog.image.height}
          className="aspect-square w-full h-full object-cover object-center group-hover:scale-105 transition-all ease duration-500 rounded-[1.5rem]"
          sizes="(max-width: 640px) 100vw,(max-width: 1024px) 50vw, 33vw"
        />
      </Link>

      <div className="col-span-12 lg:col-span-7 w-full flex flex-col justify-center px-2 py-4 lg:py-0">
        <span className="inline-block w-full uppercase text-primary font-bold text-xs sm:text-sm tracking-wider mb-2">
          {blog.tags[0]}
        </span>

        <Link href={blog.url} className="inline-block mb-3 w-full">
          <h2 className="font-black capitalize text-lg sm:text-xl text-foreground group-hover:text-primary transition-colors duration-300 leading-snug">
            {blog.title}
          </h2>
        </Link>

        <span className="inline-block w-full capitalize text-muted-foreground font-medium text-sm">
          {format(new Date(blog.publishedAt), 'MMMM dd, yyyy')}
        </span>
      </div>
    </div>
  );
};

export default BlogLayoutTwo;
