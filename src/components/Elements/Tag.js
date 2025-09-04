import { cx } from "@/src/utils";
import Link from "next/link";
import React from "react";

const Tag = ({ link = "#", name, ...props }) => {
  return (
    <Link
      href={link}
      className={cx(
        "inline-block py-2 sm:py-3 px-6 sm:px-10 glass-effect text-white rounded-full capitalize font-semibold border border-cyan-400/30 hover:scale-105 hover:border-cyan-400/60 hover:bg-gradient-to-r hover:from-cyan-500/20 hover:to-blue-500/20 transition-all ease duration-300 text-sm sm:text-base backdrop-blur-md bg-gradient-to-r from-slate-800/40 to-slate-900/40 shadow-lg shadow-cyan-500/10",                                                                                                               
        props.className
      )}
    >
      <span className="relative z-10 text-gradient font-medium tracking-wide">
        {name}
      </span>
      <div className="absolute inset-0 bg-gradient-to-r from-cyan-400/0 via-cyan-400/10 to-blue-500/0 rounded-full opacity-0 hover:opacity-100 transition-opacity duration-300" />
    </Link>
  );
};

export default Tag;
