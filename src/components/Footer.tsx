import { ArrowUpRight, Mail, MapPin, Phone } from 'lucide-react';
import { BRAND, NAV_LINKS } from '../data/siteData';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-white/10 bg-ekcel-blue-deep text-white">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:px-10 lg:py-20">
        <div className="grid gap-12 md:grid-cols-12">
          {/* Brand Column */}
          <div className="md:col-span-5">
            <a
              href="#home"
              className="inline-flex items-center rounded-xl bg-white px-3 py-2 shadow-md"
              aria-label="Ekcel Academy Home"
            >
              <img
                src={BRAND.logo}
                alt="Ekcel Academy Logo"
                className="h-10 w-auto object-contain"
              />
            </a>
            <p className="mt-5 max-w-sm font-serif text-xl italic text-ekcel-gold">
              “{BRAND.tagline}”
            </p>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-white/65">
              Dedicated coaching for Company Secretary aspirants since September 2011. Founded by
              Mr. Alok, Practising Company Secretary.
            </p>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-3">
            <h3 className="font-display text-xs font-bold uppercase tracking-[0.2em] text-ekcel-gold">
              Quick Links
            </h3>
            <ul className="mt-5 space-y-3">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-white/75 transition-colors hover:text-ekcel-gold"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href={BRAND.coursesPortalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-sm font-medium text-ekcel-gold hover:underline"
                >
                  Courses Portal
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Column */}
          <div className="md:col-span-4">
            <h3 className="font-display text-xs font-bold uppercase tracking-[0.2em] text-ekcel-gold">
              Contact
            </h3>
            <ul className="mt-5 space-y-4 text-sm text-white/75">
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-ekcel-gold" />
                <span>{BRAND.addressFull}</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-4 w-4 shrink-0 text-ekcel-gold" />
                <a href={BRAND.phoneHref} className="hover:text-white">
                  {BRAND.phoneDisplay}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-4 w-4 shrink-0 text-ekcel-gold" />
                <a href={BRAND.emailHref} className="break-all hover:text-white">
                  {BRAND.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-xs text-white/50 sm:flex-row">
          <p>© {year} Ekcel Academy. All Rights Reserved.</p>
          <p>{BRAND.hours}</p>
        </div>
      </div>
    </footer>
  );
}
