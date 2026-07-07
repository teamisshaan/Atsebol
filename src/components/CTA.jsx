import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { useTranslation } from 'react-i18next';

export default function CTA() {
  const { t } = useTranslation();
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section
      id="cta"
      ref={ref}
      className="relative py-36 lg:py-44 overflow-hidden"
    >
      {/* Redesigned Forest Sunset Ambient Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-midnight via-deep-navy to-midnight" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[350px] bg-gradient-to-tr from-blue-primary/10 to-cyan-glow/5 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute top-0 left-0 right-0 section-divider" />

      {/* Content */}
      <div className="relative z-10 max-w-4xl mx-auto px-6 lg:px-8 text-center">


        {/* Re-designed Heading */}
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="font-serif text-5xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight mb-8"
        >
          <span className="text-white block">{t('cta.title1')}</span>
          <span className="copper-text italic font-serif font-normal block">{t('cta.title2')}</span>
          <span className="text-white block">{t('cta.title3')}</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-gray text-lg sm:text-xl mb-12 max-w-xl mx-auto leading-relaxed"
        >
          {t('cta.desc')}
        </motion.p>

        {/* Clean Pill Button */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="flex justify-center"
        >
          <a
            href="#"
            className="px-10 py-5 bg-gradient-to-r from-blue-primary to-blue-primary/80 hover:from-blue-primary hover:to-cyan-glow border border-cyan-glow/20 text-white font-bold text-sm tracking-wider uppercase rounded-2xl shadow-xl shadow-blue-primary/20 hover:shadow-cyan-glow/20 active:scale-[0.98] transition-all duration-300"
          >
            {t('cta.orderNow')}
          </a>
        </motion.div>
      </div>
    </section>
  );
}
