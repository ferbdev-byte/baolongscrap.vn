'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  ArrowDownRight,
  Minus,
  TrendingUp,
  Phone,
  Clock,
  Loader2,
  CheckCircle2,
} from 'lucide-react';

export default function ScrapMarketBait() {
  const [trends, setTrends] = useState([]);
  const [loading, setLoading] = useState(true);
  const [submitLoading, setSubmitLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  // Form state
  const [formData, setFormData] = useState({
    material: '',
    weight: '',
    phone: '',
  });

  useEffect(() => {
    fetchTrends();
  }, []);

  const fetchTrends = async () => {
    try {
      const res = await fetch('/api/prices');
      if (res.ok) {
        const data = await res.json();
        setTrends(data);
      }
    } catch (error) {
      console.error('Error fetching trends:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async e => {
    e.preventDefault();
    if (!formData.phone || !formData.material) {
      alert('Vui lòng nhập số điện thoại và loại phế liệu.');
      return;
    }

    setSubmitLoading(true);
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: 'Khách Yêu Cầu Báo Giá VIP',
          email: 'no-email@vip.com', // Dummy email for contact form validation
          phone: formData.phone,
          service: 'Yêu cầu báo giá VIP',
          message: `Loại phế liệu: ${formData.material}. Số lượng ước tính: ${formData.weight || 'Không rõ'}`,
        }),
      });

      if (res.ok) {
        setSubmitted(true);
        setFormData({ material: '', weight: '', phone: '' });
        setTimeout(() => setSubmitted(false), 10000); // Reset sau 10s
      } else {
        alert('Có lỗi xảy ra, vui lòng thử lại!');
      }
    } catch (error) {
      console.error('Submit error:', error);
    } finally {
      setSubmitLoading(false);
    }
  };

  const renderTrendIcon = trend => {
    switch (trend) {
      case 'up':
        return (
          <span className="flex items-center text-primary bg-primary-soft px-3 py-1 rounded-full text-sm font-bold">
            <ArrowUpRight className="w-4 h-4 mr-1" /> Tăng mạnh
          </span>
        );
      case 'down':
        return (
          <span className="flex items-center text-red-600 bg-red-100 px-3 py-1 rounded-full text-sm font-bold">
            <ArrowDownRight className="w-4 h-4 mr-1" /> Giảm nhẹ
          </span>
        );
      default:
        return (
          <span className="flex items-center text-muted-foreground bg-muted px-3 py-1 rounded-full text-sm font-bold">
            <Minus className="w-4 h-4 mr-1" /> Ổn định
          </span>
        );
    }
  };

  return (
    <section className="py-20 bg-muted/40 backdrop-blur-sm relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary-soft rounded-full blur-[100px] opacity-50 -translate-y-1/2 translate-x-1/2"></div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-soft border border-primary/30 text-primary font-bold text-sm mb-6"
          >
            <TrendingUp className="w-4 h-4" /> Báo Giá Cập Nhật Real-time
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl md:text-5xl font-black text-foreground mb-6"
          >
            Thị Trường Phế Liệu Hôm Nay
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-lg text-muted-foreground"
          >
            Giá phế liệu luôn thay đổi từng giờ theo thị trường. Xem nhanh xu hướng và nhận báo giá
            VIP nội bộ cao nhất dành cho số lượng lớn.
          </motion.p>
        </div>

        <div className="grid lg:grid-cols-5 gap-8 items-start">
          {/* Cột Trái: Bảng Xu Hướng (chiếm 3 phần) */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-3 bg-card rounded-3xl border border-border shadow-xl shadow-slate-200/50 overflow-hidden"
          >
            <div className="bg-slate-900 p-6 text-white flex justify-between items-center">
              <div>
                <h3 className="text-xl font-bold">Xu Hướng Giá Thu Mua</h3>
                <p className="text-muted-foreground text-sm mt-1">
                  Cập nhật: {new Date().toLocaleDateString('vi-VN')}{' '}
                  {new Date().toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' })}
                </p>
              </div>
              <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center">
                <TrendingUp className="w-6 h-6 text-eco-400" />
              </div>
            </div>

            <div className="p-0">
              {loading ? (
                <div className="p-10 flex justify-center text-muted-foreground">
                  <Loader2 className="w-8 h-8 animate-spin" />
                </div>
              ) : trends.length === 0 ? (
                <div className="p-10 text-center text-muted-foreground">
                  Chưa có dữ liệu thị trường hôm nay.
                </div>
              ) : (
                <div className="divide-y divide-border max-h-[400px] overflow-y-auto">
                  {trends.map(item => (
                    <div
                      key={item.id}
                      className="p-4 hover:bg-muted/60 transition-colors flex items-center justify-between"
                    >
                      <div className="flex items-center gap-4">
                        <div className="w-10 h-10 rounded-full bg-muted flex items-center justify-center font-bold text-muted-foreground text-sm">
                          {item.category.substring(0, 1)}
                        </div>
                        <div>
                          <p className="font-bold text-foreground">{item.material}</p>
                          <p className="text-xs text-muted-foreground">{item.category}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-4">{renderTrendIcon(item.trend)}</div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </motion.div>

          {/* Cột Phải: Form Mồi Chài (chiếm 2 phần) */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-2 bg-gradient-to-br from-eco-600 to-eco-800 rounded-3xl p-8 text-white shadow-2xl relative overflow-hidden"
          >
            {/* Overlay Pattern */}
            <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-white via-transparent to-transparent bg-[length:20px_20px]"></div>

            <div className="relative z-10">
              <h3 className="text-2xl font-black mb-2">Nhận Báo Giá VIP Nội Bộ</h3>
              <p className="text-eco-100 text-sm mb-6">
                Giá đang biến động mạnh. Nhập thông tin để nhận báo giá <b>cao nhất</b> thị trường
                ngay lúc này!
              </p>

              {submitted ? (
                <div className="bg-white/10 border border-white/20 rounded-2xl p-6 text-center backdrop-blur-md">
                  <CheckCircle2 className="w-12 h-12 text-green-400 mx-auto mb-4" />
                  <h4 className="text-lg font-bold mb-2">Đã Gửi Yêu Cầu!</h4>
                  <p className="text-eco-100 text-sm">
                    Chuyên viên của Bảo Long đang kiểm tra bảng giá nội bộ và sẽ gọi lại cho bạn
                    trong ít phút nữa.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label className="block text-xs font-bold text-eco-200 mb-1 uppercase tracking-wider">
                      Loại phế liệu bạn có
                    </label>
                    <input
                      type="text"
                      placeholder="VD: Đồng cáp, Sắt vụn..."
                      className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-white/50 transition-all"
                      value={formData.material}
                      onChange={e => setFormData({ ...formData, material: e.target.value })}
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-eco-200 mb-1 uppercase tracking-wider">
                      Khối lượng ước tính
                    </label>
                    <input
                      type="text"
                      placeholder="VD: 500kg, 2 tấn..."
                      className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-white/50 transition-all"
                      value={formData.weight}
                      onChange={e => setFormData({ ...formData, weight: e.target.value })}
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-eco-200 mb-1 uppercase tracking-wider">
                      Số điện thoại <span className="text-red-400">*</span>
                    </label>
                    <input
                      type="tel"
                      placeholder="Nhập SĐT để nhận giá..."
                      className="w-full bg-card border-2 border-transparent rounded-xl px-4 py-3 text-foreground font-bold placeholder-slate-400 focus:outline-none focus:border-eco-400 transition-all"
                      value={formData.phone}
                      onChange={e => setFormData({ ...formData, phone: e.target.value })}
                      required
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={submitLoading}
                    className="w-full bg-yellow-400 hover:bg-yellow-300 text-foreground font-black rounded-xl px-4 py-4 mt-2 transition-all shadow-lg hover:shadow-xl hover:-translate-y-1 flex items-center justify-center gap-2"
                  >
                    {submitLoading ? (
                      <Loader2 className="w-5 h-5 animate-spin" />
                    ) : (
                      <>
                        <Phone className="w-5 h-5" />
                        GỌI CHO TÔI BÁO GIÁ NGAY!
                      </>
                    )}
                  </button>
                  <p className="text-center text-xs text-eco-200 mt-4 flex items-center justify-center gap-1">
                    <Clock className="w-3 h-3" /> Cam kết phản hồi trong 3 phút
                  </p>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
