import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTranslation } from 'react-i18next';

export default function Navbar() {
  const { t, i18n } = useTranslation();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('');

  const navLinks = [
    { name: t('navbar.about'), href: '#about' },
    { name: t('navbar.science'), href: '#science' },
    { name: t('navbar.ingredients'), href: '#ingredients' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);

    const sections = navLinks.map(link => link.href.slice(1));
    const observerCallback = (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    };

    const observerOptions = {
      root: null,
      rootMargin: '-35% 0px -45% 0px',
      threshold: 0,
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);
    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => {
      window.removeEventListener('scroll', handleScroll);
      observer.disconnect();
    };
  }, []);

  const handleNavClick = (e, href) => {
    e.preventDefault();
    setMobileOpen(false);
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <motion.nav
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-midnight border-b border-gold/15 shadow-[0_4px_35px_rgba(0,0,0,0.4)]'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo brand wrapper */}
          <a
            href="#"
            className="flex items-center gap-3 group"
          >
            <div
              className="w-9 h-9 rounded-xl bg-gradient-to-br from-gold to-gold-light flex items-center justify-center relative shadow-lg shadow-gold/15 group-hover:scale-105 transition-all duration-300"
            >
              <span className="text-white font-black text-sm font-serif">
                A
              </span>
            </div>
            <span className="text-lg font-serif font-black tracking-[0.15em] text-white group-hover:text-gold-light transition-colors duration-300">
              ATSEBOL
            </span>
          </a>

          {/* Desktop Nav Links */}
          <div className="hidden md:flex items-center gap-1.5">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className={`relative px-4 py-2 text-xs font-bold tracking-widest uppercase transition-all duration-300 rounded-lg ${
                  activeSection === link.href.slice(1)
                    ? 'text-gold-light'
                    : 'text-gray hover:text-white'
                }`}
              >
                {link.name}
                {activeSection === link.href.slice(1) && (
                  <motion.div
                    layoutId="activeNav"
                    className="absolute bottom-0 left-4 right-4 h-[2px] bg-gold rounded-full"
                    transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                  />
                )}
              </a>
            ))}
          </div>

          {/* Language Switcher */}
          <div className="hidden md:flex items-center gap-6">
            <div className="flex items-center bg-navy border border-gold/15 rounded-xl p-1">
              <button
                onClick={() => i18n.changeLanguage('en')}
                className={`px-3 py-1.5 rounded-lg text-[10px] font-bold tracking-widest transition-all duration-300 ${
                  i18n.language === 'en' || !i18n.language?.startsWith('ru')
                    ? 'bg-gold text-white shadow-md'
                    : 'text-gray hover:text-white'
                }`}
              >
                EN
              </button>
              <button
                onClick={() => i18n.changeLanguage('ru')}
                className={`px-3 py-1.5 rounded-lg text-[10px] font-bold tracking-widest transition-all duration-300 ${
                  i18n.language?.startsWith('ru')
                    ? 'bg-gold text-white shadow-md'
                    : 'text-gray hover:text-white'
                }`}
              >
                RU
              </button>
            </div>
          </div>

          {/* Mobile Hamburger */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden flex flex-col gap-1.5 p-2"
            aria-label="Toggle menu"
          >
            <motion.span
              animate={mobileOpen ? { rotate: 45, y: 5.5 } : { rotate: 0, y: 0 }}
              className="w-5 h-[2px] bg-gold-light block"
            />
            <motion.span
              animate={mobileOpen ? { opacity: 0 } : { opacity: 1 }}
              className="w-5 h-[2px] bg-gold-light block"
            />
            <motion.span
              animate={mobileOpen ? { rotate: -45, y: -5.5 } : { rotate: 0, y: 0 }}
              className="w-5 h-[2px] bg-gold-light block"
            />
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-midnight border-t border-gold/15 overflow-hidden"
          >
            <div className="px-6 py-6 flex flex-col gap-4">
              {navLinks.map((link, i) => (
                <motion.a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.08 }}
                  className="text-gray hover:text-gold-light text-sm font-bold tracking-widest uppercase transition-colors duration-200 py-2 border-b border-navy/40"
                >
                  {navLinks.find(n => n.href === link.href)?.name || link.name}
                </motion.a>
              ))}
              
              {/* Language Switcher for Mobile */}
              <div className="flex items-center gap-4 border border-gold/10 p-1.5 rounded-xl mx-auto mt-4 w-max bg-navy">
                <button
                  onClick={() => { i18n.changeLanguage('en'); setMobileOpen(false); }}
                  className={`px-5 py-2 rounded-lg text-xs font-bold tracking-widest transition-all duration-300 ${
                    i18n.language === 'en' || !i18n.language?.startsWith('ru')
                      ? 'bg-gold text-white'
                      : 'text-gray hover:text-white'
                  }`}
                >
                  ENGLISH
                </button>
                <button
                  onClick={() => { i18n.changeLanguage('ru'); setMobileOpen(false); }}
                  className={`px-5 py-2 rounded-lg text-xs font-bold tracking-widest transition-all duration-300 ${
                    i18n.language?.startsWith('ru')
                      ? 'bg-gold text-white'
                      : 'text-gray hover:text-white'
                  }`}
                >
                  РУССКИЙ
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
