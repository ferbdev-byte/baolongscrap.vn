'use client';
import { motion } from 'framer-motion';

export function ActivitiesSection() {
  const activities = [
    {
      title: 'Diem thu gom xanh',
      description: 'Lap dat cac diem thu gom than thien tai truong hoc, cho, khu dan cu',
    },
    {
      title: 'Truyen thong & Giao duc',
      description: 'To chuc cac buoi hoi thao, workshop, gameshow tai che',
    },
    {
      title: 'Tieu huy tai lieu an toan',
      description: 'Danh cho co quan, to chuc: ho so cu, tai lieu mat',
    },
    {
      title: 'Tai che & Tai su dung',
      description: 'Chuyen giao phe lieu den cac don vi tai che duoc kiem dinh',
    },
  ];

  return (
    <section className="py-24 px-6 bg-gradient-to-b from-transparent to-slate-900/20">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">Hoat dong noi bat</h2>
          <div className="w-20 h-1 bg-gradient-to-r from-[#00E0B8] to-[#6E56CF] mx-auto rounded-full" />
        </div>

        <div className="space-y-6">
          {activities.map((activity, index) => (
            <motion.div
              key={index}
              whileHover={{ x: 4 }}
              className="flex items-start space-x-6 bg-gradient-to-br from-slate-800/30 to-slate-900/30 border border-slate-700/50 rounded-2xl p-6"
            >
              <div className="flex-1">
                <h3 className="text-2xl font-semibold text-white mb-3">{activity.title}</h3>
                <p className="text-muted-foreground">{activity.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
