import React from 'react'

const EffectsShowcase = () => {
  return (
    <section className="relative w-full min-h-screen bg-slate-900 py-20 overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900"></div>
      <div className="absolute top-20 left-20 w-72 h-72 bg-gradient-to-br from-cyan-500/20 to-blue-600/20 rounded-full blur-3xl animate-pulse"></div>
      <div className="absolute bottom-20 right-20 w-96 h-96 bg-gradient-to-tl from-purple-500/20 to-pink-500/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }}></div>
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-6xl font-bold text-gradient mb-6 animate-fade-in-up">
            UI Effects Showcase
          </h1>
          <p className="text-xl text-slate-300 max-w-3xl mx-auto animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
            Khám phá các hiệu ứng mới mà chúng ta đã tạo cho website Bảo Long Scrap
          </p>
        </div>

        {/* Effects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          
          {/* Glass Effect Card */}
          <div className="glass-effect-dark rounded-2xl p-6 group hover:scale-105 transition-all duration-300 animate-fade-in-up">
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-full mx-auto mb-4 animate-glow"></div>
              <h3 className="text-xl font-semibold text-white mb-3">Glass Morphism</h3>
              <p className="text-slate-300">Hiệu ứng kính mờ với backdrop blur</p>
            </div>
          </div>

          {/* Gradient Text Card */}
          <div className="glass-effect-dark rounded-2xl p-6 group hover:scale-105 transition-all duration-300 animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
            <div className="text-center">
              <h3 className="text-xl font-semibold text-gradient mb-3">Gradient Text</h3>
              <p className="text-slate-300">Văn bản với hiệu ứng gradient màu sắc</p>
              <div className="mt-4">
                <span className="text-gradient text-2xl font-bold">Bảo Long Scrap</span>
              </div>
            </div>
          </div>

          {/* Pulse Border Card */}
          <div className="glass-effect-dark rounded-2xl p-6 group hover:scale-105 transition-all duration-300 animate-fade-in-up border animate-pulse-border" style={{ animationDelay: '0.2s' }}>
            <div className="text-center">
              <h3 className="text-xl font-semibold text-white mb-3">Pulse Border</h3>
              <p className="text-slate-300">Viền nhấp nháy với animation</p>
              <div className="mt-4 h-1 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-full animate-pulse-border"></div>
            </div>
          </div>

          {/* Button Effects */}
          <div className="glass-effect-dark rounded-2xl p-6 group hover:scale-105 transition-all duration-300 animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
            <div className="text-center">
              <h3 className="text-xl font-semibold text-white mb-4">Enhanced Buttons</h3>
              <div className="space-y-3">
                <button className="btn-primary w-full">
                  Primary Button
                </button>
                <button className="glass-effect px-4 py-2 rounded-lg text-slate-300 hover:text-white transition-colors duration-300 w-full border border-cyan-500/30 hover:border-cyan-500">
                  Glass Button
                </button>
              </div>
            </div>
          </div>

          {/* Floating Animation */}
          <div className="glass-effect-dark rounded-2xl p-6 group hover:scale-105 transition-all duration-300 animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
            <div className="text-center">
              <h3 className="text-xl font-semibold text-white mb-3">Floating Elements</h3>
              <p className="text-slate-300 mb-4">Các phần tử bay lơ lửng</p>
              <div className="flex justify-center space-x-4">
                <div className="w-4 h-4 bg-cyan-400 rounded-full animate-ping"></div>
                <div className="w-4 h-4 bg-blue-400 rounded-full animate-pulse"></div>
                <div className="w-4 h-4 bg-purple-400 rounded-full animate-ping" style={{ animationDelay: '0.5s' }}></div>
              </div>
            </div>
          </div>

          {/* 3D Effects */}
          <div className="perspective-1000 animate-fade-in-up" style={{ animationDelay: '0.5s' }}>
            <div className="glass-effect-dark rounded-2xl p-6 group hover:rotate-y-12 transition-all duration-500 preserve-3d">
              <div className="text-center">
                <h3 className="text-xl font-semibold text-white mb-3">3D Transform</h3>
                <p className="text-slate-300">Hiệu ứng xoay 3D khi hover</p>
                <div className="mt-4 text-cyan-400">
                  <svg className="w-8 h-8 mx-auto" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M4 2a1 1 0 011 1v2.101a7.002 7.002 0 0111.601 2.566 1 1 0 11-1.885.666A5.002 5.002 0 005.999 7H9a1 1 0 010 2H4a1 1 0 01-1-1V3a1 1 0 011-1zm.008 9.057a1 1 0 011.276.61A5.002 5.002 0 0014.001 13H11a1 1 0 110-2h5a1 1 0 011 1v5a1 1 0 11-2 0v-2.101a7.002 7.002 0 01-11.601-2.566 1 1 0 01.61-1.276z" clipRule="evenodd" />
                  </svg>
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* Call to Action */}
        <div className="text-center mt-16">
          <div className="relative group inline-block">
            <div className="absolute inset-0 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-xl blur opacity-75 group-hover:opacity-100 transition duration-300 animate-glow"></div>
            <button className="relative btn-primary group px-8 py-4 text-lg">
              <span className="flex items-center space-x-2">
                <span>Xem Website Hoàn Chỉnh</span>
                <svg className="w-6 h-6 transform group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </span>
              <div className="absolute inset-0 rounded-xl bg-white/20 transform scale-0 group-hover:scale-100 transition-transform duration-300 origin-center"></div>
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}

export default EffectsShowcase
