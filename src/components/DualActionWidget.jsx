import { useState, useRef } from 'react';
import { motion, AnimatePresence, useInView } from 'framer-motion';
import { useTranslation } from 'react-i18next';

export default function DualActionWidget() {
  const { t } = useTranslation();
  const [phase, setPhase] = useState('cooling'); // 'cooling' or 'warming'
  const containerRef = useRef(null);
  const isInView = useInView(containerRef, { once: true, margin: '-100px' });

  // Floating particle helper (pure CSS translation to keep 0% CPU lag)
  const particles = Array.from({ length: 12 });

  return (
    <section id="dual-action" className="relative py-24 sm:py-32 overflow-hidden" ref={containerRef}>
      {/* Dynamic Background Spotlight based on Active Phase */}
      <div className="absolute inset-0 transition-all duration-1000 ease-in-out pointer-events-none">
        {phase === 'cooling' ? (
          <div className="absolute inset-0 bg-gradient-to-b from-midnight via-[#041e3d]/10 to-midnight">
            <div className="absolute top-1/4 left-1/4 w-[400px] h-[400px] bg-cyan-glow/5 rounded-full blur-[150px] transition-all duration-1000" />
            <div className="absolute bottom-1/4 right-1/4 w-[300px] h-[300px] bg-blue-primary/10 rounded-full blur-[120px] transition-all duration-1000" />
          </div>
        ) : (
          <div className="absolute inset-0 bg-gradient-to-b from-midnight via-[#3a1b05]/10 to-midnight">
            <div className="absolute top-1/4 left-1/4 w-[400px] h-[400px] bg-gold/5 rounded-full blur-[150px] transition-all duration-1000" />
            <div className="absolute bottom-1/4 right-1/4 w-[300px] h-[300px] bg-accent-red/10 rounded-full blur-[120px] transition-all duration-1000" />
          </div>
        )}
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center mb-16 sm:mb-20">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="flex items-center justify-center gap-3 mb-6"
          >
            <div className={`h-[1px] w-8 transition-colors duration-500 ${phase === 'cooling' ? 'bg-cyan-glow/40' : 'bg-gold/40'}`} />
            <span className={`text-xs tracking-[0.25em] uppercase font-bold transition-colors duration-500 ${phase === 'cooling' ? 'text-cyan-glow' : 'text-gold'}`}>
              {t('dualAction.subtitle', 'Visual Simulator')}
            </span>
            <div className={`h-[1px] w-8 transition-colors duration-500 ${phase === 'cooling' ? 'bg-cyan-glow/40' : 'bg-gold/40'}`} />
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 25 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-serif text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight mb-6"
          >
            <span className="text-white">{t('dualAction.title1', 'Experience the')} </span>
            <span className={`transition-all duration-500 italic font-serif font-normal ${phase === 'cooling' ? 'copper-text' : 'bg-gradient-to-r from-gold to-accent-red bg-clip-text text-fill-transparent'}`}>
              {t('dualAction.title2', 'Dual-Action Relief.')}
            </span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-gray text-base sm:text-lg max-w-2xl mx-auto leading-relaxed"
          >
            {t('dualAction.desc', 'Toggle the tabs below to simulate how Atsebol Active Gel works through two scientifically optimized phases.')}
          </motion.p>
        </div>

        {/* Phase Toggle Controls */}
        <div className="flex justify-center mb-12">
          <div className="inline-flex bg-navy/80 border border-blue-primary/20 rounded-2xl p-1.5 backdrop-blur-md relative overflow-hidden">
            <button
              onClick={() => setPhase('cooling')}
              className={`relative z-10 px-6 sm:px-8 py-3 rounded-xl text-xs sm:text-sm font-bold tracking-wider uppercase transition-all duration-300 ${
                phase === 'cooling' ? 'text-midnight font-black' : 'text-gray hover:text-white'
              }`}
            >
              {t('dualAction.cooling', 'Phase 1: Cooling')}
            </button>
            <button
              onClick={() => setPhase('warming')}
              className={`relative z-10 px-6 sm:px-8 py-3 rounded-xl text-xs sm:text-sm font-bold tracking-wider uppercase transition-all duration-300 ${
                phase === 'warming' ? 'text-midnight font-black' : 'text-gray hover:text-white'
              }`}
            >
              {t('dualAction.warming', 'Phase 2: Warming')}
            </button>

            {/* Slider Background - GPU Optimized Layout */}
            <motion.div
              layoutId="phaseSlider"
              transition={{ type: 'spring', stiffness: 380, damping: 30 }}
              className={`absolute top-1.5 bottom-1.5 left-1.5 rounded-xl transition-colors duration-500 ${
                phase === 'cooling' 
                  ? 'bg-gradient-to-r from-cyan-glow to-blue-primary shadow-[0_0_15px_rgba(0,240,255,0.4)]' 
                  : 'bg-gradient-to-r from-gold to-gold-light shadow-[0_0_15px_rgba(250,204,21,0.4)]'
              }`}
              style={{
                width: 'calc(50% - 6px)'
              }}
              animate={{
                x: phase === 'cooling' ? '0%' : '100%'
              }}
            />
          </div>
        </div>

        {/* Visual Display Panel */}
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          
          {/* Left interactive container simulating the skin layers */}
          <div className="lg:col-span-6 relative flex items-center justify-center p-8 premium-card border-blue-primary/20 bg-deep-navy/40 min-h-[360px] sm:min-h-[400px] overflow-hidden rounded-[32px]">
            {/* Visual grid representing skin cellular network */}
            <div className="absolute inset-0 bg-[radial-gradient(var(--color-navy)_1.5px,transparent_1.5px)] [background-size:24px_24px] opacity-20" />

            {/* GPU Particle Layer */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
              {particles.map((_, i) => {
                const duration = 5 + (i % 4) * 2.5;
                const delay = i * 0.5;
                const size = 4 + (i % 4) * 3;
                const left = `${5 + (i * 8.5) % 90}%`;
                
                return (
                  <span
                    key={i}
                    className={`absolute rounded-full transition-colors duration-500 ${
                      phase === 'cooling' ? 'bg-cyan-glow shadow-[0_0_8px_var(--color-cyan-glow)]' : 'bg-gold shadow-[0_0_8px_var(--color-gold)]'
                    }`}
                    style={{
                      left,
                      width: size,
                      height: size,
                      bottom: '-20px',
                      animation: `particleFloatUp ${duration}s linear infinite`,
                      animationDelay: `${delay}s`,
                      willChange: 'transform, opacity'
                    }}
                  />
                );
              })}
            </div>

            {/* Micro Skin Layer Diagram */}
            <div className="relative z-10 w-full max-w-sm flex flex-col gap-6">
              {/* Epidermis - Topical Layer */}
              <div className="border border-blue-primary/10 bg-navy/40 rounded-2xl p-4 relative overflow-hidden">
                <span className="text-[10px] text-gray/50 uppercase tracking-widest block mb-2 font-mono">Topical Layer</span>
                <div className="flex items-center justify-between">
                  <span className="text-sm font-semibold text-white">Epidermis</span>
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded border transition-all duration-500 uppercase ${
                    phase === 'cooling' ? 'text-cyan-glow border-cyan-glow/30 bg-cyan-glow/5' : 'text-gold border-gold/30 bg-gold/5'
                  }`}>
                    {phase === 'cooling' ? 'Gel Applied' : 'Deep Absorption'}
                  </span>
                </div>
                {/* Gel layer animation */}
                <div className={`h-1.5 rounded-full mt-3 transition-all duration-500 ${
                  phase === 'cooling' ? 'bg-cyan-glow shadow-[0_0_10px_var(--color-cyan-glow)] w-full' : 'bg-gold-light w-full'
                }`} />
              </div>

              {/* Dermis - Nerve Receptor Layer */}
              <div className="border border-blue-primary/10 bg-navy/40 rounded-2xl p-4 relative overflow-hidden">
                <span className="text-[10px] text-gray/50 uppercase tracking-widest block mb-2 font-mono">Receptor Layer</span>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-semibold text-white">Dermis</span>
                  <span className="text-[10px] font-medium text-gray/70">TRPM8/TRPV1 Channels</span>
                </div>
                
                {/* Pulse wave visualizer */}
                <div className="relative h-12 flex items-center justify-center bg-midnight/50 rounded-lg overflow-hidden border border-white/5">
                  <AnimatePresence mode="wait">
                    {phase === 'cooling' ? (
                      <motion.div
                        key="coolingWave"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="absolute inset-0 flex items-center justify-around px-4"
                      >
                        {[0, 1, 2, 3].map((bar) => (
                          <span
                            key={bar}
                            className="w-1.5 h-6 bg-cyan-glow rounded-full animate-pulse"
                            style={{ animationDelay: `${bar * 0.15}s` }}
                          />
                        ))}
                        <span className="text-[11px] font-bold text-cyan-glow tracking-widest uppercase">Numbing Pain Signals</span>
                      </motion.div>
                    ) : (
                      <motion.div
                        key="warmingWave"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="absolute inset-0 flex items-center justify-around px-4"
                      >
                        {[0, 1, 2, 3].map((ring) => (
                          <span
                            key={ring}
                            className="w-4 h-4 rounded-full border border-gold animate-ping opacity-60"
                            style={{ animationDelay: `${ring * 0.3}s` }}
                          />
                        ))}
                        <span className="text-[11px] font-bold text-gold tracking-widest uppercase">Boosting Circulation</span>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>

              {/* Subcutis - Deep Muscle & Blood Vessel Layer */}
              <div className="border border-blue-primary/10 bg-navy/40 rounded-2xl p-4 relative overflow-hidden">
                <span className="text-[10px] text-gray/50 uppercase tracking-widest block mb-2 font-mono">Muscle Layer</span>
                <div className="flex items-center justify-between">
                  <span className="text-sm font-semibold text-white">Deep Muscle & Capillaries</span>
                  <span className={`text-[10px] font-bold uppercase transition-colors duration-500 ${
                    phase === 'cooling' ? 'text-gray/50' : 'text-green-active'
                  }`}>
                    {phase === 'cooling' ? 'Protected' : 'Toxins Flushed'}
                  </span>
                </div>
                {/* Capillary width animation */}
                <div className="flex items-center gap-2 mt-3">
                  <span className="text-[9px] text-gray/50 font-mono">Capillary Flow</span>
                  <div className="flex-1 bg-midnight h-3 rounded-full relative overflow-hidden border border-white/5 flex items-center">
                    <div className={`h-full rounded-full transition-all duration-500 ${
                      phase === 'cooling' ? 'bg-blue-primary w-1/3' : 'bg-gradient-to-r from-gold to-accent-red w-full'
                    }`} />
                  </div>
                </div>
              </div>

            </div>
          </div>

          {/* Right descriptions card */}
          <div className="lg:col-span-6 flex flex-col justify-center">
            <AnimatePresence mode="wait">
              {phase === 'cooling' ? (
                <motion.div
                  key="coolDesc"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.4 }}
                  className="space-y-6"
                >
                  <span className="inline-block text-xs font-bold tracking-widest px-3 py-1.5 rounded-lg bg-cyan-glow/10 text-cyan-glow border border-cyan-glow/20 uppercase">
                    {t('dualAction.sensation', 'Sensation')}: {t('dualAction.coolSensation', 'Ice-cool & Numbing')}
                  </span>
                  
                  <h3 className="font-serif text-3xl font-extrabold text-white">
                    {t('dualAction.coolingTitle', 'Cooling Counter-Irritant')}
                  </h3>

                  <p className="text-gray text-base leading-relaxed">
                    {t('dualAction.coolingDesc', 'Immediately on application, the natural Peppermint Crystals (Pudina Satva) and Eucalyptus (Nilgiri) oil start evaporating. This quick drop in localized temperature stimulates cold-sensitive TRPM8 receptors, which effectively blocks pain gates in the nervous system to soothe aches instantly.')}
                  </p>

                  <div className="pt-4 border-t border-navy/40 grid grid-cols-2 gap-4">
                    <div>
                      <h4 className="text-white text-xs font-bold uppercase tracking-wider mb-2">
                        {t('dualAction.activeBotanicals', 'Active Botanicals')}
                      </h4>
                      <p className="text-cyan-glow text-sm font-semibold font-serif">Pudina Satva & Nilgiri Oil</p>
                    </div>
                    <div>
                      <h4 className="text-white text-xs font-bold uppercase tracking-wider mb-2">
                        Topical Target
                      </h4>
                      <p className="text-cyan-glow text-sm font-semibold font-serif">Topical Nerve Block</p>
                    </div>
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  key="warmDesc"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.4 }}
                  className="space-y-6"
                >
                  <span className="inline-block text-xs font-bold tracking-widest px-3 py-1.5 rounded-lg bg-gold/10 text-gold border border-gold/20 uppercase">
                    {t('dualAction.sensation', 'Sensation')}: {t('dualAction.warmSensation', 'Therapeutic & Relaxing')}
                  </span>

                  <h3 className="font-serif text-3xl font-extrabold text-white">
                    {t('dualAction.warmingTitle', 'Deep Tissue Vasodilation')}
                  </h3>

                  <p className="text-gray text-base leading-relaxed">
                    {t('dualAction.warmingDesc', 'Following the cooling phase, Camphor (Kapoor) and Capsicum (Mircha) extract activate the warming TRPV1 receptors. This dilates capillaries and speeds up micro-circulation to the joints and muscles, flushing out stiffness-inducing lactic acid while delivering nutrient-rich oxygen.')}
                  </p>

                  <div className="pt-4 border-t border-navy/40 grid grid-cols-2 gap-4">
                    <div>
                      <h4 className="text-white text-xs font-bold uppercase tracking-wider mb-2">
                        {t('dualAction.activeBotanicals', 'Active Botanicals')}
                      </h4>
                      <p className="text-gold text-sm font-semibold font-serif">Kapoor & Mircha Extract</p>
                    </div>
                    <div>
                      <h4 className="text-white text-xs font-bold uppercase tracking-wider mb-2">
                        Topical Target
                      </h4>
                      <p className="text-gold text-sm font-semibold font-serif">Capillaries & Deep Muscle</p>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

        </div>

      </div>
    </section>
  );
}
