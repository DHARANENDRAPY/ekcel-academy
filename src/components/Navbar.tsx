import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { BRAND, NAV_LINKS } from '../data/siteData';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'border-b border-ekcel-line/90 bg-white/95 py-3 shadow-sm backdrop-blur-md'
            : 'border-b border-white/10 bg-transparent py-4 sm:py-5'
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-10">
          {/* Original Ekcel Academy Logo */}
          <a
            href="#home"
            className={`group flex items-center gap-3 rounded-xl transition-all duration-300 ${
              scrolled ? 'bg-transparent p-0' : 'bg-white px-2.5 py-1.5 shadow-md'
            }`}
            aria-label="Ekcel Academy Home"
          >
            <img
              src={BRAND.logo}
              alt="Ekcel Academy Logo"
              className={`w-auto object-contain transition-all duration-300 ${
                scrolled ? 'h-9 sm:h-10' : 'h-8 sm:h-9'
              }`}
            />
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden items-center gap-7 lg:flex" aria-label="Primary Navigation">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={`relative text-[13px] font-medium tracking-wide transition-colors duration-200 ${
                  scrolled
                    ? 'text-ekcel-ink/80 hover:text-ekcel-blue'
                    : 'text-white/85 hover:text-ekcel-gold'
                } after:absolute after:-bottom-1 after:left-0 after:h-[2px] after:w-0 after:bg-ekcel-gold after:transition-all after:duration-200 hover:after:w-full`}
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden items-center gap-3 lg:flex">
            <a
              href={BRAND.coursesPortalUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 font-display text-xs font-semibold uppercase tracking-wider transition-all duration-300 ${
                scrolled
                  ? 'bg-ekcel-blue text-white hover:bg-ekcel-blue-dark shadow-sm hover:shadow-md'
                  : 'bg-ekcel-gold text-ekcel-blue-deep hover:bg-ekcel-gold-soft shadow-lg shadow-black/15'
              }`}
            >
              Enroll Now
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className={`inline-flex h-10 w-10 items-center justify-center rounded-full transition-colors lg:hidden ${
              scrolled
                ? 'bg-ekcel-surface text-ekcel-ink hover:bg-ekcel-blue hover:text-white'
                : 'bg-white/10 text-white backdrop-blur-sm hover:bg-white/20'
            }`}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-40 bg-ekcel-blue-deep/60 backdrop-blur-sm lg:hidden"
            onClick={() => setMobileOpen(false)}
          >
            <motion.nav
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', stiffness: 320, damping: 32 }}
              className="ml-auto flex h-full w-full max-w-sm flex-col justify-between bg-ekcel-blue-deep px-7 py-24 text-white shadow-2xl"
              onClick={(e) => e.stopPropagation()}
              aria-label="Mobile Navigation"
            >
              <div className="flex flex-col gap-2">
                <p className="mb-4 font-display text-[11px] font-semibold uppercase tracking-[0.22em] text-ekcel-gold/80">
                  Navigation
                </p>
                {NAV_LINKS.map((link, idx) => (
                  <motion.a
                    key={link.href}
                    href={link.href}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.04 * idx }}
                    onClick={() => setMobileOpen(false)}
                    className="flex items-center justify-between border-b border-white/10 py-3.5 font-display text-lg font-medium text-white/95 transition-colors hover:text-ekcel-gold"
                  >
                    <span>{link.label}</span>
                    <span className="text-xs font-normal text-white/40">0{idx + 1}</span>
                  </motion.a>
                ))}
              </div>

              <div className="space-y-4">
                <a
                  href={BRAND.coursesPortalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setMobileOpen(false)}
                  className="flex w-full items-center justify-center gap-2 rounded-full bg-ekcel-gold px-6 py-3.5 font-display text-xs font-bold uppercase tracking-wider text-ekcel-blue-deep transition-colors hover:bg-ekcel-gold-soft"
                >
                  Enroll Now
                  <ArrowUpRight className="h-4 w-4" />
                </a>
                <a
                  href={BRAND.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setMobileOpen(false)}
                  className="flex w-full items-center justify-center gap-2 rounded-full border border-white/25 px-6 py-3 text-sm font-medium text-white/90 transition-colors hover:border-ekcel-gold hover:text-ekcel-gold"
                >
                  WhatsApp {BRAND.phoneDisplay}
                </a>
                <p className="pt-2 text-center text-xs text-white/50">{BRAND.tagline}</p>
              </div>
            </motion.nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
