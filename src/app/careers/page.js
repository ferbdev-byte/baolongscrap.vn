'use client';
import { useState, useId, useEffect } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import TypingEffect from '../../components/Shared/TypingEffect';
import {
  Briefcase,
  MapPin,
  Clock,
  CalendarRange,
  ChevronRight,
  Leaf,
  Users,
  TrendingUp,
  Send,
  CheckCircle,
  AlertCircle,
  FileText,
  UserSquare2,
  CalendarDays,
  CheckSquare,
} from 'lucide-react';

const jobPositions = [
  {
    id: 1,
    title: 'Nhân viên Nam Lao Động Phổ Thông',
    department: 'Kho vận',
    location: 'Kiên Giang',
    type: 'Toàn thời gian',
    deadline: '31/12/2025',
    category: 'warehouse',
    urgent: true,
    description: `Mô tả công việc:
- Phân loại, bốc xếp và xử lý phế liệu tại kho bãi.
- Hỗ trợ các công việc vận hành máy móc cơ bản (sẽ được đào tạo chi tiết).
- Sắp xếp hàng hóa trong kho gọn gàng, đảm bảo an toàn lao động.

Yêu cầu ứng viên:
- Nam, có sức khỏe tốt, chịu khó, thật thà.
- Không yêu cầu kinh nghiệm hay bằng cấp.
- Có tinh thần trách nhiệm và sẵn sàng làm việc nhóm.

Quyền lợi:
- Lương thỏa thuận xứng đáng với năng suất.
- Hỗ trợ ăn trưa và cấp phát đầy đủ đồ bảo hộ lao động.
- Môi trường làm việc thoải mái, anh em đồng nghiệp hòa đồng.`,
  },
  {
    id: 2,
    title: 'Nam Kế Toán kiêm Hành Chính Văn Phòng',
    department: 'Văn phòng',
    location: 'Kiên Giang',
    type: 'Toàn thời gian',
    deadline: '31/12/2025',
    category: 'office',
    urgent: true,
    description: `Công ty đang cần tuyển 01 Nam nhân sự cho vị trí Kế toán kiêm Hành chính Văn phòng, phù hợp với ứng viên mong muốn làm việc trong môi trường ổn định, chuyên nghiệp và có cơ hội gắn bó lâu dài.

Yêu cầu ứng viên:
- Nam, độ tuổi từ 25 đến 35
- Trung thực, có tinh thần trách nhiệm cao trong công việc
- Nhanh nhẹn, chủ động, biết sắp xếp công việc hợp lý
- Đặc biệt cẩn thận, kỹ tính, tỉ mỉ trong xử lý chứng từ, số liệu và công việc hành chính
- Có khả năng làm việc văn phòng, quản lý hồ sơ, giấy tờ ngăn nắp
- Biết sử dụng máy tính và các phần mềm văn phòng cơ bản
- Có kinh nghiệm liên quan đến kế toán hoặc hành chính là một lợi thế

Mô tả công việc:
- Thực hiện các công việc kế toán nội bộ cơ bản
- Quản lý chứng từ, sổ sách, hồ sơ văn phòng
- Theo dõi, sắp xếp và lưu trữ giấy tờ hành chính
- Hỗ trợ các công việc văn phòng phát sinh theo yêu cầu
- Phối hợp với các bộ phận để đảm bảo công việc được vận hành chính xác, hiệu quả

Quyền lợi:
- Môi trường làm việc ổn định, lâu dài
- Thu nhập trao đổi trực tiếp khi phỏng vấn
- Được hướng dẫn và hỗ trợ trong quá trình làm việc
- Cơ hội gắn bó và phát triển cùng công ty

Liên hệ ứng tuyển: Gửi CV qua email info@baolongscrap.vn`,
  },
];

const categories = [
  { id: 'all', label: 'Tất cả vị trí' },
  { id: 'office', label: 'Văn phòng' },
  { id: 'warehouse', label: 'Kho vận' },
  { id: 'business', label: 'Kinh doanh' },
  { id: 'environment', label: 'Môi trường' },
];

