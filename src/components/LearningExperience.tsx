import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowUpRight,
  BarChart3,
  BookOpen,
  ClipboardCheck,
  Headphones,
  UserCheck,
  Video,
} from 'lucide-react';
import { BRAND, LEARNING_FEATURES, type LearningFeature } from '../data/siteData';
import { useDeviceCapabilities } from '../hooks/useDeviceCapabilities';

gsap.registerPlugin(ScrollTrigger);

function FeatureIcon({ name }: { name: LearningFeature['iconName'] }) {
  const cls = 'h-5 w-5 text-ekcel-blue';
  switch (name) {
    case 'video':
      return <Video className={cls} />;
    case 'book-open':
      return <BookOpen className={cls} />;
    case 'user-check':
      return <UserCheck className={cls} />;
    case 'bar-chart':
      return <BarChart3 className={cls} />;
    case 'clipboard-check':
      return <ClipboardCheck className={cls} />;
    case 'headset':
      return <Headphones className={cls} />;
  }
}

export default function LearningExperience() {
  const sectionRef = useRef<HTMLElement>(null);
  const { prefersReducedMotion } = useDeviceCapabilities();

  useEffect(() => {
    if (prefersReducedMotion || !sectionRef.current) return;
    const ctx = gsap.context(() => {
      gsap.from('.exp-image-wrap', {
        clipPath: 'inset(6% 0% 6% 0% round 16px)',
        duration: 0.9,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.exp-image-wrap',
          start: 'top 82%',
          once: true,
        },
      });

      gsap.utils.toArray<HTMLElement>('.exp-row').forEach((row) => {
        gsap.from(row, {
          y: 26,
          opacity: 0,
          duration: 0.7,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: row,
            start: 'top 86%',
            once: true,
          },
        });
      });
    }, sectionRef);
    return () => ctx.revert();
  }, [prefersReducedMotion]);

  return (
    <section
      id="experience"
      ref={sectionRef}
      className="relative overflow-hidden bg-white py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Header */}
        <div className="grid items-end gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="flex items-center gap-3">
              <span className="h-[2px] w-10 bg-ekcel-blue" />
              <span className="font-display text-xs font-bold uppercase tracking-[0.2em] text-ekcel-blue">
                The Ekcel Learning Experience
              </span>
            </div>
            <h2 className="mt-4 font-display text-3xl font-bold leading-[1.14] text-ekcel-ink sm:text-4xl lg:text-[2.75rem]">
              Designed Around{' '}
              <span className="font-serif font-normal italic text-ekcel-blue">Clarity,</span>{' '}
              Discipline &amp; Personal Support.
            </h2>
          </div>

          <div className="lg:col-span-5 lg:text-right">
            <p className="text-sm leading-relaxed text-ekcel-muted sm:text-base lg:ml-auto lg:max-w-md">
              Every element of the Ekcel ecosystem works together to help students understand deeply,
              practise consistently, and approach exams with calm confidence.
            </p>
          </div>
        </div>

        {/* Editorial Split: Sticky Visual Anchor + Hairline-ruled Editorial Rows */}
        <div className="mt-16 grid items-start gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Sticky Editorial Community & Study Monograph (replaces low-authenticity stock AI photo) */}
          <div className="w-full min-w-0 lg:sticky lg:top-28 lg:col-span-5">
            <div className="exp-image-wrap relative overflow-hidden rounded-2xl border border-ekcel-blue/15 bg-gradient-to-br from-ekcel-blue-deep via-ekcel-blue-dark to-ekcel-blue p-6 text-white shadow-editorial-lg sm:p-10">
              {/* Subtle architectural line texture */}
              <div
                className="pointer-events-none absolute inset-0 opacity-[0.08]"
                style={{
                  backgroundImage:
                    'linear-gradient(to right, rgba(255,255,255,0.6) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.6) 1px, transparent 1px)',
                  backgroundSize: '48px 48px',
                }}
                aria-hidden="true"
              />
              <div
                className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full border border-ekcel-gold/25"
                aria-hidden="true"
              />

              <div className="relative z-10 flex flex-col justify-between gap-10">
                <div className="flex items-center justify-between gap-4">
                  <div className="inline-flex items-center rounded-xl bg-white px-2.5 py-1.5 shadow-md">
                    <img
                      src={BRAND.logo}
                      alt="Ekcel Academy Logo"
                      className="h-7 w-auto object-contain"
                    />
                  </div>
                  <span className="font-display text-[10px] font-bold uppercase tracking-[0.22em] text-ekcel-gold">
                    Est. Sept 2011
                  </span>
                </div>

                <div>
                  <p className="font-display text-[11px] font-semibold uppercase tracking-[0.22em] text-ekcel-gold">
                    Student Community
                  </p>
                  <h3 className="mt-3 font-display text-2xl font-bold leading-snug text-white sm:text-[1.7rem]">
                    A supportive space where teachers and mentors{' '}
                    <span className="font-serif font-normal italic text-ekcel-gold">
                      stand beside you.
                    </span>
                  </h3>
                  <p className="mt-4 text-sm leading-relaxed text-white/75">
                    Structured weekly rhythm, real-time doubt support, and encouraging guidance from
                    foundation through final examination readiness.
                  </p>
                </div>

                {/* Editorial study cadence breakdown */}
                <div className="divide-y divide-white/15 border-y border-white/15 text-sm">
                  <div className="flex flex-col gap-0.5 py-3 sm:flex-row sm:items-center sm:justify-between">
                    <span className="text-white/65">Mode of Learning</span>
                    <span className="font-medium text-white">Live &amp; Recorded Online</span>
                  </div>
                  <div className="flex flex-col gap-0.5 py-3 sm:flex-row sm:items-center sm:justify-between">
                    <span className="text-white/65">Assessment Rhythm</span>
                    <span className="font-medium text-white">Weekly Tests &amp; Mock Exams</span>
                  </div>
                  <div className="flex flex-col gap-0.5 py-3 sm:flex-row sm:items-center sm:justify-between">
                    <span className="text-white/65">Student Support</span>
                    <span className="font-medium text-ekcel-gold">Mon–Sat · 10 AM – 7 PM</span>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-4">
                  <a
                    href={BRAND.whatsappCommunityUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-ekcel-gold px-6 py-3 font-display text-xs font-bold uppercase tracking-wider text-ekcel-blue-deep shadow-lg shadow-black/20 transition-all hover:-translate-y-0.5 hover:bg-ekcel-gold-soft"
                  >
                    Join the Ekcel Community
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                  <a
                    href={BRAND.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-display text-xs font-semibold uppercase tracking-wider text-white/85 transition-colors hover:text-ekcel-gold"
                  >
                    Ask a Mentor
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Right Editorial Feature Ledger */}
          <div className="w-full min-w-0 divide-y divide-ekcel-line border-y border-ekcel-line lg:col-span-7">
            {LEARNING_FEATURES.map((feature) => (
              <article
                key={feature.number}
                className="exp-row group relative py-7 transition-colors duration-300 sm:py-8"
              >
                <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:gap-6">
                  {/* Editorial numeral & subtle icon */}
                  <div className="flex items-center gap-4 sm:w-28 sm:shrink-0 sm:flex-col sm:items-start sm:gap-3">
                    <span className="font-serif text-3xl italic leading-none text-ekcel-blue/40 transition-colors duration-300 group-hover:text-ekcel-blue">
                      {feature.number}
                    </span>
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-ekcel-surface transition-colors duration-300 group-hover:bg-ekcel-gold/25">
                      <FeatureIcon name={feature.iconName} />
                    </div>
                  </div>

                  {/* Editorial content */}
                  <div className="flex-1">
                    <span className="font-display text-[10px] font-bold uppercase tracking-[0.2em] text-ekcel-blue/75">
                      {feature.highlight}
                    </span>
                    <h3 className="mt-1.5 font-display text-lg font-bold text-ekcel-ink transition-colors duration-300 group-hover:text-ekcel-blue sm:text-xl">
                      {feature.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-ekcel-muted sm:text-[0.95rem]">
                      {feature.description}
                    </p>
                  </div>
                </div>

                {/* Animated hover underline */}
                <span
                  className="pointer-events-none absolute bottom-0 left-0 h-[2px] w-0 bg-ekcel-blue transition-all duration-500 group-hover:w-full"
                  aria-hidden="true"
                />
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
