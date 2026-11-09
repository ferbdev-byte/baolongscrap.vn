'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import dynamic from 'next/dynamic';
import AIGeneratorModal from '@/src/components/admin/AIGeneratorModal';
import { CircleCheckBig, SquarePen, Sparkles } from 'lucide-react';

const NotionEditor = dynamic(() => import('@/src/components/admin/NotionEditor'), {
  ssr: false,
  loading: () => (
    <div className="h-64 bg-muted/60 rounded-lg animate-pulse border border-border flex items-center justify-center">
      Đang tải trình soạn thảo...
    </div>
  ),
});

export default function CreateBlogPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [isAIModalOpen, setIsAIModalOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState('');

  const [formData, setFormData] = useState({
    title: '',
    slug: '',
    description: '',
    content: '',
    image: '',
    author: 'Admin', // Mặc định hoặc lấy từ auth session
    tags: '',
    is_published: true,
  });

  const generateSlug = text => {
    return text
      .toString()
      .toLowerCase()
      .normalize('NFD') // Chuẩn hóa unicode (tách dấu)
      .replace(/[\u0300-\u036f]/g, '') // Xóa dấu
      .replace(/[đĐ]/g, 'd')
      .replace(/\s+/g, '-') // Thay khoảng trắng bằng gạch ngang
      .replace(/[^\w\-]+/g, '') // Xóa các ký tự đặc biệt
      .replace(/\-\-+/g, '-') // Gộp nhiều gạch ngang thành 1
      .replace(/^-+/, '') // Bỏ gạch ngang ở đầu
      .replace(/-+$/, ''); // Bỏ gạch ngang ở cuối
  };

  const handleChange = e => {
    const { name, value, type, checked } = e.target;

    setFormData(prev => {
      const newData = {
        ...prev,
        [name]: type === 'checkbox' ? checked : value,
      };

      // Tự động tạo slug nếu đang gõ title
      if (name === 'title' && !prev.slug) {
        newData.slug = generateSlug(value);
      }

      return newData;
    });
  };

  const handleAIGenerateSuccess = data => {
    setFormData(prev => ({
      ...prev,
      title: data.title || prev.title,
      slug: data.title ? generateSlug(data.title) : prev.slug,
      description: data.description || prev.description,
      tags: data.tags || prev.tags,
      content: data.content || prev.content,
      image: data.image || prev.image,
    }));
    setToastMessage('AI đã viết xong bài chuyên nghiệp cho bạn!');
    setTimeout(() => setToastMessage(''), 4000);
  };

  const handleSubmit = async e => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      // Chuyển tags từ chuỗi cách nhau bằng dấu phẩy thành mảng
      const tagsArray = formData.tags
        ? formData.tags
            .split(',')
            .map(tag => tag.trim())
            .filter(Boolean)
        : [];

      const payload = {
        ...formData,
        tags: tagsArray,
      };

      const res = await fetch('/api/admin/blogs', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const data = await res.json();

      if (!data.success) {
        throw new Error(data.error);
      }

      setToastMessage('Lưu bài viết thành công! Đang chuyển hướng...');
      setTimeout(() => {
        router.push('/admin/blogs');
        router.refresh();
      }, 1500);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-5xl mx-auto py-10 px-4 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="mb-8 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="flex items-center gap-3 text-3xl font-extrabold text-foreground tracking-tight">
            <span className="flex h-11 w-11 items-center justify-center rounded-2xl border border-primary/30 bg-primary/10 text-primary">
              <SquarePen className="h-5 w-5" strokeWidth={1.75} />
            </span>
            Viết Bài Mới
          </h1>
          <p className="mt-2 text-sm text-muted-foreground">
            Tạo nội dung blog mới. Mọi thay đổi sẽ được lưu trữ an toàn.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={() => setIsAIModalOpen(true)}
            className="btn btn-primary !px-4 !py-2"
          >
            <Sparkles className="h-4 w-4" strokeWidth={1.75} /> Viết bằng AI
          </button>
          <button
            onClick={() => router.back()}
            className="inline-flex items-center px-4 py-2 text-sm font-medium text-foreground/80 bg-card border border-border rounded-lg shadow-sm hover:bg-muted/60 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-ring transition-colors"
          >
            <svg
              className="w-5 h-5 mr-2 -ml-1 text-muted-foreground"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M10 19l-7-7m0 0l7-7m-7 7h18"
              />
            </svg>
            Quay lại
          </button>
        </div>
      </div>

      {error && (
        <div className="mb-6 bg-red-500/15 border-l-4 border-red-500 p-4 rounded-r-lg shadow-sm">
          <div className="flex">
            <div className="flex-shrink-0">
              <svg className="h-5 w-5 text-red-400" viewBox="0 0 20 20" fill="currentColor">
                <path
                  fillRule="evenodd"
                  d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z"
                  clipRule="evenodd"
                />
              </svg>
            </div>
            <div className="ml-3">
              <p className="text-sm text-red-400 font-medium">Lỗi xảy ra:</p>
              <p className="text-sm text-red-400 mt-1">{error}</p>
            </div>
          </div>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-8">
        {/* Section: Thông tin cơ bản */}
        <div className="bg-card p-8 rounded-2xl shadow-sm border border-border">
          <h2 className="text-lg font-semibold text-foreground mb-6 flex items-center">
            <span className="bg-primary-soft text-primary p-2 rounded-lg mr-3">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                ></path>
              </svg>
            </span>
            Thông tin cơ bản
          </h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div>
              <label className="block text-sm font-semibold text-foreground/80 mb-2">
                Tiêu đề bài viết <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                name="title"
                required
                value={formData.title}
                onChange={handleChange}
                className="w-full bg-muted/60 border border-border text-foreground text-sm rounded-xl focus:ring-2 focus:ring-ring focus:border-primary block p-3 transition-all"
                placeholder="Ví dụ: Cách phân loại rác thải tại nguồn..."
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-foreground/80 mb-2">
                Đường dẫn (Slug) <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                name="slug"
                required
                value={formData.slug}
                onChange={handleChange}
                className="w-full bg-muted/60 border border-border text-foreground text-sm rounded-xl focus:ring-2 focus:ring-ring focus:border-primary block p-3 transition-all font-mono"
                placeholder="cach-phan-loai-rac"
              />
              <p className="mt-2 text-xs text-muted-foreground flex items-center">
                <svg className="w-3 h-3 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                  ></path>
                </svg>
                Tự động tạo dựa trên tiêu đề bài viết.
              </p>
            </div>
          </div>
        </div>

        {/* Section: SEO & Phân loại */}
        <div className="bg-card p-8 rounded-2xl shadow-sm border border-border">
          <h2 className="text-lg font-semibold text-foreground mb-6 flex items-center">
            <span className="bg-blue-500/15 text-blue-400 p-2 rounded-lg mr-3">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                ></path>
              </svg>
            </span>
            SEO & Phân loại
          </h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="flex flex-col h-full">
              <label className="block text-sm font-semibold text-foreground/80 mb-2">
                Mô tả ngắn (SEO)
              </label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                className="flex-grow w-full bg-muted/60 border border-border text-foreground text-sm rounded-xl focus:ring-2 focus:ring-ring focus:border-primary block p-3 transition-all min-h-[120px] resize-none"
                placeholder="Đoạn mô tả ngắn hiển thị trên Google..."
              />
            </div>
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-semibold text-foreground/80 mb-2">
                  Link Ảnh Bìa (URL)
                </label>
                <input
                  type="url"
                  name="image"
                  value={formData.image}
                  onChange={handleChange}
                  className="w-full bg-muted/60 border border-border text-foreground text-sm rounded-xl focus:ring-2 focus:ring-ring focus:border-primary block p-3 transition-all"
                  placeholder="https://..."
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-foreground/80 mb-2">
                  Từ khóa (Tags)
                </label>
                <input
                  type="text"
                  name="tags"
                  value={formData.tags}
                  onChange={handleChange}
                  className="w-full bg-muted/60 border border-border text-foreground text-sm rounded-xl focus:ring-2 focus:ring-ring focus:border-primary block p-3 transition-all"
                  placeholder="tin-tuc, tai-che, moi-truong"
                />
                <p className="mt-2 text-xs text-muted-foreground">Phân cách nhau bằng dấu phẩy (,)</p>
              </div>
            </div>
          </div>
        </div>

        {/* Section: Soạn thảo nội dung */}
        <div className="bg-card p-8 rounded-2xl shadow-sm border border-border">
          <h2 className="text-lg font-semibold text-foreground mb-2 flex items-center">
            <span className="bg-purple-500/15 text-purple-400 p-2 rounded-lg mr-3">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
                ></path>
              </svg>
            </span>
            Nội dung bài viết <span className="text-red-500 ml-1">*</span>
          </h2>
          <p className="text-sm text-muted-foreground mb-6 ml-12">
            Hỗ trợ viết bằng cú pháp Markdown hoặc sử dụng thanh công cụ trực quan.
          </p>

          <div className="prose-editor-container border border-border rounded-xl overflow-hidden focus-within:ring-2 focus-within:ring-ring focus-within:border-primary transition-all">
            <NotionEditor
              initialContent={formData.content}
              onChange={markdown => {
                setFormData(prev => ({ ...prev, content: markdown }));
              }}
            />
          </div>
        </div>

        {/* Section: Xuất bản */}
        <div className="bg-card p-8 rounded-2xl shadow-sm border border-border flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6 w-full md:w-auto">
            <div className="w-full sm:w-auto">
              <label className="block text-sm font-semibold text-foreground/80 mb-2">Tác giả</label>
              <input
                type="text"
                name="author"
                required
                value={formData.author}
                onChange={handleChange}
                className="w-full sm:w-48 bg-muted/60 border border-border text-foreground text-sm rounded-xl focus:ring-2 focus:ring-ring focus:border-primary block p-3 transition-all"
              />
            </div>

            <div className="sm:pt-7">
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  name="is_published"
                  checked={formData.is_published}
                  onChange={handleChange}
                  className="sr-only peer"
                />
                <div className="w-11 h-6 bg-muted peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-green-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-card after:border-border after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
                <span className="ml-3 text-sm font-semibold text-foreground">
                  {formData.is_published ? 'Trạng thái: Công khai' : 'Trạng thái: Bản nháp'}
                </span>
              </label>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full md:w-auto inline-flex justify-center items-center px-8 py-3.5 text-primary-foreground bg-primary hover:bg-primary-hover font-bold rounded-xl shadow-sm hover:shadow transition-all disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? (
              <>
                <svg
                  className="animate-spin -ml-1 mr-3 h-5 w-5 text-white"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                >
                  <circle
                    className="opacity-25"
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    strokeWidth="4"
                  ></circle>
                  <path
                    className="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                  ></path>
                </svg>
                Đang lưu...
              </>
            ) : (
              <>
                <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M5 13l4 4L19 7"
                  ></path>
                </svg>
                Lưu bài viết
              </>
            )}
          </button>
        </div>
      </form>

      {/* AI Modal */}
      <AIGeneratorModal
        isOpen={isAIModalOpen}
        onClose={() => setIsAIModalOpen(false)}
        onSuccess={handleAIGenerateSuccess}
      />

      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed top-4 right-4 z-50 animate-fade-in-down">
          <div className="bg-primary text-primary-foreground px-6 py-3 rounded-xl shadow-lg font-semibold flex items-center gap-3">
            <CircleCheckBig className="h-5 w-5" strokeWidth={1.75} />
            {toastMessage}
            <button
              onClick={() => setToastMessage('')}
              className="ml-2 text-white hover:text-green-200"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M6 18L18 6M6 6l12 12"
                ></path>
              </svg>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
