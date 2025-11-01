'use client';
import { motion } from 'framer-motion';

export function HeroSection({ isMounted }) {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      <div
        className="absolute inset-0 opacity-[0.02]"
        style={{
          backgroundImage:
            'linear-gradient(rgba(0, 224, 184, 0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(0, 224, 184, 0.1) 1px, transparent 1px)',
          backgroundSize: '50px 50px',
        }}
      />
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-[#00E0B8]/[0.03] rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-[#6E56CF]/[0.03] rounded-full blur-3xl" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 py-20 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="relative order-2 lg:order-1"
          >
            <EarthVisualization isMounted={isMounted} />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-8 order-1 lg:order-2"
          >
            <div className="space-y-4">
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-white">EcoLong</h1>

              <div className="relative w-32 h-1 bg-slate-800 rounded-full overflow-hidden">
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-[#00E0B8] to-[#6E56CF]"
                  initial={{ x: '-100%' }}
                  animate={{ x: '100%' }}
                  transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
                />
              </div>

              <h2 className="text-2xl md:text-3xl text-[#00E0B8] font-semibold">
                Du an moi truong
              </h2>
            </div>

            <p className="text-lg md:text-xl text-slate-300 leading-relaxed max-w-xl">
              Tai sinh phe lieu - Xanh hoa tuong lai. Xay dung chuoi thu gom va tai che khep kin,
              gop phan bao ve moi truong va phat trien ben vung tai Kien Giang.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="px-8 py-4 bg-gradient-to-r from-[#00E0B8] to-[#00C9A7] rounded-xl font-semibold text-[#0B1220]"
              >
                Tham Gia Ngay
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="px-8 py-4 border-2 border-slate-700 hover:border-[#00E0B8]/50 rounded-xl font-semibold text-slate-300 hover:text-white"
              >
                Tim Hieu Them
              </motion.button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function EarthVisualization({ isMounted }) {
  return (
    <div className="relative w-full aspect-square max-w-lg mx-auto">
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 60, repeat: Infinity, ease: 'linear' }}
        className="absolute inset-0 rounded-full border border-[#00E0B8]/10"
      />

      <div className="absolute inset-16 flex items-center justify-center">
        <motion.div
          animate={{ scale: [1, 1.05, 1] }}
          transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
          className="w-full h-full rounded-full relative"
          style={{
            background:
              'radial-gradient(circle at 30% 30%, #22d3ee 0%, #0ea5e9 25%, #0284c7 50%, #065f46 100%)',
            boxShadow: '0 0 60px rgba(0, 224, 184, 0.3)',
          }}
        >
          <div className="absolute -inset-4 rounded-full bg-gradient-to-br from-[#00E0B8]/20 via-[#6E56CF]/10 to-transparent blur-2xl" />
        </motion.div>
      </div>
    </div>
  );
}
