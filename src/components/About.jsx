import { useRef, useState, useCallback } from 'react';
import { motion, useInView, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { useTranslation } from 'react-i18next';

function TiltCard3D({ children, className = '' }) {
  const cardRef = useRef(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [8, -8]), { stiffness: 200, damping: 25 });
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-8, 8]), { stiffness: 200, damping: 25 });
  const glowX = useSpring(useTransform(mouseX, [-0.5, 0.5], [0, 100]), { stiffness: 200, damping: 25 });
  const glowY = useSpring(useTransform(mouseY, [-0.5, 0.5], [0, 100]), { stiffness: 200, damping: 25 });

  const handleMouseMove = useCallback((e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  }, [mouseX, mouseY]);

  const handleMouseLeave = useCallback(() => {
    mouseX.set(0);
    mouseY.set(0);
  }, [mouseX, mouseY]);

  return (
    <div style={{ perspective: '1000px' }}>
      <motion.div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
        className={className}
      >
        {/* Dynamic light glow following mouse */}
        <motion.div
          className="absolute inset-0 pointer-events-none rounded-[20px] opacity-0 group-hover:opacity-100 transition-opacity duration-500"
          style={{
            background: useTransform(
              [glowX, glowY],
              ([x, y]) => `radial-gradient(circle at ${x}% ${y}%, rgba(249,115,22,0.08) 0%, transparent 60%)`
            ),
          }}
        />
        {children}
      </motion.div>
    </div>
  );
}

const jointsData = {
  en: [
    { id: 'knee', name: 'Knee Joint', x: '58%', y: '65%', desc: 'Wintergreen oil (methyl salicylate) and Salai Guggul reduce swelling, improve lubrication, and soothe friction pain during running, walking, or cycling.' },
    { id: 'back', name: 'Lower Back', x: '50%', y: '44%', desc: 'Mircha (capsicum) and Kapoor deliver soothing heat deep into lower back muscles, releasing tight knots and relieving chronic dull aches.' },
    { id: 'shoulder', name: 'Shoulder & Neck', x: '43%', y: '22%', desc: 'Eucalyptus (Nilgiri) and Peppermint relax stiff shoulder muscles and neck strain caused by long office hours or athletic exhaustion.' },
    { id: 'elbow', name: 'Elbow & Wrist', x: '26%', y: '30%', desc: 'Devdaru oil alleviates stiffness and inflammation in tendons and ligaments, restoring full joint flexibility for golf or tennis elbow.' },
    { id: 'ankle', name: 'Ankle & Foot', x: '60%', y: '82%', desc: 'Gandhapura and Kapoor soothe sprains and strain in ligaments, relieving foot arches and ankles after intensive workouts.' }
  ],
  ru: [
    { id: 'knee', name: 'Коленный сустав', x: '58%', y: '65%', desc: 'Масло гандхапуры (метилсалицилат) и босвеллия снимают отек, улучшают смазку сустава и устраняют боль от трения при ходьбе и беге.' },
    { id: 'back', name: 'Поясница и спина', x: '50%', y: '44%', desc: 'Мирча (стручковый перец) и камфора обеспечивают глубокий прогрев мышц поясницы, расслабляя мышечные спазмы и купируя ноющую боль.' },
    { id: 'shoulder', name: 'Шея и плечи', x: '43%', y: '22%', desc: 'Эвкалипт (нилгири) и перечная мята быстро снимают зажатость мышц шейно-плечевой зоны от сидячей работы или силовых тренировок.' },
    { id: 'elbow', name: 'Локти и запястья', x: '26%', y: '30%', desc: 'Масло девдару устраняет скованность и воспаление в связках и сухожилиях, возвращая гибкость суставам при теннисном или гольф-локте.' },
    { id: 'ankle', name: 'Голеностоп', x: '60%', y: '82%', desc: 'Гандхапура и камфора помогают при растяжениях связок голеностопа, быстро успокаивая ногу после интенсивных физических нагрузок.' }
  ]
};

