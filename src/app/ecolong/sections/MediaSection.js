'use client';
import { useState } from 'react';

export function MediaSection() {
  const [activeTab, setActiveTab] = useState('images');

  return (
    <section className="py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">Media</h2>
          <div className="w-20 h-1 bg-gradient-to-r from-[#00E0B8] to-[#6E56CF] mx-auto rounded-full" />
        </div>

        <div className="flex justify-center mb-12">
          <div className="inline-flex bg-slate-800/50 rounded-xl p-1 border border-slate-700/50">
            {['images', 'videos', 'brochure'].map(tab => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-6 py-3 rounded-lg font-medium transition-all ${activeTab === tab ? 'bg-[#00E0B8] text-[#0B1220]' : 'text-slate-400'}`}
              >
                {tab === 'images' ? 'Hinh anh' : tab === 'videos' ? 'Video' : 'Brochure'}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[1, 2, 3].map(item => (
            <div
              key={item}
              className="bg-gradient-to-br from-slate-800/30 to-slate-900/30 border border-slate-700/50 rounded-2xl p-6"
            >
              <div className="aspect-video bg-slate-700/30 rounded-xl mb-4" />
              <h3 className="text-lg font-semibold text-white mb-2">Item {item}</h3>
              <p className="text-muted-foreground text-sm">Mo ta ngan</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
