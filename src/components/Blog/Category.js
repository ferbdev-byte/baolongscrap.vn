import Link from 'next/link';
import { slug } from 'github-slugger';

const Category = ({ link = '#', name, ...props }) => {
  return (
    <Link
      href={link}
      className={`block px-4 py-3 text-sm font-bold capitalize rounded-lg transition-all duration-200 border-l-4 ${ props.active ? 'bg-cyan-50/80 dark:bg-primary/10 text-cyan-700 dark:text-primary border-cyan-500 shadow-sm' : 'border-transparent text-slate-600 hover:bg-muted hover:text-slate-900 dark:hover:text-foreground' } `}
    >
      {name}
    </Link>
  );
};

export default Category;
