/** @type {import('next').NextConfig} */

const withBundleAnalyzer = require('@next/bundle-analyzer')({
  enabled: process.env.ANALYZE === 'true',
});

const nextConfig = {
  // Remove standalone output to fix server warning
  // output: 'standalone', // Temporarily removed

  // ESLint configuration for build
  eslint: {
    // Build will fail if there are ESLint errors (production-ready)
    ignoreDuringBuilds: false,
    dirs: ['src', 'scripts'],
  },

  transpilePackages: [],
  swcMinify: true,
  compress: true,
  poweredByHeader: false,
  generateEtags: true,
  compiler: {
    removeConsole:
      process.env.NODE_ENV === 'production'
        ? {
            exclude: ['error', 'warn'],
          }
        : false,
  },
  experimental: {
    forceSwcTransforms: true,
    optimizeCss: true,
    optimizePackageImports: [
      'react-icons',
      'lucide-react',
      '@lottiefiles/dotlottie-react',
      'react-hook-form',
      'framer-motion',
      '@mantine/core',
      '@mantine/hooks',
      'recharts',
      '@supabase/supabase-js',
      'exceljs',
    ],
    // Ultra-aggressive optimizations for 90%+
    scrollRestoration: true,
    largePageDataBytes: 32 * 1000, // Reduce to 32KB (even more aggressive)
    typedRoutes: true,
    // Mobile performance optimizations
    gzipSize: true,
    // Sentry instrumentation support
    instrumentationHook: true,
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
    };

    // Security: Code Obfuscation in production
    if (!dev && !isServer) {
      const WebpackObfuscator = require('webpack-obfuscator');
      config.plugins.push(
        new WebpackObfuscator(
          {
            rotateStringArray: true,
            stringArray: true,
            stringArrayThreshold: 0.75,
            compact: true,
            controlFlowFlattening: true,
            controlFlowFlatteningThreshold: 0.5,
            deadCodeInjection: false,
            debugProtection: false,
            disableConsoleOutput: false,
            identifierNamesGenerator: 'hexadecimal',
            log: false,
            renameGlobals: false,
            selfDefending: false,
            unicodeEscapeSequence: false,
          },
          ['**/*.css', 'node_modules/**/*', '.next/**/*', 'webpack/**/*']
        )
      );
    }

    // Performance optimizations
    if (!isServer) {
      config.optimization = {
        ...config.optimization,
        // Tree shaking optimization
        sideEffects: false,
      };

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

    return config;
  },

  // Performance-optimized headers with enhanced security
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          // Basic Security Headers
          { key: 'X-DNS-Prefetch-Control', value: 'on' },
          { key: 'X-XSS-Protection', value: '1; mode=block' },
          { key: 'X-Frame-Options', value: 'DENY' },
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          {
            key: 'Permissions-Policy',
            value: 'camera=(), microphone=(), geolocation=(), interest-cohort=()',
          },

          // HSTS - Force HTTPS (enable in production only)
          {
            key: 'Strict-Transport-Security',
            value: 'max-age=31536000; includeSubDomains; preload',
          },

          // Content Security Policy (CSP)
          {
            key: 'Content-Security-Policy',
            value: [
              "default-src 'self'",
              "script-src 'self' 'unsafe-eval' 'unsafe-inline' https://www.googletagmanager.com https://www.google-analytics.com https://ssl.google-analytics.com https://cdn.jsdelivr.net",
              "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
              "font-src 'self' https://fonts.gstatic.com data:",
              "img-src 'self' data: https: blob:",
              "connect-src 'self' https://www.google-analytics.com https://analytics.google.com https://www.googletagmanager.com https://*.supabase.co",
              "frame-src 'self' https://www.google.com",
              "object-src 'none'",
              "base-uri 'self'",
              "form-action 'self'",
              "frame-ancestors 'none'",
              'upgrade-insecure-requests',
            ].join('; '),
          },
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
        headers: [{ key: 'Cache-Control', value: 'public, max-age=31536000, immutable' }],
      },
      {
        source: '/_next/image(.*)',
        headers: [{ key: 'Cache-Control', value: 'public, max-age=31536000, immutable' }],
      },
      {
        source: '/images/(.*)',
        headers: [{ key: 'Cache-Control', value: 'public, max-age=31536000' }],
      },
      // More aggressive caching for static assets
      {
        source: '/static/:path*',
        headers: [{ key: 'Cache-Control', value: 'public, max-age=31536000, immutable' }],
      },
    ];
  },
};

module.exports = withBundleAnalyzer(nextConfig);

// Injected content via Sentry wizard below

const { withSentryConfig } = require('@sentry/nextjs');

module.exports = withSentryConfig(module.exports, {
  // For all available options, see:
  // https://www.npmjs.com/package/@sentry/webpack-plugin#options

  org: 'baolongscrap',
  project: 'javascript-nextjs',

  // Only print logs for uploading source maps in CI
  silent: !process.env.CI,

  // For all available options, see:
  // https://docs.sentry.io/platforms/javascript/guides/nextjs/manual-setup/

  // Upload a larger set of source maps for prettier stack traces (increases build time)
  widenClientFileUpload: true,

  // Route browser requests to Sentry through a Next.js rewrite to circumvent ad-blockers.
  // This can increase your server load as well as your hosting bill.
  // Note: Check that the configured route will not match with your Next.js middleware, otherwise reporting of client-
  // side errors will fail.
  tunnelRoute: '/monitoring',

  // Automatically tree-shake Sentry logger statements to reduce bundle size
  disableLogger: true,

  // Enables automatic instrumentation of Vercel Cron Monitors. (Does not yet work with App Router route handlers.)
  // See the following for more information:
  // https://docs.sentry.io/product/crons/
  // https://vercel.com/docs/cron-jobs
  automaticVercelMonitors: true,
});
