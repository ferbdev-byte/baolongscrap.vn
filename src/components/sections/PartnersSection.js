// Lightweight partners section
import { memo } from 'react';

const PartnersSection = memo(() => {
  const partners = [
    { name: 'BỆNH VIỆN ĐA KHOA AN GIANG', logo: '🏥' },
    { name: 'MEGA MARKET', logo: '🛒' },
    { name: 'BIA SÀI GÒN', logo: '🍺' },
    { name: 'Y DƯỢC CỔ TRUYỀN AN GIANG', logo: '💊' },
  ];

  return (
    <section className="py-8 bg-card/70 backdrop-blur-sm">
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-xl font-bold text-center text-foreground dark:text-white mb-6">
          Đối Tác Tin Cậy
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {partners.map((partner, index) => (
            <div key={index} className="text-center p-4">
              <div className="text-3xl mb-2">{partner.logo}</div>
              <p className="text-xs text-muted-foreground font-medium">{partner.name}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
});

PartnersSection.displayName = 'PartnersSection';

export default PartnersSection;
