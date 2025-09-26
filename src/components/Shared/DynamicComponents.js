import dynamic from 'next/dynamic';
import LoadingSpinner from '../LoadingSpinner';

// Dynamic import với loading states để tối ưu performance
// Giữ nguyên UI, chỉ lazy load components

export const DynamicHomeCoverSection = dynamic(
  () => import('../Home/HomeCoverSection'),
  {
    loading: () => (
      <div className="w-full h-[60vh] sm:h-[85vh] bg-gradient-to-br from-slate-100 to-slate-200 dark:from-slate-800 dark:to-slate-900 rounded-3xl animate-pulse flex items-center justify-center">
        <LoadingSpinner />
      </div>
    ),
    ssr: true, // Server-side render để SEO tốt hơn
  }
);

export const DynamicBlogSection = dynamic(
  () => import('../Home/RecentPosts'),
  {
    loading: () => (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {[...Array(6)].map((_, i) => (
          <div key={i} className="bg-gray-200 dark:bg-gray-700 h-64 rounded-lg animate-pulse"></div>
        ))}
      </div>
    ),
    ssr: false, // Client-side only cho phần này
  }
);

export const DynamicTestimonialSection = dynamic(
  () => import('../Home/TestimonialSection'),
  {
    loading: () => (
      <div className="bg-gray-200 dark:bg-gray-700 h-48 rounded-lg animate-pulse"></div>
    ),
    ssr: false,
  }
);

export const DynamicServiceSection = dynamic(
  () => import('../Home/ServiceSection'),
  {
    loading: () => (
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {[...Array(3)].map((_, i) => (
          <div key={i} className="bg-gray-200 dark:bg-gray-700 h-48 rounded-lg animate-pulse"></div>
        ))}
      </div>
    ),
    ssr: true,
  }
);

export const DynamicContactForm = dynamic(
  () => import('../Contact/ContactForm'),
  {
    loading: () => (
      <div className="bg-gray-200 dark:bg-gray-700 h-96 rounded-lg animate-pulse"></div>
    ),
    ssr: false, // Forms thường không cần SSR
  }
);

export const DynamicAnalytics = dynamic(
  () => import('../Analytics/GoogleAnalytics'),
  {
    loading: () => null, // Không hiện loading cho analytics
    ssr: false, // Client-side only
  }
);

// Lazy load các components blog nặng
export const DynamicBlogLayoutOne = dynamic(
  () => import('../Blog/BlogLayoutOne'),
  {
    loading: () => (
      <div className="bg-gray-200 dark:bg-gray-700 h-64 rounded-lg animate-pulse"></div>
    ),
    ssr: true,
  }
);

export const DynamicBlogLayoutTwo = dynamic(
  () => import('../Blog/BlogLayoutTwo'),
  {
    loading: () => (
      <div className="bg-gray-200 dark:bg-gray-700 h-48 rounded-lg animate-pulse"></div>
    ),
    ssr: true,
  }
);

export const DynamicMdxContent = dynamic(
  () => import('../Blog/MdxContent'),
  {
    loading: () => (
      <div className="prose max-w-none">
        <div className="bg-gray-200 dark:bg-gray-700 h-6 rounded animate-pulse mb-4"></div>
        <div className="bg-gray-200 dark:bg-gray-700 h-4 rounded animate-pulse mb-2"></div>
        <div className="bg-gray-200 dark:bg-gray-700 h-4 rounded animate-pulse mb-2"></div>
        <div className="bg-gray-200 dark:bg-gray-700 h-4 rounded animate-pulse mb-4"></div>
      </div>
    ),
    ssr: true, // Content cần SSR cho SEO
  }
);

// Animation component có thể lazy load
export const DynamicLottieAnimation = dynamic(
  () => import('../Elements/LottieAnimation'),
  {
    loading: () => (
      <div className="w-full h-64 bg-gray-200 dark:bg-gray-700 rounded-lg animate-pulse"></div>
    ),
    ssr: false, // Animations không cần SSR
  }
);