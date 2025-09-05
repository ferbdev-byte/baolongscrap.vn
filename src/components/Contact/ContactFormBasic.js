'use client';

import { useState } from 'react';

export default function ContactFormBasic() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  
  const [status, setStatus] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!formData.name || !formData.email || !formData.message) {
      setStatus('Vui lòng điền đầy đủ thông tin');
      return;
    }

    setStatus('Đang gửi...');
    
    // Simulate sending
    setTimeout(() => {
      setStatus('Gửi thành công! Chúng tôi sẽ liên hệ với bạn sớm.');
      setFormData({ name: '', email: '', message: '' });
    }, 1500);
  };

  return (
    <div className="w-full max-w-4xl mx-auto">
      <div className="bg-white/10 backdrop-blur-sm rounded-3xl border border-white/20 p-8">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-white mb-4">
            Liên hệ với chúng tôi
          </h2>
          <p className="text-slate-300">
            Gửi thông tin và chúng tôi sẽ phản hồi trong 24h
          </p>
        </div>

        {status && (
          <div className={`mb-6 p-4 rounded-xl text-center ${
            status.includes('thành công') 
              ? 'bg-green-500/20 text-green-300' 
              : status.includes('Đang gửi')
              ? 'bg-blue-500/20 text-blue-300'
              : 'bg-red-500/20 text-red-300'
          }`}>
            {status}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-white font-medium mb-2">
              Họ và tên *
            </label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-cyan-500"
              placeholder="Nhập họ và tên"
              required
            />
          </div>

          <div>
            <label className="block text-white font-medium mb-2">
              Email *
            </label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-cyan-500"
              placeholder="example@email.com"
              required
            />
          </div>

          <div>
            <label className="block text-white font-medium mb-2">
              Tin nhắn *
            </label>
            <textarea
              name="message"
              value={formData.message}
              onChange={handleChange}
              rows={5}
              className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-cyan-500 resize-none"
              placeholder="Nội dung tin nhắn..."
              required
            />
          </div>

          <div className="text-center">
            <button
              type="submit"
              className="px-8 py-3 bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-semibold rounded-xl hover:from-cyan-600 hover:to-blue-700 transition-all duration-300"
            >
              Gửi tin nhắn
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
