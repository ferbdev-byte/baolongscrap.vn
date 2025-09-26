import React from 'react';

const SkeletonLoader = ({ 
  lines = 3, 
  avatar = false, 
  className = '',
  height = 'h-4'
}) => {
  return (
    <div className={`animate-pulse ${className}`}>
      {avatar && (
        <div className="flex items-center space-x-3 mb-4">
          <div className="w-10 h-10 bg-gray-300 rounded-full"></div>
          <div className="flex-1">
            <div className="h-4 bg-gray-300 rounded w-1/4 mb-2"></div>
            <div className="h-3 bg-gray-200 rounded w-1/6"></div>
          </div>
        </div>
      )}
      
      <div className="space-y-3">
        {Array.from({ length: lines }).map((_, index) => (
          <div 
            key={index}
            className={`bg-gray-300 rounded ${height}`}
            style={{ 
              width: index === lines - 1 ? '75%' : '100%' 
            }}
          ></div>
        ))}
      </div>
    </div>
  );
};

const BlogCardSkeleton = () => (
  <div className="animate-pulse">
    <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
      <div className="h-48 bg-gray-300"></div>
      <div className="p-6">
        <div className="h-6 bg-gray-300 rounded mb-3"></div>
        <div className="space-y-2 mb-4">
          <div className="h-4 bg-gray-200 rounded"></div>
          <div className="h-4 bg-gray-200 rounded w-3/4"></div>
        </div>
        <div className="flex items-center justify-between">
          <div className="h-4 bg-gray-200 rounded w-20"></div>
          <div className="h-4 bg-gray-200 rounded w-24"></div>
        </div>
      </div>
    </div>
  </div>
);

export default SkeletonLoader;
export { BlogCardSkeleton };