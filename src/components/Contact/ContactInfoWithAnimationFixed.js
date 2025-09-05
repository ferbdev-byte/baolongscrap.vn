'use client';

import dynamic from 'next/dynamic';

// Dynamic import với no SSR để tránh hydration mismatch
const LottieAnimation = dynamic(() => import('./LottieAnimation'), {
  ssr: false,
  loading: () => (
    <div className="w-32 h-32 mx-auto mb-6">
      <div className="relative w-full h-full">
        <div className="absolute inset-0 bg-gradient-to-br from-cyan-400/30 to-purple-600/30 rounded-full animate-pulse"></div>
        <div className="absolute inset-4 bg-gradient-to-tr from-blue-500/40 to-pink-500/40 rounded-full animate-spin"></div>
        <div className="relative w-full h-full flex items-center justify-center">
          <div className="w-16 h-16 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-full flex items-center justify-center text-white text-2xl">
            📧
          </div>
        </div>
      </div>
    </div>
  )
});

const ContactInfo = dynamic(() => import('./ContactInfo'), {
  ssr: false,
  loading: () => (
    <div className="w-full">
      <div className="text-center mb-8">
        <div className="animate-pulse">
          <div className="h-8 bg-slate-700 rounded w-64 mx-auto mb-4"></div>
          <div className="h-4 bg-slate-800 rounded w-96 mx-auto"></div>
        </div>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="animate-pulse">
            <div className="bg-slate-800 rounded-2xl p-6 h-40">
              <div className="w-12 h-12 bg-slate-700 rounded-xl mb-4"></div>
              <div className="h-4 bg-slate-700 rounded mb-2"></div>
              <div className="h-3 bg-slate-800 rounded mb-1"></div>
              <div className="h-3 bg-slate-800 rounded w-3/4"></div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
});

export default function ContactInfoWithAnimation() {
  return (
    <div className="w-full space-y-8 lg:space-y-12">
      {/* Header với Lottie Animation */}
      <div className="text-center">
        <LottieAnimation 
          type="contact" 
          size="large" 
          autoPlay={true} 
        />
        <div className="mt-6">
          <h2 className="text-3xl lg:text-4xl font-bold bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 bg-clip-text text-transparent mb-4">
            Kết nối với chúng tôi
          </h2>
          <p className="text-slate-300 text-lg">
            Nhiều cách để bạn có thể liên hệ và được hỗ trợ
          </p>
        </div>
      </div>

      {/* Contact Info Grid */}
      <ContactInfo />

      {/* Bottom Section với Feature Highlights */}
      <div className="hidden lg:block">
        <div className="text-center mb-8">
          <LottieAnimation 
            type="success" 
            size="medium" 
            autoPlay={true} 
          />
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="text-center p-6 bg-gradient-to-br from-slate-800/50 to-slate-900/50 backdrop-blur-xl rounded-2xl border border-slate-700/50">
            <div className="text-4xl mb-4">⚡</div>
            <h3 className="text-white font-semibold mb-2">Phản hồi nhanh</h3>
            <p className="text-slate-400 text-sm">Trong vòng 2-4 giờ</p>
          </div>
          
          <div className="text-center p-6 bg-gradient-to-br from-slate-800/50 to-slate-900/50 backdrop-blur-xl rounded-2xl border border-slate-700/50">
            <div className="text-4xl mb-4">🔒</div>
            <h3 className="text-white font-semibold mb-2">Bảo mật tuyệt đối</h3>
            <p className="text-slate-400 text-sm">Thông tin được mã hóa</p>
          </div>
          
          <div className="text-center p-6 bg-gradient-to-br from-slate-800/50 to-slate-900/50 backdrop-blur-xl rounded-2xl border border-slate-700/50">
            <div className="text-4xl mb-4">🎯</div>
            <h3 className="text-white font-semibold mb-2">Tư vấn chuyên nghiệp</h3>
            <p className="text-slate-400 text-sm">Từ các chuyên gia</p>
          </div>
        </div>
      </div>
    </div>
  );
}
