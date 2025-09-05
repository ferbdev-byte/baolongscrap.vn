'use client';

import React, { useState, useEffect } from 'react';

export default function LottieAnimation({ 
  type = 'contact', 
  size = 'large',
  autoPlay = true 
}) {
  const [isVisible, setIsVisible] = useState(false);
  const [animationStep, setAnimationStep] = useState(0);

  useEffect(() => {
    setIsVisible(true);
    
    if (autoPlay) {
      const interval = setInterval(() => {
        setAnimationStep(prev => (prev + 1) % 4);
      }, 2000);
      
      return () => clearInterval(interval);
    }
  }, [autoPlay]);

  const sizeClasses = {
    small: 'w-16 h-16',
    medium: 'w-24 h-24', 
    large: 'w-32 h-32',
    xlarge: 'w-40 h-40'
  };

  const animations = {
    contact: {
      icons: ['📧', '📞', '✉️', '💬'],
      colors: ['from-cyan-400 to-blue-500', 'from-purple-400 to-pink-500', 'from-emerald-400 to-teal-500', 'from-orange-400 to-red-500']
    },
    success: {
      icons: ['✅', '🎉', '✨', '🚀'],
      colors: ['from-green-400 to-emerald-500', 'from-yellow-400 to-orange-500', 'from-purple-400 to-pink-500', 'from-blue-400 to-cyan-500']
    },
    loading: {
      icons: ['⏳', '🔄', '⚡', '💫'],
      colors: ['from-blue-400 to-cyan-500', 'from-cyan-400 to-teal-500', 'from-teal-400 to-emerald-500', 'from-emerald-400 to-green-500']
    }
  };

  const currentAnimation = animations[type] || animations.contact;
  const currentIcon = currentAnimation.icons[animationStep];
  const currentColor = currentAnimation.colors[animationStep];

  return (
    <div className={`
      relative ${sizeClasses[size]} mx-auto
      ${isVisible ? 'animate-fade-in-up' : 'opacity-0'}
    `}>
      {/* Main Container với Multiple Layers */}
      <div className="relative w-full h-full">
        
        {/* Background Glow - Layer 1 */}
        <div className={`
          absolute inset-0 bg-gradient-to-br ${currentColor} opacity-20 rounded-full blur-xl
          animate-pulse transform scale-110
        `}></div>
        
        {/* Rotating Ring - Layer 2 */}
        <div className="absolute inset-0 rounded-full border-2 border-gradient-to-r from-transparent via-white/30 to-transparent animate-spin-slow"></div>
        
        {/* Pulsing Ring - Layer 3 */}
        <div className={`
          absolute inset-2 bg-gradient-to-br ${currentColor} opacity-30 rounded-full
          animate-ping
        `}></div>
        
        {/* Icon Container - Layer 4 */}
        <div className={`
          relative w-full h-full flex items-center justify-center
          bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-sm rounded-full
          border border-white/20 shadow-2xl
          transform transition-all duration-700
          ${animationStep % 2 === 0 ? 'scale-105 rotate-6' : 'scale-95 -rotate-6'}
        `}>
          
          {/* Main Icon */}
          <div className={`
            text-4xl transform transition-all duration-500
            ${animationStep % 2 === 0 ? 'scale-110' : 'scale-90'}
            hover:scale-125 hover:rotate-12
          `}>
            {currentIcon}
          </div>
          
        </div>
        
        {/* Floating Particles */}
        <div className="absolute inset-0">
          {[...Array(6)].map((_, i) => (
            <div
              key={i}
              className={`
                absolute w-2 h-2 bg-gradient-to-br ${currentColor} rounded-full
                animate-float opacity-60
              `}
              style={{
                top: `${20 + (i * 10)}%`,
                left: `${10 + (i * 15)}%`,
                animationDelay: `${i * 0.5}s`,
                animationDuration: `${3 + (i * 0.5)}s`
              }}
            ></div>
          ))}
        </div>
        
        {/* Corner Sparkles */}
        <div className="absolute -top-2 -right-2 w-3 h-3 bg-cyan-400 rounded-full animate-ping"></div>
        <div className="absolute -bottom-2 -left-2 w-2 h-2 bg-purple-400 rounded-full animate-ping" style={{animationDelay: '0.5s'}}></div>
        <div className="absolute top-1/2 -right-4 w-1.5 h-1.5 bg-pink-400 rounded-full animate-ping" style={{animationDelay: '1s'}}></div>
        <div className="absolute top-1/2 -left-4 w-1.5 h-1.5 bg-emerald-400 rounded-full animate-ping" style={{animationDelay: '1.5s'}}></div>
        
      </div>
      
      {/* Text Animation (optional) */}
      {type === 'contact' && (
        <div className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 whitespace-nowrap">
          <p className={`
            text-xs font-medium bg-gradient-to-r ${currentColor} bg-clip-text text-transparent
            animate-pulse
          `}>
            {animationStep === 0 && "Gửi tin nhắn"}
            {animationStep === 1 && "Gọi điện thoại"}
            {animationStep === 2 && "Email liên hệ"}
            {animationStep === 3 && "Chat trực tuyến"}
          </p>
        </div>
      )}
    </div>
  );
}

// CSS cho animation tùy chỉnh (thêm vào globals.css)
/*
@keyframes float {
  0%, 100% { transform: translateY(0px) rotate(0deg); }
  25% { transform: translateY(-10px) rotate(5deg); }
  50% { transform: translateY(-5px) rotate(-5deg); }
  75% { transform: translateY(-15px) rotate(3deg); }
}

@keyframes spin-slow {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}

@keyframes fade-in-up {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.animate-float {
  animation: float 3s ease-in-out infinite;
}

.animate-spin-slow {
  animation: spin-slow 8s linear infinite;
}

.animate-fade-in-up {
  animation: fade-in-up 0.6s ease-out forwards;
}
*/
