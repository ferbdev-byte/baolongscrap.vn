'use client';

export default function ContactInfoBasic() {
  const contactItems = [
    {
      icon: '📞',
      title: 'Hotline',
      info: '0912 345 678',
      description: 'Hỗ trợ 24/7'
    },
    {
      icon: '✉️',
      title: 'Email',
      info: 'contact@baolongscrap.vn',
      description: 'Phản hồi nhanh'
    },
    {
      icon: '📍',
      title: 'Địa chỉ',
      info: 'TP. Hồ Chí Minh',
      description: 'Phục vụ toàn quốc'
    },
    {
      icon: '⏰',
      title: 'Giờ làm việc',
      info: '8:00 - 17:00',
      description: 'Thứ 2 - Thứ 6'
    }
  ];

  return (
    <div className="w-full max-w-6xl mx-auto">
      <div className="text-center mb-12">
        <h2 className="text-3xl font-bold text-white mb-4">
          Thông tin liên hệ
        </h2>
        <p className="text-slate-300">
          Bảo Long Scrap - Đối tác tin cậy trong dịch vụ tiêu hủy tài liệu
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {contactItems.map((item, index) => (
          <div
            key={index}
            className="bg-white/10 backdrop-blur-sm rounded-2xl border border-white/20 p-6 text-center hover:scale-105 transition-transform duration-300"
          >
            <div className="text-4xl mb-4">{item.icon}</div>
            <h3 className="text-white font-bold mb-2">{item.title}</h3>
            <p className="text-cyan-300 font-semibold mb-1">{item.info}</p>
            <p className="text-slate-400 text-sm">{item.description}</p>
          </div>
        ))}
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
  );
}
