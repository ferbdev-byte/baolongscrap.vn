"use client";
import { useConnectionQuality } from "@/src/hooks/usePerformance";

const LoadingSpinner = ({ 
  size = "medium", 
  className = "",
  adaptive = true 
}) => {
  const { shouldOptimize } = useConnectionQuality();
  
  const sizeClasses = {
    small: "w-4 h-4",
    medium: "w-8 h-8", 
    large: "w-12 h-12",
    xlarge: "w-16 h-16"
  };

  // Adaptive loading based on connection
  const spinnerType = adaptive && shouldOptimize ? 'simple' : 'advanced';

  if (spinnerType === 'simple') {
    return (
      <div className={`flex items-center justify-center p-4 ${className}`}>
        <div 
          className={`
            ${sizeClasses[size]} 
            border-2 border-gray-300 border-t-accent 
            rounded-full animate-spin
          `}
          role="status"
          aria-label="Đang tải"
        >
          <span className="sr-only">Đang tải...</span>
        </div>
      </div>
    );
  }

  return (
    <div className={`flex flex-col items-center justify-center p-8 ${className}`}>
      <div className="relative">
        {/* Outer ring */}
        <div 
          className={`
            ${sizeClasses[size]} 
            border-4 border-gray-200 dark:border-gray-700 
            rounded-full animate-pulse
          `}
        />
        
        {/* Inner spinning ring */}
        <div 
          className={`
            absolute inset-0 ${sizeClasses[size]} 
            border-4 border-transparent border-t-accent border-r-accent
            rounded-full animate-spin
          `}
          style={{ animationDuration: '1s' }}
        />
        
        {/* Center dot */}
        <div 
          className="absolute inset-1/2 w-2 h-2 bg-accent rounded-full transform -translate-x-1/2 -translate-y-1/2 animate-pulse"
          style={{ animationDelay: '0.5s' }}
        />
      </div>
      
      <div className="mt-4 text-sm text-gray-600 dark:text-gray-400 animate-pulse">
        Đang tải nội dung...
      </div>
    </div>
  );
};

export default LoadingSpinner;