import { useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { useTranslation } from 'react-i18next';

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
        <svg viewBox="0 0 24 24" className="w-8 h-8" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z" />
        </svg>
      ),
      title: t('about.features.f1.title'),
      desc: t('about.features.f1.desc'),
    },
    {
      icon: (
        <svg viewBox="0 0 24 24" className="w-8 h-8" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path strokeLinecap="round" strokeLinejoin="round" d="M15.362 5.214A8.252 8.252 0 0112 21 8.25 8.25 0 016.038 7.048 8.287 8.287 0 009 9.6a8.983 8.983 0 013.361-6.867 8.21 8.21 0 003 2.48z" />
        </svg>
      ),
      title: t('about.features.f2.title'),
      desc: t('about.features.f2.desc'),
    },
    {
      icon: (
        <svg viewBox="0 0 24 24" className="w-8 h-8" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12c0 1.268-.63 2.39-1.593 3.068a3.745 3.745 0 01-1.043 3.296 3.745 3.745 0 01-3.296 1.043A3.745 3.745 0 0112 21c-1.268 0-2.39-.63-3.068-1.593a3.746 3.746 0 01-3.296-1.043 3.745 3.745 0 01-1.043-3.296A3.745 3.745 0 013 12c0-1.268.63-2.39 1.593-3.068a3.745 3.745 0 011.043-3.296 3.746 3.746 0 013.296-1.043A3.746 3.746 0 0112 3c1.268 0 2.39.63 3.068 1.593a3.746 3.746 0 013.296 1.043 3.746 3.746 0 011.043 3.296A3.745 3.745 0 0121 12z" />
        </svg>
      ),
      title: t('about.features.f3.title'),
      desc: t('about.features.f3.desc'),
    },
  ];

  return (
    <section id="about" className="relative py-20 md:py-32 lg:py-40 overflow-hidden" ref={ref}>
      {/* Background divider */}
      <div className="absolute top-0 left-0 right-0 section-divider" />
      <div className="absolute bottom-1/4 right-0 w-80 h-80 bg-blue-primary/5 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute top-1/4 left-0 w-64 h-64 bg-cyan-glow/3 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        
        {/* Modern Center Header */}
        <div className="text-center mb-16 md:mb-24">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="flex items-center justify-center gap-3 mb-6"
          >
            <div className="h-[1px] w-8 bg-cyan-glow/40" />
            <span className="text-cyan-glow text-xs tracking-[0.25em] uppercase font-bold">{t('about.subtitle')}</span>
            <div className="h-[1px] w-8 bg-cyan-glow/40" />
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 25 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-serif text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight mb-6 md:mb-8"
          >
            <span className="text-white">{t('about.title1')}</span>
            <span className="copper-text italic font-serif font-normal">{t('about.title2')}</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-gray text-base sm:text-lg max-w-2xl mx-auto leading-relaxed"
          >
            {t('about.description')}
          </motion.p>
        </div>

        {/* Interactive Model Display */}
        <div className="mb-20 md:mb-24 grid lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          
          {/* Left Block - Silhouette Visualizer */}
          <div className="lg:col-span-5 premium-card bg-deep-navy/35 p-6 sm:p-8 flex items-center justify-center overflow-hidden border border-blue-primary/20 rounded-[32px] min-h-[380px] sm:min-h-[420px]">
            <div className="absolute inset-0 bg-gradient-to-tr from-blue-primary/10 via-transparent to-cyan-glow/10 pointer-events-none" />
            
            <div className="relative w-full max-w-[180px] sm:max-w-[200px] select-none">
              <svg viewBox="0 0 200 400" className="w-full h-auto text-blue-primary/20 stroke-current fill-none" strokeWidth="2">
                <defs>
                  <radialGradient id="bodyGrad" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stopColor="var(--color-cyan-glow)" stopOpacity="0.45" />
                    <stop offset="100%" stopColor="var(--color-blue-primary)" stopOpacity="0.05" />
                  </radialGradient>
                </defs>
                <g className="opacity-80">
                  {/* Chest / Torso scan */}
                  <path d="M90 60 C90 60 110 60 110 60 C118 75 125 110 115 150 C110 170 90 170 85 150 C75 110 82 75 90 60 Z" fill="url(#bodyGrad)" stroke="var(--color-blue-primary)" strokeWidth="1.5" opacity="0.4" />
                  {/* Head */}
                  <circle cx="100" cy="38" r="14" fill="url(#bodyGrad)" stroke="var(--color-blue-primary)" strokeWidth="1.5" opacity="0.4" />
                  {/* Spine */}
                  <path d="M100 55 L100 175" stroke="var(--color-cyan-glow)" strokeWidth="2.5" strokeDasharray="4,4" opacity="0.5" />
                  
                  {/* Left arm */}
                  <path d="M85 75 L55 105 L35 140" stroke="var(--color-blue-primary)" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" opacity="0.25" />
                  <path d="M85 75 L55 105 L35 140" stroke="var(--color-cyan-glow)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" opacity="0.6" />
                  
                  {/* Right arm */}
                  <path d="M115 75 L145 105 L165 140" stroke="var(--color-blue-primary)" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" opacity="0.25" />
                  <path d="M115 75 L145 105 L165 140" stroke="var(--color-cyan-glow)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" opacity="0.6" />
                  
                  {/* Left Leg */}
                  <path d="M90 175 L85 250 L75 330 L65 340" stroke="var(--color-blue-primary)" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" opacity="0.25" />
                  <path d="M90 175 L85 250 L75 330 L65 340" stroke="var(--color-cyan-glow)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" opacity="0.6" />
                  
                  {/* Right Leg */}
                  <path d="M110 175 L115 250 L125 330 L135 340" stroke="var(--color-blue-primary)" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" opacity="0.25" />
                  <path d="M110 175 L115 250 L125 330 L135 340" stroke="var(--color-cyan-glow)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" opacity="0.6" />
                </g>
              </svg>

              {joints.map((joint) => {
                const isSelected = selectedJointId === joint.id;
                return (
                  <button
                    key={joint.id}
                    onClick={() => setSelectedJointId(joint.id)}
                    className="absolute w-7 h-7 -translate-x-1/2 -translate-y-1/2 focus:outline-none cursor-pointer group z-20"
                    style={{ left: joint.x, top: joint.y }}
                  >
                    <span className={`absolute inset-0 rounded-full bg-cyan-glow transition-all duration-500 animate-ping opacity-75 ${isSelected ? 'scale-150' : 'hidden group-hover:block scale-100'}`} />
                    <span className={`absolute inset-0 rounded-full bg-cyan-glow/30 transition-all duration-300 ${isSelected ? 'scale-150 opacity-40' : 'scale-100 opacity-10 group-hover:scale-125'}`} />
                    <span className={`absolute top-1.5 left-1.5 w-4 h-4 rounded-full border-2 border-midnight transition-all duration-300 ${isSelected ? 'bg-green-active scale-125 shadow-[0_0_12px_rgba(16,185,129,0.8)]' : 'bg-cyan-glow/60 group-hover:bg-green-active group-hover:scale-110'}`} />
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right Block - Clean Panel (No backdrop-blur to avoid scroll lag) */}
          <div className="lg:col-span-7">
            <div className="premium-card p-6 sm:p-10 lg:p-12 border border-blue-primary/20 rounded-[32px] bg-deep-navy relative overflow-hidden flex flex-col justify-between h-full min-h-[320px] sm:min-h-[380px]">
              <div>
                <span className="text-cyan-glow text-xs tracking-[0.25em] uppercase font-bold mb-4 block">
                  {currentLang === 'ru' ? 'Направленное Облегчение' : 'Targeted Relief Area'}
                </span>
                <h3 className="font-serif text-3xl font-extrabold text-white mb-6">
                  {activeJoint.name}
                </h3>
                <p className="text-gray text-base sm:text-lg leading-relaxed mb-8">
                  {activeJoint.desc}
                </p>
              </div>

              <div className="flex items-center gap-3 border-t border-white/5 pt-6 text-gray text-xs tracking-wider">
                <svg viewBox="0 0 24 24" className="w-5 h-5 text-cyan-glow/60 fill-none stroke-current" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15.042 21.672L13.684 16.6m0 0l-2.51 2.225.569-9.47 5.227 7.917-3.286-1.39zM8.678 16.276a9 9 0 11.258.261l-.258-.261z" />
                </svg>
                <span>
                  {currentLang === 'ru' ? 'Выберите другую точку на макете слева' : 'Select a joint hotspot to inspect the herbal mechanism'}
                </span>
              </div>
            </div>
          </div>

        </div>

        {/* Feature Highlights Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {features.map((feature) => (
            <div key={feature.title} className="premium-card premium-card-hover p-8 lg:p-10 border border-blue-primary/15 rounded-3xl">
              <div className="text-cyan-glow mb-6 inline-flex p-3 rounded-xl bg-navy/60 border border-blue-primary/20">
                {feature.icon}
              </div>
              <h3 className="font-serif text-xl font-bold text-white mb-4">
                {feature.title}
              </h3>
              <p className="text-gray text-sm leading-relaxed">
                {feature.desc}
              </p>
            </div>
          ))}
        </div>

        {/* Stats Dashboard */}
        <div className="mt-20 border-t border-b border-navy/40 py-10 grid grid-cols-2 md:grid-cols-4 gap-8">
          {[
            { value: t('about.stats.s1.value'), label: t('about.stats.s1.label') },
            { value: t('about.stats.s2.value'), label: t('about.stats.s2.label') },
            { value: t('about.stats.s3.value'), label: t('about.stats.s3.label') },
            { value: t('about.stats.s4.value'), label: t('about.stats.s4.label') },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-3xl lg:text-4xl font-serif font-black gold-text mb-2">
                {stat.value}
              </div>
              <p className="text-gray text-xs tracking-wider uppercase">{stat.label}</p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
