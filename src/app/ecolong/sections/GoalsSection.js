'use client';
import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

export function GoalsSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  const goals = [
    {
      title: 'Tai sinh toi da',
      description: 'Tai sinh toi da luong phe lieu thu gom tai tinh An Giang',
    },
    {
      title: 'Chuoi khep kin',
      description: 'Xay dung chuoi thu gom - phan loai - tai che khep kin, hieu qua',
    },
    {
      title: 'Ket noi cong dong',
      description: 'Ket noi ho dan, truong hoc, doanh nghiep trong he sinh thai xanh',
    },
    {
      title: 'Phat trien ben vung',
      description: 'Gop phan vao chien luoc phat trien ben vung cua dia phuong',
    },
  ];

  return (
    <section ref={ref} className="py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">Gioi thieu & Muc tieu</h2>
          <div className="w-20 h-1 bg-gradient-to-r from-[#00E0B8] to-[#6E56CF] mx-auto rounded-full" />
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {goals.map((goal, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: index * 0.08 }}
              className="bg-gradient-to-br from-slate-800/30 to-slate-900/30 border border-slate-700/50 rounded-2xl p-6"
            >
              <h3 className="text-xl font-semibold text-white mb-3">{goal.title}</h3>
              <p className="text-muted-foreground text-sm">{goal.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
