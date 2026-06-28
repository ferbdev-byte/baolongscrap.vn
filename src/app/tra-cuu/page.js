'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Search,
  CheckCircle2,
  Clock,
  FileCheck,
  PlayCircle,
  ShieldCheck,
  Download,
  Package,
  Truck,
  Trash2,
  ArrowRight,
} from 'lucide-react';
import Link from 'next/link';
import Head from 'next/head';
import { supabase } from '@/src/lib/supabase';

export default function TrackingPage() {
  const [code, setCode] = useState('');
  const [trackingData, setTrackingData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [hasSearched, setHasSearched] = useState(false);

  const performSearch = async searchCode => {
    if (!searchCode || !searchCode.trim()) return;

    setLoading(true);
    setError(null);
    setHasSearched(true);

    // Update URL to make it shareable and keep state on F5
    window.history.replaceState({}, '', `?code=${encodeURIComponent(searchCode.trim())}`);

    try {
      const res = await fetch(`/api/tracking?code=${encodeURIComponent(searchCode.trim())}`);
      if (res.ok) {
        const data = await res.json();
        setTrackingData(data);
      } else {
        const err = await res.json();
        setError(err.error || 'Không tìm thấy mã tra cứu');
        setTrackingData(null);
      }
    } catch (err) {
      setError('Lỗi kết nối. Vui lòng thử lại sau.');
      setTrackingData(null);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = e => {
    e.preventDefault();
    performSearch(code);
  };

  // Auto-search on page load if ?code= is present in URL
  useEffect(() => {
    const searchParams = new URLSearchParams(window.location.search);
    const codeParam = searchParams.get('code');
    if (codeParam) {
      setCode(codeParam);
      performSearch(codeParam);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Supabase Realtime Subscription
  useEffect(() => {
    if (!trackingData?.tracking_code) return;

    const channel = supabase
      .channel(`customer_tracking_${trackingData.tracking_code}`)
      .on(
        'postgres_changes',
        {
          event: 'UPDATE',
          schema: 'public',
          table: 'destruction_tracking',
          filter: `tracking_code=eq.${trackingData.tracking_code}`,
        },
        () => {
          // Khi Admin update, tự động fetch lại data mới nhất mà không cần F5
          performSearch(trackingData.tracking_code);
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [trackingData?.tracking_code]);

  // Timeline steps
  const steps = [
    {
      id: 'received',
      title: 'Tiếp nhận Yêu cầu',
      icon: Package,
      description: 'Đã nhận yêu cầu và xếp lịch thu gom.',
    },
    {
      id: 'processing',
      title: 'Đang Xử lý & Phân loại',
      icon: Truck,
      description: 'Đang tiến hành phân loại và chuẩn bị tiêu hủy.',
    },
    {
      id: 'destroyed',
      title: 'Đã Tiêu hủy',
      icon: Trash2,
      description: 'Tài liệu/chất thải đã được xử lý hoàn toàn.',
    },
    {
      id: 'completed',
      title: 'Hoàn tất & Cấp GCN',
      icon: ShieldCheck,
      description: 'Đã hoàn tất hồ sơ pháp lý.',
    },
  ];

  const getStepIndex = status => {
    return steps.findIndex(s => s.id === status);
  };

  const getEmbedUrl = url => {
    if (!url) return null;
    // Xử lý link youtube
    if (url.includes('youtube.com/watch?v=')) {
      return url.replace('watch?v=', 'embed/');
    }
    if (url.includes('youtu.be/')) {
      return url.replace('youtu.be/', 'youtube.com/embed/');
    }
    return null;
  };

  return (
    <>
      <Head>
        <title>Tra cứu Tiến độ Tiêu hủy - Bảo Long Scrap</title>
      </Head>
      <div className="min-h-screen bg-slate-50 font-jakarta pb-20">
        {/* Header Hero */}
        <div className="bg-white border-b border-slate-200 py-16 lg:py-24 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-green-50 rounded-full blur-[100px] opacity-60 translate-x-1/2 -translate-y-1/2" />
          <div className="container mx-auto px-4 max-w-4xl relative z-10 text-center">
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-50 border border-blue-200 text-blue-700 font-bold text-sm mb-6"
            >
              <ShieldCheck className="w-4 h-4" /> B2B Portal Dành cho Doanh Nghiệp
            </motion.div>
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-4xl md:text-5xl font-black text-slate-900 tracking-tight mb-6"
            >
              Cổng Tra Cứu Tiến Độ Tiêu Hủy
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-lg text-slate-600 max-w-2xl mx-auto mb-10"
            >
              Nhập Mã Tracking của bạn để theo dõi trực tiếp quy trình xử lý, xem video tiêu hủy bảo
              mật và tải Giấy chứng nhận pháp lý.
            </motion.p>

            <motion.form
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              onSubmit={handleSearch}
              className="max-w-xl mx-auto relative group"
            >
              <div className="absolute inset-y-0 left-5 flex items-center pointer-events-none">
                <Search
                  className={`w-6 h-6 transition-colors duration-300 ${code ? 'text-eco-600' : 'text-slate-400'}`}
                />
              </div>
              <input
                type="text"
                value={code}
                onChange={e => setCode(e.target.value.toUpperCase())}
                placeholder="Ví dụ: BL-8A2F9"
                className="w-full pl-14 pr-32 py-5 bg-white border-2 border-slate-200 hover:border-slate-300 focus:border-eco-500 rounded-2xl text-lg font-bold text-slate-900 placeholder-slate-400 outline-none transition-all duration-300 shadow-sm focus:shadow-md uppercase"
                required
              />
              <button
                type="submit"
                disabled={loading}
                className="absolute inset-y-2 right-2 px-6 bg-eco-600 hover:bg-eco-700 text-white font-bold rounded-xl transition-colors duration-300 flex items-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed shadow-sm"
              >
                {loading ? <Clock className="w-5 h-5 animate-spin" /> : 'Tra Cứu'}
              </button>
            </motion.form>
          </div>
        </div>

        {/* Results Area */}
        <div className="container mx-auto px-4 max-w-4xl mt-12">
          <AnimatePresence mode="wait">
            {error && hasSearched && (
              <motion.div
                key="error"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="bg-red-50 border border-red-200 rounded-2xl p-8 text-center"
              >
                <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Search className="w-8 h-8 text-red-500" />
                </div>
                <h3 className="text-xl font-bold text-red-700 mb-2">Không tìm thấy mã tra cứu</h3>
                <p className="text-red-600">{error}</p>
                <p className="text-slate-500 mt-4 text-sm">
                  Vui lòng kiểm tra lại mã Tracking Code (được gửi qua Email/Zalo) hoặc liên hệ
                  Hotline để được hỗ trợ.
                </p>
              </motion.div>
            )}

            {trackingData && (
              <motion.div
                key="result"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="bg-white rounded-3xl shadow-xl border border-slate-200 overflow-hidden"
              >
                {/* Header Info */}
                <div className="bg-slate-900 p-8 text-white">
                  <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
                    <div>
                      <p className="text-slate-400 text-sm font-medium uppercase tracking-wider mb-1">
                        Doanh nghiệp / Đối tác
                      </p>
                      <h2 className="text-2xl font-bold text-white mb-4">
                        {trackingData.client_name}
                      </h2>
                      <div className="flex flex-wrap items-center gap-3">
                        <span className="px-3 py-1 bg-white/10 rounded-lg text-sm font-medium border border-white/20">
                          {trackingData.service_type}
                        </span>
                        <span className="px-3 py-1 bg-white/10 rounded-lg text-sm font-medium border border-white/20 font-mono">
                          Mã: {trackingData.tracking_code}
                        </span>
                      </div>
                    </div>
                    <div className="text-left md:text-right">
                      <p className="text-slate-400 text-sm font-medium mb-1">Ngày tiếp nhận</p>
                      <p className="font-bold">
                        {new Date(trackingData.created_at).toLocaleDateString('vi-VN')}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="p-8">
                  <h3 className="text-xl font-bold text-slate-900 mb-8">Tiến độ Xử lý</h3>

                  {/* Timeline */}
                  <div className="relative">
                    {/* Đường kẻ ngang (Desktop) */}
                    <div className="hidden md:block absolute top-6 left-0 right-0 h-1 bg-slate-100 rounded-full" />

                    {/* Thanh progress ngang */}
                    <div
                      className="hidden md:block absolute top-6 left-0 h-1 bg-eco-500 rounded-full transition-all duration-1000 ease-out"
                      style={{
                        width: `${(Math.max(0, getStepIndex(trackingData.status)) / (steps.length - 1)) * 100}%`,
                      }}
                    />

                    {/* Đường kẻ dọc (Mobile) */}
                    <div className="block md:hidden absolute top-0 bottom-0 left-6 w-1 bg-slate-100 rounded-full" />

                    {/* Thanh progress dọc (Mobile) */}
                    <div
                      className="block md:hidden absolute top-0 left-6 w-1 bg-eco-500 rounded-full transition-all duration-1000 ease-out"
                      style={{
                        height: `${(Math.max(0, getStepIndex(trackingData.status)) / (steps.length - 1)) * 100}%`,
                      }}
                    />

                    <div className="flex flex-col md:flex-row justify-between relative z-10 gap-8 md:gap-0">
                      {steps.map((step, index) => {
                        const currentIndex = getStepIndex(trackingData.status);
                        const isCompleted = index <= currentIndex;
                        const isCurrent = index === currentIndex;
                        const Icon = step.icon;

                        return (
                          <div
                            key={step.id}
                            className="flex md:flex-col items-center md:items-center gap-4 md:gap-0 relative flex-1"
                          >
                            <div
                              className={`w-12 h-12 rounded-full flex items-center justify-center border-4 border-white shadow-sm transition-all duration-500 relative z-20 shrink-0
                                ${isCompleted ? 'bg-eco-500 text-white shadow-eco-500/30' : 'bg-slate-100 text-slate-400'}
                                ${isCurrent ? 'ring-4 ring-eco-100 scale-110' : ''}
                              `}
                            >
                              <Icon className="w-5 h-5" />
                            </div>
                            <div className="md:mt-4 md:text-center">
                              <h4
                                className={`font-bold text-base md:text-sm lg:text-base ${isCompleted ? 'text-slate-900' : 'text-slate-400'}`}
                              >
                                {step.title}
                              </h4>
                              <p
                                className={`text-sm mt-1 hidden md:block ${isCompleted ? 'text-slate-600' : 'text-slate-400'}`}
                              >
                                {step.description}
                              </p>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Actions & Media */}
                  <div className="mt-12 pt-8 border-t border-slate-100 grid md:grid-cols-2 gap-6">
                    {/* Video Section */}
                    <div className="bg-slate-50 p-6 rounded-2xl border border-slate-200">
                      <div className="flex items-center gap-3 mb-4">
                        <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center text-blue-600">
                          <PlayCircle className="w-5 h-5" />
                        </div>
                        <div>
                          <h4 className="font-bold text-slate-900">Video Tiêu hủy</h4>
                          <p className="text-sm text-slate-500">Minh chứng bằng hình ảnh</p>
                        </div>
                      </div>

                      {trackingData.video_url ? (
                        getEmbedUrl(trackingData.video_url) ? (
                          <div className="aspect-video rounded-xl overflow-hidden shadow-sm bg-black">
                            <iframe
                              src={getEmbedUrl(trackingData.video_url)}
                              className="w-full h-full"
                              allowFullScreen
                            ></iframe>
                          </div>
                        ) : (
                          <a
                            href={trackingData.video_url}
                            target="_blank"
                            rel="noreferrer"
                            className="flex items-center justify-center gap-2 w-full py-4 bg-white border border-slate-200 rounded-xl font-bold text-blue-600 hover:bg-blue-50 transition-colors"
                          >
                            Xem Video trên Trình duyệt <ArrowRight className="w-4 h-4" />
                          </a>
                        )
                      ) : (
                        <div className="aspect-video bg-slate-200 rounded-xl flex items-center justify-center border border-dashed border-slate-300">
                          <p className="text-slate-400 font-medium text-sm">
                            Đang cập nhật video...
                          </p>
                        </div>
                      )}
                    </div>

                    {/* Certificate Section */}
                    <div className="bg-slate-50 p-6 rounded-2xl border border-slate-200">
                      <div className="flex items-center gap-3 mb-4">
                        <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center text-green-600">
                          <FileCheck className="w-5 h-5" />
                        </div>
                        <div>
                          <h4 className="font-bold text-slate-900">Giấy Chứng Nhận</h4>
                          <p className="text-sm text-slate-500">Bản PDF có chữ ký & Mộc</p>
                        </div>
                      </div>

                      {trackingData.certificate_url ? (
                        <div className="h-[calc(100%-60px)] flex flex-col justify-center">
                          <div className="text-center mb-6">
                            <div className="inline-flex w-20 h-20 bg-white shadow-sm border border-slate-200 rounded-2xl items-center justify-center mb-3 text-green-500">
                              <ShieldCheck className="w-10 h-10" />
                            </div>
                            <h5 className="font-bold text-slate-900">Hồ sơ đã sẵn sàng</h5>
                          </div>
                          <a
                            href={trackingData.certificate_url}
                            target="_blank"
                            rel="noreferrer"
                            className="flex items-center justify-center gap-2 w-full py-4 bg-eco-600 hover:bg-eco-700 rounded-xl font-bold text-white transition-colors shadow-sm"
                          >
                            <Download className="w-5 h-5" /> Tải Xuống Bản PDF
                          </a>
                        </div>
                      ) : (
                        <div className="h-[calc(100%-60px)] bg-slate-200 rounded-xl flex items-center justify-center border border-dashed border-slate-300">
                          <p className="text-slate-400 font-medium text-sm">
                            Chưa có Giấy chứng nhận...
                          </p>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </>
  );
}
