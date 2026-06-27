import Link from 'next/link';
import Image from 'next/image';

const Logo = () => {
  return (
    <Link
      href="/"
      className="flex items-center group transition-transform duration-300 hover:scale-105"
    >
      {/* Logo Image Only - Clean, minimal, no artificial borders or extra text */}
      <div className="relative w-36 h-12 md:w-48 md:h-14 flex-shrink-0">
        <Image
          src="/logo.png"
          alt="Bảo Long Scrap Logo"
          fill
          sizes="(max-width: 768px) 144px, 192px"
          className="object-contain object-left"
          priority
        />
      </div>
    </Link>
  );
};

export default Logo;
