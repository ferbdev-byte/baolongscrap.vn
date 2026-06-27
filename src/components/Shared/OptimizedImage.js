'use client';
import Image from 'next/image';
import { useState } from 'react';

/**
 * Optimized Image component with lazy loading, blur placeholder, and error handling
 * Giữ nguyên thiết kế, chỉ tối ưu performance
 */
const OptimizedImage = ({
  src,
  alt,
  width,
  height,
  className = '',
  priority = false,
  fill = false,
  sizes,
  ...props
}) => {
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(false);

  // Tạo blur placeholder data URL
  const createBlurDataURL = (w, h) => {
    // Trả về một pixel màu xám nhạt làm fallback trên server (SSR)
    const fallback =
      'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8/5+hHgAHggJ/PchI7wAAAABJRU5ErkJggg==';

    if (typeof window === 'undefined') return fallback;

    try {
      const canvas = document.createElement('canvas');
      canvas.width = w || 10;
      canvas.height = h || 10;
      const ctx = canvas.getContext('2d');

      // Gradient xám nhạt để tạo blur effect
      const gradient = ctx.createLinearGradient(0, 0, w || 10, h || 10);
      gradient.addColorStop(0, '#f3f4f6');
      gradient.addColorStop(1, '#e5e7eb');

      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, w || 10, h || 10);

      return canvas.toDataURL();
    } catch (e) {
      return fallback;
    }
  };

  const handleLoad = () => {
    setIsLoading(false);
  };

  const handleError = () => {
    setError(true);
    setIsLoading(false);
  };

  // Nếu có lỗi, hiển thị placeholder
  if (error) {
    return (
      <div
        className={`bg-gray-200 dark:bg-gray-700 flex items-center justify-center ${className}`}
        style={{ width: width || 'auto', height: height || 'auto' }}
      >
        <span className="text-gray-500 dark:text-gray-400 text-sm">Không thể tải ảnh</span>
      </div>
    );
  }

  const imageProps = {
    src,
    alt: alt || '',
    onLoad: handleLoad,
    onError: handleError,
    loading: priority ? 'eager' : 'lazy',
    placeholder: 'blur',
    blurDataURL: createBlurDataURL(width, height),
    className: `${className} ${isLoading ? 'opacity-0 transition-opacity duration-300' : 'opacity-100 transition-opacity duration-300'}`,
    ...props,
  };

  // Responsive image với sizes
  if (fill) {
    return (
      <Image
        alt={alt || ''}
        {...imageProps}
        fill
        sizes={sizes || '(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw'}
      />
    );
  }

  if (width && height) {
    return <Image alt={alt || ''} {...imageProps} width={width} height={height} sizes={sizes} />;
  }

  // Fallback cho trường hợp không có width/height
  return (
    <Image
      alt={alt || ''}
      {...imageProps}
      width={800}
      height={600}
      sizes={sizes || '(max-width: 768px) 100vw, 800px'}
    />
  );
};

export default OptimizedImage;
