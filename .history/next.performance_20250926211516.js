// Bundle Analyzer Setup
const withBundleAnalyzer = require('@next/bundle-analyzer')({
  enabled: process.env.ANALYZE === 'true',
});

// Performance optimization configuration
module.exports = {
  // Bundle analysis
  experimental: {
    optimizeCss: true,
    optimizePackageImports: [
      'react-icons',
      'lucide-react',
      '@lottiefiles/dotlottie-react'
    ],
  },
  
  // Compiler optimizations
  compiler: {
    removeConsole: process.env.NODE_ENV === 'production' ? {
      exclude: ['error']
    } : false,
  },
  
  // Performance budgets (warnings)
  performanceBudgets: {
    maxAssetSize: 250000, // 250kb
    maxEntrypointSize: 400000, // 400kb
    maxChunkSize: 244000, // ~244kb
  },
};

module.exports = withBundleAnalyzer(module.exports);