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
    
    // A small timeout ensures the mobile menu closing animation starts
    // and doesn't cancel or interrupt the smooth scroll behavior on mobile devices.
    setTimeout(() => {
      const el = document.querySelector(href);
      if (el) {
        const offset = 90; // Accounts for the height of the fixed navigation bar
        const bodyRect = document.body.getBoundingClientRect().top;
        const elementRect = el.getBoundingClientRect().top;
        const elementPosition = elementRect - bodyRect;
        const offsetPosition = elementPosition - offset;

        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth'
        });
      }
    }, 150);
  };

  return (
    <motion.nav
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className={`fixed left-1/2 -translate-x-1/2 z-50 w-[95%] max-w-7xl rounded-2xl transition-all duration-500 ${
        scrolled
          ? 'top-4 bg-midnight/85 backdrop-blur-md border border-cyan-glow/20 shadow-[0_12px_40px_rgba(0,0,0,0.6)] py-1.5'
          : 'top-6 bg-transparent py-3'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          
          {/* Logo brand wrapper */}
          <a
            href="#"
            className="flex items-center gap-3 group"
          >
            <div
              className="w-9 h-9 rounded-xl bg-gradient-to-br from-blue-primary to-cyan-glow flex items-center justify-center relative shadow-lg shadow-blue-primary/15 group-hover:scale-105 transition-all duration-300"
            >
              <span className="text-white font-black text-sm font-serif">
                A
              </span>
            </div>
            <span className="text-lg font-serif font-black tracking-[0.15em] text-white flex items-center gap-1.5 group-hover:text-cyan-glow transition-colors duration-300">
              ATSEBOL <span className="text-[10px] bg-cyan-glow/15 text-cyan-glow border border-cyan-glow/30 px-1.5 py-0.5 rounded font-sans tracking-normal uppercase font-bold">Activ</span>
            </span>
          </a>

          {/* Desktop Nav Links */}
          <div className="hidden md:flex items-center gap-1.5">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className={`relative px-4 py-2.5 text-xs font-bold tracking-widest uppercase transition-all duration-300 rounded-xl ${
                  activeSection === link.href.slice(1)
                    ? 'text-cyan-glow font-extrabold'
                    : 'text-gray hover:text-white'
                }`}
              >
                {link.name}
                {activeSection === link.href.slice(1) && (
                  <motion.div
                    layoutId="activeNav"
                    className="absolute inset-0 bg-blue-primary/15 border border-cyan-glow/20 rounded-xl -z-10"
                    transition={{ type: 'spring', stiffness: 350, damping: 28 }}
                  />
                )}
              </a>
            ))}
          </div>

          {/* Language Switcher */}
          <div className="hidden md:flex items-center gap-6">
            <div className="flex items-center bg-navy border border-cyan-glow/15 rounded-xl p-1">
              <button
                onClick={() => i18n.changeLanguage('en')}
                className={`px-3 py-1.5 rounded-lg text-[10px] font-bold tracking-widest transition-all duration-300 cursor-pointer ${
                  i18n.language === 'en' || !i18n.language?.startsWith('ru')
                    ? 'bg-blue-primary text-white shadow-md shadow-blue-primary/20'
                    : 'text-gray hover:text-white'
                }`}
              >
                EN
              </button>
              <button
                onClick={() => i18n.changeLanguage('ru')}
                className={`px-3 py-1.5 rounded-lg text-[10px] font-bold tracking-widest transition-all duration-300 cursor-pointer ${
                  i18n.language?.startsWith('ru')
                    ? 'bg-blue-primary text-white shadow-md shadow-blue-primary/20'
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
              className="w-5 h-[2px] bg-cyan-glow block"
            />
            <motion.span
              animate={mobileOpen ? { opacity: 0 } : { opacity: 1 }}
              className="w-5 h-[2px] bg-cyan-glow block"
            />
            <motion.span
              animate={mobileOpen ? { rotate: -45, y: -5.5 } : { rotate: 0, y: 0 }}
              className="w-5 h-[2px] bg-cyan-glow block"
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
            className="md:hidden bg-midnight border-t border-cyan-glow/15 overflow-hidden"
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
                  className="text-gray hover:text-cyan-glow text-sm font-bold tracking-widest uppercase transition-colors duration-200 py-2 border-b border-navy/40"
                >
                  {navLinks.find(n => n.href === link.href)?.name || link.name}
                </motion.a>
              ))}
              
              {/* Language Switcher for Mobile */}
              <div className="flex items-center gap-4 border border-cyan-glow/15 p-1.5 rounded-xl mx-auto mt-4 w-max bg-navy">
                <button
                  onClick={() => { i18n.changeLanguage('en'); setMobileOpen(false); }}
                  className={`px-5 py-2 rounded-lg text-xs font-bold tracking-widest transition-all duration-300 ${
                    i18n.language === 'en' || !i18n.language?.startsWith('ru')
                      ? 'bg-blue-primary text-white'
                      : 'text-gray hover:text-white'
                  }`}
                >
                  ENGLISH
                </button>
                <button
                  onClick={() => { i18n.changeLanguage('ru'); setMobileOpen(false); }}
                  className={`px-5 py-2 rounded-lg text-xs font-bold tracking-widest transition-all duration-300 ${
                    i18n.language?.startsWith('ru')
                      ? 'bg-blue-primary text-white'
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
