import { cx } from '@/src/utils';
import Link from 'next/link';
import React from 'react';

const Tag = ({ link = '#', name, ...props }) => {
  return (
    <Link
      href={link}
      className={cx(
        'inline-block py-2 px-5 bg-slate-900 dark:bg-primary/10 text-cyan-400 dark:text-primary rounded-full capitalize font-semibold border border-cyan-800/50 hover:bg-cyan-500 hover:text-white hover:border-primary hover:scale-105 transition-all ease-out duration-300 text-sm shadow-sm',
        props.className
      )}
    >
      {name}
    </Link>
  );
};

export default Tag;
