'use client';

export function PartnersSection() {
  return (
    <section className="py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">Doi tac</h2>
          <div className="w-20 h-1 bg-gradient-to-r from-[#00E0B8] to-[#6E56CF] mx-auto rounded-full" />
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {[1, 2, 3, 4, 5, 6, 7, 8].map(i => (
            <div
              key={i}
              className="h-32 bg-slate-800/30 border border-slate-700/50 rounded-xl flex items-center justify-center text-slate-400"
            >
              Partner {i}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function CertificationsSection() {
  return (
    <section className="py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">Chung nhan</h2>
          <div className="w-20 h-1 bg-gradient-to-r from-[#00E0B8] to-[#6E56CF] mx-auto rounded-full" />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {['ISO 27001', 'ISO 14001'].map(cert => (
            <div
              key={cert}
              className="bg-gradient-to-br from-slate-800/50 to-slate-900/50 border border-slate-700/50 rounded-2xl p-8 text-center"
            >
              <div className="w-24 h-24 mx-auto mb-6 bg-white rounded-xl flex items-center justify-center">
                <span className="text-2xl font-bold text-slate-800">{cert}</span>
              </div>
              <h3 className="text-xl font-semibold text-white">{cert}</h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ServiceAreasSection() {
  const areas = [
    'Trung tam Y te Chau Thanh',
    'Trung tam Y te Vinh Thuan',
    'Trung tam Y te Tan Hiep',
    'Trung tam Y te An Minh',
    'Benh vien Da khoa Kien Giang',
    'Truong THPT Chuyen Kien Giang',
    'Truong Dai hoc Kien Giang',
    'UBND Thanh pho Rach Gia',
  ];

  return (
    <section className="py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">Khu vuc phuc vu</h2>
          <div className="w-20 h-1 bg-gradient-to-r from-[#00E0B8] to-[#6E56CF] mx-auto rounded-full" />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {areas.map((area, index) => (
            <div
              key={index}
              className="flex items-center space-x-3 bg-slate-800/30 border border-slate-700/50 rounded-xl p-4"
            >
              <div className="w-2 h-2 bg-[#00E0B8] rounded-full" />
              <span className="text-slate-300 text-sm">{area}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
