'use client';
import { useState, useEffect } from 'react';

export default function PageTransition({ children }) {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 300); // Short delay for smooth transition

    return () => clearTimeout(timer);
  }, []);

  return (
    <div
      className={`transition-all duration-500 ${isLoading ? 'opacity-0 translate-y-2' : 'opacity-100 translate-y-0'}`}
    >
      {children}
    </div>
  );
}
