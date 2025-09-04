import Link from "next/link"
import Image from "next/image"

const Logo = () => {
  return (
    <Link href="/" className="flex items-center group transition-all duration-300 hover:scale-105">
      {/* Logo Image */}
      <div className="relative w-10 h-10 md:w-12 md:h-12 mr-2 md:mr-3 transition-all duration-300 group-hover:rotate-12">
        {/* Shadow/Background layer */}
        <div className="absolute inset-0 bg-gradient-to-br from-cyan-400/20 to-blue-600/20 rounded-lg md:rounded-xl transform rotate-3 group-hover:rotate-6 transition-transform duration-300 opacity-60"></div>

        {/* Main logo container */}
        <div className="relative w-full h-full rounded-lg md:rounded-xl overflow-hidden shadow-lg backdrop-blur-sm border border-white/20">
          <Image
            src="/logo.png"
            alt="Bảo Long Scrap Logo"
            width={48}
            height={48}
            className="w-full h-full object-contain transition-all duration-300 group-hover:scale-110"
            priority
          />
        </div>

        {/* Animated dot indicator */}
        <div className="absolute -top-0.5 -right-0.5 w-1.5 h-1.5 md:w-2 md:h-2 bg-cyan-300 rounded-full animate-pulse"></div>
      </div>

      {/* Brand Text - Hidden on very small screens */}
      <div className="hidden sm:flex flex-col">
        <span className="font-bold text-sm md:text-lg text-slate-800 dark:text-white leading-tight tracking-wide">
          Bảo Long
        </span>
        <span className="text-xs text-cyan-600 dark:text-cyan-300 font-medium tracking-wider uppercase">
          Scrap
        </span>
      </div>

      {/* Mobile - Show only icon on very small screens */}
      <div className="sm:hidden ml-1">
        <div className="w-1 h-4 bg-gradient-to-b from-cyan-400 to-blue-600 rounded-full"></div>
      </div>

      {/* Subtle glow effect on hover */}
      <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/10 via-transparent to-blue-500/10 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-sm -z-10"></div>
    </Link>
  )
}

export default Logo
