import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import wintergreenImg from '../assets/ingredients/wintergreen.png';
import devdaruImg from '../assets/ingredients/devdaru.png';
import guggulImg from '../assets/ingredients/guggul.png';
import nilgiriImg from '../assets/ingredients/nilgiri.png';
import pudinaImg from '../assets/ingredients/pudina.png';
import camphorImg from '../assets/ingredients/camphor.png';
import capsicumImg from '../assets/ingredients/capsicum.png';

export default function Ingredients() {
  const { t } = useTranslation();
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });

  const ingredients = [
    {
      name: t('ingredients.items.i1.name'),
      latin: 'Gaultheria procumbens',
      dose: '80 mg',
      icon: wintergreenImg,
      color: '#ff6b35',
      description: t('ingredients.items.i1.desc'),
    },
    {
      name: t('ingredients.items.i2.name'),
      latin: 'Cedrus deodara',
      dose: '40 mg',
      icon: devdaruImg,
      color: '#8ab17d',
      description: t('ingredients.items.i2.desc'),
    },
    {
      name: t('ingredients.items.i3.name'),
      latin: 'Boswellia serrata',
      dose: '5 mg',
      icon: guggulImg,
      color: '#ff9f1c',
      description: t('ingredients.items.i3.desc'),
    },
    {
      name: t('ingredients.items.i4.name'),
      latin: 'Eucalyptus globules',
      dose: '10 mg',
      icon: nilgiriImg,
      color: '#2ec4b6',
      description: t('ingredients.items.i4.desc'),
    },
    {
      name: t('ingredients.items.i5.name'),
      latin: 'Mentha piperita',
      dose: '20 mg',
      icon: pudinaImg,
      color: '#2a9d8f',
      description: t('ingredients.items.i5.desc'),
    },
    {
      name: t('ingredients.items.i6.name'),
      latin: 'Cinnamomum camphora',
      dose: '40 mg',
      icon: camphorImg,
      color: '#ffb703',
      description: t('ingredients.items.i6.desc'),
    },
    {
      name: t('ingredients.items.i7.name'),
      latin: 'Capsicum annuum',
      dose: '1 mg',
      icon: capsicumImg,
      color: '#e76f51',
      description: t('ingredients.items.i7.desc'),
    },
  ];

  return (
    <section id="ingredients" className="relative py-32 lg:py-40 overflow-hidden" ref={ref}>
      {/* Background divider */}
      <div className="absolute top-0 left-0 right-0 section-divider" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-blue-primary/4 rounded-full blur-[160px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center mb-24">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="flex items-center justify-center gap-3 mb-6"
          >
            <div className="h-[1px] w-8 bg-blue-primary/40" />
            <span className="text-cyan-glow text-xs tracking-[0.25em] uppercase font-bold">
              {t('ingredients.subtitle')}
            </span>
            <div className="h-[1px] w-8 bg-blue-primary/40" />
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 25 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-serif text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight mb-8"
          >
            <span className="text-white">{t('ingredients.title1')}</span>
            <br />
            <span className="copper-text italic font-serif font-normal">{t('ingredients.title2')}</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-gray text-lg max-w-2xl mx-auto leading-relaxed"
          >
            {t('ingredients.description')}
          </motion.p>
        </div>

        {/* Redesigned Apothecary Apothecary-style Grid (Minimal and high contrast) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {ingredients.map((ingredient, index) => (
            <motion.div
              key={ingredient.name}
              initial={{ opacity: 0, y: 35 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.1 + index * 0.08 }}
              className="premium-card premium-card-hover border border-blue-primary/15 rounded-[32px] p-8 flex flex-col justify-between min-h-[380px]"
            >
              <div>
                {/* Visual Header with botanical icon mask */}
                <div className="flex items-start justify-between mb-8">
                  <div className="relative w-16 h-16 rounded-2xl overflow-hidden bg-midnight border border-blue-primary/20 flex items-center justify-center p-1.5">
                    <img
                      src={ingredient.icon}
                      alt={ingredient.name}
                      className="w-full h-full object-contain mix-blend-lighten opacity-80"
                    />
                    <div 
                      className="absolute inset-0 opacity-15"
                      style={{ backgroundColor: ingredient.color }} 
                    />
                  </div>
                  
                  {/* Dose Badge */}
                  <span className="text-cyan-glow text-xs font-bold bg-cyan-glow/5 px-3 py-1.5 rounded-lg border border-cyan-glow/20 uppercase tracking-wider">
                    {ingredient.dose}
                  </span>
                </div>

                {/* Latin Nomenclature */}
                <p className="text-gray/60 text-xs italic tracking-wider uppercase mb-1.5 font-sans">
                  {ingredient.latin}
                </p>

                {/* Name */}
                <h3 className="font-serif text-2xl font-bold text-white mb-4">
                  {ingredient.name}
                </h3>
              </div>

              {/* Description directly visible (No confusing flip mechanic) */}
              <p className="text-gray text-sm leading-relaxed mt-auto pt-4 border-t border-navy/40">
                {ingredient.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Composition Summary */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.6 }}
          className="mt-20 premium-card p-8 flex flex-col sm:flex-row items-center justify-between gap-6 border border-blue-primary/20 rounded-[32px] bg-gradient-to-r from-deep-navy to-navy"
        >
          <div className="flex items-center gap-3">
            <div className="w-2.5 h-2.5 rounded-full bg-cyan-glow" style={{ boxShadow: '0 0 10px var(--color-cyan-glow)' }} />
            <span className="text-gray-light text-sm tracking-wider font-semibold">
              {t('ingredients.totalTitle')}
            </span>
          </div>
          <div className="font-serif text-2xl font-bold copper-text text-center sm:text-right">
            {t('ingredients.totalValue')}
          </div>
        </motion.div>

      </div>
    </section>
  );
}
