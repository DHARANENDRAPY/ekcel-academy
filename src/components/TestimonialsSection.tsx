import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { TESTIMONIALS } from '../data/siteData';

export default function TestimonialsSection() {
  const [active, setActive] = useState(0);

  const prev = () => setActive((i) => (i - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  const next = () => setActive((i) => (i + 1) % TESTIMONIALS.length);

  const current = TESTIMONIALS[active];

  return (
    <section
      id="testimonials"
      className="editorial-grain relative overflow-hidden bg-ekcel-paper py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Header Row */}
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <div className="flex items-center gap-3">
              <span className="h-[2px] w-10 bg-ekcel-blue" />
              <span className="font-display text-xs font-bold uppercase tracking-[0.2em] text-ekcel-blue">
                Student Testimonials
              </span>
            </div>
            <h2 className="mt-4 font-display text-3xl font-bold leading-[1.14] text-ekcel-ink sm:text-4xl lg:text-[2.75rem]">
              Hear From Those Who{' '}
              <span className="font-serif font-normal italic text-ekcel-blue">
                Made It Through
              </span>{' '}
              With Us.
            </h2>
          </div>

          {/* Slider Controls */}
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={prev}
              aria-label="Previous testimonial"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-ekcel-line bg-white text-ekcel-ink transition-all hover:border-ekcel-blue hover:bg-ekcel-blue hover:text-white"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={next}
              aria-label="Next testimonial"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-ekcel-line bg-white text-ekcel-ink transition-all hover:border-ekcel-blue hover:bg-ekcel-blue hover:text-white"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Spotlight Active Testimonial */}
        <div className="mt-14 overflow-hidden rounded-3xl border border-ekcel-line bg-white shadow-editorial">
          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={{ opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -24 }}
              transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
              className="grid items-center gap-6 p-6 sm:gap-8 sm:p-10 lg:grid-cols-12 lg:gap-12 lg:p-14"
            >
              {/* Student Authentic Photograph */}
              <div className="flex items-center gap-5 lg:col-span-4 lg:flex-col lg:items-start">
                <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-2xl border-2 border-ekcel-gold/60 bg-ekcel-surface shadow-md sm:h-32 sm:w-32 lg:h-52 lg:w-52">
                  <img
                    src={current.image}
                    alt={`${current.name}, Ekcel Academy student`}
                    className="h-full w-full object-cover object-top"
                    loading="lazy"
                  />
                </div>
                <div>
                  <h3 className="font-display text-xl font-bold text-ekcel-ink">{current.name}</h3>
                  <p className="mt-1 text-sm font-medium text-ekcel-blue">{current.stage}</p>
                  <p className="mt-1 font-display text-[10px] font-semibold uppercase tracking-[0.2em] text-ekcel-muted">
                    Verified Student Review
                  </p>
                </div>
              </div>

              {/* Quote Body */}
              <div className="relative lg:col-span-8">
                <Quote
                  className="mb-4 h-10 w-10 text-ekcel-gold"
                  strokeWidth={1.6}
                  aria-hidden="true"
                />
                <blockquote className="font-serif text-lg italic leading-relaxed text-ekcel-ink sm:text-2xl lg:text-[1.72rem]">
                  “{current.quote}”
                </blockquote>

                <div className="mt-8 flex items-center gap-2">
                  {TESTIMONIALS.map((t, idx) => (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => setActive(idx)}
                      aria-label={`View testimonial from ${t.name}`}
                      className={`h-2 rounded-full transition-all duration-300 ${
                        idx === active ? 'w-10 bg-ekcel-blue' : 'w-2 bg-ekcel-line hover:bg-ekcel-blue/40'
                      }`}
                    />
                  ))}
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Horizontal Preview Strip of All Real Students */}
        <div className="mt-6 grid gap-5 md:grid-cols-3">
          {TESTIMONIALS.map((student, idx) => {
            const isActive = idx === active;
            return (
              <button
                key={student.id}
                type="button"
                onClick={() => setActive(idx)}
                className={`group flex items-start gap-4 rounded-2xl border p-5 text-left transition-all duration-300 ${
                  isActive
                    ? 'border-ekcel-blue bg-ekcel-blue text-white shadow-md'
                    : 'border-ekcel-line bg-white text-ekcel-ink hover:border-ekcel-blue/40 hover:shadow-sm'
                }`}
              >
                <img
                  src={student.image}
                  alt={student.name}
                  className={`h-14 w-14 shrink-0 rounded-full object-cover object-top border-2 ${
                    isActive ? 'border-ekcel-gold' : 'border-ekcel-line'
                  }`}
                  loading="lazy"
                />
                <div className="min-w-0">
                  <p className="font-display text-sm font-bold">{student.name}</p>
                  <p className={`text-xs ${isActive ? 'text-ekcel-gold' : 'text-ekcel-blue'}`}>
                    {student.stage}
                  </p>
                  <p
                    className={`mt-2 line-clamp-2 text-xs leading-relaxed ${
                      isActive ? 'text-white/80' : 'text-ekcel-muted'
                    }`}
                  >
                    “{student.quote}”
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
