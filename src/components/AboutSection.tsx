import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { CheckCircle2 } from 'lucide-react';
import { BRAND, TIMELINE_MILESTONES } from '../data/siteData';
import { useDeviceCapabilities } from '../hooks/useDeviceCapabilities';

gsap.registerPlugin(ScrollTrigger);

const PHILOSOPHY_PILLARS = [
  'Concept clarity through simplified explanations',
  'Practical insights from a Practising Company Secretary',
  'One-to-one mentoring to keep every student on track',
  'Exam-oriented preparation with regular mock tests',
];

export default function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const { prefersReducedMotion } = useDeviceCapabilities();

  useEffect(() => {
    if (prefersReducedMotion || !sectionRef.current) return;
    const ctx = gsap.context(() => {
      gsap.from('.about-reveal', {
        y: 32,
        opacity: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.about-intro-grid',
          start: 'top 78%',
          once: true,
        },
      });

      gsap.from('.timeline-progress-line', {
        scaleY: 0,
        transformOrigin: 'top center',
        ease: 'none',
        scrollTrigger: {
          trigger: '.about-timeline',
          start: 'top 75%',
          end: 'bottom 70%',
          scrub: 0.6,
        },
      });

      gsap.utils.toArray<HTMLElement>('.timeline-item').forEach((item) => {
        gsap.from(item, {
          y: 28,
          opacity: 0,
          duration: 0.7,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: item,
            start: 'top 84%',
            once: true,
          },
        });
      });
    }, sectionRef);
    return () => ctx.revert();
  }, [prefersReducedMotion]);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative overflow-hidden bg-ekcel-paper py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Split-screen Founder Editorial Story */}
        <div className="about-intro-grid grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Founder Portrait Panel */}
          <div className="about-reveal w-full min-w-0 lg:col-span-5">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              {/* Architectural backdrop frame */}
              <div
                className="pointer-events-none absolute -bottom-3 -right-3 hidden h-full w-full rounded-2xl border border-ekcel-blue/20 sm:block"
                aria-hidden="true"
              />
              <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-ekcel-blue-deep via-ekcel-blue-dark to-ekcel-blue shadow-editorial-lg">
                {/* Subtle editorial gold corner rule */}
                <div className="absolute left-6 top-6 z-10 flex items-center gap-2.5">
                  <span className="h-[2px] w-8 bg-ekcel-gold" />
                  <span className="font-display text-[10px] font-semibold uppercase tracking-[0.22em] text-ekcel-gold">
                    Founder
                  </span>
                </div>

                {/* Ambient radial glow behind portrait */}
                <div
                  className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_30%,rgba(74,128,236,0.42),transparent_65%)]"
                  aria-hidden="true"
                />

                {/* Authentic centered Mr. Alok portrait (alok-alt.png) */}
                <div className="relative flex aspect-[4/5] w-full items-end justify-center overflow-hidden pt-10">
                  <img
                    src={BRAND.founderImage}
                    alt="Mr. Alok, Practising Company Secretary and Founder of Ekcel Academy"
                    className="h-full w-full object-contain object-bottom transition-transform duration-700 hover:scale-[1.03]"
                    loading="lazy"
                  />
                  {/* Bottom editorial caption gradient */}
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ekcel-blue-deep via-ekcel-blue-deep/85 to-transparent px-6 pb-6 pt-20">
                    <p className="font-display text-xl font-bold text-white">Mr. Alok</p>
                    <p className="mt-0.5 text-sm text-ekcel-gold">
                      Founder &amp; Practising Company Secretary
                    </p>
                    <p className="mt-1 text-xs text-white/70">Ekcel Academy · Established 2011</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Editorial Narrative */}
          <div className="w-full min-w-0 lg:col-span-7">
            <div className="about-reveal flex items-center gap-3">
              <span className="h-[2px] w-10 bg-ekcel-blue" />
              <span className="font-display text-xs font-bold uppercase tracking-[0.2em] text-ekcel-blue">
                About Ekcel Academy
              </span>
            </div>

            <h2 className="about-reveal mt-4 font-display text-3xl font-bold leading-[1.14] text-ekcel-ink sm:text-4xl lg:text-[2.75rem]">
              More Than Coaching. A Journey Towards{' '}
              <span className="font-serif font-normal italic text-ekcel-blue">
                Professional Excellence.
              </span>
            </h2>

            <p className="about-reveal mt-6 text-base leading-relaxed text-ekcel-muted sm:text-[1.06rem]">
              Founded in September 2011 by <strong className="font-semibold text-ekcel-ink">Mr. Alok</strong>,
              a Practising Company Secretary with a deep passion for teaching, Ekcel Academy began in
              Mysore with one clear goal — to provide exclusive, high-quality coaching for Company
              Secretary aspirants.
            </p>

            <p className="about-reveal mt-4 text-base leading-relaxed text-ekcel-muted sm:text-[1.06rem]">
              At Ekcel, we believe success in CS exams isn’t about memorising the syllabus — it’s
              about understanding, applying, and mastering it. Over the years, Ekcel has steadily
              grown from an offline setup in Mysore into a trusted online learning platform guiding
              students across every stage of the CS course.
            </p>

            <ul className="about-reveal mt-8 grid gap-3.5 sm:grid-cols-2">
              {PHILOSOPHY_PILLARS.map((pillar) => (
                <li
                  key={pillar}
                  className="flex items-start gap-3 rounded-xl border border-ekcel-line bg-white px-4 py-3.5 shadow-sm"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-ekcel-blue" />
                  <span className="text-sm font-medium leading-snug text-ekcel-ink/90">
                    {pillar}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Animated Institutional Journey Timeline */}
        <div className="about-timeline mt-24 border-t border-ekcel-line pt-20 sm:mt-28">
          <div className="mb-14 max-w-2xl">
            <span className="font-display text-xs font-bold uppercase tracking-[0.2em] text-ekcel-blue">
              Our Journey
            </span>
            <h3 className="mt-3 font-display text-2xl font-bold text-ekcel-ink sm:text-3xl">
              Built With Purpose, Clarity &amp; Care Since 2011
            </h3>
          </div>

          <div className="relative pl-8 sm:pl-12">
            {/* Base track line (center at 12px on mobile, 16px on sm+) */}
            <div
              className="absolute bottom-2 left-[11px] top-2 w-[2px] bg-ekcel-line sm:left-[15px]"
              aria-hidden="true"
            />
            {/* Animated scroll progress line */}
            <div
              className="timeline-progress-line absolute bottom-2 left-[11px] top-2 w-[2px] bg-gradient-to-b from-ekcel-blue via-ekcel-blue-light to-ekcel-gold sm:left-[15px]"
              aria-hidden="true"
            />

            <div className="grid gap-10 md:grid-cols-2 md:gap-x-12 md:gap-y-12">
              {TIMELINE_MILESTONES.map((item, idx) => (
                <div key={item.phase} className="timeline-item relative">
                  {/* Pixel-centered marker node */}
                  <span
                    className={`absolute -left-[28px] top-1.5 flex h-4 w-4 items-center justify-center rounded-full border-2 border-ekcel-paper sm:-left-[40px] ${
                      idx === 0 || idx === TIMELINE_MILESTONES.length - 1
                        ? 'bg-ekcel-gold ring-4 ring-ekcel-gold/25'
                        : 'bg-ekcel-blue'
                    }`}
                    aria-hidden="true"
                  />
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="font-display text-xs font-bold uppercase tracking-[0.18em] text-ekcel-blue">
                      {item.phase}
                    </span>
                    <span className="h-1 w-1 rounded-full bg-ekcel-muted/40" />
                    <span className="text-xs font-medium text-ekcel-muted">{item.label}</span>
                  </div>
                  <h4 className="mt-2 font-display text-lg font-bold text-ekcel-ink sm:text-xl">
                    {item.title}
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-ekcel-muted sm:text-[0.95rem]">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
