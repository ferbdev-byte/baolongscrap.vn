import Link from "next/link";
import { slug } from "github-slugger";

const Category = ({ link = "#", name, ...props }) => {
  return (
    <Link
      href={link}
      className={`inline-block py-3 px-6 text-lg font-semibold rounded-full transition-all duration-300 transform-gpu
        ${props.active 
          ? "category-active-high-contrast" 
          : "category-high-contrast"
        }
      `}
    >
      {name}
    </Link>
  );
};

export default Category;
