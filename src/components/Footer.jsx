import { useTranslation } from 'react-i18next';

export default function Footer() {
  const { t } = useTranslation();

  const navLinks = [
    { name: t('navbar.about'), href: '#about' },
    { name: t('navbar.science'), href: '#science' },
    { name: t('navbar.ingredients'), href: '#ingredients' },
  ];

  const handleClick = (e, href) => {
    e.preventDefault();
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="relative bg-midnight border-t border-blue-primary/15 overflow-hidden">
      {/* Background Ambient Spot */}
      <div className="absolute top-0 left-1/4 w-96 h-48 bg-cyan-glow/2 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-14 relative z-10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">

          {/* Redesigned Brand Accent Logo */}
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-blue-primary to-cyan-glow flex items-center justify-center shadow-lg shadow-blue-primary/20">
              <span className="text-white font-black text-sm font-serif">A</span>
            </div>
            <span className="text-lg font-serif font-black tracking-[0.15em] text-white">ATSEBOL</span>
          </div>

          {/* Minimalist Nav Links */}
          <nav className="flex items-center gap-6">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => handleClick(e, link.href)}
                className="text-gray text-xs font-bold hover:text-cyan-glow transition-colors duration-200 tracking-widest uppercase"
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* Clean minimalist scroll-to-top */}
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="flex items-center gap-2 text-gray hover:text-cyan-glow transition-colors duration-200 text-xs font-bold tracking-widest uppercase cursor-pointer"
          >
            <span>Back to top</span>
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none" className="text-cyan-glow">
              <path d="M7 12V2M3 6L7 2L11 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </div>

        {/* Minimal Copyright */}
        <div className="mt-10 pt-6 border-t border-navy/40 text-center">
          <p className="text-gray/50 text-[11px] tracking-wider font-medium">
            © {new Date().getFullYear()} Atsebol Healthcare. All rights reserved. Crafted with care in India.
          </p>
        </div>
      </div>
    </footer>
  );
}
