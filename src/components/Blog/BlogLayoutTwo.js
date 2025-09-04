import { format } from "date-fns";
import Image from "next/image";
import Link from "next/link";
import React from "react";

const BlogLayoutTwo = ({ blog }) => {
  return (
    <div className="group grid grid-cols-12 gap-4 items-center text-dark dark:text-light p-4 rounded-2xl hover:bg-gradient-to-r hover:from-cyan-50/50 hover:to-blue-50/50 dark:hover:from-cyan-900/20 dark:hover:to-blue-900/20 transition-all duration-500 cursor-pointer hover:shadow-lg hover:shadow-cyan-500/10">
      <Link
        href={blog.url}
        className="col-span-12 lg:col-span-4 h-full rounded-xl overflow-hidden relative group/image"
      >
        {/* Glowing effect for image */}
        <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-cyan-400/30 to-blue-500/30 opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-md -z-10" />
        
        <Image
          src={blog.image.filePath.replace("../public", "")}
          placeholder="blur"
          blurDataURL={blog.image.blurhashDataUrl}
          alt={blog.title}
          width={blog.image.width}
          height={blog.image.height}
          className="aspect-square w-full h-full object-cover object-center group-hover:scale-110 transition-all ease duration-500 rounded-xl"
          sizes="(max-width: 640px) 100vw,(max-width: 1024px) 50vw, 33vw"
        />
      </Link>

      <div className="col-span-12 lg:col-span-8 w-full space-y-2">
        <span className="inline-block w-full uppercase text-cyan-600 dark:text-cyan-400 font-semibold text-xs sm:text-sm group-hover:text-cyan-500 dark:group-hover:text-cyan-300 transition-colors duration-300">
          {blog.tags[0]}
        </span>
        
        <Link href={blog.url} className="inline-block my-1 w-full">
          <h2 className="font-semibold capitalize text-base sm:text-lg group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors duration-300">
            <span className="bg-gradient-to-r from-cyan-400/30 to-blue-500/30 bg-[length:0px_3px] group-hover:bg-[length:100%_3px] bg-left-bottom bg-no-repeat transition-[background-size] duration-500">
              {blog.title}
            </span>
          </h2>
        </Link>

        <span className="inline-block w-full capitalize text-gray-600 dark:text-gray-400 font-medium text-xs sm:text-base group-hover:text-gray-800 dark:group-hover:text-gray-200 transition-colors duration-300">
          {format(new Date(blog.publishedAt), "MMMM dd, yyyy")}
        </span>
      </div>
    </div>
  );
};

export default BlogLayoutTwo;
