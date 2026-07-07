import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { useTranslation } from 'react-i18next';

export default function Science() {
  const { t } = useTranslation();
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' });

  const steps = [
    {
      number: '01',
      title: t('science.steps.s1.title'),
      subtitle: t('science.steps.s1.subtitle'),
      description: t('science.steps.s1.desc'),
      icon: (
        <svg viewBox="0 0 24 24" className="w-6 h-6 text-cyan-glow" fill="none" stroke="currentColor" strokeWidth="2">
          <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 12c0-1.232-.046-2.453-.138-3.662a4.006 4.006 0 00-3.7-3.7 48.656 48.656 0 00-7.324 0 4.006 4.006 0 00-3.7 3.7c-.017.22-.032.441-.046.662M19.5 12l3-3m-3 3l-3-3M3 12a48.294 48.294 0 003 9.75M3 12c.017-.22.032-.441.046-.662M3 12l3 3m-3-3L0 9" />
        </svg>
      ),
    },
    {
      number: '02',
      title: t('science.steps.s2.title'),
      subtitle: t('science.steps.s2.subtitle'),
      description: t('science.steps.s2.desc'),
      icon: (
        <svg viewBox="0 0 24 24" className="w-6 h-6 text-cyan-glow" fill="none" stroke="currentColor" strokeWidth="2">
          <path strokeLinecap="round" strokeLinejoin="round" d="M15.362 5.214A8.252 8.252 0 0112 21 8.25 8.25 0 016.038 7.048 8.287 8.287 0 009 9.6a8.983 8.983 0 013.361-6.867 8.21 8.21 0 003 2.48z" />
        </svg>
      ),
    },
    {
      number: '03',
      title: t('science.steps.s3.title'),
      subtitle: t('science.steps.s3.subtitle'),
      description: t('science.steps.s3.desc'),
      icon: (
        <svg viewBox="0 0 24 24" className="w-6 h-6 text-gold" fill="none" stroke="currentColor" strokeWidth="2">
          <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
        </svg>
      ),
    },
    {
      number: '04',
      title: t('science.steps.s4.title'),
      subtitle: t('science.steps.s4.subtitle'),
      description: t('science.steps.s4.desc'),
      icon: (
        <svg viewBox="0 0 24 24" className="w-6 h-6 text-green-active" fill="none" stroke="currentColor" strokeWidth="2">
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12c0 1.268-.63 2.39-1.593 3.068a3.745 3.745 0 01-1.043 3.296 3.745 3.745 0 01-3.296 1.043A3.745 3.745 0 0112 21c-1.268 0-2.39-.63-3.068-1.593a3.746 3.746 0 01-3.296-1.043 3.745 3.745 0 01-1.043-3.296A3.745 3.745 0 013 12c0-1.268.63-2.39 1.593-3.068a3.745 3.745 0 011.043-3.296 3.746 3.746 0 013.296-1.043A3.746 3.746 0 0112 3c1.268 0 2.39.63 3.068 1.593a3.746 3.746 0 013.296 1.043 3.746 3.746 0 011.043 3.296A3.745 3.745 0 0121 12z" />
        </svg>
      ),
    },
  ];

  return (
    <section id="science" className="relative py-32 lg:py-40 overflow-hidden" ref={sectionRef}>
      {/* Background Section divider & Spotlight */}
      <div className="absolute top-0 left-0 right-0 section-divider" />
      <div className="absolute top-1/3 left-1/4 w-80 h-80 bg-blue-primary/3 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center mb-24">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="flex items-center justify-center gap-3 mb-6"
          >
            <div className="h-[1px] w-8 bg-blue-primary/40" />
            <span className="text-cyan-glow text-xs tracking-[0.25em] uppercase font-bold">{t('science.subtitle')}</span>
            <div className="h-[1px] w-8 bg-blue-primary/40" />
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 25 }}
            animate={sectionRef.current && isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-serif text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight mb-8"
          >
            <span className="text-white">{t('science.title1')}</span>
            <br />
            <span className="copper-text italic font-serif font-normal">{t('science.title2')}</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={sectionRef.current && isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-gray text-lg max-w-2xl mx-auto leading-relaxed"
          >
            {t('science.description')}
          </motion.p>
        </div>

        {/* Clean Process Step Deck Grid (Apothecary layout instead of timeline) */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, i) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.15 + i * 0.1 }}
              className="premium-card premium-card-hover p-8 flex flex-col justify-between border border-blue-primary/15 rounded-[28px] min-h-[340px] group"
            >
              <div>
                {/* Header Row: Step Number & Icon */}
                <div className="flex items-center justify-between mb-8">
                  <span className="font-serif text-3xl font-black text-soft-navy group-hover:text-cyan-glow transition-colors duration-300">
                    {step.number}
                  </span>
                  <div className="p-2.5 rounded-lg bg-navy/60 border border-blue-primary/20 text-cyan-glow">
                    {step.icon}
                  </div>
                </div>

                {/* Subtitle */}
                <p className="text-cyan-glow text-[11px] font-bold tracking-wider uppercase mb-2">
                  {step.subtitle}
                </p>

                {/* Title */}
                <h3 className="font-serif text-xl font-bold text-white mb-4">
                  {step.title}
                </h3>
              </div>

              {/* Description */}
              <p className="text-gray text-sm leading-relaxed mt-auto">
                {step.description}
              </p>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
