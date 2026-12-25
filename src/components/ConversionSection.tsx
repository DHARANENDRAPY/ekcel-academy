import { ArrowRight, MessageCircle, PhoneCall } from 'lucide-react';
import { BRAND } from '../data/siteData';

export default function ConversionSection() {
  return (
    <section className="relative overflow-hidden bg-ekcel-blue py-20 text-white sm:py-24">
      {/* Restrained geometric accents */}
      <div
        className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full border border-ekcel-gold/20"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-28 -left-20 h-96 w-96 rounded-full border border-white/10"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-5xl px-5 text-center sm:px-8">
        <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 font-display text-[11px] font-semibold uppercase tracking-[0.2em] text-ekcel-gold">
          For Students &amp; Parents
        </span>

        <h2 className="mt-6 font-display text-3xl font-bold leading-[1.15] sm:text-4xl lg:text-[2.9rem]">
          Every Great Professional Journey Begins With the{' '}
          <span className="font-serif font-normal italic text-ekcel-gold">Right Guidance.</span>
        </h2>

        <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-white/85 sm:text-lg">
          Take the first step towards your Company Secretary journey with Ekcel Academy.
        </p>

        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row sm:flex-wrap">
          <a
            href="#contact"
            className="group inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-ekcel-gold px-7 py-4 font-display text-xs font-bold uppercase tracking-wider text-ekcel-blue-deep shadow-lg shadow-black/15 transition-all hover:-translate-y-0.5 hover:bg-ekcel-gold-soft sm:w-auto"
          >
            Enquire Now
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </a>

          <a
            href={BRAND.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-white px-7 py-4 font-display text-xs font-bold uppercase tracking-wider text-ekcel-blue transition-all hover:-translate-y-0.5 hover:bg-ekcel-surface sm:w-auto"
          >
            <MessageCircle className="h-4 w-4 text-[#25D366]" />
            Talk to Our Team
          </a>

          <a
            href={BRAND.coursesPortalUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-full items-center justify-center gap-2.5 rounded-full border border-white/35 px-7 py-4 font-display text-xs font-semibold uppercase tracking-wider text-white transition-all hover:border-ekcel-gold hover:text-ekcel-gold sm:w-auto"
          >
            Explore Courses
          </a>
        </div>

        <p className="mt-8 inline-flex items-center gap-2 text-sm text-white/80">
          <PhoneCall className="h-4 w-4 text-ekcel-gold" />
          <span>
            Call or WhatsApp{' '}
            <a
              href={BRAND.phoneHref}
              className="font-semibold text-white underline decoration-ekcel-gold/60 underline-offset-4 hover:text-ekcel-gold"
            >
              {BRAND.phoneDisplay}
            </a>{' '}
            · {BRAND.hours}
          </span>
        </p>
      </div>
    </section>
  );
}
