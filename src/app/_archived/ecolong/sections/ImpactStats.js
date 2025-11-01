'use client';
import { useState, useEffect, useRef } from 'react';
import { useInView } from 'framer-motion';

export function ImpactStats() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  const [counts, setCounts] = useState([0, 0, 0, 0]);

  const stats = [
    { target: 500, label: 'Tan phe lieu tai che', color: '#00E0B8' },
    { target: 50, label: 'Diem thu gom', color: '#6E56CF' },
    { target: 1000, label: 'Ho gia dinh tham gia', color: '#22d3ee' },
    { target: 15, label: 'Nam kinh nghiem', color: '#a78bfa' },
  ];

  useEffect(() => {
    if (!isInView) return;
    stats.forEach((stat, index) => {
      let current = 0;
      const increment = stat.target / 60;
      const timer = setInterval(() => {
        current += increment;
        if (current >= stat.target) {
          current = stat.target;
          clearInterval(timer);
        }
        setCounts(prev => {
          const newCounts = [...prev];
          newCounts[index] = Math.floor(current);
          return newCounts;
        });
      }, 30);
    });
  }, [isInView]);

  return (
    <section ref={ref} className="py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">So lieu tac dong</h2>
          <div className="w-20 h-1 bg-gradient-to-r from-[#00E0B8] to-[#6E56CF] mx-auto rounded-full" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="bg-gradient-to-br from-slate-800/50 to-slate-900/50 border border-slate-700/50 rounded-2xl p-8 text-center"
            >
              <div className="text-5xl font-bold mb-2" style={{ color: stat.color }}>
                {counts[index]}+
              </div>
              <p className="text-slate-400 text-sm">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
