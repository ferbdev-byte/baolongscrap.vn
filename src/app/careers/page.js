'use client';
import { useState, useId, useEffect } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import TypingEffect from '../../components/Shared/TypingEffect';
import {
  Briefcase,
  MapPin,
  Clock,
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
    location: 'An Giang',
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
    location: 'An Giang',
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
    icon: <Leaf className="w-8 h-8 text-primary" />,
  },
  {
    title: 'Tôn trọng & Cộng tác',
    description:
      'Văn hóa mở, luôn lắng nghe và khuyến khích mỗi cá nhân đóng góp ý tưởng để đội ngũ cùng tiến lên.',
    icon: <Users className="w-8 h-8 text-primary" />,
  },
  {
    title: 'Cơ hội Thăng tiến',
    description:
      'Sự nghiệp gắn liền với sự phát triển mạnh mẽ của công ty, lộ trình thăng tiến minh bạch, công bằng.',
    icon: <TrendingUp className="w-8 h-8 text-cta" />,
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
      const fd = new FormData();
      fd.append('name', formData.name);
      fd.append('email', formData.email);
      fd.append('phone', formData.phone);
      fd.append('position', formData.position);
      if (formData.cv) {
        fd.append('cv', formData.cv);
      }

      const res = await fetch('/api/careers', {
        method: 'POST',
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
    <main className="min-h-screen text-foreground overflow-hidden font-sans">
      {/* Hero Section */}
      <section className="relative pt-32 lg:pt-40 pb-16 lg:pb-24 px-6 lg:px-8 max-w-7xl mx-auto z-10">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-16">
          <div className="flex-1 space-y-8 text-center lg:text-left">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-soft border border-primary/30 text-primary font-bold text-sm mb-2"
            >
              <span className="w-2 h-2 rounded-full bg-primary animate-pulse"></span>
              Cơ Hội Nghề Nghiệp
            </motion.div>

            <h1 className="text-5xl md:text-6xl lg:text-[70px] font-black tracking-tight leading-[1.1] text-foreground">
              <TypingEffect text="Gia Nhập" speed={50} className="block" showCursor={false} />
              <TypingEffect
                text="Bảo Long Scrap"
                speed={50}
                className="block mt-2 text-primary"
                showCursor={true}
              />
            </h1>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="text-lg text-muted-foreground font-medium leading-relaxed max-w-2xl mx-auto lg:mx-0"
            >
              Chúng tôi tìm kiếm những cá nhân tận tâm, có chung tầm nhìn về một ngành công nghiệp
              tái chế chuyên nghiệp, an toàn và bảo vệ môi trường.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start pt-4"
            >
              <a
                href="#positions"
                className="group relative overflow-hidden flex items-center justify-center gap-2 px-8 py-4 bg-primary hover:bg-primary-hover text-white font-bold rounded-xl shadow-lg hover:shadow-xl transition-all duration-300"
              >
                <span className="relative z-10 flex items-center gap-2">
                  Xem Vị Trí Hiện Tại
                  <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </span>
              </a>
              <button
                onClick={scrollToForm}
                className="px-8 py-4 bg-card hover:bg-muted/60 border-2 border-border hover:border-border text-foreground/80 font-bold rounded-xl transition-all duration-300 shadow-sm"
              >
                Nộp Hồ Sơ Trực Tiếp
              </button>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex-1 relative hidden lg:flex justify-center items-center"
          >
            {/* Clean illustration replacement */}
            <div className="w-[450px] h-[450px] relative flex items-center justify-center bg-card rounded-[3rem] shadow-xl border border-border overflow-hidden">
              <div className="absolute inset-0 bg-primary-soft/50"></div>
              <Leaf className="w-48 h-48 text-primary relative z-10" strokeWidth={1.5} />
              <div className="absolute top-12 left-12 w-24 h-24 bg-primary-soft rounded-full mix-blend-multiply opacity-70 blur-2xl"></div>
              <div className="absolute bottom-12 right-12 w-32 h-32 bg-orange-100 rounded-full mix-blend-multiply opacity-70 blur-2xl"></div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Values / Work Environment */}
      <section className="relative py-20 bg-card/70 backdrop-blur-sm border-y border-border z-10">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-black text-foreground mb-4 tracking-tight">
              Môi Trường Làm Việc
            </h2>
            <p className="text-muted-foreground font-medium text-lg max-w-2xl mx-auto">
              Đề cao tính thực tế, kỷ luật, an toàn và cơ hội thăng tiến minh bạch cho mọi nhân sự.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {workEnvironment.map((env, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="bg-muted/60 border border-border p-8 rounded-2xl hover:shadow-lg hover:border-primary/30 transition-all duration-300"
              >
                <div className="w-16 h-16 rounded-xl bg-card border border-border flex items-center justify-center shadow-sm mb-6">
                  {env.icon}
                </div>
                <h3 className="text-xl font-bold text-foreground mb-3">{env.title}</h3>
                <p className="text-muted-foreground font-medium leading-relaxed">{env.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Recruitment Timeline */}
      <section className="relative py-20 bg-muted/40 backdrop-blur-sm z-10">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-black text-foreground mb-4 tracking-tight">
              Quy Trình Ứng Tuyển
            </h2>
            <p className="text-muted-foreground font-medium text-lg max-w-2xl mx-auto">
              Nhanh chóng, rõ ràng và tôn trọng thời gian của ứng viên.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-12 relative z-10">
            {recruitmentProcess.map((proc, idx) => (
              <div key={idx} className="flex flex-col items-center text-center group">
                <div className="w-16 h-16 rounded-2xl bg-card border border-border group-hover:border-primary group-hover:bg-primary-soft flex items-center justify-center text-muted-foreground group-hover:text-primary shadow-sm transition-all duration-300 mb-6">
                  {proc.icon}
                </div>
                <h4 className="text-lg font-bold text-foreground mb-2">
                  Bước {proc.step}: {proc.title}
                </h4>
                <p className="text-muted-foreground text-sm font-medium">{proc.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Job Openings */}
      <section id="positions" className="relative py-20 bg-card/70 backdrop-blur-sm border-t border-border z-10">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-black text-foreground mb-4 tracking-tight">
              Vị Trí Đang Mở
            </h2>
          </div>

          <div className="flex flex-wrap gap-3 justify-center mb-12">
            {categories.map(cat => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-6 py-2.5 rounded-full font-bold transition-all duration-300 text-sm ${ selectedCategory === cat.id ? 'bg-eco-600 text-white shadow-md' : 'bg-slate-100 text-muted-foreground hover:bg-slate-200' }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          <motion.div layout className="grid gap-6 max-w-4xl mx-auto">
            <AnimatePresence>
              {filteredJobs.length > 0 ? (
                filteredJobs.map(job => (
                  <motion.div
                    layout
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.2 }}
                    key={job.id}
                    className="group bg-card border border-border p-6 md:p-8 rounded-2xl hover:border-primary hover:shadow-lg transition-all duration-300 flex flex-col gap-6 cursor-pointer"
                    onClick={() => toggleJD(job.id)}
                  >
                    <div className="flex flex-col md:flex-row justify-between gap-6">
                      <div className="flex-1">
                        <div className="flex flex-wrap items-center gap-3 mb-4">
                          <h3 className="text-2xl font-black text-foreground group-hover:text-primary transition-colors tracking-tight">
                            {job.title}
                          </h3>
                          {job.urgent && (
                            <span className="px-3 py-1 bg-orange-100 text-orange-700 text-xs font-bold rounded-full uppercase tracking-wider">
                              Tuyển Gấp
                            </span>
                          )}
                        </div>

                        <div className="flex flex-wrap gap-4 text-sm text-muted-foreground font-medium">
                          <div className="flex items-center gap-1.5 bg-muted/60 px-3 py-1.5 rounded-md border border-border">
                            <Briefcase className="w-4 h-4 text-muted-foreground" />
                            <span>{job.department}</span>
                          </div>
                          <div className="flex items-center gap-1.5 bg-muted/60 px-3 py-1.5 rounded-md border border-border">
                            <MapPin className="w-4 h-4 text-muted-foreground" />
                            <span>{job.location}</span>
                          </div>
                          <div className="flex items-center gap-1.5 bg-muted/60 px-3 py-1.5 rounded-md border border-border">
                            <Clock className="w-4 h-4 text-muted-foreground" />
                            <span>{job.type}</span>
                          </div>
                        </div>
                      </div>

                      <div
                        className="flex flex-col sm:flex-row items-center gap-3 mt-4 md:mt-0"
                        onClick={e => e.stopPropagation()}
                      >
                        <button
                          onClick={() => toggleJD(job.id)}
                          className="w-full sm:w-auto px-6 py-2.5 bg-muted text-foreground/80 font-bold rounded-xl hover:bg-muted transition-colors duration-300"
                        >
                          {expandedJobId === job.id ? 'Thu gọn' : 'Chi Tiết'}
                        </button>
                        <button
                          onClick={() => scrollToForm(job.title)}
                          className="w-full sm:w-auto px-6 py-2.5 bg-primary hover:bg-primary-hover text-white font-bold rounded-xl shadow-md transition-all duration-300 flex items-center justify-center gap-2"
                        >
                          Ứng Tuyển <ChevronRight className="w-4 h-4" />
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
                          className="border-t border-border pt-6 mt-2 overflow-hidden"
                        >
                          <div
                            className="text-sm md:text-base text-muted-foreground font-medium leading-relaxed cursor-text"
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
                                      : 'font-bold mt-5 mb-3 text-foreground'
                                  }
                                >
                                  {isBullet && (
                                    <span className="text-primary mt-1.5 text-xl leading-none">
                                      •
                                    </span>
                                  )}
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
                  className="py-16 text-center bg-muted/60 rounded-2xl border border-border"
                >
                  <AlertCircle className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                  <p className="text-muted-foreground font-medium text-lg">
                    Hiện chưa có vị trí trống ở danh mục này. Vui lòng quay lại sau.
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* Application Form Drawer */}
      <AnimatePresence>
        {showForm && (
          <motion.section
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            id="application-form"
            className="relative py-20 bg-muted/60 border-t border-border overflow-hidden z-20"
          >
            <div className="max-w-3xl mx-auto px-6 lg:px-8">
              <div className="text-center mb-10">
                <h2 className="text-3xl md:text-4xl font-black text-foreground mb-4 tracking-tight">
                  Nộp Hồ Sơ Tự Ứng Tuyển
                </h2>
                <p className="text-muted-foreground font-medium">
                  Điền đầy đủ thông tin bên dưới và đính kèm CV (PDF/DOC/DOCX).
                </p>
              </div>

              {submitSuccess ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="bg-primary-soft border border-primary/30 rounded-2xl p-10 text-center shadow-sm"
                >
                  <CheckCircle className="w-16 h-16 text-primary mx-auto mb-4" />
                  <h3 className="text-2xl font-black text-foreground mb-3">Gửi Hồ Sơ Thành Công!</h3>
                  <p className="text-muted-foreground font-medium text-lg">
                    Cảm ơn bạn đã ứng tuyển. Khối nhân sự sẽ xem xét và phản hồi trong thời gian sớm
                    nhất.
                  </p>
                </motion.div>
              ) : (
                <motion.form
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  onSubmit={handleSubmit}
                  className="bg-card p-8 md:p-10 rounded-3xl border border-border shadow-xl shadow-slate-200/50"
                >
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label htmlFor={nameId} className="text-sm font-bold text-foreground/80">
                        Họ và tên <span className="text-red-500">*</span>
                      </label>
                      <input
                        id={nameId}
                        name="name"
                        type="text"
                        required
                        value={formData.name}
                        onChange={handleInputChange}
                        className="w-full bg-muted/60 border border-border text-foreground font-medium rounded-xl px-4 py-3 focus:outline-none focus:border-primary focus:ring-1 focus:ring-ring transition-all placeholder:text-muted-foreground"
                        placeholder="Vd: Nguyễn Văn A"
                      />
                    </div>
                    <div className="space-y-2">
                      <label htmlFor={phoneId} className="text-sm font-bold text-foreground/80">
                        Số điện thoại <span className="text-red-500">*</span>
                      </label>
                      <input
                        id={phoneId}
                        name="phone"
                        type="tel"
                        required
                        value={formData.phone}
                        onChange={handleInputChange}
                        className="w-full bg-muted/60 border border-border text-foreground font-medium rounded-xl px-4 py-3 focus:outline-none focus:border-primary focus:ring-1 focus:ring-ring transition-all placeholder:text-muted-foreground"
                        placeholder="Vd: 0987 654 321"
                      />
                    </div>
                    <div className="space-y-2">
                      <label htmlFor={emailId} className="text-sm font-bold text-foreground/80">
                        Email liên hệ <span className="text-red-500">*</span>
                      </label>
                      <input
                        id={emailId}
                        name="email"
                        type="email"
                        required
                        value={formData.email}
                        onChange={handleInputChange}
                        className="w-full bg-muted/60 border border-border text-foreground font-medium rounded-xl px-4 py-3 focus:outline-none focus:border-primary focus:ring-1 focus:ring-ring transition-all placeholder:text-muted-foreground"
                        placeholder="email@example.com"
                      />
                    </div>
                    <div className="space-y-2">
                      <label htmlFor={positionId} className="text-sm font-bold text-foreground/80">
                        Vị trí ứng tuyển <span className="text-red-500">*</span>
                      </label>
                      <select
                        id={positionId}
                        name="position"
                        required
                        value={formData.position}
                        onChange={handleInputChange}
                        className="w-full bg-muted/60 border border-border text-foreground font-medium rounded-xl px-4 py-3 focus:outline-none focus:border-primary focus:ring-1 focus:ring-ring transition-all"
                      >
                        <option value="">-- Chọn vị trí --</option>
                        {jobPositions.map(job => (
                          <option key={job.id} value={job.title}>
                            {job.title}
                          </option>
                        ))}
                        <option value="Khác">Vị trí khác</option>
                      </select>
                    </div>
                  </div>

                  <div className="space-y-2 mt-6">
                    <label htmlFor={cvId} className="text-sm font-bold text-foreground/80">
                      Đính kèm CV <span className="text-red-500">*</span>
                    </label>
                    <div className="relative w-full border-2 border-dashed border-border hover:border-primary bg-muted/60 rounded-xl p-8 transition-colors text-center">
                      <input
                        id={cvId}
                        name="cv"
                        type="file"
                        required
                        onChange={handleFileChange}
                        accept=".pdf,.doc,.docx"
                        className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                      />
                      <div className="text-muted-foreground">
                        <FileText className="w-10 h-10 mx-auto mb-3 text-slate-300" />
                        <p className="mb-1 font-medium">
                          <span className="text-primary font-bold">Bấm để chọn</span> hoặc kéo thả
                          file
                        </p>
                        <p className="text-xs text-muted-foreground">Hỗ trợ PDF, DOC, DOCX (Tối đa 5MB)</p>
                        {formData.cv && (
                          <div className="mt-4 inline-flex items-center gap-2 px-4 py-2 bg-primary-soft border border-primary/30 rounded-full text-primary">
                            <CheckCircle className="w-4 h-4" />
                            <span className="text-sm font-bold">{formData.cv.name}</span>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>

                  {submitError && (
                    <div className="mt-6 flex items-start gap-3 bg-red-50 border border-red-200 rounded-xl px-4 py-3 text-red-600 text-sm font-medium">
                      <AlertCircle className="w-5 h-5 flex-shrink-0" />
                      <span>{submitError}</span>
                    </div>
                  )}

                  <div className="mt-8 flex flex-col sm:flex-row gap-4">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="flex-1 flex items-center justify-center gap-2 px-8 py-3.5 bg-primary hover:bg-primary-hover text-white font-bold rounded-xl transition-all shadow-md disabled:opacity-60 disabled:cursor-not-allowed"
                    >
                      {isSubmitting ? 'Đang gửi...' : 'Nộp Hồ Sơ'}
                      {!isSubmitting && <Send className="w-4 h-4 ml-1" />}
                    </button>
                    <button
                      type="button"
                      onClick={() => setShowForm(false)}
                      disabled={isSubmitting}
                      className="px-8 py-3.5 bg-muted hover:bg-muted text-foreground/80 font-bold rounded-xl transition-all disabled:opacity-50"
                    >
                      Đóng
                    </button>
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
