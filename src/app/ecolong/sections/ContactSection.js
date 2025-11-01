'use client';
import { useState } from 'react';

export function ContactSection() {
  const [formData, setFormData] = useState({ name: '', email: '', phone: '' });

  const handleSubmit = e => {
    e.preventDefault();
    alert('Form submitted!');
  };

  return (
    <section className="py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">Lien he / Dang ky</h2>
          <div className="w-20 h-1 bg-gradient-to-r from-[#00E0B8] to-[#6E56CF] mx-auto rounded-full" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div className="bg-gradient-to-br from-slate-800/50 to-slate-900/50 border border-slate-700/50 rounded-2xl p-8">
            <h3 className="text-2xl font-semibold text-white mb-6">Thong tin lien he</h3>
            <div className="space-y-4 text-slate-300">
              <p>A17-36A duong so 02, khu Nam An Hoa, phuong An Hoa, TP. Rach Gia</p>
              <p>info@baolongscrap.vn</p>
              <p>(+84) 876 789 252</p>
            </div>
          </div>

          <div className="bg-gradient-to-br from-slate-800/50 to-slate-900/50 border border-slate-700/50 rounded-2xl p-8">
            <h3 className="text-2xl font-semibold text-white mb-6">Dang ky ngay</h3>
            <form onSubmit={handleSubmit} className="space-y-4">
              <input
                type="text"
                required
                placeholder="Ho va ten"
                className="w-full px-4 py-3 bg-slate-900/50 border border-slate-700 rounded-xl text-white placeholder:text-slate-500"
                onChange={e => setFormData({ ...formData, name: e.target.value })}
              />
              <input
                type="email"
                required
                placeholder="Email"
                className="w-full px-4 py-3 bg-slate-900/50 border border-slate-700 rounded-xl text-white placeholder:text-slate-500"
                onChange={e => setFormData({ ...formData, email: e.target.value })}
              />
              <input
                type="tel"
                required
                placeholder="So dien thoai"
                className="w-full px-4 py-3 bg-slate-900/50 border border-slate-700 rounded-xl text-white placeholder:text-slate-500"
                onChange={e => setFormData({ ...formData, phone: e.target.value })}
              />
              <button
                type="submit"
                className="w-full py-4 bg-gradient-to-r from-[#00E0B8] to-[#00C9A7] rounded-xl font-semibold text-[#0B1220] hover:shadow-lg hover:shadow-[#00E0B8]/20 transition-shadow"
              >
                Dang ky ngay
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
