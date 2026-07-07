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
        <div className="absolute inset-0 bg-[radial-gradient(rgba(14,60,246,0.06)_1.5px,transparent_1.5px)] [background-size:32px_32px] opacity-60" />
        <div className="absolute top-1/4 left-1/3 w-[500px] h-[500px] bg-blue-primary/10 rounded-full blur-[150px]" />
        <div className="absolute bottom-10 right-1/4 w-[400px] h-[400px] bg-cyan-glow/5 rounded-full blur-[120px]" />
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
              className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-navy/90 border border-cyan-glow/30 mb-6 lg:mb-8 w-fit mx-auto lg:mx-0 shadow-[0_0_15px_rgba(0,240,255,0.05)]"
            >
              <span className="w-2 h-2 rounded-full bg-cyan-glow animate-pulse" style={{ boxShadow: '0 0 8px var(--color-cyan-glow)' }} />
              <span className="text-cyan-glow text-[10px] font-extrabold tracking-[0.25em] uppercase">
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
              <span className="copper-text italic font-normal font-serif drop-shadow-[0_2px_10px_rgba(0,240,255,0.15)]">Gel Relief.</span>
            </motion.h1>

            {/* Clean body description */}
            <motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="text-gray/90 text-base sm:text-lg lg:text-xl leading-relaxed mb-8 lg:mb-10 max-w-xl mx-auto lg:mx-0"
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
                className="px-6 sm:px-8 py-3.5 sm:py-4 bg-gradient-to-r from-blue-primary to-blue-primary/80 hover:from-blue-primary hover:to-cyan-glow border border-cyan-glow/20 text-white font-bold text-xs sm:text-sm tracking-wider uppercase rounded-xl shadow-lg shadow-blue-primary/20 hover:shadow-cyan-glow/20 active:scale-[0.98] transition-all duration-300"
              >
                {t('hero.exploreIngredients')}
              </a>
              <a
                href="#about"
                className="px-6 sm:px-8 py-3.5 sm:py-4 border border-white/10 hover:border-cyan-glow/50 text-gray-light hover:text-white font-semibold text-xs sm:text-sm tracking-wider uppercase rounded-xl bg-white/5 hover:bg-white/10 active:scale-[0.98] transition-all duration-200 backdrop-blur-sm"
              >
                {t('hero.learnMore')}
              </a>
            </motion.div>
          </div>

          {/* Right Column - Visible on all devices, stacks beautifully below text on mobile */}
          <div className="lg:col-span-5 flex justify-center items-center relative w-full mt-8 lg:mt-0">
            {/* Background pulsating radial waves */}
            <div className="absolute -inset-4 rounded-full border border-cyan-glow/10 animate-ping opacity-30 pointer-events-none" style={{ animationDuration: '4s' }} />
            <div className="absolute -inset-10 rounded-full border border-blue-primary/5 animate-ping opacity-15 pointer-events-none" style={{ animationDuration: '7s' }} />
            
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="relative w-full max-w-[340px] sm:max-w-[420px] aspect-[4/5] flex items-center justify-center p-6 sm:p-8 organic-mask"
              style={{
                background: 'linear-gradient(135deg, #ffffff 0%, #f1f5f9 100%)',
                border: '3px solid rgba(14, 60, 246, 0.25)',
                boxShadow: '0 20px 50px rgba(14, 60, 246, 0.2)'
              }}
            >
              {/* Product Box */}
              <img
                src="/atsebol-photo.jpg"
                alt="Atsebol Active Gel Joint Relief product mockup"
                className="w-full max-h-[92%] object-contain relative z-10 drop-shadow-[0_15px_30px_rgba(7,15,38,0.25)] gpu-float"
              />
              
              {/* Soft underlying ambient spotlight */}
              <div className="absolute inset-0 bg-gradient-to-tr from-cyan-glow/5 to-blue-primary/5 mix-blend-overlay pointer-events-none" />
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
