import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { BRAND } from '../data/siteData';

export default function IntroSplash() {
  const [visible, setVisible] = useState(() => {
    if (typeof window === 'undefined') return false;
    return !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  useEffect(() => {
    if (!visible) return;

    // Hard auto-close timer — guarantees splash always exits cleanly
    const timer = window.setTimeout(() => {
      setVisible(false);
    }, 1850);

    return () => window.clearTimeout(timer);
  }, [visible]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="ekcel-intro-splash"
          initial={{ y: 0 }}
          exit={{
            y: '-100%',
            transition: { duration: 0.72, ease: [0.76, 0, 0.24, 1] },
          }}
          onClick={() => setVisible(false)}
          role="presentation"
          aria-hidden="true"
          className="fixed inset-0 z-[100] flex cursor-pointer flex-col items-center justify-center overflow-hidden bg-ekcel-blue-deep px-6 text-white"
        >
          {/* Subtle radial royal blue light */}
          <div
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,rgba(74,128,236,0.22),transparent_62%)]"
            aria-hidden="true"
          />

          {/* Subtle golden top hairline */}
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-x-0 top-0 h-[3px] origin-left bg-gradient-to-r from-ekcel-blue via-ekcel-gold to-ekcel-gold-soft"
          />

          <div className="relative z-10 flex flex-col items-center text-center">
            {/* Original Ekcel Academy Logo Reveal */}
            <motion.div
              initial={{ opacity: 0, scale: 0.88, y: 18 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="inline-flex items-center justify-center rounded-3xl bg-white px-7 py-5 shadow-2xl shadow-black/35 ring-2 ring-ekcel-gold/50 sm:px-10 sm:py-6"
            >
              <img
                src={BRAND.logo}
                alt="Ekcel Academy"
                className="h-28 w-auto object-contain sm:h-36 md:h-40"
              />
            </motion.div>

            {/* Editorial subtitle reveal */}
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25, duration: 0.5, ease: 'easeOut' }}
              className="mt-6 font-serif text-lg italic tracking-wide text-ekcel-gold sm:text-xl"
            >
              {BRAND.tagline}
            </motion.p>

            {/* Minimal gold progress bar */}
            <div className="mt-7 h-[2px] w-44 overflow-hidden rounded-full bg-white/15 sm:w-52">
              <motion.div
                initial={{ x: '-100%' }}
                animate={{ x: '0%' }}
                transition={{ duration: 1.65, ease: [0.22, 1, 0.36, 1] }}
                className="h-full w-full bg-ekcel-gold"
              />
            </div>

            <motion.span
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4, duration: 0.4 }}
              className="mt-4 font-display text-[10px] font-semibold uppercase tracking-[0.26em] text-white/55"
            >
              Established September 2011 · Mysuru
            </motion.span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
