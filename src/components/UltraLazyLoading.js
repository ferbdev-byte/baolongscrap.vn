'use client';
import { useEffect, useRef, useState, useCallback } from 'react';

export const UltraLazySection = ({ 
  children, 
  fallback = null, 
  rootMargin = '50px',
  threshold = 0.1,
  className = '',
  skeleton = true
}) => {
  const [isVisible, setIsVisible] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);
  const elementRef = useRef(null);

  const handleIntersection = useCallback((entries) => {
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
      threshold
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

// Progressive Image Loading with blur-to-sharp effect
export const ProgressiveImage = ({ 
  src, 
  alt, 
  width, 
  height, 
  className = '',
  priority = false 
}) => {
  const [isLoaded, setIsLoaded] = useState(false);
  const [isInView, setIsInView] = useState(priority);
  const imgRef = useRef(null);

  useEffect(() => {
    if (priority) return;
    
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsInView(true);
          observer.disconnect();
        }
      },
      { rootMargin: '100px' }
    );

    if (imgRef.current) {
      observer.observe(imgRef.current);
    }

    return () => observer.disconnect();
  }, [priority]);

  const lowQualitySrc = `${src}?w=${Math.floor(width/10)}&q=10`;
  const highQualitySrc = `${src}?w=${width}&q=75`;

  return (
    <div 
      ref={imgRef}
      className={`relative overflow-hidden ${className}`}
      style={{ width, height }}
    >
      {/* Low quality placeholder */}
      <img
        src={lowQualitySrc}
        alt=""
        className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-300 ${
          isLoaded ? 'opacity-0' : 'opacity-100'
        } blur-sm scale-110`}
        aria-hidden="true"
      />
      
      {/* High quality image */}
      {isInView && (
        <img
          src={highQualitySrc}
          alt={alt}
          className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-500 ${
            isLoaded ? 'opacity-100' : 'opacity-0'
          }`}
          onLoad={() => setIsLoaded(true)}
          loading={priority ? "eager" : "lazy"}
        />
      )}
      
      {/* Loading indicator */}
      {!isLoaded && (
        <div className="absolute inset-0 flex items-center justify-center bg-gray-100 dark:bg-gray-800">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
        </div>
      )}
    </div>
  );
};