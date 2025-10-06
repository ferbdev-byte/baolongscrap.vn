'use client';
import React, { useState } from 'react';
import Image from 'next/image';

export default function CareersPage() {
  const [selectedJob, setSelectedJob] = useState(null);
  const [showApplicationForm, setShowApplicationForm] = useState(false);

  const jobPositions = [
    {
      id: 1,
      title: 'Nhân viên Nam Lao Động Phổ Thông',
      department: 'Vận hành',
      type: 'Toàn thời gian',
      location: 'Công Ty TNHH Bảo Long Scrap',
      salary: 'Trao đổi trực tiếp',
      quantity: '05 người',
      urgent: true,
      description:
        'Vị trí quan trọng trong quy trình xử lý và phân loại phế liệu, đòi hỏi sự tỉ mỉ và trách nhiệm cao.',
      responsibilities: [
        'Phân loại, sắp xếp và xử lý các loại phế liệu theo quy định',
        'Thực hiện công việc hàn gió đá (nếu có yêu cầu)',
        'Vận chuyển phế liệu trong khu vực kho bãi hoặc nhà xưởng',
        'Đảm bảo vệ sinh và an toàn lao động tại nơi làm việc',
        'Hỗ trợ các công việc khác theo sự phân công của quản lý',
      ],
      requirements: [
        'Nam giới, tuổi từ 20 đến 30',
        'Sức khỏe tốt, chịu được công việc nặng nhọc',
        'Có kinh nghiệm trong việc phân loại phế liệu hoặc công việc tương đương',
        'Biết hàn gió đá là một lợi thế lớn',
        'Có tinh thần trách nhiệm, chăm chỉ và trung thực',
        'Tuân thủ nghiêm ngặt các quy định về vệ sinh và an toàn lao động',
      ],
      benefits: [
        'Mức lương hấp dẫn, thưởng theo năng suất làm việc',
        'Được hưởng đầy đủ các chế độ theo quy định của pháp luật (Bảo hiểm xã hội, Bảo hiểm y tế, v.v.)',
        'Môi trường làm việc ổn định, có cơ hội làm thêm giờ (nếu có nhu cầu)',
        'Được cung cấp đồ bảo hộ lao động đầy đủ',
        'Các chế độ phúc lợi khác theo quy định của công ty',
      ],
      skills: ['Phân loại phế liệu', 'Hàn gió đá', 'An toàn lao động', 'Vận chuyển'],
      postedDate: '2025-09-01',
      deadline: '2026-01-01',
    },
  ];

  const companyBenefits = [
    {
      icon: '💰',
      title: 'Lương thưởng hấp dẫn',
      desc: 'Mức lương cạnh tranh + thưởng hiệu suất',
    },
    {
      icon: '🏥',
      title: 'Bảo hiểm đầy đủ',
      desc: 'BHXH, BHYT theo quy định pháp luật',
    },
    {
      icon: '🛡️',
      title: 'An toàn lao động',
      desc: 'Đồ bảo hộ đầy đủ, môi trường an toàn',
    },
    {
      icon: '📈',
      title: 'Cơ hội phát triển',
      desc: 'Làm thêm giờ, thăng tiến trong nghề',
    },
    {
      icon: '🏢',
      title: 'Môi trường ổn định',
      desc: 'Công ty có uy tín, hoạt động lâu dài',
    },
    {
      icon: '🎯',
      title: 'Công việc ý nghĩa',
      desc: 'Góp phần bảo vệ môi trường xanh',
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-cyan-50 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900">
      {/* Hero Section */}
      <section className="relative min-h-[70vh] flex items-center justify-center overflow-hidden">
        {/* Background Animation */}
        <div className="absolute inset-0">
          <div className="absolute top-20 left-10 w-72 h-72 bg-blue-400/20 rounded-full blur-3xl animate-float"></div>
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-cyan-400/20 rounded-full blur-3xl animate-float animation-delay-300"></div>
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-indigo-400/20 rounded-full blur-3xl animate-float animation-delay-500"></div>
        </div>

        <div className="relative z-10 max-w-6xl mx-auto px-6 text-center">
          <div className="glass-effect-light dark:glass-effect-dark p-12 rounded-3xl border border-blue-200/50 dark:border-blue-800/50">
            <h1 className="text-5xl md:text-7xl font-bold mb-6">
              <span className="bg-gradient-to-r from-blue-600 via-cyan-500 to-indigo-600 bg-clip-text text-transparent">
                TUYỂN DỤNG
              </span>
            </h1>
            <h2 className="text-2xl md:text-3xl font-semibold text-slate-700 dark:text-slate-200 mb-6">
              Gia nhập đội ngũ Bảo Long Scrap
            </h2>
            <p className="text-lg md:text-xl text-slate-600 dark:text-slate-300 mb-8 max-w-3xl mx-auto">
              Chúng tôi đang tìm kiếm những nhân tài để cùng xây dựng tương lai xanh và bền vững.
              Tham gia với chúng tôi trong sứ mệnh bảo vệ môi trường!
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={() => setShowApplicationForm(true)}
                className="px-8 py-4 bg-gradient-to-r from-blue-600 to-cyan-600 text-white font-bold rounded-xl hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-blue-500/25"
              >
                💼 Ứng Tuyển Ngay
              </button>
              <a
                href="#positions"
                className="px-8 py-4 border-2 border-blue-500 text-blue-600 dark:text-blue-400 font-bold rounded-xl hover:bg-blue-50 dark:hover:bg-blue-900/30 transition-all duration-300"
              >
                📋 Xem Vị Trí
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Company Benefits */}
      <section className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-slate-800 dark:text-slate-200 mb-6">
              🌟 Tại sao chọn
              <span className="bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">
                Bảo Long Scrap
              </span>
            </h2>
            <p className="text-lg text-slate-600 dark:text-slate-400 max-w-3xl mx-auto">
              Chúng tôi không chỉ cung cấp công việc, mà còn tạo ra một môi trường phát triển bền
              vững cho từng cá nhân
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {companyBenefits.map((benefit, index) => (
              <div
                key={index}
                className="glass-effect-light dark:glass-effect-dark p-6 rounded-2xl border border-blue-200/50 dark:border-blue-800/50 hover:scale-105 transition-all duration-300 group"
              >
                <div className="text-4xl mb-4 group-hover:scale-110 transition-transform duration-300">
                  {benefit.icon}
                </div>
                <h3 className="text-xl font-bold text-slate-800 dark:text-slate-200 mb-3">
                  {benefit.title}
                </h3>
                <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">
                  {benefit.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Job Positions */}
      <section
        id="positions"
        className="py-20 px-6 bg-gradient-to-r from-slate-100/50 to-blue-100/50 dark:from-slate-900/20 dark:to-blue-900/20"
      >
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-slate-800 dark:text-slate-200 mb-6">
              💼 Vị trí đang tuyển
            </h2>
            <div className="flex items-center justify-center gap-4 text-sm text-slate-600 dark:text-slate-400">
              <span className="flex items-center gap-2">
                <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse"></div>
                Tuyển gấp
              </span>
              <span className="flex items-center gap-2">
                <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                Đang tuyển
              </span>
            </div>
          </div>

          <div className="grid gap-8">
            {jobPositions.map(job => (
              <div
                key={job.id}
                className="glass-effect-light dark:glass-effect-dark p-8 rounded-2xl border border-blue-200/50 dark:border-blue-800/50 hover:scale-[1.02] transition-all duration-300"
              >
                <div className="flex flex-col lg:flex-row justify-between items-start gap-6">
                  <div className="flex-1">
                    <div className="flex items-start gap-4 mb-4">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <h3 className="text-2xl font-bold text-slate-800 dark:text-slate-200">
                            {job.title}
                          </h3>
                          {job.urgent && (
                            <span className="px-3 py-1 bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400 text-xs font-semibold rounded-full border border-red-200 dark:border-red-800 animate-pulse">
                              🔥 TUYỂN GẤP
                            </span>
                          )}
                        </div>
                        <p className="text-slate-600 dark:text-slate-400 mb-4">{job.description}</p>
                      </div>
                    </div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
                      <div className="flex items-center gap-2">
                        <span className="text-blue-500">🏢</span>
                        <div>
                          <div className="text-xs text-slate-500 dark:text-slate-400">
                            Phòng ban
                          </div>
                          <div className="font-semibold text-slate-700 dark:text-slate-300">
                            {job.department}
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-green-500">💰</span>
                        <div>
                          <div className="text-xs text-slate-500 dark:text-slate-400">
                            Mức lương
                          </div>
                          <div className="font-semibold text-slate-700 dark:text-slate-300">
                            {job.salary}
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-purple-500">📍</span>
                        <div>
                          <div className="text-xs text-slate-500 dark:text-slate-400">Địa điểm</div>
                          <div className="font-semibold text-slate-700 dark:text-slate-300">
                            Kiên Giang
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-orange-500">👥</span>
                        <div>
                          <div className="text-xs text-slate-500 dark:text-slate-400">Số lượng</div>
                          <div className="font-semibold text-slate-700 dark:text-slate-300">
                            {job.quantity}
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-2 mb-6">
                      {job.skills.map((skill, index) => (
                        <span
                          key={index}
                          className="px-3 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 text-sm rounded-full border border-blue-200 dark:border-blue-800"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="flex flex-col gap-3">
                    <button
                      onClick={() => setSelectedJob(job)}
                      className="px-6 py-3 bg-gradient-to-r from-blue-500 to-cyan-500 text-white font-semibold rounded-xl hover:scale-105 transition-all duration-300 whitespace-nowrap"
                    >
                      📋 Chi tiết
                    </button>
                    <button
                      onClick={() => setShowApplicationForm(true)}
                      className="px-6 py-3 border-2 border-blue-500 text-blue-600 dark:text-blue-400 font-semibold rounded-xl hover:bg-blue-50 dark:hover:bg-blue-900/30 transition-all duration-300 whitespace-nowrap"
                    >
                      💼 Ứng tuyển
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Information */}
      <section className="py-20 px-6">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-slate-800 dark:text-slate-200 mb-6">
              📞 Liên hệ tuyển dụng
            </h2>
          </div>

          <div className="glass-effect-light dark:glass-effect-dark p-8 rounded-2xl border border-blue-200/50 dark:border-blue-800/50">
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
                  <div className="text-2xl">📞</div>
                  <div>
                    <div className="font-bold text-slate-800 dark:text-slate-200">
                      Hotline tuyển dụng
                    </div>
                    <a
                      href="tel:087.6789.252"
                      className="text-blue-600 dark:text-blue-400 hover:underline text-lg"
                    >
                      087.6789.252
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="text-2xl">⏰</div>
                  <div>
                    <div className="font-bold text-slate-800 dark:text-slate-200">
                      Giờ tiếp nhận hồ sơ
                    </div>
                    <div className="text-slate-600 dark:text-slate-400">
                      Thứ 2 - Thứ 6: 8:00 - 17:00
                      <br />
                      Thứ 7: 8:00 - 12:00
                    </div>
                  </div>
                </div>
              </div>

              <div className="space-y-6">
                <h3 className="text-xl font-bold text-slate-800 dark:text-slate-200">
                  Cách thức ứng tuyển
                </h3>

                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <span className="flex-shrink-0 w-6 h-6 bg-blue-500 text-white rounded-full flex items-center justify-center text-sm font-bold">
                      1
                    </span>
                    <div>
                      <div className="font-semibold text-slate-800 dark:text-slate-200">
                        Liên hệ trực tiếp
                      </div>
                      <div className="text-slate-600 dark:text-slate-400 text-sm">
                        Gọi điện hoặc đến trực tiếp công ty
                      </div>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <span className="flex-shrink-0 w-6 h-6 bg-blue-500 text-white rounded-full flex items-center justify-center text-sm font-bold">
                      2
                    </span>
                    <div>
                      <div className="font-semibold text-slate-800 dark:text-slate-200">
                        Chuẩn bị hồ sơ
                      </div>
                      <div className="text-slate-600 dark:text-slate-400 text-sm">
                        CV, CMND, sơ yếu lý lịch
                      </div>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <span className="flex-shrink-0 w-6 h-6 bg-blue-500 text-white rounded-full flex items-center justify-center text-sm font-bold">
                      3
                    </span>
                    <div>
                      <div className="font-semibold text-slate-800 dark:text-slate-200">
                        Phỏng vấn
                      </div>
                      <div className="text-slate-600 dark:text-slate-400 text-sm">
                        Trao đổi trực tiếp về công việc
                      </div>
                    </div>
                  </div>
                </div>

                <button
                  onClick={() => setShowApplicationForm(true)}
                  className="w-full px-6 py-3 bg-gradient-to-r from-blue-600 to-cyan-600 text-white font-semibold rounded-xl hover:scale-105 transition-all duration-300"
                >
                  📝 Ứng tuyển online
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Job Detail Modal */}
      {selectedJob && (
        <div
          className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          onClick={e => {
            // Click outside to close modal
            if (e.target === e.currentTarget) {
              setSelectedJob(null);
            }
          }}
        >
          <div className="bg-white dark:bg-slate-800 max-w-5xl w-full max-h-[90vh] overflow-y-auto rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-700">
            {/* Header */}
            <div className="bg-gradient-to-r from-blue-600 to-cyan-600 text-white p-6 rounded-t-2xl">
              <div className="flex justify-between items-start">
                <div className="flex-1">
                  <h2 className="text-2xl md:text-3xl font-bold mb-3">{selectedJob.title}</h2>
                  <div className="flex flex-wrap items-center gap-4 text-blue-100">
                    <span className="flex items-center gap-2">
                      <span>💰</span>
                      <span className="font-medium">{selectedJob.salary}</span>
                    </span>
                    <span className="flex items-center gap-2">
                      <span>📍</span>
                      <span className="font-medium">Kiên Giang</span>
                    </span>
                    <span className="flex items-center gap-2">
                      <span>👥</span>
                      <span className="font-medium">{selectedJob.quantity}</span>
                    </span>
                    {selectedJob.urgent && (
                      <span className="px-3 py-1 bg-red-500 text-white text-sm font-semibold rounded-full animate-pulse">
                        🔥 TUYỂN GẤP
                      </span>
                    )}
                  </div>
                </div>
                <button
                  onClick={() => setSelectedJob(null)}
                  className="text-white/80 hover:text-white text-3xl font-light ml-4 hover:bg-white/10 w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300"
                >
                  ×
                </button>
              </div>
            </div>

            {/* Content */}
            <div className="p-8">
              <div className="grid lg:grid-cols-3 gap-8">
                {/* Main Content */}
                <div className="lg:col-span-2 space-y-8">
                  {/* Job Description */}
                  <div className="bg-slate-50 dark:bg-slate-900/50 p-6 rounded-xl border border-slate-200 dark:border-slate-700">
                    <h3 className="text-xl font-bold text-slate-800 dark:text-slate-200 mb-4 flex items-center gap-2">
                      <span className="text-2xl">📋</span>
                      Mô tả công việc
                    </h3>
                    <div className="space-y-3">
                      {selectedJob.responsibilities.map((item, index) => (
                        <div
                          key={index}
                          className="flex items-start gap-3 p-3 bg-white dark:bg-slate-800 rounded-lg border border-slate-200 dark:border-slate-600"
                        >
                          <span className="flex-shrink-0 w-6 h-6 bg-blue-500 text-white rounded-full flex items-center justify-center text-sm font-bold mt-0.5">
                            {index + 1}
                          </span>
                          <span className="text-slate-700 dark:text-slate-300 leading-relaxed">
                            {item}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Requirements */}
                  <div className="bg-green-50 dark:bg-green-900/20 p-6 rounded-xl border border-green-200 dark:border-green-800">
                    <h3 className="text-xl font-bold text-slate-800 dark:text-slate-200 mb-4 flex items-center gap-2">
                      <span className="text-2xl">✅</span>
                      Yêu cầu ứng viên
                    </h3>
                    <div className="space-y-3">
                      {selectedJob.requirements.map((item, index) => (
                        <div
                          key={index}
                          className="flex items-start gap-3 p-3 bg-white dark:bg-slate-800 rounded-lg border border-green-200 dark:border-green-700"
                        >
                          <span className="text-green-500 text-lg mt-1">✓</span>
                          <span className="text-slate-700 dark:text-slate-300 leading-relaxed">
                            {item}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Benefits */}
                  <div className="bg-gradient-to-br from-orange-50 via-amber-50 to-yellow-50 dark:from-orange-900/20 dark:via-amber-900/20 dark:to-yellow-900/20 p-6 rounded-xl border border-orange-200 dark:border-orange-800 shadow-sm">
                    <h3 className="text-xl font-bold text-slate-800 dark:text-slate-200 mb-4 flex items-center gap-2">
                      <span className="text-2xl">🎁</span>
                      Quyền lợi
                    </h3>
                    <div className="space-y-3">
                      {selectedJob.benefits.map((item, index) => (
                        <div
                          key={index}
                          className="flex items-start gap-3 p-3 bg-white dark:bg-slate-800 rounded-lg border border-orange-200 dark:border-orange-700 shadow-sm hover:shadow-md transition-shadow duration-300"
                        >
                          <span className="text-orange-500 text-lg mt-1 drop-shadow-sm">💎</span>
                          <span className="text-slate-700 dark:text-slate-300 leading-relaxed">
                            {item}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Sidebar */}
                <div className="space-y-6">
                  {/* Quick Info */}
                  <div className="bg-slate-50 dark:bg-slate-900/50 p-6 rounded-xl border border-slate-200 dark:border-slate-700">
                    <h4 className="font-bold text-slate-800 dark:text-slate-200 mb-4">
                      Thông tin nhanh
                    </h4>
                    <div className="space-y-4">
                      <div>
                        <div className="text-sm text-slate-500 dark:text-slate-400 mb-1">
                          Phòng ban
                        </div>
                        <div className="font-semibold text-slate-700 dark:text-slate-300">
                          {selectedJob.department}
                        </div>
                      </div>
                      <div>
                        <div className="text-sm text-slate-500 dark:text-slate-400 mb-1">
                          Loại hình
                        </div>
                        <div className="font-semibold text-slate-700 dark:text-slate-300">
                          {selectedJob.type}
                        </div>
                      </div>
                      <div>
                        <div className="text-sm text-slate-500 dark:text-slate-400 mb-1">
                          Ngày đăng
                        </div>
                        <div className="font-semibold text-slate-700 dark:text-slate-300">
                          {new Date(selectedJob.postedDate).toLocaleDateString('vi-VN')}
                        </div>
                      </div>
                      <div>
                        <div className="text-sm text-slate-500 dark:text-slate-400 mb-1">
                          Hạn nộp
                        </div>
                        <div className="font-semibold text-red-600 dark:text-red-400">
                          {new Date(selectedJob.deadline).toLocaleDateString('vi-VN')}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Skills */}
                  <div className="bg-slate-50 dark:bg-slate-900/50 p-6 rounded-xl border border-slate-200 dark:border-slate-700">
                    <h4 className="font-bold text-slate-800 dark:text-slate-200 mb-4">
                      Kỹ năng yêu cầu
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {selectedJob.skills.map((skill, index) => (
                        <span
                          key={index}
                          className="px-3 py-2 bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 text-sm font-medium rounded-lg border border-blue-200 dark:border-blue-800"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Contact Info */}
                  <div className="bg-blue-50 dark:bg-blue-900/20 p-6 rounded-xl border border-blue-200 dark:border-blue-800">
                    <h4 className="font-bold text-slate-800 dark:text-slate-200 mb-4">
                      Liên hệ tuyển dụng
                    </h4>
                    <div className="space-y-3">
                      <div className="flex items-center gap-3">
                        <span className="text-xl">📞</span>
                        <a
                          href="tel:087.6789.252"
                          className="text-blue-600 dark:text-blue-400 hover:underline font-medium"
                        >
                          087.6789.252
                        </a>
                      </div>
                      <div className="flex items-start gap-3">
                        <span className="text-xl mt-1">📍</span>
                        <span className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">
                          A17-36A đường số 02, khu Nam An Hòa, phường An Hòa, TP. Rạch Giá, tỉnh
                          Kiên Giang
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="mt-8 pt-6 border-t border-slate-200 dark:border-slate-700">
                <div className="flex flex-col sm:flex-row gap-4">
                  <button
                    onClick={() => {
                      setSelectedJob(null);
                      setShowApplicationForm(true);
                    }}
                    className="flex-1 px-8 py-4 bg-gradient-to-r from-blue-600 to-cyan-600 text-white font-bold rounded-xl hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-blue-500/25 flex items-center justify-center gap-2"
                  >
                    <span className="text-xl">💼</span>
                    <span>Ứng tuyển ngay</span>
                  </button>
                  <a
                    href="tel:087.6789.252"
                    className="flex-1 px-8 py-4 border-2 border-blue-500 text-blue-600 dark:text-blue-400 font-bold rounded-xl hover:bg-blue-50 dark:hover:bg-blue-900/30 transition-all duration-300 text-center flex items-center justify-center gap-2"
                  >
                    <span className="text-xl">📞</span>
                    <span>Liên hệ ngay</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Application Form Modal */}
      {showApplicationForm && (
        <div
          className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          onClick={e => {
            // Click outside to close modal
            if (e.target === e.currentTarget) {
              setShowApplicationForm(false);
            }
          }}
        >
          <div className="glass-effect-light dark:glass-effect-dark max-w-2xl w-full max-h-[90vh] overflow-y-auto rounded-2xl border border-blue-200/50 dark:border-blue-800/50">
            <div className="p-8">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-200">
                  📝 Ứng tuyển online
                </h2>
                <button
                  onClick={() => setShowApplicationForm(false)}
                  className="text-slate-500 hover:text-slate-700 dark:hover:text-slate-300 text-2xl"
                >
                  ✕
                </button>
              </div>

              <form className="space-y-6">
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">
                      Họ và tên *
                    </label>
                    <input
                      type="text"
                      className="w-full px-4 py-3 bg-white/50 dark:bg-slate-800/50 border border-slate-300 dark:border-slate-600 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300"
                      placeholder="Nhập họ và tên"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">
                      Số điện thoại *
                    </label>
                    <input
                      type="tel"
                      className="w-full px-4 py-3 bg-white/50 dark:bg-slate-800/50 border border-slate-300 dark:border-slate-600 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300"
                      placeholder="Nhập số điện thoại"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">
                    Email
                  </label>
                  <input
                    type="email"
                    className="w-full px-4 py-3 bg-white/50 dark:bg-slate-800/50 border border-slate-300 dark:border-slate-600 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300"
                    placeholder="Nhập email"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">
                    Vị trí ứng tuyển *
                  </label>
                  <select className="w-full px-4 py-3 bg-white/50 dark:bg-slate-800/50 border border-slate-300 dark:border-slate-600 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300">
                    <option value="">Chọn vị trí ứng tuyển</option>
                    {jobPositions.map(job => (
                      <option key={job.id} value={job.title}>
                        {job.title}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">
                    Kinh nghiệm làm việc
                  </label>
                  <textarea
                    rows="4"
                    className="w-full px-4 py-3 bg-white/50 dark:bg-slate-800/50 border border-slate-300 dark:border-slate-600 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300"
                    placeholder="Mô tả kinh nghiệm làm việc của bạn..."
                  ></textarea>
                </div>

                <div className="bg-blue-50 dark:bg-blue-900/30 p-4 rounded-xl border border-blue-200 dark:border-blue-800">
                  <p className="text-sm text-blue-700 dark:text-blue-300">
                    <strong>Lưu ý:</strong> Sau khi gửi form, chúng tôi sẽ liên hệ với bạn trong
                    vòng 24h. Bạn cũng có thể liên hệ trực tiếp qua số:{' '}
                    <strong>087.6789.252</strong>
                  </p>
                </div>

                <div className="flex flex-col sm:flex-row gap-4">
                  <button
                    type="submit"
                    className="flex-1 px-6 py-3 bg-gradient-to-r from-blue-600 to-cyan-600 text-white font-semibold rounded-xl hover:scale-105 transition-all duration-300"
                  >
                    📤 Gửi hồ sơ
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowApplicationForm(false)}
                    className="flex-1 px-6 py-3 border-2 border-slate-300 dark:border-slate-600 text-slate-600 dark:text-slate-400 font-semibold rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800 transition-all duration-300"
                  >
                    Hủy bỏ
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
