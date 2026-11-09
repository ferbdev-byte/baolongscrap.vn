import React from 'react';

const InsightRoll = ({ insights }) => {
  return (
    <div className="w-full bg-gradient-to-r from-emerald-600 via-green-500 to-primary-hover text-white overflow-hidden relative">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-20">
        <div
          className="w-full h-full bg-repeat"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.1'%3E%3Ccircle cx='30' cy='30' r='4'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }}
        ></div>
      </div>

      {/* Animated scroll content */}
      <div className="animate-roll w-full py-4 sm:py-5 flex items-center justify-center relative z-10">
        {insights.map((text, index) => (
          <div
            key={index}
            className="flex items-center font-bold tracking-wide text-base sm:text-lg whitespace-nowrap"
          >
            <span className="inline-flex items-center gap-2 px-4 sm:px-6 py-2 bg-white/10 backdrop-blur-sm rounded-full border border-white/20 shadow-lg">
              {text}
            </span>
            {index < insights.length - 1 && (
              <div className="mx-4 sm:mx-6 flex items-center">
                <div className="w-2 h-2 bg-card rounded-full animate-pulse"></div>
                <div className="w-8 sm:w-12 h-0.5 bg-gradient-to-r from-white/50 to-transparent mx-2"></div>
                <div
                  className="w-2 h-2 bg-card rounded-full animate-pulse"
                  style={{ animationDelay: '300ms' }}
                ></div>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Shimmer effect */}
      <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-r from-transparent via-white/10 to-transparent animate-shimmer"></div>
    </div>
  );
};

export default InsightRoll;
