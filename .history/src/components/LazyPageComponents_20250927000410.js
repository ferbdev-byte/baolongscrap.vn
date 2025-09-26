'use client';

import dynamic from 'next/dynamic';
import { Suspense, useMemo } from 'react';
import LoadingSpinner from '../components/LoadingSpinner';

// Lazy load các section không quan trọng
const TestimonialsSection = dynamic(() => import('../components/sections/TestimonialsSection'), {
  loading: () => <LoadingSpinner />,
  ssr: true
});

const PartnersSection = dynamic(() => import('../components/sections/PartnersSection'), {
  loading: () => <LoadingSpinner />,
  ssr: false // Không cần SSR cho partners
});

const BlogSection = dynamic(() => import('../components/sections/BlogSection'), {
  loading: () => <LoadingSpinner />,
  ssr: false // Load after main content
});

const ServicesSection = dynamic(() => import('../components/sections/ServicesSection'), {
  loading: () => <LoadingSpinner />,
  ssr: true // Important content, keep SSR
});

const LazyPageComponents = ({
  testimonials,
  services,
  stats,
  randomBlogs
}) => {
  // Memoize heavy computations
  const memoizedServices = useMemo(() => services, [services]);
  const memoizedTestimonials = useMemo(() => testimonials, [testimonials]);

  return (
    <>
      <Suspense fallback={<LoadingSpinner />}>
        <ServicesSection services={memoizedServices} />
      </Suspense>

      <Suspense fallback={<LoadingSpinner />}>
        <TestimonialsSection testimonials={memoizedTestimonials} />
      </Suspense>

      <Suspense fallback={<div className="h-32 bg-gray-100 animate-pulse rounded-lg" />}>
        <PartnersSection />
      </Suspense>

      <Suspense fallback={<div className="h-96 bg-gray-100 animate-pulse rounded-lg" />}>
        <BlogSection blogs={randomBlogs} />
      </Suspense>
    </>
  );
};

export default LazyPageComponents;