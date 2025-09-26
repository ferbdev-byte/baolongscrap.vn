// Lightweight partners section
import { memo } from 'react';

const PartnersSection = memo(() => {
  const partners = [
    { name: "BỆNH VIỆN ĐA KHOA KIÊN GIANG", logo: "🏥" },
    { name: "MEGA MARKET", logo: "🛒" },
    { name: "BIA SÀI GÒN", logo: "🍺" },
    { name: "Y DƯỢC CỔ TRUYỀN KIÊN GIANG", logo: "💊" }
  ];

  return (
    <section className="py-8 bg-white dark:bg-slate-900">
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-xl font-bold text-center text-gray-900 dark:text-white mb-6">
          Đối Tác Tin Cậy
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {partners.map((partner, index) => (
            <div key={index} className="text-center p-4">
              <div className="text-3xl mb-2">{partner.logo}</div>
              <p className="text-xs text-gray-600 dark:text-gray-400 font-medium">
                {partner.name}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
});

PartnersSection.displayName = 'PartnersSection';

export default PartnersSection;