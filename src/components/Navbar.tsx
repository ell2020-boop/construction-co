import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useRouter } from '../lib/router';
import { ARCHITECTURAL_EASE } from './Reveal';

export const Navbar: React.FC = () => {
  const { path, navigate } = useRouter();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'People', to: '/people' },
    { label: 'Built', to: '/built' },
    { label: 'Capabilities', to: '/capabilities' },
    { label: 'Workshop', to: '/craft' },
    { label: 'Contact', to: '/contact' },
  ];

  const isLinkActive = (to: string) => {
    if (to === '/built') {
      return path === '/built' || path.startsWith('/built/');
    }
    return path === to;
  };

  const handleNavClick = (e: React.MouseEvent, to: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    navigate(to);
  };

  // Bright alabaster bar when scrolled or on inner pages; crisp white over top of homepage split hero
  const isLightSurface = isScrolled || path !== '/';

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          isLightSurface
            ? 'bg-[#FAF9F2]/94 backdrop-blur-md border-b border-stone-200/90 py-3.5 shadow-[0_1px_12px_rgba(20,21,23,0.04)]'
            : 'bg-gradient-to-b from-black/65 via-black/30 to-transparent py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-10 flex items-center justify-between gap-8">
          {/* Zone 1: Brand wordmark with requested LIVE DEMO SITE badge */}
          <a
            href="/"
            onClick={(e) => handleNavClick(e, '/')}
            className="group flex flex-col items-start shrink-0"
          >
            <span
              className={`text-lg md:text-xl font-bold tracking-[0.22em] uppercase font-display whitespace-nowrap leading-none transition-colors ${
                isLightSurface
                  ? 'text-[#141517] group-hover:text-amber-700'
                  : 'text-[#FAF9F2] group-hover:text-amber-300'
              }`}
            >
              Samanate
            </span>
            <span
              className={`mt-1 inline-flex items-center gap-1.5 px-1.5 py-0.5 border text-[9px] font-mono uppercase tracking-[0.16em] whitespace-nowrap leading-none transition-colors ${
                isLightSurface
                  ? 'bg-stone-100 border-stone-300 text-stone-700'
                  : 'bg-black/55 border-white/25 text-[#FAF9F2]'
              }`}
            >
              <span className="relative flex h-1.5 w-1.5" aria-hidden="true">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-500 opacity-75" />
                <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-amber-600" />
              </span>
              <span>LIVE DEMO SITE</span>
            </span>
          </a>

          {/* Zone 2: 5 concise single-line nav links */}
          <nav
            className={`hidden lg:flex items-center gap-8 text-xs uppercase tracking-[0.18em] font-medium ${
              isLightSurface ? 'text-stone-600' : 'text-neutral-200'
            }`}
          >
            {navLinks.map((link) => {
              const active = isLinkActive(link.to);
              return (
                <a
                  key={link.to}
                  href={link.to}
                  onClick={(e) => handleNavClick(e, link.to)}
                  className={`relative py-1.5 transition-colors whitespace-nowrap shrink-0 ${
                    active
                      ? isLightSurface
                        ? 'text-[#141517] font-semibold'
                        : 'text-white font-semibold'
                      : isLightSurface
                        ? 'hover:text-[#141517]'
                        : 'hover:text-white'
                  }`}
                >
                  <span>{link.label}</span>
                  {active && (
                    <motion.div
                      layoutId="nav-active-underline"
                      transition={{ duration: 0.35, ease: ARCHITECTURAL_EASE }}
                      className={`absolute bottom-0 left-0 right-0 h-[1.5px] ${
                        isLightSurface ? 'bg-amber-700' : 'bg-amber-400'
                      }`}
                    />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Zone 3: 1 primary action */}
          <div className="hidden sm:flex items-center gap-4 shrink-0">
            <button
              onClick={() => navigate('/contact')}
              className={`px-5 py-2.5 text-xs uppercase tracking-widest font-semibold transition-colors whitespace-nowrap shrink-0 flex items-center gap-1.5 cursor-pointer ${
                isLightSurface
                  ? 'text-[#FAF9F2] bg-[#141517] hover:bg-amber-700'
                  : 'text-[#141517] bg-[#FAF9F2] hover:bg-amber-400'
              }`}
            >
              <span>Start a Project</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Mobile hamburger button */}
          <div className="flex sm:hidden items-center">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className={`p-2 focus:outline-none ${
                isLightSurface || mobileMenuOpen ? 'text-[#141517]' : 'text-[#FAF9F2]'
              }`}
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </header>

      {/* Fullscreen Animated Bright Menu Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.3, ease: ARCHITECTURAL_EASE }}
            className="fixed inset-0 z-30 bg-[#FAF9F2]/98 backdrop-blur-xl pt-28 px-8 pb-12 flex flex-col justify-between lg:hidden"
          >
            <nav className="flex flex-col gap-5">
              <span className="text-[10px] tracking-[0.25em] uppercase text-stone-500 font-mono">
                Directory
              </span>
              {[{ label: 'Home', to: '/' }, ...navLinks].map((link, idx) => (
                <motion.a
                  key={link.to}
                  href={link.to}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.05, duration: 0.35, ease: ARCHITECTURAL_EASE }}
                  onClick={(e) => handleNavClick(e, link.to)}
                  className={`text-3xl font-light font-display tracking-tight transition-colors ${
                    isLinkActive(link.to) || (link.to === '/' && path === '/')
                      ? 'text-amber-700 font-medium'
                      : 'text-[#141517] hover:text-amber-700'
                  }`}
                >
                  {link.label}
                </motion.a>
              ))}
            </nav>

            <div className="pt-8 border-t border-stone-200 flex flex-col gap-4">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  navigate('/contact');
                }}
                className="w-full py-3.5 text-xs uppercase tracking-widest font-semibold text-[#FAF9F2] bg-[#141517] hover:bg-amber-700 transition-colors text-center"
              >
                Request Project Consultation
              </button>
              <div className="text-xs text-stone-600 space-y-1">
                <p>Plot 11 Adigun Avenue, Magodo, Lagos</p>
                <p>Mon - Sat: 8:00 AM - 5:00 PM</p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
