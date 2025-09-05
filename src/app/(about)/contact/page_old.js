import ContactFormBasic from "@/src/components/Contact/ContactFormBasic";
import ContactInfoBasic from "@/src/components/Contact/ContactInfoBasic";
import siteMetadata from "@/src/utils/siteMetaData";

export const metadata = {
  title: "Liên Hệ - Bảo Long Scrap",
  description: `Liên hệ với Bảo Long Scrap qua form hoặc email ${siteMetadata.email} để được tư vấn dịch vụ tiêu hủy tài liệu và xử lý chất thải chuyên nghiệp.`,
};

export default function Contact() {
  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950"></div>
      
      {/* Floating Geometric Shapes */}
      <div className="absolute top-20 left-10 w-32 h-32 bg-gradient-to-br from-cyan-500/20 to-blue-600/20 rounded-full blur-2xl animate-float"></div>
      <div className="absolute top-40 right-20 w-48 h-48 bg-gradient-to-tl from-purple-500/15 to-pink-500/15 rounded-full blur-3xl animate-float" style={{ animationDelay: '2s' }}></div>
      <div className="absolute bottom-32 left-1/4 w-40 h-40 bg-gradient-to-r from-emerald-500/15 to-teal-500/15 rounded-full blur-2xl animate-float" style={{ animationDelay: '4s' }}></div>
      <div className="absolute top-1/3 right-1/3 w-24 h-24 bg-gradient-to-br from-orange-500/20 to-red-500/20 rounded-full blur-xl animate-pulse"></div>

      {/* Grid Pattern Overlay */}
      <div className="absolute inset-0 opacity-5" style={{
        backgroundImage: `radial-gradient(circle at 1px 1px, rgba(255,255,255,0.15) 1px, transparent 0)`,
        backgroundSize: '50px 50px'
      }}></div>

      {/* Main Content */}
      <div className="relative z-10 min-h-screen flex items-center justify-center">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20">
          <div className="max-w-7xl mx-auto">
            {/* Hero Section */}
            <div className="text-center mb-12 lg:mb-20">
              <div className="mb-6 lg:mb-8">
                <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-extrabold bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 bg-clip-text text-transparent leading-tight">
                  Liên Hệ
                </h1>
                <div className="mt-4 lg:mt-6">
                  <h2 className="text-xl sm:text-2xl lg:text-3xl xl:text-4xl font-bold text-white mb-4 lg:mb-6">
                    Bảo Long Scrap
                  </h2>
                  <p className="text-slate-300 text-sm sm:text-base lg:text-lg px-2">
                    Chúng tôi sẽ phản hồi trong vòng 24 giờ
                  </p>
                </div>
              </div>
            </div>

            {/* Contact Form Section */}
            <div className="mb-16 lg:mb-24">
              <ContactFormBasic />
            </div>

            {/* Contact Info Section */}
            <div>
              <ContactInfoBasic />
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-white/50 rounded-full mt-2 animate-pulse"></div>
        </div>
      </div>
    </div>
  );
}
