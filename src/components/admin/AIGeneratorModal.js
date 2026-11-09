'use client';

import React, { useState } from 'react';
import { cx } from '@/src/utils';
import { Sparkles } from 'lucide-react';

export default function AIGeneratorModal({ isOpen, onClose, onSuccess }) {
  const [topic, setTopic] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  if (!isOpen) return null;

  const handleGenerate = async e => {
    e.preventDefault();
    if (!topic.trim()) {
      setError('Vui lòng nhập chủ đề bài viết');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const res = await fetch('/api/admin/gemini-generate', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ topic }),
      });

      const data = await res.json();

      if (!data.success) {
        throw new Error(data.error || 'Đã có lỗi xảy ra khi tạo bài viết');
      }

      // data.data is the JSON returned from Gemini
      onSuccess(data.data);
      onClose();
      setTopic(''); // Reset
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-card rounded-2xl shadow-xl w-full max-w-lg overflow-hidden animate-in zoom-in-95 duration-200">
        <div className="px-6 py-5 border-b border-border flex justify-between items-center bg-primary/10">
          <h3 className="text-lg font-bold text-foreground flex items-center gap-2">
            <Sparkles className="h-5 w-5 text-primary" strokeWidth={1.75} /> Trợ Lý AI Gemini
          </h3>
          <button
            onClick={onClose}
            disabled={loading}
            className="text-muted-foreground hover:text-muted-foreground transition-colors disabled:opacity-50"
          >
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        </div>

        <form onSubmit={handleGenerate} className="p-6">
          <p className="text-sm text-muted-foreground mb-4">
            Nhập chủ đề hoặc từ khóa. AI sẽ tự động phân tích và viết một bài blog chuẩn SEO chuyên
            nghiệp về ngành thu mua phế liệu.
          </p>

          <div className="mb-4">
            <label className="block text-sm font-semibold text-foreground/80 mb-2">
              Chủ đề bài viết
            </label>
            <textarea
              value={topic}
              onChange={e => setTopic(e.target.value)}
              disabled={loading}
              placeholder="VD: Thu mua phế liệu đồng giá cao tại TP.HCM, quy trình thu mua..."
              className="w-full bg-muted/60 border border-border text-foreground text-sm rounded-xl focus:ring-2 focus:ring-ring focus:border-primary block p-3 transition-all min-h-[100px] resize-none disabled:bg-muted"
              required
            />
          </div>

          {error && (
            <div className="mb-4 text-sm text-red-400 bg-red-500/15 p-3 rounded-lg border border-red-500/30 flex items-start gap-2">
              <svg
                className="w-5 h-5 flex-shrink-0"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
              <span>{error}</span>
            </div>
          )}

          <div className="mt-6 flex justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              disabled={loading}
              className="px-4 py-2.5 text-sm font-medium text-foreground/80 bg-card border border-border rounded-xl hover:bg-muted/60 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-border transition-colors disabled:opacity-50"
            >
              Hủy bỏ
            </button>
            <button
              type="submit"
              disabled={loading || !topic.trim()}
              className="inline-flex items-center px-6 py-2.5 text-sm font-medium text-white bg-gradient-to-r from-blue-600 to-indigo-600 rounded-xl hover:from-blue-700 hover:to-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-ring shadow-sm shadow-blue-200 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? (
                <>
                  <svg
                    className="animate-spin -ml-1 mr-2 h-4 w-4 text-white"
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
                  AI Đang Viết... (Có thể mất 30s)
                </>
              ) : (
                <>
                  <svg
                    className="w-4 h-4 mr-2"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M13 10V3L4 14h7v7l9-11h-7z"
                    ></path>
                  </svg>
                  Tạo Bài Viết
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
