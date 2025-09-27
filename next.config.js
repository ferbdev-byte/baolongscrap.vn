/** @type {import('next').NextConfig} */
const { withContentlayer } = require('next-contentlayer')
const withBundleAnalyzer = require('@next/bundle-analyzer')({
  enabled: process.env.ANALYZE === 'true',
})

const nextConfig = {
  // Remove standalone output to fix server warning
  // output: 'standalone', // Temporarily removed
  
  // ESLint configuration for build
  eslint: {
    // Warning: This allows production builds to successfully complete even if
    // your project has ESLint errors.
    ignoreDuringBuilds: true,
  },
  
  transpilePackages: ['next-contentlayer'],
  swcMinify: true,
  compress: true,
  poweredByHeader: false,
  generateEtags: true,
  compiler: {
    removeConsole: process.env.NODE_ENV === 'production' ? {
      exclude: ['error', 'warn']
    } : false,
  },
  experimental: {
    forceSwcTransforms: true,
    optimizeCss: true,
    optimizePackageImports: [
      'react-icons',
      'lucide-react', 
      '@lottiefiles/dotlottie-react',
      'react-hook-form'
    ],
    // Ultra-aggressive optimizations for 90%+
    scrollRestoration: true,
    largePageDataBytes: 32 * 1000, // Reduce to 32KB (even more aggressive)
    typedRoutes: true,
    // Mobile performance optimizations
    gzipSize: true,
    // Removed modularizeImports - not supported in Next.js 13.5.11
    turbo: {
      resolveExtensions: ['.tsx', '.ts', '.jsx', '.js'],
      memoryLimit: 4096,
    },
  },
  // Image Optimization for Performance
  images: {
    formats: ['image/webp', 'image/avif'],
    deviceSizes: [320, 420, 640, 750, 828, 1080, 1200],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    minimumCacheTTL: 31536000,
    unoptimized: false,
    domains: [],
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '**',
      },
    ],
  },
  webpack: (config, { dev, isServer }) => {
    config.infrastructureLogging = {
      level: 'error',
    }
    
    // Performance optimizations
    if (!isServer) {
      config.optimization = {
        ...config.optimization,
        splitChunks: {
          chunks: 'all',
          minSize: 20000,
          maxSize: 244000,
          cacheGroups: {
            default: {
              minChunks: 2,
              priority: -20,
              reuseExistingChunk: true,
            },
            vendor: {
              test: /[\\/]node_modules[\\/]/,
              name: 'vendors',
              priority: 10,
              chunks: 'all',
              enforce: true,
            },
            react: {
              test: /[\\/]node_modules[\\/](react|react-dom)[\\/]/,
              name: 'react',
              priority: 20,
              chunks: 'all',
            },
            common: {
              name: 'common',
              minChunks: 2,
              priority: 5,
              reuseExistingChunk: true,
            },
          },
        },
      }
      
      // Tree shaking optimization - reduce unused code
      config.optimization.usedExports = true;
      config.optimization.sideEffects = false;
      
      // Remove polyfills for modern browsers only
      config.resolve.alias = {
        ...config.resolve.alias,
        // Remove unnecessary polyfills
        'core-js': false,
        'regenerator-runtime': false,
      };
      
      // Exclude polyfills from build
      config.externals = {
        ...config.externals,
        'core-js': 'globalThis',
        'regenerator-runtime': 'globalThis',
      };
    }
    
    return config
  },
  
  // Performance-optimized headers
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          // Security headers
          { key: 'X-DNS-Prefetch-Control', value: 'on' },
          { key: 'X-XSS-Protection', value: '1; mode=block' },
          { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'Referrer-Policy', value: 'origin-when-cross-origin' },
        ],
      },
      {
        source: '/sw-optimized.js',
        headers: [
          { key: 'Cache-Control', value: 'public, max-age=31536000, immutable' },
          { key: 'Service-Worker-Allowed', value: '/' },
        ],
      },
      {
        source: '/_next/static/(.*)',
        headers: [
          { key: 'Cache-Control', value: 'public, max-age=31536000, immutable' },
        ],
      },
      {
        source: '/_next/image(.*)',
        headers: [
          { key: 'Cache-Control', value: 'public, max-age=31536000, immutable' },
        ],
      },
      {
        source: '/images/(.*)',
        headers: [
          { key: 'Cache-Control', value: 'public, max-age=31536000' },
        ],
      },
      // More aggressive caching for static assets
      {
        source: '/static/:path*',
        headers: [
          { key: 'Cache-Control', value: 'public, max-age=31536000, immutable' },
        ],
      },
      // Security headers
      {
        source: '/(.*)',
        headers: [
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'X-Frame-Options', value: 'DENY' },
          { key: 'X-XSS-Protection', value: '1; mode=block' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
        ],
      },
    ];
  },
}

module.exports = withBundleAnalyzer(withContentlayer(nextConfig))
