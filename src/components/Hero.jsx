import { useRef } from 'react';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';

export default function Hero() {
  const { t } = useTranslation();

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center overflow-hidden py-20 lg:py-0"
    >
      {/* Brand-new Warm/Cool Forest Background */}
      <div className="absolute inset-0 hero-gradient">
        <div className="absolute top-1/4 left-1/3 w-[500px] h-[500px] bg-gold/5 rounded-full blur-[150px]" />
        <div className="absolute bottom-10 right-1/4 w-[400px] h-[400px] bg-emerald/4 rounded-full blur-[120px]" />
      </div>

      {/* Modern Radial Vignette */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_30%,var(--color-midnight)_100%)]" />

      {/* Grid Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 pt-20 pb-10 w-full">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column - Sophisticated Typography */}
          <div className="lg:col-span-7 flex flex-col justify-center items-center lg:items-start text-center lg:text-left">
            
            {/* Pill Badge */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-navy border border-gold/20 mb-6 lg:mb-8 w-fit mx-auto lg:mx-0"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-gold" />
              <span className="text-gold-pale text-[11px] font-bold tracking-[0.25em] uppercase">
                {t('hero.ayurvedicPath')}
              </span>
            </motion.div>

            {/* Bold Asymmetrical Heading */}
            <motion.h1
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.15 }}
              className="font-serif text-4xl sm:text-6xl lg:text-7xl xl:text-8xl font-extrabold tracking-tight leading-[1.0] mb-6 lg:mb-8"
            >
              <span className="text-white block">Atsebol Active</span>
              <span className="copper-text italic font-normal font-serif">Gel Relief.</span>
            </motion.h1>

            {/* Clean body description */}
            <motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="text-gray text-base sm:text-lg lg:text-xl leading-relaxed mb-8 lg:mb-10 max-w-xl mx-auto lg:mx-0"
            >
              {t('hero.description')}
            </motion.p>

            {/* Redesigned Button Actions */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.45 }}
              className="flex flex-wrap justify-center lg:justify-start gap-4"
            >
              <a
                href="#ingredients"
                className="px-6 sm:px-8 py-3.5 sm:py-4 bg-gold hover:bg-gold-light text-white font-semibold text-xs sm:text-sm tracking-wider uppercase rounded-xl shadow-lg shadow-gold/10 hover:shadow-gold-light/20 active:scale-[0.98] transition-all duration-200"
              >
                {t('hero.exploreIngredients')}
              </a>
              <a
                href="#about"
                className="px-6 sm:px-8 py-3.5 sm:py-4 border-2 border-soft-navy text-gray-light hover:text-white hover:border-gold font-medium text-xs sm:text-sm tracking-wider uppercase rounded-xl hover:bg-navy active:scale-[0.98] transition-all duration-200"
              >
                {t('hero.learnMore')}
              </a>
            </motion.div>
          </div>

          {/* Right Column - Visible on all devices, stacks beautifully below text on mobile */}
          <div className="lg:col-span-5 flex justify-center items-center relative w-full mt-8 lg:mt-0">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="relative w-full max-w-[320px] sm:max-w-[400px] aspect-[4/5] flex items-center justify-center p-6 sm:p-8 organic-mask"
            >
              {/* Product Box */}
              <img
                src="/atsebol-box.png"
                alt="Atsebol Active Gel Joint Relief product mockup"
                className="w-full max-h-[90%] object-contain relative z-10 drop-shadow-[0_20px_50px_rgba(0,0,0,0.5)]"
              />
              
              {/* Soft underlying ambient spotlight */}
              <div className="absolute inset-0 bg-gradient-to-tr from-gold/10 to-emerald/10 mix-blend-overlay pointer-events-none" />
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
