// Lightweight stats section
import { memo } from 'react';

const StatsSection = memo(({ stats }) => {
  const defaultStats = [
    { number: '500+', label: 'Tấn Phế Liệu/Năm', icon: '⚖️' },
    { number: '15+', label: 'Năm Kinh Nghiệm', icon: '🏆' },
    { number: '1000+', label: 'Khách Hàng Tin Tưởng', icon: '👥' },
    { number: '100%', label: 'An Toàn Môi Trường', icon: '🌍' },
  ];

  const displayStats = stats || defaultStats;

  return (
    <section className="py-12 bg-gradient-to-r from-primary to-primary-hover">
      <div className="max-w-6xl mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {displayStats.map((stat, index) => (
            <div key={index} className="text-center text-white">
              <div className="text-2xl mb-1">{stat.icon}</div>
              <div className="text-2xl md:text-3xl font-bold mb-1">{stat.number}</div>
              <div className="text-sm md:text-base opacity-90">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
});

StatsSection.displayName = 'StatsSection';

export default StatsSection;