const workEnvironment = [
  {
    title: 'Môi trường Xanh',
    description:
      'Cùng chung tay tạo nên những giá trị bền vững và bảo vệ môi trường, mang lại dấu ấn tích cực cho cộng đồng.',
    icon: <Leaf className="w-8 h-8 text-emerald-400" />,
  },
  {
    title: 'Tôn trọng & Cộng tác',
    description:
      'Văn hóa mở, luôn lắng nghe và khuyến khích mỗi cá nhân đóng góp ý tưởng để đội ngũ cùng tiến lên.',
    icon: <Users className="w-8 h-8 text-cyan-400" />,
  },
  {
    title: 'Cơ hội Thăng tiến',
    description:
      'Sự nghiệp gắn liền với sự phát triển mạnh mẽ của công ty, lộ trình thăng tiến minh bạch, công bằng.',
    icon: <TrendingUp className="w-8 h-8 text-blue-400" />,
  },
];

const recruitmentProcess = [
  {
    step: 1,
    title: 'Gửi hồ sơ',
    description: 'Nộp CV qua form trực tuyến hoặc tới văn phòng.',
    icon: <FileText className="w-6 h-6" />,
  },
  {
    step: 2,
    title: 'Phỏng vấn',
    description: 'Trao đổi chuyên môn và sự phù hợp văn hóa.',
    icon: <UserSquare2 className="w-6 h-6" />,
  },
  {
    step: 3,
    title: 'Đánh giá',
    description: 'Phản hồi kết quả minh bạch, rõ ràng.',
    icon: <CalendarDays className="w-6 h-6" />,
  },
  {
    step: 4,
    title: 'Nhận việc',
    description: 'Gia nhập đội ngũ xuất sắc của Bảo Long Scrap.',
    icon: <CheckSquare className="w-6 h-6" />,
  },
];

