'use client';

export default function SmoothLoader({ children, className = "" }) {
  return (
    <div className={`animate-fadeIn ${className}`}>
      {children}
    </div>
  );
}

// Thêm CSS animations vào global styles
export const loadingAnimations = `
  @keyframes fadeIn {
    from {
      opacity: 0;
      transform: translateY(10px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }

  @keyframes slideInUp {
    from {
      opacity: 0;
      transform: translateY(20px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }

  @keyframes pulse {
    0%, 100% {
      opacity: 1;
    }
    50% {
      opacity: 0.5;
    }
  }

  .animate-fadeIn {
    animation: fadeIn 0.6s ease-out;
  }

  .animate-slideInUp {
    animation: slideInUp 0.8s ease-out;
  }

  .animate-pulse {
    animation: pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;
  }

  /* Smooth hover transitions */
  .transition-smooth {
    transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  }

  .transition-bouncy {
    transition: all 0.5s cubic-bezier(0.68, -0.55, 0.265, 1.55);
  }
`;