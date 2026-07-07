import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import floatingLeavesImg from '../assets/floating_leaves.png';

function Benefit3DCard({ benefit, index, isInView }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: 0.2 + index * 0.08, ease: [0.23, 1, 0.32, 1] }}
    >
      <motion.div
        whileHover={{ y: -8, transition: { duration: 0.25 } }}
        className="glass-card p-10 lg:p-12 group relative overflow-hidden cursor-default h-full"
      >
        {/* Gradient background on hover */}
        <div className={`absolute inset-0 bg-gradient-to-br ${benefit.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />

        <div className="relative z-10">
          <motion.div
            className="text-cyan-glow mb-8"
            whileHover={{ scale: 1.12 }}
            transition={{ type: 'spring', stiffness: 300, damping: 18 }}
          >
            {benefit.icon}
          </motion.div>

          <h3 className="font-serif text-xl font-bold text-white mb-4 group-hover:text-cyan-glow transition-colors duration-300">
            {benefit.title}
          </h3>

          <p className="text-gray text-sm leading-relaxed">
            {benefit.description}
          </p>
        </div>

        {/* Bottom glow line */}
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-[2px] bg-gradient-to-r from-transparent via-cyan-glow/40 to-transparent group-hover:w-3/4 transition-all duration-700" />
      </motion.div>
    </motion.div>
  );
}

export default function Benefits() {
  const { t } = useTranslation();
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const audienceRef = useRef(null);
  const audienceInView = useInView(audienceRef, { once: true, margin: '-50px' });

  const benefits = [
    {
      title: t('benefits.grid.b1.title'),
      description: t('benefits.grid.b1.desc'),
      icon: (
        <svg viewBox="0 0 48 48" className="w-12 h-12" fill="none">
          <circle cx="24" cy="24" r="22" stroke="currentColor" strokeWidth="1" opacity="0.2" />
          <path d="M16 24 L22 18 L26 22 L32 16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M28 16 L32 16 L32 20" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="24" cy="30" r="4" stroke="currentColor" strokeWidth="1.5" fill="currentColor" fillOpacity="0.1" />
        </svg>
      ),
      gradient: 'from-blue-primary/10 to-transparent',
    },
    {
      title: t('benefits.grid.b2.title'),
      description: t('benefits.grid.b2.desc'),
      icon: (
        <svg viewBox="0 0 48 48" className="w-12 h-12" fill="none">
          <circle cx="24" cy="24" r="22" stroke="currentColor" strokeWidth="1" opacity="0.2" />
          <path d="M24 12 C24 12 16 20 16 28 C16 32 20 36 24 36 C28 36 32 32 32 28 C32 20 24 12 24 12Z" stroke="currentColor" strokeWidth="1.5" fill="currentColor" fillOpacity="0.1" />
          <path d="M21 26 L24 29 L28 23" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      ),
      gradient: 'from-cyan-glow/10 to-transparent',
    },
    {
      title: t('benefits.grid.b3.title'),
      description: t('benefits.grid.b3.desc'),
      icon: (
        <svg viewBox="0 0 48 48" className="w-12 h-12" fill="none">
          <circle cx="24" cy="24" r="22" stroke="currentColor" strokeWidth="1" opacity="0.2" />
          <path d="M18 30 Q24 14 30 30" stroke="currentColor" strokeWidth="1.5" fill="currentColor" fillOpacity="0.05" />
          <path d="M14 30 Q24 10 34 30" stroke="currentColor" strokeWidth="1" opacity="0.3" />
          <line x1="16" y1="34" x2="32" y2="34" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" opacity="0.5" />
        </svg>
      ),
      gradient: 'from-blue-primary/10 to-transparent',
    },
    {
      title: t('benefits.grid.b4.title'),
      description: t('benefits.grid.b4.desc'),
      icon: (
        <svg viewBox="0 0 48 48" className="w-12 h-12" fill="none">
          <circle cx="24" cy="24" r="22" stroke="currentColor" strokeWidth="1" opacity="0.2" />
          <path d="M24 14 L24 34 M14 24 L34 24" stroke="currentColor" strokeWidth="1" opacity="0.2" />
          <circle cx="24" cy="24" r="8" stroke="currentColor" strokeWidth="1.5" fill="currentColor" fillOpacity="0.1" />
          <circle cx="24" cy="24" r="3" fill="currentColor" opacity="0.3" />
        </svg>
      ),
      gradient: 'from-cyan-glow/10 to-transparent',
    },
    {
      title: t('benefits.grid.b5.title'),
      description: t('benefits.grid.b5.desc'),
      icon: (
        <svg viewBox="0 0 48 48" className="w-12 h-12" fill="none">
          <circle cx="24" cy="24" r="22" stroke="currentColor" strokeWidth="1" opacity="0.2" />
          <path d="M14 32 L20 20 L26 28 L32 16 L38 24" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      ),
      gradient: 'from-blue-primary/10 to-transparent',
    },
    {
      title: t('benefits.grid.b6.title'),
      description: t('benefits.grid.b6.desc'),
      icon: (
        <svg viewBox="0 0 48 48" className="w-12 h-12" fill="none">
          <circle cx="24" cy="24" r="22" stroke="currentColor" strokeWidth="1" opacity="0.2" />
          <path d="M20 16 Q24 12 28 16 Q32 20 28 24 Q24 28 20 24 Q16 20 20 16Z" stroke="currentColor" strokeWidth="1.5" fill="currentColor" fillOpacity="0.1" />
          <path d="M22 20 L24 24 L26 20" stroke="currentColor" strokeWidth="1" strokeLinecap="round" />
        </svg>
      ),
      gradient: 'from-cyan-glow/10 to-transparent',
    },
  ];

  const targetAudience = t('benefits.audience.list', { returnObjects: true });

  return (
    <section id="benefits" className="relative py-40 lg:py-48 overflow-hidden" ref={ref}>
      {/* Background */}
      <div className="absolute top-0 left-0 right-0 section-divider" />
      <motion.div
        animate={{ y: [0, -25, 0], x: [0, 15, 0] }}
        transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute top-1/3 right-1/4 w-96 h-96 bg-blue-primary/4 rounded-full blur-[200px]"
      />

      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-24 lg:mb-28">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="flex items-center justify-center gap-3 mb-6"
          >
            <motion.div
              initial={{ width: 0 }}
              animate={isInView ? { width: 32 } : {}}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="h-[1px] bg-blue-primary/50"
            />
            <span className="text-cyan-glow text-xs tracking-[0.3em] uppercase">{t('benefits.subtitle')}</span>
            <motion.div
              initial={{ width: 0 }}
              animate={isInView ? { width: 32 } : {}}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="h-[1px] bg-blue-primary/50"
            />
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 40 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold mb-8"
          >
            <span className="text-white">{t('benefits.title1')}</span>
            <br />
            <span className="italic gold-text">{t('benefits.title2')}</span>
          </motion.h2>
        </div>

        {/* 3D Benefits Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {benefits.map((benefit, i) => (
            <Benefit3DCard
              key={benefit.title}
              benefit={benefit}
              index={i}
              isInView={isInView}
            />
          ))}
        </div>

        {/* Who It's For Section */}
        <div ref={audienceRef} className="mt-40 lg:mt-48 grid lg:grid-cols-2 gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={audienceInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <motion.div
              className="w-8 h-[2px] bg-blue-primary/50 mb-6"
              initial={{ width: 0 }}
              animate={audienceInView ? { width: 32 } : {}}
              transition={{ duration: 0.8 }}
            />
            <h2 className="font-serif text-4xl sm:text-5xl font-bold mb-8">
              <span className="italic gold-text">{t('benefits.audience.title1')}</span>
              <br />
              <span className="text-white">{t('benefits.audience.title2')}</span>
            </h2>

            <p className="text-gray-light text-lg leading-relaxed mb-10">
              {t('benefits.audience.desc')}
            </p>

            <ul className="space-y-5">
              {targetAudience.map((item, i) => (
                <motion.li
                  key={item}
                  initial={{ opacity: 0, x: -20 }}
                  animate={audienceInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: 0.4 + i * 0.1, duration: 0.5 }}
                  className="flex items-center gap-3 text-gray-light group"
                >
                  <motion.div
                    className="w-2 h-2 rounded-full bg-cyan-glow flex-shrink-0"
                    whileHover={{ scale: 1.5, boxShadow: '0 0 10px rgba(0,240,255,0.5)' }}
                  />
                  <span className="text-sm group-hover:text-cyan-glow transition-colors duration-300">{item}</span>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* 3D Decorative Visual */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={audienceInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="relative"
            style={{ perspective: '1000px' }}
          >
            <div className="aspect-square max-w-md mx-auto relative">
              {/* Concentric rings - CSS animated for performance */}
              {[0, 1].map((ring) => (
                <div
                  key={ring}
                  className="absolute inset-0 rounded-full border border-cyan-glow/8"
                  style={{
                    margin: `${ring * 50}px`,
                    willChange: 'transform',
                    animation: `${ring % 2 === 0 ? 'spin' : 'spin-reverse'} ${25 + ring * 10}s linear infinite`,
                  }}
                >
                  <div
                    className="absolute w-2 h-2 rounded-full bg-cyan-glow/40"
                    style={{
                      top: ring % 2 === 0 ? '0' : '50%',
                      left: ring % 2 === 0 ? '50%' : '0',
                      transform: 'translate(-50%, -50%)',
                      boxShadow: '0 0 8px rgba(0,240,255,0.3)',
                    }}
                  />
                </div>
              ))}

              {/* Center content */}
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <motion.div
                  animate={{ y: [0, -20, 0] }}
                  transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                  className="flex flex-col items-center justify-center pointer-events-auto"
                  style={{ transformStyle: 'preserve-3d' }}
                >
                  <motion.div
                     animate={{ rotate: [0, 5, -5, 0], rotateY: [0, 10, -10, 0] }}
                     transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
                     style={{ transformStyle: 'preserve-3d' }}
                  >
                    <img
                      src={floatingLeavesImg}
                      alt="Floating Leaves"
                      className="w-48 h-48 object-contain mix-blend-multiply drop-shadow-xl opacity-75"
                      style={{ transform: 'translateZ(40px)' }}
                    />
                  </motion.div>
                  <div className="mt-[-20px] flex flex-col items-center relative z-10" style={{ transform: 'translateZ(50px)' }}>
                    <p className="text-cyan-glow font-serif text-3xl font-bold drop-shadow-sm">Atsebol</p>
                    <p className="text-midnight font-bold text-xs tracking-widest bg-[#ffffff]/60 px-3 py-1 rounded-full mt-2 backdrop-blur-md border border-cyan-glow/20 shadow-sm">{t('benefits.audience.badge')}</p>
                  </div>
                </motion.div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
