import React from 'react';
import Category from './Category';
import { slug } from 'github-slugger';

const Categories = ({ categories, currentSlug }) => {
  // Loại bỏ 'all' ra khỏi map để không bị lặp với nút 'Tất Cả'
  const filterCategories = categories.filter(cat => cat !== 'all');

  return (
    <aside className="sticky top-24 w-full">
      <div className="mb-4 px-4">
        <h3 className="text-xs font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest">
          Chủ Đề Quan Tâm
        </h3>
      </div>

      <nav className="flex flex-col gap-1">
        <Category link="/categories/all" name="Tất Cả" active={currentSlug === 'all'} />
        {filterCategories.map(cat => (
          <Category
            key={cat}
            link={`/categories/${slug(cat)}`}
            name={cat.replace(/-/g, ' ')}
            active={currentSlug === slug(cat)}
          />
        ))}
      </nav>
    </aside>
  );
};

export default Categories;
