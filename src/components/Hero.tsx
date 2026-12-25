import { Suspense, lazy, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ArrowDown, ArrowRight, MessageCircle } from 'lucide-react';
import { BRAND } from '../data/siteData';
import { useDeviceCapabilities } from '../hooks/useDeviceCapabilities';
import { HeroStaticFallback } from './three/Fallbacks';

const LazyHeroScene = lazy(() => import('./three/HeroScene'));

export default function Hero() {
  const heroRef = useRef<HTMLElement>(null);
  const { allow3D, isMobile, prefersReducedMotion } = useDeviceCapabilities();

  useEffect(() => {
    if (prefersReducedMotion || !heroRef.current) return;
    const ctx = gsap.context(() => {
      gsap.from('.hero-stagger', {
        y: 34,
        opacity: 0,
        duration: 0.9,
        ease: 'power3.out',
        stagger: 0.1,
        clearProps: 'transform',
      });
    }, heroRef);
    return () => ctx.revert();
  }, [prefersReducedMotion]);

  return (
    <section
      id="home"
      ref={heroRef}
      className="hero-radial relative flex min-h-screen items-center overflow-hidden pt-24 pb-14 text-white lg:pt-20"
    >
      {/* Subtle architectural grid overlay */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(255,255,255,0.6) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.6) 1px, transparent 1px)',
          backgroundSize: '84px 84px',
        }}
        aria-hidden="true"
      />

      {/* Ambient bottom fade for smooth editorial transition to paper section */}
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-ekcel-blue-deep/55 to-transparent"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:gap-8 lg:px-10">
        {/* Left Editorial Typography */}
        <div className="w-full min-w-0 lg:col-span-7">
          <div className="hero-stagger mb-6 inline-flex items-center gap-3 rounded-full border border-white/15 bg-white/[0.06] px-4 py-1.5 backdrop-blur-sm">
            <span className="h-2 w-2 rounded-full bg-ekcel-gold" />
            <span className="font-display text-[11px] font-semibold uppercase tracking-[0.2em] text-white/90">
              Established September 2011 · Mysuru &amp; Online
            </span>
          </div>

          <h1 className="hero-stagger font-display text-[2rem] font-bold leading-[1.12] tracking-tight text-white sm:text-5xl lg:text-[3.75rem] xl:text-[4.15rem]">
            Your Journey to Becoming a{' '}
            <span className="font-serif font-normal italic tracking-normal text-ekcel-gold">
              Company Secretary
            </span>{' '}
            Starts Here.
          </h1>

          <p className="hero-stagger mt-6 max-w-xl text-base leading-relaxed text-white/80 sm:text-lg">
            Expert guidance, conceptual clarity and personal mentorship to help you achieve your CS
            ambitions.
          </p>

          {/* CTAs */}
          <div className="hero-stagger mt-9 flex flex-col gap-4 sm:flex-row sm:items-center">
            <a
              href="#courses"
              className="group inline-flex items-center justify-center gap-2.5 rounded-full bg-ekcel-gold px-7 py-4 font-display text-xs font-bold uppercase tracking-wider text-ekcel-blue-deep shadow-lg shadow-black/20 transition-all duration-300 hover:-translate-y-0.5 hover:bg-ekcel-gold-soft"
            >
              Explore Our Courses
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </a>

            <a
              href={BRAND.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center justify-center gap-2.5 rounded-full border border-white/30 bg-white/[0.04] px-7 py-4 font-display text-xs font-semibold uppercase tracking-wider text-white backdrop-blur-sm transition-all duration-300 hover:border-ekcel-gold hover:bg-white/10 hover:text-ekcel-gold"
            >
              <MessageCircle className="h-4 w-4 text-ekcel-gold" />
              Talk to a Mentor
            </a>
          </div>

          {/* Grounded institutional pillars — zero fabricated stats */}
          <div className="hero-stagger mt-10 grid max-w-lg grid-cols-3 gap-3 border-t border-white/15 pt-6 sm:mt-12 sm:gap-6 sm:pt-7">
            <div>
              <p className="font-display text-[13px] font-bold text-ekcel-gold sm:text-base">Since 2011</p>
              <p className="mt-1 text-[11px] leading-snug text-white/65 sm:text-xs">Dedicated CS Coaching</p>
            </div>
            <div>
              <p className="font-display text-[13px] font-bold text-white sm:text-base">3 Stages</p>
              <p className="mt-1 text-[11px] leading-snug text-white/65 sm:text-xs">CSEET to Professional</p>
            </div>
            <div>
              <p className="font-display text-[13px] font-bold text-white sm:text-base">1-to-1 Care</p>
              <p className="mt-1 text-[11px] leading-snug text-white/65 sm:text-xs">Personal Mentorship</p>
            </div>
          </div>
        </div>

        {/* Right Interactive 3D Signature Logo Composition */}
        <div className="relative mx-auto h-[270px] w-full max-w-[360px] sm:h-[380px] sm:max-w-[460px] lg:col-span-5 lg:h-[520px] lg:max-w-none">
          {allow3D ? (
            <Suspense fallback={<HeroStaticFallback />}>
              <LazyHeroScene isMobile={isMobile} />
            </Suspense>
          ) : (
            <HeroStaticFallback />
          )}
        </div>
      </div>

      {/* Subtle Scroll Indicator */}
      <a
        href="#about"
        aria-label="Scroll to About Ekcel Academy"
        className="absolute bottom-6 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-2 text-white/60 transition-colors hover:text-ekcel-gold md:flex"
      >
        <span className="font-display text-[10px] font-medium uppercase tracking-[0.26em]">Scroll</span>
        <span className="flex h-7 w-7 items-center justify-center rounded-full border border-white/25">
          <ArrowDown className="h-3.5 w-3.5 animate-bounce" />
        </span>
      </a>
    </section>
  );
}
