import Link from 'next/link';
import { slug } from 'github-slugger';

const Category = ({ link = '#', name, ...props }) => {
  return (
    <Link
      href={link}
      className={`block px-4 py-3 text-sm font-bold capitalize rounded-lg transition-all duration-200 border-l-4
        ${
          props.active
            ? 'bg-cyan-50/80 dark:bg-cyan-900/20 text-cyan-700 dark:text-cyan-400 border-cyan-500 shadow-sm'
            : 'border-transparent text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800/50 hover:text-slate-900 dark:hover:text-slate-200'
        }
      `}
    >
      {name}
    </Link>
  );
};

export default Category;
