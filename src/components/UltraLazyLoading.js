'use client';
import { useEffect, useRef, useState, useCallback } from 'react';

export const UltraLazySection = ({
  children,
  fallback = null,
  rootMargin = '50px',
  threshold = 0.1,
  className = '',
  skeleton = true,
}) => {
  const [isVisible, setIsVisible] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);
  const elementRef = useRef(null);

  const handleIntersection = useCallback(entries => {
    const [entry] = entries;
    if (entry.isIntersecting) {
      setIsVisible(true);
      // Delay actual content loading slightly for better UX
      setTimeout(() => setIsLoaded(true), 100);
    }
  }, []);

  useEffect(() => {
    const element = elementRef.current;
    if (!element) return;

    const observer = new IntersectionObserver(handleIntersection, {
      rootMargin,
      threshold,
    });

    observer.observe(element);

    return () => {
      if (element) {
        observer.unobserve(element);
      }
    };
  }, [handleIntersection, rootMargin, threshold]);

  const SkeletonLoader = () => (
    <div className={`animate-pulse ${className}`}>
      <div className="bg-gray-200 dark:bg-gray-700 h-64 rounded-lg mb-4"></div>
      <div className="space-y-3">
        <div className="bg-gray-200 dark:bg-gray-700 h-4 rounded w-3/4"></div>
        <div className="bg-gray-200 dark:bg-gray-700 h-4 rounded w-1/2"></div>
        <div className="bg-gray-200 dark:bg-gray-700 h-4 rounded w-5/6"></div>
      </div>
    </div>
  );

  return (
    <div ref={elementRef} className={className}>
      {!isVisible && skeleton && <SkeletonLoader />}
      {!isVisible && !skeleton && fallback}
      {isVisible && !isLoaded && skeleton && <SkeletonLoader />}
      {isVisible && isLoaded && children}
    </div>
  );
};

import Image from 'next/image';

// Progressive Image Loading using Next.js native Image component for better LCP
export const ProgressiveImage = ({ src, alt, width, height, className = '', priority = false }) => {
  // Generate a simple blur data URL (gray placeholder)
  const blurDataURL =
    'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8/5+hHgAHggJ/PchI7wAAAABJRU5ErkJggg==';

  return (
    <div className={`relative overflow-hidden ${className}`} style={{ width, height }}>
      <Image
        src={src}
        alt={alt || ''}
        fill={!width || !height}
        width={width || undefined}
        height={height || undefined}
        priority={priority}
        {...(blurDataURL ? { placeholder: 'blur', blurDataURL } : {})}
        className="object-cover"
        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
      />
    </div>
  );
};
