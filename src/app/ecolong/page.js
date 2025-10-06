'use client';
import React from 'react';
import Image from 'next/image';

export default function EcoLongPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-cyan-50 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Background Animation */}
        <div className="absolute inset-0">
          <div className="absolute top-20 left-10 w-72 h-72 bg-cyan-400/20 rounded-full blur-3xl animate-float"></div>
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-blue-400/20 rounded-full blur-3xl animate-float animation-delay-300"></div>
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-indigo-400/20 rounded-full blur-3xl animate-float animation-delay-500"></div>
        </div>

        <div className="relative z-10 max-w-6xl mx-auto px-6 text-center">
          <div className="glass-effect-light dark:glass-effect-dark p-12 rounded-3xl border border-cyan-300 dark:border-cyan-500">
            {/* Logo/Title */}
            <div className="mb-8">
              <h1 className="text-6xl md:text-8xl font-bold mb-4">
                <span className="bg-gradient-to-r from-cyan-600 via-blue-500 to-indigo-600 bg-clip-text text-transparent">
                  ECO
                </span>
                <span className="bg-gradient-to-r from-blue-500 via-cyan-600 to-teal-600 bg-clip-text text-transparent">
                  LONG
                </span>
              </h1>
              <div className="w-32 h-1 bg-gradient-to-r from-cyan-500 to-blue-500 mx-auto rounded-full"></div>
            </div>

            {/* Subtitle */}
            <h2 className="text-2xl md:text-4xl font-bold text-slate-700 dark:text-slate-200 mb-6">
              DỰ ÁN MÔI TRƯỜNG
            </h2>

            {/* Tagline */}
            <p className="text-xl md:text-2xl text-cyan-600 dark:text-cyan-400 font-semibold mb-8">
              Tái sinh phế liệu – Xanh hoá tương lai
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="px-8 py-4 bg-gradient-to-r from-cyan-600 to-blue-600 text-white font-bold rounded-xl hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-cyan-500/25">
                🌱 Tham Gia Ngay
              </button>
              <button className="px-8 py-4 border-2 border-cyan-500 text-cyan-600 dark:text-cyan-400 font-bold rounded-xl hover:bg-cyan-50 dark:hover:bg-cyan-900/30 transition-all duration-300">
                📖 Tìm Hiểu Thêm
              </button>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-cyan-500 rounded-full flex justify-center">
            <div className="w-1 h-3 bg-cyan-500 rounded-full mt-2 animate-pulse"></div>
          </div>
        </div>
      </section>

      {/* Project Introduction */}
      <section className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-slate-800 dark:text-slate-200 mb-6">
              🧩 Giới thiệu dự án
              <span className="bg-gradient-to-r from-cyan-600 to-blue-600 bg-clip-text text-transparent">
                EcoLong
              </span>
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <div className="glass-effect-light dark:glass-effect-dark p-8 rounded-2xl border border-cyan-300 dark:border-cyan-500">
                <p className="text-lg text-slate-700 dark:text-slate-300 leading-relaxed">
                  <strong className="text-cyan-600 dark:text-cyan-400">EcoLong</strong> là sáng kiến
                  cộng đồng của
                  <strong className="text-blue-600 dark:text-blue-400">
                    {' '}
                    Công ty TNHH Bảo Long Scrap
                  </strong>
                  , hướng đến mục tiêu nâng cao nhận thức và hành động trong việc phân loại – tái
                  chế – tái sinh phế liệu một cách an toàn và bền vững.
                </p>
                <p className="text-lg text-slate-700 dark:text-slate-300 leading-relaxed">
                  Dự án không chỉ góp phần giảm thiểu ô nhiễm môi trường mà còn tạo ra giá trị vật
                  chất, tinh thần, và lan toả ý thức sống xanh trong cộng đồng.
                </p>
              </div>
            </div>

            <div className="relative">
              <div className="glass-effect-light dark:glass-effect-dark p-8 rounded-2xl border border-cyan-300 dark:border-cyan-500">
                <div className="grid grid-cols-2 gap-6 text-center">
                  <div className="space-y-2">
                    <div className="text-3xl font-bold text-cyan-600 dark:text-cyan-400">500+</div>
                    <div className="text-sm text-slate-600 dark:text-slate-400">
                      Tấn phế liệu tái chế
                    </div>
                  </div>
                  <div className="space-y-2">
                    <div className="text-3xl font-bold text-blue-600 dark:text-blue-400">50+</div>
                    <div className="text-sm text-slate-600 dark:text-slate-400">Điểm thu gom</div>
                  </div>
                  <div className="space-y-2">
                    <div className="text-3xl font-bold text-indigo-600 dark:text-indigo-400">
                      1000+
                    </div>
                    <div className="text-sm text-slate-600 dark:text-slate-400">
                      Hộ gia đình tham gia
                    </div>
                  </div>
                  <div className="space-y-2">
                    <div className="text-3xl font-bold text-sky-600 dark:text-sky-400">15+</div>
                    <div className="text-sm text-slate-600 dark:text-slate-400">
                      Trường học đồng hành
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Project Goals */}
      <section className="py-20 px-6 bg-gradient-to-r from-slate-100/50 to-blue-100/50 dark:from-slate-900/20 dark:to-blue-900/20">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-slate-800 dark:text-slate-200 mb-6">
              🎯 Mục tiêu của dự án
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: '🌱',
                title: 'Tái sinh tối đa',
                desc: 'Tái sinh tối đa lượng phế liệu thu gom tại tỉnh Kiên Giang',
                color: 'cyan',
              },
              {
                icon: '🔁',
                title: 'Chuỗi khép kín',
                desc: 'Xây dựng chuỗi thu gom – phân loại – tái chế khép kín, hiệu quả',
                color: 'blue',
              },
              {
                icon: '🧑‍🤝‍🧑',
                title: 'Kết nối cộng đồng',
                desc: 'Kết nối hộ dân, trường học, doanh nghiệp trong hệ sinh thái xanh',
                color: 'indigo',
              },
              {
                icon: '📈',
                title: 'Phát triển bền vững',
                desc: 'Góp phần vào chiến lược phát triển bền vững của địa phương',
                color: 'sky',
              },
            ].map((goal, index) => (
              <div
                key={index}
                className={`glass-effect-light dark:glass-effect-dark p-6 rounded-2xl border border-cyan-300 dark:border-cyan-500 hover:scale-105 transition-all duration-300 group`}
              >
                <div className="text-4xl mb-4 group-hover:scale-110 transition-transform duration-300">
                  {goal.icon}
                </div>
                <h3
                  className={`text-lg font-bold text-${goal.color}-700 dark:text-${goal.color}-300 mb-3`}
                >
                  {goal.title}
                </h3>
                <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">
                  {goal.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Activities Section */}
      <section className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-slate-800 dark:text-slate-200 mb-6">
              🌍 Các hoạt động nổi bật
            </h2>
          </div>

          <div className="space-y-8">
            {[
              {
                icon: '♻️',
                title: 'Điểm thu gom xanh',
                content: [
                  'Lắp đặt các điểm thu gom thân thiện tại trường học, chợ, khu dân cư',
                  'Nhận phân loại theo nhóm: giấy – kim loại – nhựa – thủy tinh',
                ],
                color: 'cyan',
              },
              {
                icon: '📣',
                title: 'Truyền thông & Giáo dục',
                content: [
                  'Tổ chức các buổi hội thảo, workshop, gameshow tái chế',
                  'Phối hợp truyền thông trên fanpage, TikTok, và truyền hình địa phương',
                ],
                color: 'blue',
              },
              {
                icon: '🔒',
                title: 'Tiêu huỷ tài liệu an toàn',
                content: [
                  'Dành cho cơ quan, tổ chức: hồ sơ cũ, tài liệu mật',
                  'Tiêu huỷ theo chuẩn ISO/IEC 27001:2022',
                ],
                color: 'indigo',
              },
              {
                icon: '🔄',
                title: 'Tái chế & Tái sử dụng',
                content: [
                  'Chuyển giao phế liệu đến các đơn vị tái chế được kiểm định',
                  'Khuyến khích tái sử dụng đồ vật cũ vào hoạt động cộng đồng, giáo dục',
                ],
                color: 'sky',
              },
            ].map((activity, index) => (
              <div
                key={index}
                className={`glass-effect-light dark:glass-effect-dark p-8 rounded-2xl border border-cyan-300 dark:border-cyan-500 hover:scale-[1.02] transition-all duration-300`}
              >
                <div className="flex flex-col md:flex-row items-start gap-6">
                  <div
                    className={`text-5xl bg-${activity.color}-100 dark:bg-${activity.color}-900/30 p-4 rounded-2xl`}
                  >
                    {activity.icon}
                  </div>
                  <div className="flex-1">
                    <h3
                      className={`text-2xl font-bold text-${activity.color}-700 dark:text-${activity.color}-300 mb-4`}
                    >
                      {activity.title}
                    </h3>
                    <ul className="space-y-2">
                      {activity.content.map((item, i) => (
                        <li
                          key={i}
                          className="text-slate-700 dark:text-slate-300 flex items-start gap-2"
                        >
                          <span className={`text-${activity.color}-500 mt-1`}>•</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action Message */}
      <section className="py-20 px-6 bg-gradient-to-r from-cyan-600 to-blue-600 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <div className="glass-effect-light p-12 rounded-3xl border border-white/60">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">🏆 Thông điệp hành động</h2>
            <p className="text-xl md:text-2xl leading-relaxed">
              <span className="font-bold">&quot;Tái sinh phế liệu – Xanh hoá tương lai&quot;</span>{' '}
              không chỉ là khẩu hiệu, mà là cam kết hành động của chúng tôi đối với môi trường và
              thế hệ mai sau.
            </p>
          </div>
        </div>
      </section>

      {/* Media Section */}
      <section className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-slate-800 dark:text-slate-200 mb-6">
              📸 Hình ảnh – Video – Tài liệu truyền thông
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                type: 'image',
                title: 'Hình ảnh hoạt động thực tế',
                icon: '📷',
                desc: 'Bộ sưu tập ảnh các hoạt động thu gom và tái chế',
              },
              {
                type: 'video',
                title: 'Video clip truyền thông',
                icon: '🎥',
                desc: 'Các video giới thiệu và hướng dẫn phân loại phế liệu',
              },
              {
                type: 'document',
                title: 'Tài liệu brochure dự án',
                icon: '📋',
                desc: 'Tải về brochure chi tiết về dự án EcoLong',
              },
            ].map((media, index) => (
              <div
                key={index}
                className="glass-effect-light dark:glass-effect-dark p-8 rounded-2xl border border-cyan-300 dark:border-cyan-500 hover:scale-105 transition-all duration-300 group cursor-pointer"
              >
                <div className="text-center">
                  <div className="text-5xl mb-4 group-hover:scale-110 transition-transform duration-300">
                    {media.icon}
                  </div>
                  <h3 className="text-xl font-bold text-slate-800 dark:text-slate-200 mb-3">
                    {media.title}
                  </h3>
                  <p className="text-slate-600 dark:text-slate-400 text-sm mb-6">{media.desc}</p>
                  <button className="px-6 py-3 bg-gradient-to-r from-cyan-500 to-blue-500 text-white font-semibold rounded-xl hover:scale-105 transition-all duration-300">
                    Xem chi tiết
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20 px-6 bg-gradient-to-r from-slate-100 to-cyan-100 dark:from-slate-800 dark:to-blue-900">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-slate-800 dark:text-slate-200 mb-6">
              📞 Liên hệ đồng hành cùng
              <span className="bg-gradient-to-r from-cyan-600 to-blue-600 bg-clip-text text-transparent">
                EcoLong
              </span>
            </h2>
          </div>

          <div className="glass-effect-light dark:glass-effect-dark p-8 rounded-2xl border border-cyan-300 dark:border-cyan-500">
            <div className="grid md:grid-cols-2 gap-8">
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="text-2xl">🏢</div>
                  <div>
                    <h3 className="font-bold text-slate-800 dark:text-slate-200 mb-2">
                      Công ty TNHH Bảo Long Scrap
                    </h3>
                    <p className="text-slate-600 dark:text-slate-400">
                      A17-36A đường số 02, khu Nam An Hòa, phường An Hòa, TP. Rạch Giá, tỉnh Kiên
                      Giang
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="text-2xl">📧</div>
                  <a
                    href="mailto:info@baolongscrap.vn"
                    className="text-cyan-600 dark:text-cyan-400 hover:underline"
                  >
                    info@baolongscrap.vn
                  </a>
                </div>

                <div className="flex items-center gap-4">
                  <div className="text-2xl">☎️</div>
                  <a
                    href="tel:087.6789.252"
                    className="text-cyan-600 dark:text-cyan-400 hover:underline"
                  >
                    087.6789.252
                  </a>
                </div>

                <div className="flex items-center gap-4">
                  <div className="text-2xl">🌐</div>
                  <a
                    href="https://www.baolongscrap.vn"
                    className="text-cyan-600 dark:text-cyan-400 hover:underline"
                  >
                    www.baolongscrap.vn
                  </a>
                </div>
              </div>

              <div className="space-y-6">
                <h3 className="text-xl font-bold text-slate-800 dark:text-slate-200 mb-4">
                  Kết nối với chúng tôi
                </h3>

                <div className="flex flex-col sm:flex-row gap-4">
                  <a
                    href="#"
                    className="flex items-center gap-3 px-6 py-3 bg-blue-600 text-white rounded-xl hover:scale-105 transition-all duration-300 font-semibold"
                  >
                    <span>👥</span>
                    <span>Fanpage</span>
                  </a>
                  <a
                    href="#"
                    className="flex items-center gap-3 px-6 py-3 bg-gradient-to-r from-pink-500 to-red-500 text-white rounded-xl hover:scale-105 transition-all duration-300 font-semibold"
                  >
                    <span>🎵</span>
                    <span>TikTok</span>
                  </a>
                </div>

                <div className="bg-cyan-50 dark:bg-cyan-900/30 p-6 rounded-xl border border-cyan-400 dark:border-cyan-600">
                  <h4 className="font-bold text-cyan-800 dark:text-cyan-300 mb-2">
                    Đăng ký điểm thu gom
                  </h4>
                  <p className="text-cyan-700 dark:text-cyan-400 text-sm mb-4">
                    Liên hệ ngay để đăng ký điểm thu gom tại khu vực của bạn
                  </p>
                  <button className="px-6 py-3 bg-cyan-600 text-white font-semibold rounded-xl hover:scale-105 transition-all duration-300">
                    Đăng ký ngay
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
