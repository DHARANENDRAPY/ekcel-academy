import { Suspense, lazy, useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, Check } from 'lucide-react';
import { BRAND, CS_STAGES } from '../data/siteData';
import { useDeviceCapabilities } from '../hooks/useDeviceCapabilities';
import { JourneyStaticFallback } from './three/Fallbacks';

gsap.registerPlugin(ScrollTrigger);

const LazyJourneyCanvas = lazy(() => import('./three/JourneyCanvas'));

export default function CSJourneySection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const { allow3D, isMobile, prefersReducedMotion } = useDeviceCapabilities();

  useEffect(() => {
    if (!sectionRef.current || prefersReducedMotion) return;
    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray<HTMLElement>('.cs-stage-step');
      cards.forEach((card, idx) => {
        ScrollTrigger.create({
          trigger: card,
          start: 'top 58%',
          end: 'bottom 42%',
          onEnter: () => setActiveIndex(idx),
          onEnterBack: () => setActiveIndex(idx),
        });
      });
    }, sectionRef);
    return () => ctx.revert();
  }, [prefersReducedMotion]);

  const activeStage = CS_STAGES[activeIndex];

  return (
    <section
      id="courses"
      ref={sectionRef}
      className="relative overflow-x-clip bg-ekcel-blue-deep py-24 text-white sm:py-32"
    >
      {/* Subtle ambient glow */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-64 bg-[radial-gradient(ellipse_60%_50%_at_50%_0%,rgba(74,128,236,0.2),transparent_70%)]"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <div className="flex items-center gap-3">
              <span className="h-[2px] w-10 bg-ekcel-gold" />
              <span className="font-display text-xs font-bold uppercase tracking-[0.2em] text-ekcel-gold">
                The Three Stages of the CS Course
              </span>
            </div>
            <h2 className="mt-4 font-display text-3xl font-bold leading-[1.12] sm:text-4xl lg:text-[2.75rem]">
              A Clear, Guided Pathway From{' '}
              <span className="font-serif font-normal italic text-ekcel-gold">
                Foundation to Final.
              </span>
            </h2>
          </div>

          <p className="max-w-md text-sm leading-relaxed text-white/70 sm:text-base">
            Understand the journey to becoming a Company Secretary. Scroll or select any stage below
            to explore how Ekcel Academy supports your progression.
          </p>
        </div>

        {/* Interactive Stage Switcher Pills */}
        <div className="mt-10 flex flex-wrap gap-2.5 sm:mt-12 sm:gap-3">
          {CS_STAGES.map((stage, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={stage.id}
                type="button"
                onClick={() => setActiveIndex(idx)}
                className={`group flex items-center gap-2 rounded-full border px-3.5 py-2 font-display text-[11px] font-semibold uppercase tracking-wider transition-all duration-300 sm:gap-3 sm:px-5 sm:py-2.5 sm:text-xs ${
                  isActive
                    ? 'border-ekcel-gold bg-ekcel-gold text-ekcel-blue-deep shadow-lg shadow-ekcel-gold/15'
                    : 'border-white/15 bg-white/[0.04] text-white/75 hover:border-white/40 hover:text-white'
                }`}
              >
                <span className={isActive ? 'text-ekcel-blue-deep/75' : 'text-ekcel-gold'}>
                  {stage.number}
                </span>
                <span>{stage.title}</span>
              </button>
            );
          })}
        </div>

        {/* Main Split Layout: Sticky 3D Pathway + Scrolling Stage Descriptions */}
        <div className="mt-12 grid items-start gap-8 sm:gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Sticky Interactive 3D Pathway */}
          <div className="w-full min-w-0 lg:sticky lg:top-28 lg:col-span-6">
            <div className="w-full overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-b from-ekcel-blue-dark/60 to-ekcel-blue-deep/90 shadow-2xl">
              <div className="h-[230px] w-full overflow-hidden sm:h-[320px] lg:h-[370px]">
                {allow3D ? (
                  <Suspense fallback={<JourneyStaticFallback activeStage={activeIndex} />}>
                    <LazyJourneyCanvas activeStage={activeIndex} isMobile={isMobile} />
                  </Suspense>
                ) : (
                  <JourneyStaticFallback activeStage={activeIndex} />
                )}
              </div>

              {/* Active Stage Live Summary Footer inside 3D Frame */}
              <div className="border-t border-white/10 bg-white/[0.03] px-6 py-5">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeStage.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.28 }}
                    className="flex items-center justify-between gap-4"
                  >
                    <div>
                      <p className="font-display text-[11px] font-semibold uppercase tracking-[0.2em] text-ekcel-gold">
                        Active Stage · {activeStage.number} of 03
                      </p>
                      <p className="mt-1 font-display text-lg font-bold text-white">
                        {activeStage.title} —{' '}
                        <span className="font-normal text-white/75">{activeStage.subtitle}</span>
                      </p>
                    </div>
                    <a
                      href={BRAND.coursesPortalUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hidden shrink-0 items-center gap-1.5 rounded-full border border-ekcel-gold/40 px-4 py-2 font-display text-[11px] font-semibold uppercase tracking-wider text-ekcel-gold transition-colors hover:bg-ekcel-gold hover:text-ekcel-blue-deep sm:inline-flex"
                    >
                      View Courses
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>

          {/* Right Stage Progression Cards */}
          <div className="flex w-full min-w-0 flex-col gap-5 sm:gap-6 lg:col-span-6">
            {CS_STAGES.map((stage, idx) => {
              const isActive = idx === activeIndex;
              return (
                <article
                  key={stage.id}
                  onClick={() => setActiveIndex(idx)}
                  className={`cs-stage-step w-full min-w-0 cursor-pointer overflow-hidden break-words rounded-2xl border p-5 transition-all duration-500 sm:p-8 ${
                    isActive
                      ? 'border-ekcel-gold/70 bg-white/[0.08] shadow-[0_20px_50px_-20px_rgba(251,219,49,0.2)]'
                      : 'border-white/10 bg-white/[0.025] opacity-75 hover:border-white/25 hover:opacity-100'
                  }`}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-baseline gap-4">
                      <span
                        className={`font-serif text-4xl italic leading-none transition-colors sm:text-5xl ${
                          isActive ? 'text-ekcel-gold' : 'text-white/30'
                        }`}
                      >
                        {stage.number}
                      </span>
                      <div className="min-w-0 flex-1">
                        <span className="font-display text-[10px] font-semibold uppercase tracking-[0.2em] text-ekcel-gold/90">
                          {stage.badge}
                        </span>
                        <h3 className="mt-1 font-display text-2xl font-bold text-white">
                          {stage.title}
                        </h3>
                        <p className="text-sm font-medium text-white/65">{stage.subtitle}</p>
                      </div>
                    </div>
                  </div>

                  <p className="mt-5 text-sm leading-relaxed text-white/80 sm:text-[0.96rem]">
                    {stage.description}
                  </p>

                  <ul className="mt-5 space-y-2.5">
                    {stage.focusPoints.map((pt) => (
                      <li key={pt} className="flex items-start gap-2.5 text-sm text-white/85">
                        <Check
                          className={`mt-0.5 h-4 w-4 shrink-0 ${
                            isActive ? 'text-ekcel-gold' : 'text-ekcel-blue-light'
                          }`}
                        />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-5">
                    <p className="text-xs italic text-white/55">{stage.audienceNote}</p>
                    <a
                      href={BRAND.coursesPortalUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="inline-flex items-center gap-1.5 font-display text-xs font-semibold uppercase tracking-wider text-ekcel-gold transition-transform hover:translate-x-0.5"
                    >
                      Explore Stage
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
