'use client';
import { useState, useId } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  AlertCircle,
  ArrowRight,
  Briefcase,
  CalendarClock,
  CalendarDays,
  Check,
  CheckCircle2,
  CheckSquare,
  ChevronDown,
  Clock,
  FileText,
  Leaf,
  MapPin,
  Send,
  TrendingUp,
  UploadCloud,
  Users,
  UserSquare2,
  X,
} from 'lucide-react';
import { Reveal, RevealItem } from '../../components/UI/Reveal';
import IconTile from '../../components/UI/IconTile';
import { cx } from '@/src/utils';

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
    icon: Leaf,
  },
  {
    title: 'Tôn trọng & Cộng tác',
    description:
      'Văn hóa mở, luôn lắng nghe và khuyến khích mỗi cá nhân đóng góp ý tưởng để đội ngũ cùng tiến lên.',
    icon: Users,
  },
  {
    title: 'Cơ hội Thăng tiến',
    description:
      'Sự nghiệp gắn liền với sự phát triển mạnh mẽ của công ty, lộ trình thăng tiến minh bạch, công bằng.',
    icon: TrendingUp,
  },
];

const recruitmentProcess = [
  { step: 1, title: 'Gửi hồ sơ', description: 'Nộp CV qua form trực tuyến hoặc tới văn phòng.', icon: FileText },
  { step: 2, title: 'Phỏng vấn', description: 'Trao đổi chuyên môn và sự phù hợp văn hóa.', icon: UserSquare2 },
  { step: 3, title: 'Đánh giá', description: 'Phản hồi kết quả minh bạch, rõ ràng.', icon: CalendarDays },
  { step: 4, title: 'Nhận việc', description: 'Gia nhập đội ngũ xuất sắc của Bảo Long Scrap.', icon: CheckSquare },
];

const INPUT =
  'w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 font-medium text-foreground transition-all placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-ring/30';

const ease = [0.22, 1, 0.36, 1];

