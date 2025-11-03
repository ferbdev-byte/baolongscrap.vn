'use client';
import { useState } from 'react';
import Link from 'next/link';
import TypingEffect from '../../components/Shared/TypingEffect';

export default function CareersPage() {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    position: '',
    cv: null
  });
  const [submitSuccess, setSubmitSuccess] = useState(false);

  const jobPositions = [
    { 
      id: 1, 
      title: 'Nhân viên Nam Lao Động Phổ Thông', 
      department: 'Kho vận', 
      location: 'Kiên Giang', 
      type: 'Full-time', 
      deadline: '31/12/2025', 
      category: 'warehouse', 
      urgent: true 
    }
    // Đã đóng tuyển:
    // - Nhân viên Kinh Doanh (đã tuyển đủ)
    // - Nhân viên Văn Phòng (đã tuyển đủ)
  ];

  const categories = [
    { id: 'all', label: 'Tất cả' },
    { id: 'office', label: 'Văn phòng' },
    { id: 'warehouse', label: 'Kho vận' },
    { id: 'business', label: 'Kinh doanh' },
    { id: 'environment', label: 'Môi trường' }
  ];

  const workEnvironment = [
    {
      title: 'Môi trường xanh',
      description: 'Làm việc trong môi trường thân thiện, tập trung vào phát triển bền vững và bảo vệ tài nguyên thiên nhiên.',
      icon: (
        <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      )
    },
    {
      title: 'Tôn trọng – Cộng tác',
      description: 'Văn hóa làm việc cởi mở, tôn trọng lẫn nhau và khuyến khích sự đóng góp từ mọi thành viên.',
      icon: (
        <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
        </svg>
      )
    },
    {
      title: 'Phát triển nghề nghiệp',
      description: 'Cơ hội đào tạo, thăng tiến rõ ràng và phát triển kỹ năng chuyên môn trong ngành tái chế và môi trường.',
      icon: (
        <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
        </svg>
      )
    }
  ];

  const recruitmentProcess = [
    {
      step: 1,
      title: 'Gửi hồ sơ',
      description: 'Nộp CV và thông tin ứng tuyển qua form trực tuyến hoặc email.',
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
        </svg>
      )
    },
    {
      step: 2,
      title: 'Phỏng vấn',
      description: 'Trao đổi trực tiếp về kinh nghiệm, kỹ năng và định hướng phát triển.',
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
        </svg>
      )
    },
    {
      step: 3,
      title: 'Đánh giá',
      description: 'Xem xét toàn diện năng lực và sự phù hợp với vị trí tuyển dụng.',
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
        </svg>
      )
    },
    {
      step: 4,
      title: 'Nhận việc',
      description: 'Hoàn tất thủ tục và chính thức gia nhập đội ngũ Bảo Long Scrap.',
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
        </svg>
      )
    }
  ];

  const filteredJobs = selectedCategory === 'all' 
    ? jobPositions 
    : jobPositions.filter(job => job.category === selectedCategory);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e) => {
    setFormData(prev => ({ ...prev, cv: e.target.files[0] }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitSuccess(true);
    setTimeout(() => {
      setSubmitSuccess(false);
      setShowForm(false);
      setFormData({ name: '', email: '', phone: '', position: '', cv: null });
    }, 3000);
  };

  const scrollToForm = () => {
    setShowForm(true);
    setTimeout(() => {
      if (typeof window !== 'undefined') {
        document.getElementById('application-form')?.scrollIntoView({ 
          behavior: 'smooth',
          block: 'start'
        });
      }
    }, 100);
  };

  return (
    <main className="min-h-screen bg-white dark:bg-slate-900">
      {/* Hero Section - Redesigned for Clarity and Contrast */}
      <section className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900 text-white">
        {/* Radial overlay for better text contrast */}
        <div className="absolute inset-0 bg-gradient-radial from-transparent via-blue-950/40 to-transparent pointer-events-none"></div>
        
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-28 md:py-36 lg:py-40 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            {/* Left Column - Content */}
            <div className="text-center lg:text-left space-y-8 animate-fade-in-up">
              {/* Main Title */}
              <div className="space-y-4">
                <h1 className="text-5xl md:text-6xl lg:text-[64px] font-bold text-white leading-[110%] tracking-tight">
                  <TypingEffect 
                    text="Gia Nhập Bảo Long Scrap"
                    speed={50}
                    className="block"
                    showCursor={true}
                    textClassName="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-400 to-emerald-400"
                  />
                </h1>
              </div>

              {/* Description */}
              <p className="text-lg md:text-xl text-slate-300 leading-relaxed max-w-[680px] mx-auto lg:mx-0">
                Chúng tôi tìm kiếm những người đồng hành có tầm nhìn về môi trường xanh và phát triển bền vững. 
                Hãy cùng nhau xây dựng tương lai tốt đẹp hơn cho cộng đồng và hành tinh.
              </p>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-5 justify-center lg:justify-start pt-2">
                <a 
                  href="#positions" 
                  className="group inline-flex items-center justify-center px-8 py-4 bg-gradient-to-r from-cyan-500 to-blue-500 text-white font-bold rounded-xl hover:scale-105 transition-all duration-200 shadow-lg shadow-cyan-500/50 hover:shadow-cyan-500/70"
                >
                  <span>Xem vị trí đang tuyển</span>
                  <svg className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </a>
                <button 
                  onClick={scrollToForm} 
                  className="inline-flex items-center justify-center px-8 py-4 border-2 border-cyan-500/50 text-white font-bold rounded-xl hover:bg-slate-700/80 hover:border-cyan-500 hover:scale-105 transition-all duration-200 backdrop-blur-sm"
                >
                  Gửi CV ngay
                </button>
              </div>
            </div>

            {/* Right Column - Globe Animation (Reused from Homepage) */}
            <div className="relative hidden lg:block opacity-0 animate-fade-in-up-delay">
              <div className="relative w-full max-w-md aspect-square mx-auto">
                {/* Outermost Orbit Ring with Dots */}
                <div className="absolute inset-0 rounded-full border-2 border-dashed border-cyan-500/20 animate-spin-slow">
                  <div className="absolute top-0 left-1/2 w-3 h-3 bg-cyan-500 rounded-full -translate-x-1/2 -translate-y-1/2 shadow-lg shadow-cyan-400/50"></div>
                  <div className="absolute bottom-0 left-1/2 w-2 h-2 bg-blue-400 rounded-full -translate-x-1/2 translate-y-1/2 shadow-lg shadow-blue-400/50"></div>
                </div>

                {/* Middle Ring - Rotating opposite direction */}
                <div className="absolute inset-8 rounded-full border border-blue-500/30" style={{ animation: 'spin 15s linear infinite reverse' }}></div>

                {/* Inner Ring */}
                <div className="absolute inset-12 rounded-full border-2 border-emerald-500/30" style={{ animation: 'spin 12s linear infinite' }}></div>

                {/* Central Globe/Icon */}
                <div className="absolute inset-16 flex items-center justify-center">
                  <div 
                    className="w-full h-full rounded-full relative bg-gradient-to-br from-cyan-500/30 via-blue-500/20 to-cyan-500/20"
                    style={{
                      boxShadow: '0 0 80px rgba(6, 182, 212, 0.8), inset -20px -20px 60px rgba(0, 0, 0, 0.5)',
                      animation: 'spin 60s linear infinite, pulse 4s ease-in-out infinite'
                    }}
                  >
                    {/* Glow effect */}
                    <div className="absolute -inset-4 rounded-full bg-gradient-to-br from-cyan-500/30 via-blue-500/20 to-transparent blur-2xl"></div>
                    
                    {/* Recycling symbol in center */}
                    <div className="absolute inset-0 flex items-center justify-center">
                      <svg className="w-20 h-20 text-cyan-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                      </svg>
                    </div>
                  </div>
                </div>

                {/* Floating Career Icons Around Globe */}
                {[
                  { icon: '💼', label: 'Career', angle: 0 },
                  { icon: '🌱', label: 'Growth', angle: 90 },
                  { icon: '🤝', label: 'Team', angle: 180 },
                  { icon: '✨', label: 'Success', angle: 270 },
                ].map((item, index) => {
                  const radius = 170;
                  const x = Math.cos((item.angle * Math.PI) / 180) * radius;
                  const y = Math.sin((item.angle * Math.PI) / 180) * radius;

                  return (
                    <div
                      key={index}
                      className="absolute"
                      style={{
                        left: `calc(50% + ${x}px)`,
                        top: `calc(50% + ${y}px)`,
                        transform: 'translate(-50%, -50%)',
                      }}
                    >
                      <div
                        className="w-16 h-16 bg-white/5 backdrop-blur-sm rounded-full flex items-center justify-center border-2 border-cyan-500/50 shadow-lg shadow-cyan-500/40 hover:scale-110 transition-all duration-300"
                        style={{
                          animation: `float ${2.5 + index * 0.5}s ease-in-out ${index * 0.5}s infinite`
                        }}
                      >
                        <span className="text-3xl">{item.icon}</span>
                      </div>
                    </div>
                  );
                })}

                {/* Orbiting particles */}
                {[...Array(3)].map((_, i) => (
                  <div
                    key={`particle-${i}`}
                    className="absolute inset-0"
                    style={{
                      animation: `spin ${8 + i * 2}s linear infinite`
                    }}
                  >
                    <div
                      className="absolute top-0 left-1/2 w-2 h-2 bg-cyan-500 rounded-full shadow-lg shadow-cyan-400/50"
                      style={{ transform: `translateX(-50%) translateY(-${20 + i * 10}px)` }}
                    ></div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

      </section>

      {/* Job Listing Section */}
      <section id="positions" className="py-16 md:py-24 bg-gray-50 dark:bg-slate-900">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
              Vị trí tuyển dụng hiện tại
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto leading-relaxed">
              Tìm kiếm công việc phù hợp với kỹ năng và đam mê của bạn.
            </p>
          </div>

          {/* Category Filter */}
          <div className="flex flex-wrap gap-3 justify-center mb-12">
            {categories.map(cat => (
              <button 
                key={cat.id} 
                onClick={() => setSelectedCategory(cat.id)} 
                className={`px-6 py-3 rounded-xl font-medium transition-all duration-200 ${
                  selectedCategory === cat.id 
                    ? 'bg-gradient-to-r from-cyan-500 to-blue-500 text-white shadow-lg shadow-cyan-500/50' 
                    : 'bg-white dark:bg-slate-800 text-gray-700 dark:text-gray-300 border-2 border-gray-200 dark:border-slate-700 hover:border-cyan-500 hover:shadow-md'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Job Cards */}
          {filteredJobs.length > 0 ? (
            <div className="grid gap-6">
              {filteredJobs.map(job => (
                <div 
                  key={job.id} 
                  className="bg-white dark:bg-slate-800 rounded-xl border-2 border-gray-200 dark:border-slate-700 p-6 md:p-8 hover:border-cyan-500 hover:-translate-y-1 transition-all duration-200 shadow-sm hover:shadow-lg"
                >
                  <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
                    <div className="flex-1">
                      <div className="flex items-start gap-3 mb-4">
                        <h3 className="text-xl md:text-2xl font-bold text-gray-900 dark:text-white">
                          {job.title}
                        </h3>
                        {job.urgent && (
                          <span className="px-3 py-1 bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400 text-xs font-semibold rounded-full">
                            Tuyển gấp
                          </span>
                        )}
                      </div>
                      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 text-sm">
                        <div>
                          <span className="text-gray-500 dark:text-gray-400 block mb-1">Phòng ban:</span>
                          <p className="font-medium text-gray-900 dark:text-white">{job.department}</p>
                        </div>
                        <div>
                          <span className="text-gray-500 dark:text-gray-400 block mb-1">Địa điểm:</span>
                          <p className="font-medium text-gray-900 dark:text-white">{job.location}</p>
                        </div>
                        <div>
                          <span className="text-gray-500 dark:text-gray-400 block mb-1">Hình thức:</span>
                          <p className="font-medium text-gray-900 dark:text-white">{job.type}</p>
                        </div>
                        <div>
                          <span className="text-gray-500 dark:text-gray-400 block mb-1">Hạn nộp:</span>
                          <p className="font-medium text-gray-900 dark:text-white">{job.deadline}</p>
                        </div>
                      </div>
                    </div>
                    <div className="flex flex-col sm:flex-row lg:flex-col gap-3">
                      <button 
                        onClick={scrollToForm} 
                        className="px-6 py-3 bg-gradient-to-r from-cyan-500 to-blue-500 text-white font-semibold rounded-xl hover:shadow-lg hover:shadow-cyan-500/50 transition-all duration-200 whitespace-nowrap shadow-md"
                      >
                        Ứng tuyển
                      </button>
                      <Link 
                        href="/contact" 
                        className="px-6 py-3 border-2 border-gray-300 dark:border-slate-600 text-gray-700 dark:text-gray-300 font-semibold rounded-xl hover:border-cyan-500 hover:text-cyan-400 transition-all duration-200 text-center whitespace-nowrap"
                      >
                        Xem chi tiết
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-20 bg-white dark:bg-slate-800 rounded-xl border-2 border-dashed border-gray-300 dark:border-slate-700">
              <svg className="w-16 h-16 mx-auto mb-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
              <p className="text-gray-600 dark:text-gray-400 text-lg">
                Hiện chưa có vị trí trống, vui lòng quay lại sau.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Work Environment Section */}
      <section className="py-16 md:py-24 bg-white dark:bg-slate-900">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
              Môi trường làm việc
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto leading-relaxed">
              Khám phá những giá trị cốt lõi tạo nên văn hóa làm việc tại Bảo Long Scrap.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {workEnvironment.map((item, index) => (
              <div 
                key={index}
                className="group p-8 rounded-xl bg-white dark:bg-slate-800/50 border-2 border-gray-200 dark:border-slate-700 hover:border-cyan-500 transition-all duration-200 hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="text-cyan-400 mb-6 group-hover:scale-110 transition-transform duration-200">
                  {item.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">
                  {item.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Recruitment Process Section */}
      <section className="py-16 md:py-24 bg-gray-50 dark:bg-slate-900">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
              Quy trình ứng tuyển
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto leading-relaxed">
              Bốn bước đơn giản để bắt đầu hành trình nghề nghiệp cùng chúng tôi.
            </p>
          </div>

          {/* Desktop Timeline */}
          <div className="hidden lg:block relative">
            <div className="absolute top-24 left-0 right-0 h-0.5 bg-gradient-to-r from-cyan-500 to-purple-500"></div>
            <div className="grid grid-cols-4 gap-8">
              {recruitmentProcess.map((item) => (
                <div key={item.step} className="relative text-center">
                  <div className="flex flex-col items-center mb-6">
                    <div className="w-16 h-16 rounded-full bg-gradient-to-br from-cyan-500 to-purple-500 flex items-center justify-center text-white font-bold text-xl mb-4 shadow-lg relative z-10">
                      {item.step}
                    </div>
                    <div className="w-20 h-20 rounded-full bg-white dark:bg-slate-800 border-2 border-gray-200 dark:border-slate-700 flex items-center justify-center text-cyan-400">
                      {item.icon}
                    </div>
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">
                    {item.title}
                  </h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Mobile Timeline */}
          <div className="lg:hidden space-y-8">
            {recruitmentProcess.map((item, index) => (
              <div key={item.step} className="relative flex gap-6">
                {/* Connector Line */}
                {index < recruitmentProcess.length - 1 && (
                  <div className="absolute left-8 top-20 bottom-0 w-0.5 bg-gradient-to-b from-cyan-500 to-purple-500"></div>
                )}
                
                <div className="flex-shrink-0 relative z-10">
                  <div className="w-16 h-16 rounded-full bg-gradient-to-br from-cyan-500 to-purple-500 flex items-center justify-center text-white font-bold text-xl shadow-lg">
                    {item.step}
                  </div>
                </div>
                
                <div className="flex-1 pt-2">
                  <div className="bg-white dark:bg-slate-800 rounded-xl border-2 border-gray-200 dark:border-slate-700 p-6 hover:border-cyan-500 transition-colors duration-200">
                    <div className="flex items-center gap-4 mb-3">
                      <div className="text-cyan-400">
                        {item.icon}
                      </div>
                      <h3 className="text-xl font-bold text-gray-900 dark:text-white">
                        {item.title}
                      </h3>
                    </div>
                    <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Application Form Section */}
      {showForm && (
        <section id="application-form" className="py-16 md:py-24 bg-white dark:bg-slate-900">
          <div className="max-w-3xl mx-auto px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
                Nộp đơn ứng tuyển
              </h2>
              <p className="text-lg text-gray-600 dark:text-gray-400 leading-relaxed">
                Điền thông tin của bạn và đính kèm CV để chúng tôi có thể liên hệ sớm nhất.
              </p>
            </div>

            {submitSuccess ? (
              <div className="bg-green-50 dark:bg-green-900/20 border-2 border-green-500 rounded-xl p-8 text-center">
                <svg className="w-16 h-16 mx-auto mb-4 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                  Gửi hồ sơ thành công!
                </h3>
                <p className="text-gray-600 dark:text-gray-400">
                  Cảm ơn bạn đã ứng tuyển. Chúng tôi sẽ liên hệ với bạn trong thời gian sớm nhất.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="bg-white dark:bg-slate-800 rounded-xl border-2 border-gray-200 dark:border-slate-700 p-8 space-y-6">
                  <div>
                    <label htmlFor="name" className="block text-sm font-semibold text-gray-900 dark:text-white mb-2">
                      Họ và tên <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 rounded-lg border-2 border-gray-300 dark:border-slate-600 bg-white dark:bg-slate-900 text-gray-900 dark:text-white focus:border-cyan-500 focus:outline-none transition-colors duration-200"
                      placeholder="Nhập họ tên của bạn"
                    />
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="email" className="block text-sm font-semibold text-gray-900 dark:text-white mb-2">
                        Email <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        required
                        className="w-full px-4 py-3 rounded-lg border-2 border-gray-300 dark:border-slate-600 bg-white dark:bg-slate-900 text-gray-900 dark:text-white focus:border-cyan-500 focus:outline-none transition-colors duration-200"
                        placeholder="email@example.com"
                      />
                    </div>

                    <div>
                      <label htmlFor="phone" className="block text-sm font-semibold text-gray-900 dark:text-white mb-2">
                        Số điện thoại <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        value={formData.phone}
                        onChange={handleInputChange}
                        required
                        className="w-full px-4 py-3 rounded-lg border-2 border-gray-300 dark:border-slate-600 bg-white dark:bg-slate-900 text-gray-900 dark:text-white focus:border-cyan-500 focus:outline-none transition-colors duration-200"
                        placeholder="0xxx xxx xxx"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="position" className="block text-sm font-semibold text-gray-900 dark:text-white mb-2">
                      Vị trí ứng tuyển <span className="text-red-500">*</span>
                    </label>
                    <select
                      id="position"
                      name="position"
                      value={formData.position}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 rounded-lg border-2 border-gray-300 dark:border-slate-600 bg-white dark:bg-slate-900 text-gray-900 dark:text-white focus:border-cyan-500 focus:outline-none transition-colors duration-200"
                    >
                      <option value="">Chọn vị trí</option>
                      {jobPositions.map(job => (
                        <option key={job.id} value={job.title}>{job.title}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label htmlFor="cv" className="block text-sm font-semibold text-gray-900 dark:text-white mb-2">
                      CV của bạn <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="file"
                      id="cv"
                      name="cv"
                      onChange={handleFileChange}
                      required
                      accept=".pdf,.doc,.docx"
                      className="w-full px-4 py-3 rounded-lg border-2 border-gray-300 dark:border-slate-600 bg-white dark:bg-slate-900 text-gray-900 dark:text-white focus:border-cyan-500 focus:outline-none transition-colors duration-200 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:bg-cyan-500 file:text-white file:font-semibold hover:file:shadow-lg file:cursor-pointer"
                    />
                    <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
                      Chấp nhận file PDF, DOC, DOCX (tối đa 5MB)
                    </p>
                  </div>

                  <div className="flex gap-4 pt-4">
                    <button
                      type="submit"
                      className="flex-1 px-8 py-4 bg-cyan-500 text-slate-900 font-bold rounded-xl hover:bg-cyan-300 transition-all duration-200 shadow-lg hover:shadow-xl"
                    >
                      Gửi hồ sơ
                    </button>
                    <button
                      type="button"
                      onClick={() => setShowForm(false)}
                      className="px-8 py-4 border-2 border-gray-300 dark:border-slate-600 text-gray-700 dark:text-gray-300 font-semibold rounded-xl hover:bg-gray-50 dark:hover:bg-slate-700 transition-all duration-200"
                    >
                      Hủy
                    </button>
                  </div>
                </div>
              </form>
            )}
          </div>
        </section>
      )}

      {/* Final CTA Section */}
      <section className="py-20 md:py-32 bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900 text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 right-20 w-96 h-96 bg-cyan-500 rounded-full blur-3xl"></div>
          <div className="absolute bottom-10 left-20 w-80 h-80 bg-blue-500 rounded-full blur-3xl"></div>
        </div>

        <div className="max-w-4xl mx-auto px-6 lg:px-8 text-center relative z-10">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6 leading-tight">
            Bạn đã sẵn sàng cùng chúng tôi xây dựng một tương lai xanh?
          </h2>
          <p className="text-lg md:text-xl text-slate-300 mb-10 leading-relaxed max-w-2xl mx-auto">
            Bắt đầu hành trình nghề nghiệp ý nghĩa cùng Bảo Long Scrap. Hãy là một phần của đội ngũ tiên phong trong việc bảo vệ môi trường.
          </p>
          <button 
            onClick={scrollToForm} 
            className="inline-flex items-center justify-center px-12 py-5 bg-gradient-to-r from-cyan-500 to-blue-500 text-white text-lg font-bold rounded-xl hover:shadow-2xl hover:shadow-cyan-500/50 transition-all duration-200 hover:-translate-y-1"
          >
            Ứng tuyển ngay
          </button>
        </div>
      </section>
    </main>
  );
}