export default function CareersPage() {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [expandedJobId, setExpandedJobId] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    position: '',
    cv: null,
  });
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Hydration friendly ID fallback
  const uniqueId = useId();
  const nameId = `${uniqueId}-name`;
  const emailId = `${uniqueId}-email`;
  const phoneId = `${uniqueId}-phone`;
  const positionId = `${uniqueId}-position`;
  const cvId = `${uniqueId}-cv`;

  const [isMounted, setIsMounted] = useState(false);
  useEffect(() => {
    setIsMounted(true);
  }, []);

  const filteredJobs =
    selectedCategory === 'all'
      ? jobPositions
      : jobPositions.filter(job => job.category === selectedCategory);

  console.log('Filtered Jobs:', filteredJobs);

  const handleInputChange = e => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleFileChange = e => {
    setFormData(prev => ({ ...prev, cv: e.target.files[0] }));
  };

  const handleSubmit = async e => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitError('');

    try {
      // Use FormData to support CV file attachment
      const fd = new FormData();
      fd.append('name', formData.name);
      fd.append('email', formData.email);
      fd.append('phone', formData.phone);
      fd.append('position', formData.position);
      if (formData.cv) {
        fd.append('cv', formData.cv); // Attach the actual CV file
      }

      const res = await fetch('/api/careers', {
        method: 'POST',
        // DO NOT set Content-Type header - browser sets it automatically with boundary for FormData
        body: fd,
      });

      const result = await res.json();

      if (!res.ok) {
        setSubmitError(result.error || 'Có lỗi xảy ra. Vui lòng thử lại.');
        return;
      }

      setSubmitSuccess(true);
      setTimeout(() => {
        setSubmitSuccess(false);
        setShowForm(false);
        setFormData({ name: '', email: '', phone: '', position: '', cv: null });
      }, 5000);
    } catch (err) {
      setSubmitError('Không thể kết nối máy chủ. Vui lòng thử lại hoặc gọi: 087.6789.252');
    } finally {
      setIsSubmitting(false);
    }
  };

  const scrollToForm = jobTitle => {
    if (jobTitle) {
      setFormData(prev => ({ ...prev, position: typeof jobTitle === 'string' ? jobTitle : '' }));
    }
    setShowForm(true);
    setTimeout(() => {
      if (typeof window !== 'undefined') {
        document.getElementById('application-form')?.scrollIntoView({
          behavior: 'smooth',
          block: 'start',
        });
      }
    }, 100);
  };

  const toggleJD = id => {
    if (expandedJobId === id) {
      setExpandedJobId(null);
    } else {
      setExpandedJobId(id);
    }
  };

  if (!isMounted) return null;

  return (
    <main className="min-h-screen bg-[#020617] text-white overflow-hidden selection:bg-cyan-500/30">
      {/* Background Orbs */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-cyan-600/10 blur-[120px] rounded-full"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-emerald-600/10 blur-[120px] rounded-full"></div>
        <div className="absolute top-[30%] left-[60%] w-[30%] h-[30%] bg-blue-600/10 blur-[120px] rounded-full"></div>
        {/* Glow grid lines */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.015)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.015)_1px,transparent_1px)] bg-[size:64px_64px] [mask-image:radial-gradient(ellipse_60%_60%_at_50%_50%,#000_10%,transparent_100%)]"></div>
      </div>

      {/* Hero Section */}
      <section className="relative pt-32 lg:pt-48 pb-16 lg:pb-32 px-6 lg:px-8 max-w-7xl mx-auto z-10">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-16">
          <div className="flex-1 space-y-8 text-center lg:text-left">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-300 font-medium text-sm mb-2 shadow-[0_0_20px_rgba(6,182,212,0.1)]"
            >
              <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse"></span>
              Cơ Hội Nghề Nghiệp
            </motion.div>

            <h1 className="text-5xl md:text-6xl lg:text-[76px] font-extrabold tracking-tight leading-[1.1]">
              <TypingEffect
                text="Gia Nhập"
                speed={50}
                className="block text-white"
                showCursor={false}
              />
              <TypingEffect
                text="Bảo Long Scrap"
                speed={50}
                className="block mt-2"
                showCursor={true}
                textClassName="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-400 to-emerald-400 drop-shadow-[0_0_30px_rgba(6,182,212,0.3)]"
              />
            </h1>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="text-lg text-slate-400 leading-relaxed max-w-2xl mx-auto lg:mx-0"
            >
              Chúng tôi tìm kiếm những chuyên gia và người đồng hành có chung tầm nhìn về một thế
              giới xanh, tối ưu hóa tái chế và kiến tạo giá trị bền vững cho tương lai.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start pt-4"
            >
              <a
                href="#positions"
                className="group/btn relative overflow-hidden flex items-center justify-center gap-2 px-8 py-4 bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-bold rounded-xl shadow-[0_0_20px_rgba(6,182,212,0.4)] hover:shadow-[0_0_30px_rgba(6,182,212,0.7)] hover:from-cyan-400 hover:to-blue-500 transform hover:-translate-y-1 transition-all duration-300"
              >
                <span className="relative z-10 flex items-center gap-2">
                  Xem Vị Trí Hiện Tại
                  <ChevronRight className="w-5 h-5 group-hover/btn:translate-x-1 transition-transform" />
                </span>
                <div className="absolute inset-0 -translate-x-full group-hover/btn:animate-shimmer bg-gradient-to-r from-transparent via-white/20 to-transparent skew-x-12 z-0"></div>
              </a>
              <button
                onClick={scrollToForm}
                className="px-8 py-4 bg-slate-800/80 hover:bg-slate-700/80 backdrop-blur-md border border-slate-700 text-white font-bold rounded-xl transition-all duration-300"
              >
                Gửi CV Trực Tiếp
              </button>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="flex-1 relative hidden lg:flex justify-center items-center"
          >
            {/* Holographic glowing globe effect replacement */}
            <div className="w-[500px] h-[500px] relative flex items-center justify-center">
              <div className="absolute inset-0 rounded-full border border-cyan-500/20 animate-[spin_20s_linear_infinite]"></div>
              <div className="absolute inset-8 rounded-full border border-blue-500/30 border-dashed animate-[spin_30s_linear_infinite_reverse]"></div>
              <div className="absolute inset-20 rounded-full bg-gradient-to-tr from-cyan-900/40 to-blue-900/40 backdrop-blur-3xl border border-cyan-500/30 flex items-center justify-center shadow-[0_0_80px_rgba(6,182,212,0.2)]">
                <Leaf className="w-32 h-32 text-cyan-400 drop-shadow-[0_0_20px_rgba(6,182,212,0.8)]" />
              </div>

              {/* Floating tech nodes */}
              {[...Array(4)].map((_, i) => (
                <div
                  key={i}
                  className="absolute w-4 h-4 rounded-full bg-cyan-400 shadow-[0_0_15px_rgba(6,182,212,0.8)]"
                  style={{
                    top: `${Math.sin((i * Math.PI) / 2) * 50 + 50}%`,
                    left: `${Math.cos((i * Math.PI) / 2) * 50 + 50}%`,
                    animation: `pulse ${2 + i}s infinite alternate`,
                  }}
                />
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Values / Work Environment (Bento Grid) */}
      <section className="relative py-24 z-10">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-400 mb-6">
              Môi Trường Trải Nghiệm
            </h2>
            <p className="text-slate-400 text-lg max-w-2xl mx-auto">
              Sở hữu hệ thống đãi ngộ và văn hoá phát triển đề cao tinh thần tôn trọng, kết nối và
              không ngừng thăng tiến.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-6">
            {workEnvironment.map((env, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                whileHover={{ y: -5, scale: 1.02 }}
                className="bg-slate-900/50 backdrop-blur-xl border border-slate-800 p-8 rounded-3xl relative overflow-hidden group"
              >
                {/* Hover Glow */}
                <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/0 to-cyan-500/0 group-hover:from-cyan-500/5 group-hover:to-transparent transition-all duration-500"></div>
                <div className="relative z-10 space-y-6">
                  <div className="w-16 h-16 rounded-2xl bg-slate-800 border border-slate-700 flex items-center justify-center shadow-inner">
                    {env.icon}
                  </div>
                  <h3 className="text-2xl font-bold text-white group-hover:text-cyan-400 transition-colors">
                    {env.title}
                  </h3>
                  <p className="text-slate-400 leading-relaxed">{env.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Recruitment Timeline */}
      <section className="relative py-24 bg-slate-900 border-y border-slate-800 z-10">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-20 animate-fade-in-up">
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">Quy Trình Ứng Tuyển</h2>
            <p className="text-slate-400 text-lg max-w-2xl mx-auto">
              Đơn giản hóa, tốc độ nhưng vẫn giữ nguyên tính công bằng và chuyên nghiệp.
            </p>
          </div>

          <div className="relative mx-auto max-w-5xl">
            {/* The line */}
            <div className="hidden md:block absolute top-[50%] left-0 right-0 h-1 bg-slate-800 -translate-y-1/2">
              <div className="absolute left-0 top-0 bottom-0 bg-gradient-to-r from-cyan-500 to-blue-500 w-[70%] opacity-50 blur-sm"></div>
            </div>

            <div className="grid md:grid-cols-4 gap-12 relative z-10">
              {recruitmentProcess.map((proc, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.15 }}
                  className="flex flex-col items-center text-center group"
                >
                  <div className="w-16 h-16 rounded-full bg-[#020617] border-4 border-slate-800 group-hover:border-cyan-500 flex items-center justify-center text-cyan-400 shadow-2xl transition-all duration-300 relative mb-6">
                    {/* Glow effect on hover */}
                    <div className="absolute inset-0 rounded-full bg-cyan-400/0 group-hover:bg-cyan-400/20 blur-md transition-all duration-300"></div>
                    {proc.icon}
                  </div>
                  <h4 className="text-xl font-bold text-white mb-3">
                    Bước {proc.step}: {proc.title}
                  </h4>
                  <p className="text-slate-400 text-sm">{proc.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Job Openings */}
      <section id="positions" className="relative py-24 z-10">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">Vị Trí Đang Mở</h2>
            <p className="text-slate-400 text-lg max-w-2xl mx-auto">
              Sẵn sàng cống hiến cho hành trình rực rỡ sắp tới.
            </p>
          </div>

          <div className="filter-buttons flex flex-wrap gap-4 justify-center mb-12">
            {categories.map(cat => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-6 py-2 rounded-full font-medium transition-all duration-300 ${
                  selectedCategory === cat.id
                    ? 'bg-cyan-500 text-slate-900 shadow-[0_0_20px_rgba(6,182,212,0.4)]'
                    : 'bg-slate-800/50 text-slate-400 border border-slate-700 hover:text-white hover:border-slate-600'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          <motion.div layout className="grid gap-6">
            <AnimatePresence>
              {filteredJobs.length > 0 ? (
                filteredJobs.map(job => (
                  <motion.div
                    layout
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.2 }}
                    key={job.id}
                    className="group bg-slate-900/60 backdrop-blur-xl border border-slate-800 p-6 md:p-8 rounded-2xl hover:border-cyan-500/50 hover:shadow-[0_0_30px_rgba(6,182,212,0.1)] transition-all duration-300 flex flex-col gap-6 cursor-pointer overflow-hidden"
                    onClick={() => toggleJD(job.id)}
                  >
                    <div className="flex flex-col lg:flex-row justify-between gap-6">
                      <div className="flex-1">
                        <div className="flex flex-wrap items-center gap-4 mb-4">
                          <h3 className="text-2xl font-bold text-white group-hover:text-cyan-400 transition-colors">
                            {job.title}
                          </h3>
                          {job.urgent && (
                            <span className="px-3 py-1 bg-red-500/10 text-red-400 border border-red-500/20 text-xs font-bold rounded-full uppercase tracking-wider">
                              Tuyển Gấp
                            </span>
                          )}
                        </div>

                        <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 text-sm text-slate-400">
                          <div className="flex items-center gap-2">
                            <Briefcase className="w-4 h-4 text-slate-500" />
                            <span>{job.department}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <MapPin className="w-4 h-4 text-slate-500" />
                            <span>{job.location}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Clock className="w-4 h-4 text-slate-500" />
                            <span>{job.type}</span>
                          </div>
                        </div>
                      </div>

                      <div
                        className="flex items-center lg:justify-end gap-4 mt-4 lg:mt-0"
                        onClick={e => e.stopPropagation()}
                      >
                        <button
                          onClick={() => toggleJD(job.id)}
                          className="px-6 py-3 bg-slate-800 text-slate-300 font-bold rounded-xl hover:bg-slate-700 transition-colors duration-300 border border-slate-700 hover:border-slate-600"
                        >
                          {expandedJobId === job.id ? 'Thu gọn' : 'Xem Chi Tiết'}
                        </button>
                        <button
                          onClick={() => scrollToForm(job.title)}
                          className="px-8 py-3 bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-bold rounded-xl shadow-[0_0_20px_rgba(6,182,212,0.4)] hover:shadow-[0_0_30px_rgba(6,182,212,0.7)] hover:from-cyan-400 hover:to-blue-500 transform hover:-translate-y-1 transition-all duration-300 relative overflow-hidden group/btn"
                        >
                          <span className="relative z-10 flex items-center gap-2">
                            Ứng Tuyển Ngay
                            <ChevronRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                          </span>
                          <div className="absolute inset-0 -translate-x-full group-hover/btn:animate-shimmer bg-gradient-to-r from-transparent via-white/20 to-transparent skew-x-12 z-0"></div>
                        </button>
                      </div>
                    </div>

                    {/* JD Expansion Area */}
                    <AnimatePresence>
                      {expandedJobId === job.id && job.description && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.3 }}
                          className="border-t border-slate-800 pt-6 mt-2"
                        >
                          <div
                            className="prose prose-invert max-w-none text-sm md:text-base text-slate-300 leading-relaxed cursor-text"
                            onClick={e => e.stopPropagation()}
                          >
                            {job.description.split('\n').map((line, idx) => {
                              const isBullet = line.trim().startsWith('-');
                              return (
                                <p
                                  key={idx}
                                  className={
                                    isBullet
                                      ? 'ml-4 mb-2 flex items-start gap-2'
                                      : 'font-bold mt-4 mb-2 text-cyan-400'
                                  }
                                >
                                  {isBullet && <span className="text-cyan-500 mt-1">•</span>}
                                  <span>{isBullet ? line.substring(1).trim() : line}</span>
                                </p>
                              );
                            })}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>
                ))
              ) : (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="py-20 text-center bg-slate-900/40 rounded-3xl border border-slate-800"
                >
                  <AlertCircle className="w-16 h-16 text-slate-600 mx-auto mb-4" />
                  <p className="text-slate-400 text-lg">
                    Hiện chưa có vị trí trống ở danh mục này. Vui lòng quay lại sau.
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* Application Form Drawer / Modal styled inline */}
      <AnimatePresence>
        {showForm && (
          <motion.section
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            id="application-form"
            className="relative py-24 bg-slate-900/80 backdrop-blur-3xl border-t border-slate-800 overflow-hidden z-20"
          >
            <div className="max-w-4xl mx-auto px-6 lg:px-8">
              <div className="text-center mb-12">
                <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">
                  Nộp Hồ Sơ Tự Ứng Tuyển
                </h2>
                <p className="text-slate-400">
                  Điền đầy đủ thông tin bên dưới và đính kèm CV (PDF/DOCX).
                </p>
              </div>

              {submitSuccess ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="bg-emerald-500/10 border border-emerald-500/20 rounded-3xl p-12 text-center shadow-[0_0_50px_rgba(16,185,129,0.1)]"
                >
                  <CheckCircle className="w-20 h-20 text-emerald-400 mx-auto mb-6" />
                  <h3 className="text-3xl font-bold text-white mb-4">Gửi Hồ Sơ Thành Công!</h3>
                  <p className="text-slate-400 text-lg">
                    Cảm ơn bạn đã ứng tuyển vào Bảo Long Scrap. Khối nhân sự sẽ xem xét và phản hồi
                    trong thời gian sớm nhất qua Email / Hotline.
                  </p>
                </motion.div>
              ) : (
                <motion.form
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  onSubmit={handleSubmit}
                  className="space-y-6"
                >
                  <div className="bg-[#020617] p-8 md:p-12 rounded-3xl border border-slate-800 shadow-2xl space-y-8 relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-64 h-64 bg-cyan-500/5 blur-[100px] pointer-events-none"></div>

                    <div className="grid md:grid-cols-2 gap-8 relative z-10">
                      <div className="space-y-3">
                        <label htmlFor={nameId} className="text-sm font-semibold text-slate-300">
                          Họ và tên <span className="text-cyan-400">*</span>
                        </label>
                        <input
                          id={nameId}
                          name="name"
                          type="text"
                          required
                          value={formData.name}
                          onChange={handleInputChange}
                          className="w-full bg-slate-900/50 border border-slate-700 text-white rounded-xl px-5 py-4 focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition-all placeholder:text-slate-600"
                          placeholder="Vd: Nguyễn Văn A"
                        />
                      </div>
                      <div className="space-y-3">
                        <label htmlFor={phoneId} className="text-sm font-semibold text-slate-300">
                          Số điện thoại <span className="text-cyan-400">*</span>
                        </label>
                        <input
                          id={phoneId}
                          name="phone"
                          type="tel"
                          required
                          value={formData.phone}
                          onChange={handleInputChange}
                          className="w-full bg-slate-900/50 border border-slate-700 text-white rounded-xl px-5 py-4 focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition-all placeholder:text-slate-600"
                          placeholder="Vd: 0987 654 321"
                        />
                      </div>
                      <div className="space-y-3">
                        <label htmlFor={emailId} className="text-sm font-semibold text-slate-300">
                          Email liên hệ <span className="text-cyan-400">*</span>
                        </label>
                        <input
                          id={emailId}
                          name="email"
                          type="email"
                          required
                          value={formData.email}
                          onChange={handleInputChange}
                          className="w-full bg-slate-900/50 border border-slate-700 text-white rounded-xl px-5 py-4 focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition-all placeholder:text-slate-600"
                          placeholder="email@example.com"
                        />
                      </div>
                      <div className="space-y-3">
                        <label
                          htmlFor={positionId}
                          className="text-sm font-semibold text-slate-300"
                        >
                          Vị trí ứng tuyển <span className="text-cyan-400">*</span>
                        </label>
                        <div className="relative">
                          <select
                            id={positionId}
                            name="position"
                            required
                            value={formData.position}
                            onChange={handleInputChange}
                            className="w-full bg-slate-900/50 border border-slate-700 text-white rounded-xl px-5 py-4 appearance-none focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition-all"
                          >
                            <option value="" className="bg-slate-900 text-slate-500">
                              -- Chọn vị trí --
                            </option>
                            {jobPositions.map(job => (
                              <option key={job.id} value={job.title} className="bg-slate-900">
                                {job.title}
                              </option>
                            ))}
                            <option value="Khác" className="bg-slate-900">
                              Vị trí khác
                            </option>
                          </select>
                        </div>
                      </div>
                    </div>

                    <div className="space-y-3 relative z-10">
                      <label htmlFor={cvId} className="text-sm font-semibold text-slate-300">
                        Đính kèm CV <span className="text-cyan-400">*</span>
                      </label>
                      <div className="relative w-full border-2 border-dashed border-slate-700 hover:border-cyan-500/50 bg-slate-900/30 rounded-2xl p-8 transition-colors text-center">
                        <input
                          id={cvId}
                          name="cv"
                          type="file"
                          required
                          onChange={handleFileChange}
                          accept=".pdf,.doc,.docx"
                          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                        />
                        <div className="text-slate-400">
                          <FileText className="w-10 h-10 mx-auto mb-3 text-cyan-500/50" />
                          <p className="mb-1">
                            <span className="text-cyan-400 font-semibold">Bấm để chọn</span> hoặc
                            kéo thả file
                          </p>
                          <p className="text-xs text-slate-500">
                            Hỗ trợ định dạng PDF, DOC, DOCX (Tối đa 5MB)
                          </p>
                          {formData.cv && (
                            <div className="mt-4 inline-flex items-center gap-2 px-4 py-2 bg-cyan-500/10 border border-cyan-500/20 rounded-full text-cyan-300">
                              <CheckCircle className="w-4 h-4" />
                              <span className="text-sm font-medium">{formData.cv.name}</span>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>

                    {/* Error message */}
                    {submitError && (
                      <div className="flex items-start gap-3 bg-red-500/10 border border-red-500/20 rounded-xl px-5 py-4 text-red-400 text-sm">
                        <AlertCircle className="w-5 h-5 flex-shrink-0 mt-0.5" />
                        <span>{submitError}</span>
                      </div>
                    )}

                    <div className="pt-6 border-t border-slate-800 flex flex-col md:flex-row gap-4 relative z-10">
                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="flex-1 flex items-center justify-center gap-2 px-8 py-4 bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white font-bold rounded-xl transition-all shadow-[0_0_20px_rgba(6,182,212,0.3)] hover:shadow-[0_0_30px_rgba(6,182,212,0.5)] disabled:opacity-60 disabled:cursor-not-allowed"
                      >
                        {isSubmitting ? (
                          <>
                            <svg className="w-5 h-5 animate-spin" fill="none" viewBox="0 0 24 24">
                              <circle
                                className="opacity-25"
                                cx="12"
                                cy="12"
                                r="10"
                                stroke="currentColor"
                                strokeWidth="4"
                              />
                              <path
                                className="opacity-75"
                                fill="currentColor"
                                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
                              />
                            </svg>
                            Đang gửi...
                          </>
                        ) : (
                          <>
                            Nộp Hồ Sơ Ngay <Send className="w-5 h-5 ml-2" />
                          </>
                        )}
                      </button>
                      <button
                        type="button"
                        onClick={() => setShowForm(false)}
                        disabled={isSubmitting}
                        className="px-8 py-4 border border-slate-700 bg-slate-800/50 hover:bg-slate-700/80 text-white font-semibold rounded-xl transition-all disabled:opacity-50"
                      >
                        Đóng
                      </button>
                    </div>
                  </div>
                </motion.form>
              )}
            </div>
          </motion.section>
        )}
      </AnimatePresence>
    </main>
  );
}