export default function About() {
  const { t, i18n } = useTranslation();
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const [selectedJointId, setSelectedJointId] = useState('knee');

  const currentLang = i18n.language?.startsWith('ru') ? 'ru' : 'en';
  const joints = jointsData[currentLang];
  const activeJoint = joints.find(j => j.id === selectedJointId) || joints[0];

  const features = [
    {
      icon: (
        <svg viewBox="0 0 40 40" className="w-10 h-10" fill="none">
          <circle cx="20" cy="20" r="18" stroke="currentColor" strokeWidth="1" opacity="0.3" />
          <path d="M15 20 Q20 10 25 20 Q20 15 15 20Z" fill="currentColor" opacity="0.6" />
          <path d="M20 12 L20 28 M14 20 L26 20" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      ),
      title: t('about.features.f1.title'),
      desc: t('about.features.f1.desc'),
    },
    {
      icon: (
        <svg viewBox="0 0 40 40" className="w-10 h-10" fill="none">
          <circle cx="20" cy="20" r="18" stroke="currentColor" strokeWidth="1" opacity="0.3" />
          <path d="M12 28 L16 18 L20 24 L24 14 L28 22" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      ),
      title: t('about.features.f2.title'),
      desc: t('about.features.f2.desc'),
    },
    {
      icon: (
        <svg viewBox="0 0 40 40" className="w-10 h-10" fill="none">
          <circle cx="20" cy="20" r="18" stroke="currentColor" strokeWidth="1" opacity="0.3" />
          <path d="M20 12 C20 12 12 18 12 24 C12 28 16 30 20 28 C24 30 28 28 28 24 C28 18 20 12 20 12Z" fill="currentColor" opacity="0.2" stroke="currentColor" strokeWidth="1" />
        </svg>
      ),
      title: t('about.features.f3.title'),
      desc: t('about.features.f3.desc'),
    },
  ];

  return (
    <section id="about" className="relative py-40 lg:py-48 overflow-hidden" ref={ref}>
      {/* Background decorations */}
      <div className="absolute top-0 left-0 right-0 section-divider" />
      <div className="absolute top-1/3 right-0 w-72 h-72 bg-gold/3 rounded-full blur-[120px]" />
      <motion.div
        animate={{ y: [0, -30, 0], x: [0, 20, 0] }}
        transition={{ duration: 15, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute top-1/4 left-10 w-48 h-48 bg-emerald/3 rounded-full blur-[100px]"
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
              className="h-[1px] bg-gold/50"
            />
            <span className="text-gold text-xs tracking-[0.3em] uppercase">{t('about.subtitle')}</span>
            <motion.div
              initial={{ width: 0 }}
              animate={isInView ? { width: 32 } : {}}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="h-[1px] bg-gold/50"
            />
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 40 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold mb-8"
          >
            <span className="text-white">{t('about.title1')}</span>
            <span className="italic gold-text animate-neon-breathe">{t('about.title2')}</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-gray-light text-lg max-w-2xl mx-auto leading-relaxed"
          >
            {t('about.description')}
          </motion.p>
        </div>

        {/* Interactive Joint Selector */}
        <div className="mb-24 grid lg:grid-cols-2 gap-12 items-stretch">
          {/* Left Column - SVG Wireframe */}
          <div className="relative glass-card bg-midnight/40 p-10 flex items-center justify-center overflow-hidden border border-emerald/10 shadow-[0_0_50px_rgba(0,245,212,0.05)] rounded-[24px]">
            {/* Ambient Background glows */}
            <div className="absolute inset-0 bg-gradient-to-tr from-emerald/5 via-transparent to-gold/5 pointer-events-none" />
            
            {/* SVG Wireframe */}
            <div className="relative w-full max-w-[240px] select-none">
              <svg viewBox="0 0 200 400" className="w-full h-auto text-emerald/30 stroke-current fill-none" strokeWidth="1.5">
                {/* Head */}
                <circle cx="100" cy="40" r="14" />
                {/* Spine */}
                <path d="M100 54 L100 170" strokeWidth="2" />
                {/* Chest/Ribs */}
                <path d="M85 85 Q100 78 115 85 M80 105 Q100 98 120 105 M80 125 Q100 118 120 125 M85 145 Q100 138 115 145" opacity="0.5" />
                {/* Pelvis */}
                <path d="M85 170 L115 170 L100 195 Z" opacity="0.6" fill="currentColor" fillOpacity="0.1" />
                {/* Left Arm */}
                <path d="M82 75 L52 110 L32 140" strokeLinecap="round" />
                {/* Right Arm */}
                <path d="M118 75 L148 105 L162 135" strokeLinecap="round" />
                {/* Left Leg */}
                <path d="M92 190 L85 260 L78 335 L68 345" strokeLinecap="round" />
                {/* Right Leg */}
                <path d="M108 190 L115 255 L120 325 L130 338" strokeLinecap="round" />
              </svg>

              {/* Pulsing hotspots */}
              {joints.map((joint) => {
                const isSelected = selectedJointId === joint.id;
                return (
                  <button
                    key={joint.id}
                    onClick={() => setSelectedJointId(joint.id)}
                    className="absolute w-8 h-8 -translate-x-1/2 -translate-y-1/2 focus:outline-none cursor-pointer group"
                    style={{ left: joint.x, top: joint.y }}
                  >
                    <span className={`absolute inset-0 rounded-full bg-emerald transition-all duration-300 ${isSelected ? 'scale-150 opacity-30 animate-ping' : 'scale-100 opacity-10 group-hover:scale-125'}`} />
                    <span className={`absolute top-2 left-2 w-4 h-4 rounded-full border-2 border-midnight transition-all duration-300 ${isSelected ? 'bg-gold scale-125' : 'bg-emerald group-hover:bg-gold'}`} />
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right Column - Target Joint Relief Card */}
          <div className="flex flex-col justify-center">
            <motion.div
              key={selectedJointId}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
              className="glass-card-3d p-8 lg:p-12 border border-emerald/15 shadow-[0_15px_40px_rgba(0,245,212,0.06)] bg-midnight/60 backdrop-blur-xl h-full flex flex-col justify-between"
            >
              {/* Corner Glowing accents */}
              <div className="absolute -top-10 -right-10 w-24 h-24 bg-emerald/10 rounded-full blur-2xl" />
              <div className="absolute -bottom-10 -left-10 w-24 h-24 bg-gold/5 rounded-full blur-2xl" />

              <div>
                <span className="text-gold text-xs tracking-[0.25em] uppercase font-bold mb-3 block">
                  {currentLang === 'ru' ? 'Направленное Облегчение' : 'Targeted Joint Relief'}
                </span>
                <h3 className="font-serif text-3xl font-bold text-white mb-6">
                  {activeJoint.name}
                </h3>
                <p className="text-gray-light text-base leading-relaxed mb-8">
                  {activeJoint.desc}
                </p>
              </div>

              {/* Action Hint */}
              <div className="flex items-center gap-3 border-t border-white/5 pt-6 text-gray text-xs tracking-wider">
                <svg viewBox="0 0 24 24" className="w-5 h-5 text-emerald animate-pulse fill-none stroke-current" strokeWidth="2">
                  <circle cx="12" cy="12" r="10" />
                  <path d="M12 8v4l3 3" />
                </svg>
                <span>
                  {currentLang === 'ru' ? 'Выберите другую точку на макете слева' : 'Click other hotspots on the diagram to explore'}
                </span>
              </div>
            </motion.div>
          </div>
        </div>

        {/* 3D Features Grid */}
        <div className="grid md:grid-cols-3 gap-8 lg:gap-10">
          {features.map((feature, i) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 50, rotateX: -10 }}
              animate={isInView ? { opacity: 1, y: 0, rotateX: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.3 + i * 0.2 }}
            >
              <TiltCard3D className="glass-card glass-card-hover p-10 lg:p-12 text-center group cursor-default h-full">
                <motion.div
                  whileHover={{ scale: 1.15, rotate: 5, y: -5 }}
                  transition={{ type: 'spring', stiffness: 300, damping: 15 }}
                  className="text-gold mb-8 flex justify-center"
                  style={{ transform: 'translateZ(30px)' }}
                >
                  {feature.icon}
                </motion.div>
                <h3
                  className="font-serif text-xl font-semibold text-white mb-5 group-hover:text-gold-light transition-colors duration-300"
                  style={{ transform: 'translateZ(20px)' }}
                >
                  {feature.title}
                </h3>
                <p
                  className="text-gray text-sm leading-relaxed"
                  style={{ transform: 'translateZ(10px)' }}
                >
                  {feature.desc}
                </p>

                {/* Bottom glow line */}
                <motion.div
                  className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-[2px] bg-gradient-to-r from-transparent via-gold/50 to-transparent group-hover:w-3/4 transition-all duration-700"
                />
              </TiltCard3D>
            </motion.div>
          ))}
        </div>

        {/* Stats Bar with 3D depth */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="mt-24 lg:mt-28 glass-card-3d p-10 lg:p-12 grid grid-cols-2 md:grid-cols-4 gap-10"
          style={{ perspective: '800px' }}
        >
          {[
            { value: t('about.stats.s1.value'), label: t('about.stats.s1.label') },
            { value: t('about.stats.s2.value'), label: t('about.stats.s2.label') },
            { value: t('about.stats.s3.value'), label: t('about.stats.s3.label') },
            { value: t('about.stats.s4.value'), label: t('about.stats.s4.label') },
          ].map((stat, i) => (
            <motion.div
              key={stat.label}
              className="text-center"
              whileHover={{ scale: 1.05, y: -4 }}
              transition={{ type: 'spring', stiffness: 300, damping: 20 }}
            >
              <motion.div
                initial={{ scale: 0, rotateY: -90 }}
                animate={isInView ? { scale: 1, rotateY: 0 } : {}}
                transition={{ delay: 1 + i * 0.15, type: 'spring', stiffness: 200 }}
                className="text-3xl lg:text-5xl font-serif font-bold gold-text mb-3"
              >
                {stat.value}
              </motion.div>
              <p className="text-gray text-xs tracking-wider uppercase">{stat.label}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