// "Heading:" lines become section labels, "- x" lines become checklist items
function JobDescription({ text }) {
  return (
    <div className="space-y-1 text-sm leading-relaxed text-muted-foreground md:text-base">
      {text.split('\n').map((line, idx) => {
        const trimmed = line.trim();
        if (!trimmed) return null;
        if (trimmed.startsWith('-')) {
          return (
            <p key={idx} className="flex items-start gap-3 py-1">
              <Check className="mt-1 h-4 w-4 flex-shrink-0 text-primary" strokeWidth={2} aria-hidden="true" />
              <span className="text-foreground/85">{trimmed.slice(1).trim()}</span>
            </p>
          );
        }
        if (trimmed.endsWith(':')) {
          return (
            <p key={idx} className="pb-1 pt-5 font-mono text-[11px] uppercase tracking-[0.2em] text-primary first:pt-0">
              {trimmed.slice(0, -1)}
            </p>
          );
        }
        return (
          <p key={idx} className="pt-3 text-foreground/85 first:pt-0">
            {trimmed}
          </p>
        );
      })}
    </div>
  );
}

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

  const filteredJobs =
    selectedCategory === 'all'
      ? jobPositions
      : jobPositions.filter(job => job.category === selectedCategory);
  const countFor = id =>
    id === 'all' ? jobPositions.length : jobPositions.filter(j => j.category === id).length;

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
    if (typeof jobTitle === 'string') {
      setFormData(prev => ({ ...prev, position: jobTitle }));
    }
    setShowForm(true);
    setTimeout(() => {
      document.getElementById('application-form')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 100);
  };

  const toggleJD = id => setExpandedJobId(current => (current === id ? null : id));

  return (
    <div className="min-h-screen overflow-hidden text-foreground">
      {/* Hero */}
      <section className="relative px-4 pb-20 pt-10 sm:px-6 lg:px-8 lg:pb-28 lg:pt-16">
        <div className="grid-overlay pointer-events-none absolute inset-0" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-12">
          <div className="space-y-8 lg:col-span-7">
            <motion.span
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease }}
              className="eyebrow"
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
              </span>
              Cơ Hội Nghề Nghiệp
            </motion.span>

            <h1 className="heading-xl">
              <motion.span
                className="block"
                initial={{ opacity: 0, y: 28, filter: 'blur(8px)' }}
                animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                transition={{ duration: 0.9, ease, delay: 0.1 }}
              >
                Gia Nhập
              </motion.span>{' '}
              <motion.span
                className="text-gradient glow-text block pb-2"
                initial={{ opacity: 0, y: 28, filter: 'blur(8px)' }}
                animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                transition={{ duration: 0.9, ease, delay: 0.25 }}
              >
                Bảo Long Scrap
              </motion.span>
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease, delay: 0.4 }}
              className="lead max-w-xl"
            >
              Chúng tôi tìm kiếm những cá nhân tận tâm, có chung tầm nhìn về một ngành công nghiệp
              tái chế chuyên nghiệp, an toàn và bảo vệ môi trường.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease, delay: 0.55 }}
              className="flex flex-col gap-3 sm:flex-row"
            >
              <a href="#positions" className="btn btn-primary btn-lg group">
                Xem Vị Trí Hiện Tại
                <span className="rounded-full bg-primary-foreground/15 px-2 py-0.5 font-mono text-xs">
                  {jobPositions.length}
                </span>
                <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" strokeWidth={1.75} />
              </a>
              <button type="button" onClick={scrollToForm} className="btn btn-outline btn-lg">
                <UploadCloud className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
                Nộp Hồ Sơ Trực Tiếp
              </button>
            </motion.div>
          </div>

          {/* Live openings panel */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, ease, delay: 0.2 }}
            className="relative lg:col-span-5"
          >
            <div className="absolute -inset-6 -z-10 rounded-[2.5rem] bg-gradient-to-tr from-primary/25 via-transparent to-[hsl(var(--neon-2)/0.2)] blur-2xl" />
            <div className="glass p-6">
              <div className="mb-5 flex items-center justify-between">
                <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-primary">
                  Đang tuyển dụng
                </p>
                <span className="flex items-center gap-1.5 font-mono text-xs text-muted-foreground">
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-primary" /> live
                </span>
              </div>
              <ul className="space-y-3">
                {jobPositions.map((job, i) => (
                  <motion.li
                    key={job.id}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6, ease, delay: 0.5 + i * 0.12 }}
                  >
                    <button
                      type="button"
                      onClick={() => {
                        setExpandedJobId(job.id);
                        document.getElementById('positions')?.scrollIntoView({ behavior: 'smooth' });
                      }}
                      className="group flex w-full items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-4 text-left transition-all hover:border-primary/50 hover:bg-primary/5"
                    >
                      <IconTile icon={Briefcase} size="sm" />
                      <span className="min-w-0 flex-1">
                        <span className="block truncate font-semibold text-foreground group-hover:text-primary">
                          {job.title}
                        </span>
                        <span className="text-xs text-muted-foreground">
                          {job.department} · {job.location}
                        </span>
                      </span>
                      <ArrowRight className="h-4 w-4 text-muted-foreground transition-transform group-hover:translate-x-1 group-hover:text-primary" />
                    </button>
                  </motion.li>
                ))}
              </ul>
              <div className="mt-5 grid grid-cols-2 gap-3 border-t border-white/10 pt-5 text-center">
                <div>
                  <p className="font-jakarta text-3xl font-extrabold text-primary">{jobPositions.length}</p>
                  <p className="text-xs text-muted-foreground">Vị trí đang mở</p>
                </div>
                <div>
                  <p className="font-jakarta text-3xl font-extrabold text-primary">
                    {jobPositions.filter(j => j.urgent).length}
                  </p>
                  <p className="text-xs text-muted-foreground">Tuyển gấp</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Work environment */}
      <section className="section">
        <div className="mx-auto max-w-7xl">
          <Reveal className="mx-auto mb-14 max-w-2xl space-y-4 text-center">
            <span className="eyebrow">Văn hóa</span>
            <h2 className="heading-lg">
              Môi Trường <span className="text-gradient">Làm Việc</span>
            </h2>
            <p className="lead">
              Đề cao tính thực tế, kỷ luật, an toàn và cơ hội thăng tiến minh bạch cho mọi nhân sự.
            </p>
          </Reveal>

          <Reveal stagger className="grid gap-5 md:grid-cols-3">
            {workEnvironment.map(env => (
              <RevealItem key={env.title} className="glass card-hover group p-8">
                <IconTile icon={env.icon} size="lg" className="mb-6" />
                <h3 className="mb-3 font-jakarta text-xl font-bold text-foreground">{env.title}</h3>
                <p className="leading-relaxed text-muted-foreground">{env.description}</p>
              </RevealItem>
            ))}
          </Reveal>
        </div>
      </section>

      {/* Recruitment process */}
      <section className="section">
        <div className="mx-auto max-w-7xl">
          <Reveal className="mx-auto mb-16 max-w-2xl space-y-4 text-center">
            <span className="eyebrow">Quy trình</span>
            <h2 className="heading-lg">
              Quy Trình <span className="text-gradient">Ứng Tuyển</span>
            </h2>
            <p className="lead">Nhanh chóng, rõ ràng và tôn trọng thời gian của ứng viên.</p>
          </Reveal>

          <Reveal stagger as="ol" className="relative grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {/* Neon rail behind the steps */}
            <span
              aria-hidden="true"
              className="absolute left-[12.5%] right-[12.5%] top-8 hidden h-px bg-gradient-to-r from-transparent via-primary/60 to-transparent lg:block"
            />
            {recruitmentProcess.map(proc => (
              <RevealItem as="li" key={proc.step} className="group relative text-center">
                <IconTile icon={proc.icon} size="lg" solid={proc.step === 1} className="relative mx-auto mb-6 bg-background" />
                <p className="mb-1 font-mono text-[11px] uppercase tracking-[0.2em] text-primary">
                  Bước {String(proc.step).padStart(2, '0')}
                </p>
                <h3 className="mb-2 font-jakarta text-lg font-bold text-foreground">{proc.title}</h3>
                <p className="text-sm text-muted-foreground">{proc.description}</p>
              </RevealItem>
            ))}
          </Reveal>
        </div>
      </section>

      {/* Open positions */}
      <section id="positions" className="section scroll-mt-24">
        <div className="mx-auto max-w-4xl">
          <Reveal className="mb-10 space-y-4 text-center">
            <span className="eyebrow">Tuyển dụng</span>
            <h2 className="heading-lg">
              Vị Trí <span className="text-gradient">Đang Mở</span>
            </h2>
          </Reveal>

          <div role="tablist" aria-label="Lọc theo bộ phận" className="mb-10 flex flex-wrap justify-center gap-2">
            {categories.map(cat => {
              const active = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={cx(
                    'relative isolate inline-flex items-center gap-2 rounded-full border px-5 py-2.5 text-sm font-semibold transition-colors duration-300',
                    active
                      ? 'border-transparent text-primary-foreground'
                      : 'border-white/10 bg-white/5 text-muted-foreground hover:border-primary/50 hover:text-foreground'
                  )}
                >
                  {active && (
                    <motion.span
                      layoutId="career-filter"
                      className="absolute inset-0 -z-10 rounded-full bg-primary"
                      style={{ boxShadow: 'var(--glow)' }}
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    />
                  )}
                  {cat.label}
                  <span className={cx('font-mono text-xs', active ? 'opacity-70' : 'opacity-60')}>
                    {countFor(cat.id)}
                  </span>
                </button>
              );
            })}
          </div>

          <motion.div layout className="grid gap-4">
            <AnimatePresence mode="popLayout">
              {filteredJobs.length > 0 ? (
                filteredJobs.map(job => {
                  const open = expandedJobId === job.id;
                  return (
                    <motion.article
                      layout
                      key={job.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.96 }}
                      transition={{ duration: 0.35, ease }}
                      className={cx(
                        'glass group overflow-hidden transition-colors duration-500',
                        open && '!border-primary/50'
                      )}
                    >
                      <div className="flex flex-col gap-6 p-6 md:flex-row md:items-center md:p-8">
                        <div className="min-w-0 flex-1">
                          <div className="mb-4 flex flex-wrap items-center gap-3">
                            <h3 className="font-jakarta text-xl font-bold tracking-tight text-foreground md:text-2xl">
                              {job.title}
                            </h3>
                            {job.urgent && (
                              <span className="inline-flex items-center gap-1.5 rounded-full bg-primary/15 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-widest text-primary">
                                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-primary" />
                                Tuyển Gấp
                              </span>
                            )}
                          </div>
                          <ul className="flex flex-wrap gap-2 text-sm text-muted-foreground">
                            {[
                              [Briefcase, job.department],
                              [MapPin, job.location],
                              [Clock, job.type],
                              [CalendarClock, `Hạn: ${job.deadline}`],
                            ].map(([Icon, label]) => (
                              <li
                                key={label}
                                className="inline-flex items-center gap-1.5 rounded-full border border-white/10 px-3 py-1.5"
                              >
                                <Icon className="h-3.5 w-3.5 text-primary" strokeWidth={1.75} aria-hidden="true" />
                                {label}
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div className="flex flex-col gap-2 sm:flex-row">
                          <button
                            type="button"
                            onClick={() => toggleJD(job.id)}
                            aria-expanded={open}
                            aria-controls={`jd-${job.id}`}
                            className="btn btn-outline"
                          >
                            {open ? 'Thu gọn' : 'Chi Tiết'}
                            <ChevronDown
                              className={cx('h-4 w-4 transition-transform duration-300', open && 'rotate-180')}
                              strokeWidth={1.75}
                            />
                          </button>
                          <button type="button" onClick={() => scrollToForm(job.title)} className="btn btn-primary">
                            Ứng Tuyển
                            <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
                          </button>
                        </div>
                      </div>

                      <AnimatePresence initial={false}>
                        {open && job.description && (
                          <motion.div
                            id={`jd-${job.id}`}
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ duration: 0.4, ease }}
                            className="overflow-hidden"
                          >
                            <div className="mx-6 border-t border-white/10 pb-8 pt-6 md:mx-8">
                              <JobDescription text={job.description} />
                              <button
                                type="button"
                                onClick={() => scrollToForm(job.title)}
                                className="btn btn-primary mt-8 w-full sm:w-auto"
                              >
                                Ứng tuyển vị trí này
                                <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
                              </button>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </motion.article>
                  );
                })
              ) : (
                <motion.div
                  key="empty"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="glass flex flex-col items-center gap-4 px-6 py-16 text-center"
                >
                  <IconTile icon={AlertCircle} size="lg" />
                  <p className="max-w-md text-lg text-muted-foreground">
                    Hiện chưa có vị trí trống ở danh mục này. Vui lòng quay lại sau.
                  </p>
                  <button type="button" onClick={scrollToForm} className="btn btn-outline">
                    Gửi hồ sơ để được liên hệ khi có vị trí
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* Application form */}
      <AnimatePresence>
        {showForm && (
          <motion.section
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.5, ease }}
            id="application-form"
            className="relative scroll-mt-24 overflow-hidden"
          >
            <div className="mx-auto max-w-3xl px-4 pb-24 pt-4 sm:px-6">
              <div className="glass relative overflow-hidden p-6 md:p-10">
                <div className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-primary/25 blur-[90px]" />

                <div className="relative mb-8 flex items-start justify-between gap-4">
                  <div className="space-y-2">
                    <span className="eyebrow">Ứng tuyển</span>
                    <h2 className="font-jakarta text-2xl font-bold tracking-tight text-foreground md:text-3xl">
                      Nộp Hồ Sơ Tự Ứng Tuyển
                    </h2>
                    <p className="text-muted-foreground">
                      Điền đầy đủ thông tin bên dưới và đính kèm CV (PDF/DOC/DOCX).
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setShowForm(false)}
                    disabled={isSubmitting}
                    aria-label="Đóng form ứng tuyển"
                    className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full border border-white/10 text-muted-foreground transition-colors hover:border-primary/60 hover:text-foreground disabled:opacity-50"
                  >
                    <X className="h-5 w-5" strokeWidth={1.75} />
                  </button>
                </div>

                {submitSuccess ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="relative flex flex-col items-center gap-4 rounded-2xl border border-primary/30 bg-primary/10 p-10 text-center"
                    role="status"
                  >
                    <IconTile icon={CheckCircle2} size="lg" solid />
                    <h3 className="font-jakarta text-2xl font-bold text-foreground">Gửi Hồ Sơ Thành Công!</h3>
                    <p className="text-lg text-muted-foreground">
                      Cảm ơn bạn đã ứng tuyển. Khối nhân sự sẽ xem xét và phản hồi trong thời gian
                      sớm nhất.
                    </p>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} className="relative">
                    <div className="grid gap-5 md:grid-cols-2">
                      <div className="space-y-2">
                        <label htmlFor={nameId} className="text-sm font-semibold text-foreground/85">
                          Họ và tên <span className="text-destructive">*</span>
                        </label>
                        <input
                          id={nameId}
                          name="name"
                          type="text"
                          required
                          autoComplete="name"
                          value={formData.name}
                          onChange={handleInputChange}
                          className={INPUT}
                          placeholder="Vd: Nguyễn Văn A"
                        />
                      </div>
                      <div className="space-y-2">
                        <label htmlFor={phoneId} className="text-sm font-semibold text-foreground/85">
                          Số điện thoại <span className="text-destructive">*</span>
                        </label>
                        <input
                          id={phoneId}
                          name="phone"
                          type="tel"
                          required
                          autoComplete="tel"
                          value={formData.phone}
                          onChange={handleInputChange}
                          className={INPUT}
                          placeholder="Vd: 0987 654 321"
                        />
                      </div>
                      <div className="space-y-2">
                        <label htmlFor={emailId} className="text-sm font-semibold text-foreground/85">
                          Email liên hệ <span className="text-destructive">*</span>
                        </label>
                        <input
                          id={emailId}
                          name="email"
                          type="email"
                          required
                          autoComplete="email"
                          value={formData.email}
                          onChange={handleInputChange}
                          className={INPUT}
                          placeholder="email@example.com"
                        />
                      </div>
                      <div className="space-y-2">
                        <label htmlFor={positionId} className="text-sm font-semibold text-foreground/85">
                          Vị trí ứng tuyển <span className="text-destructive">*</span>
                        </label>
                        <select
                          id={positionId}
                          name="position"
                          required
                          value={formData.position}
                          onChange={handleInputChange}
                          className={cx(INPUT, '[&>option]:bg-background')}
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

                    <div className="mt-5 space-y-2">
                      <label htmlFor={cvId} className="text-sm font-semibold text-foreground/85">
                        Đính kèm CV <span className="text-destructive">*</span>
                      </label>
                      <div className="group relative rounded-2xl border-2 border-dashed border-white/15 bg-white/[0.03] p-8 text-center transition-colors focus-within:border-primary hover:border-primary/60">
                        <input
                          id={cvId}
                          name="cv"
                          type="file"
                          required
                          onChange={handleFileChange}
                          accept=".pdf,.doc,.docx"
                          className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
                        />
                        <IconTile icon={UploadCloud} size="lg" className="mx-auto mb-4" />
                        <p className="mb-1 font-medium text-muted-foreground">
                          <span className="font-semibold text-primary">Bấm để chọn</span> hoặc kéo thả
                          file
                        </p>
                        <p className="text-xs text-muted-foreground">Hỗ trợ PDF, DOC, DOCX (Tối đa 5MB)</p>
                        {formData.cv && (
                          <span className="mt-4 inline-flex items-center gap-2 rounded-full border border-primary/40 bg-primary/10 px-4 py-2 text-sm font-semibold text-primary">
                            <CheckCircle2 className="h-4 w-4" strokeWidth={1.75} />
                            {formData.cv.name}
                          </span>
                        )}
                      </div>
                    </div>

                    {submitError && (
                      <div
                        role="alert"
                        className="mt-5 flex items-start gap-3 rounded-xl border border-destructive/40 bg-destructive/10 px-4 py-3 text-sm font-medium text-destructive"
                      >
                        <AlertCircle className="h-5 w-5 flex-shrink-0" strokeWidth={1.75} />
                        <span>{submitError}</span>
                      </div>
                    )}

                    <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="btn btn-primary btn-lg flex-1 disabled:cursor-not-allowed disabled:opacity-60"
                      >
                        {isSubmitting ? 'Đang gửi...' : 'Nộp Hồ Sơ'}
                        {!isSubmitting && <Send className="h-4 w-4" strokeWidth={1.75} />}
                      </button>
                      <button
                        type="button"
                        onClick={() => setShowForm(false)}
                        disabled={isSubmitting}
                        className="btn btn-outline btn-lg disabled:opacity-50"
                      >
                        Đóng
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </motion.section>
        )}
      </AnimatePresence>
    </div>
  );
}
