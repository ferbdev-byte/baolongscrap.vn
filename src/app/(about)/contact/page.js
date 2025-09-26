import ContactForm from "@/src/components/ContactForm";

export const metadata = {
  title: "Liên Hệ - Bảo Long Scrap",
  description: "Liên hệ với Bảo Long Scrap để được tư vấn dịch vụ tiêu hủy tài liệu chuyên nghiệp.",
};

export default function Contact() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950">
      <div className="container mx-auto px-4 py-20">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="text-center mb-16">
            <h1 className="text-5xl font-bold text-white mb-4">
              Liên Hệ
            </h1>
            <h2 className="text-2xl font-semibold text-cyan-400 mb-6">
              Bảo Long Scrap
            </h2>
            <p className="text-slate-300 text-lg">
              Chúng tôi sẽ phản hồi trong vòng 24 giờ
            </p>
          </div>

          {/* Contact Form - Thay thế bằng component có chức năng */}
          <div className="bg-white/10 backdrop-blur-sm rounded-3xl border border-white/20 p-8 mb-16">
            <ContactForm />
          </div>

          {/* Contact Info */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl border border-white/20 p-6 text-center">
              <div className="text-4xl mb-4">📞</div>
              <h3 className="text-white font-bold mb-2">Hotline</h3>
              <p className="text-cyan-300 font-semibold mb-1">(+84) 876789252</p>
              <p className="text-slate-400 text-sm">Hỗ trợ 24/7</p>
            </div>

            <div className="bg-white/10 backdrop-blur-sm rounded-2xl border border-white/20 p-6 text-center">
              <div className="text-4xl mb-4">✉️</div>
              <h3 className="text-white font-bold mb-2">Email</h3>
              <p className="text-cyan-300 font-semibold mb-1">info@baolongscrap.vn</p>
              <p className="text-slate-400 text-sm">Phản hồi nhanh</p>
            </div>

            <div className="bg-white/10 backdrop-blur-sm rounded-2xl border border-white/20 p-6 text-center">
              <div className="text-4xl mb-4">📍</div>
              <h3 className="text-white font-bold mb-2">Địa chỉ</h3>
              <p className="text-cyan-300 font-semibold mb-1">A17-36A đường số 02, khu Nam An Hòa</p>
              <p className="text-slate-400 text-sm">phường Rạch Giá, tỉnh An Giang</p>
            </div>

            <div className="bg-white/10 backdrop-blur-sm rounded-2xl border border-white/20 p-6 text-center">
              <div className="text-4xl mb-4">⏰</div>
              <h3 className="text-white font-bold mb-2">Giờ làm việc</h3>
              <p className="text-cyan-300 font-semibold mb-1">8:00 - 17:00</p>
              <p className="text-slate-400 text-sm">Thứ 2 - Thứ 6</p>
            </div>
          </div>

          {/* Company Stats */}
          <div className="mt-16 bg-gradient-to-r from-cyan-500/20 to-blue-500/20 backdrop-blur-sm rounded-3xl border border-cyan-400/30 p-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
              <div>
                <div className="text-4xl font-bold text-cyan-400 mb-2">1000+</div>
                <p className="text-slate-300">Khách hàng tin tưởng</p>
              </div>
              <div>
                <div className="text-4xl font-bold text-blue-400 mb-2">500+</div>
                <p className="text-slate-300">Tấn tài liệu đã tiêu hủy</p>
              </div>
              <div>
                <div className="text-4xl font-bold text-purple-400 mb-2">24/7</div>
                <p className="text-slate-300">Hỗ trợ khách hàng</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
