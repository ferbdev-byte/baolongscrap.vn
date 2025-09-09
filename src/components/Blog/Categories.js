import React from "react";
import Category from "./Category";
import { slug } from "github-slugger";

const Categories = ({ categories, currentSlug }) => {
  return (
    <div className="px-6 py-8">
      <div className="mx-auto max-w-7xl">
        {/* Header với tương phản cao */}
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-white mb-4">
            Danh Mục Bài Viết
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-cyan-400 to-blue-500 mx-auto rounded-full"></div>
          <p className="text-gray-300 mt-6 text-lg max-w-2xl mx-auto">
            Khám phá các chủ đề về tái chế và bảo vệ môi trường
          </p>
        </div>
        
        {/* Container categories với độ tương phản cao */}
        <div className="bg-slate-800/80 backdrop-blur-md rounded-2xl p-8 border border-slate-600 shadow-2xl">
          <div className="flex flex-wrap gap-4 justify-center">
            <Category
              link="/categories/all"
              name="Tất Cả"
              active={!currentSlug}
            />
            {categories.map((cat) => (
              <Category
                key={cat}
                link={`/categories/${slug(cat)}`}
                name={cat}
                active={currentSlug === slug(cat)}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Categories;
