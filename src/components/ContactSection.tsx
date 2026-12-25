import { FormEvent, useState } from 'react';
import {
  CheckCircle2,
  Clock,
  ExternalLink,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from 'lucide-react';
import { BRAND } from '../data/siteData';

function MysuruTileMap({
  lat = 12.2994,
  lon = 76.6499,
  zoom = 16,
}: {
  lat?: number;
  lon?: number;
  zoom?: number;
}) {
  // Exact Web Mercator slippy-map tile coordinates — zero <iframe> so mobile/DevTools DPR never clips
  const tileSize = 256;
  const n = Math.pow(2, zoom);
  const xFloat = ((lon + 180) / 360) * n;
  const latRad = (lat * Math.PI) / 180;
  const yFloat =
    ((1 - Math.log(Math.tan(latRad) + 1 / Math.cos(latRad)) / Math.PI) / 2) * n;

  const centerTileX = Math.floor(xFloat);
  const centerTileY = Math.floor(yFloat);
  const offsetX = (xFloat - centerTileX) * tileSize;
  const offsetY = (yFloat - centerTileY) * tileSize;

  const tiles: { tx: number; ty: number; left: number; top: number }[] = [];
  for (let dx = -2; dx <= 2; dx++) {
    for (let dy = -1; dy <= 1; dy++) {
      tiles.push({
        tx: centerTileX + dx,
        ty: centerTileY + dy,
        left: dx * tileSize - offsetX,
        top: dy * tileSize - offsetY,
      });
    }
  }

  return (
    <a
      href={BRAND.mapsDirectionsUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Open Ekcel Academy Mysuru location in Google Maps"
      className="group relative block h-64 w-full overflow-hidden bg-[#e8eef7] sm:h-72"
    >
      {/* Native <img> tile layer anchored at exact container center */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-0 w-0">
        {tiles.map((t) => (
          <img
            key={`${t.tx}-${t.ty}`}
            src={`https://tile.openstreetmap.org/${zoom}/${t.tx}/${t.ty}.png`}
            alt=""
            width={tileSize}
            height={tileSize}
            draggable={false}
            className="absolute max-w-none select-none opacity-95 transition-opacity group-hover:opacity-100"
            style={{
              left: `${t.left}px`,
              top: `${t.top}px`,
              width: `${tileSize}px`,
              height: `${tileSize}px`,
            }}
          />
        ))}
      </div>

      {/* Subtle brand tint for editorial harmony */}
      <div
        className="pointer-events-none absolute inset-0 bg-ekcel-blue/[0.06] mix-blend-multiply"
        aria-hidden="true"
      />

      {/* Centered Ekcel Academy Pin */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 flex -translate-x-1/2 -translate-y-full flex-col items-center">
        <div className="mb-1.5 whitespace-nowrap rounded-full bg-ekcel-blue-deep px-3 py-1 font-display text-[10px] font-bold uppercase tracking-wider text-white shadow-lg ring-1 ring-ekcel-gold/60">
          Ekcel Academy
        </div>
        <div className="relative flex h-9 w-9 items-center justify-center rounded-full bg-ekcel-blue text-ekcel-gold shadow-xl ring-4 ring-white transition-transform duration-300 group-hover:-translate-y-1">
          <MapPin className="h-5 w-5" />
        </div>
        <span className="mt-0.5 h-2 w-2 rounded-full bg-ekcel-blue-deep/40 blur-[1px]" />
      </div>

      {/* Crisp OSM attribution chip */}
      <span className="pointer-events-none absolute bottom-2 right-2 rounded bg-white/85 px-2 py-0.5 text-[10px] text-ekcel-muted backdrop-blur-sm">
        © OpenStreetMap
      </span>
    </a>
  );
}

export default function ContactSection() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [stage, setStage] = useState('CSEET (Foundation Stage)');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const whatsappPrefillUrl = `${BRAND.whatsappUrl}?text=${encodeURIComponent(
    `Hello Ekcel Academy,\nName: ${name || 'Prospective Student/Parent'}\nPhone: ${
      phone || '-'
    }\nInterested Stage: ${stage}\nMessage: ${
      message || 'I would like to enquire about your Company Secretary coaching.'
    }`
  )}`;

  return (
    <section id="contact" className="relative bg-white py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Header */}
        <div className="max-w-2xl">
          <div className="flex items-center gap-3">
            <span className="h-[2px] w-10 bg-ekcel-blue" />
            <span className="font-display text-xs font-bold uppercase tracking-[0.2em] text-ekcel-blue">
              Contact Us
            </span>
          </div>
          <h2 className="mt-4 font-display text-3xl font-bold leading-[1.14] text-ekcel-ink sm:text-4xl lg:text-[2.75rem]">
            We’d Love to{' '}
            <span className="font-serif font-normal italic text-ekcel-blue">Hear From You.</span>
          </h2>
          <p className="mt-4 text-base leading-relaxed text-ekcel-muted">
            Got a question, a doubt, or need study guidance? Whether you are a student planning your
            CS journey or a parent seeking trusted clarity — we’re just a message away.
          </p>
        </div>

        <div className="mt-14 grid gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Verified Info + Google Map */}
          <div className="w-full min-w-0 space-y-6 lg:col-span-5">
            <div className="rounded-2xl border border-ekcel-line bg-ekcel-paper p-5 sm:p-8">
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-ekcel-blue/10 text-ekcel-blue">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-display text-sm font-bold text-ekcel-ink">Visit Us</h3>
                    <p className="mt-1 text-sm leading-relaxed text-ekcel-muted">
                      {BRAND.name}
                      <br />
                      {BRAND.addressLines.map((line) => (
                        <span key={line} className="block">
                          {line}
                        </span>
                      ))}
                    </p>
                    <a
                      href={BRAND.mapsDirectionsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-2 inline-flex items-center gap-1.5 font-display text-[11px] font-bold uppercase tracking-wider text-ekcel-blue hover:underline"
                    >
                      Open in Google Maps
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-ekcel-blue/10 text-ekcel-blue">
                    <Phone className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-display text-sm font-bold text-ekcel-ink">
                      Call or WhatsApp
                    </h3>
                    <a
                      href={BRAND.phoneHref}
                      className="mt-1 block text-base font-semibold text-ekcel-blue hover:underline"
                    >
                      {BRAND.phoneDisplay}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-ekcel-blue/10 text-ekcel-blue">
                    <Mail className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-display text-sm font-bold text-ekcel-ink">Email</h3>
                    <a
                      href={BRAND.emailHref}
                      className="mt-1 block break-all text-sm font-medium text-ekcel-blue hover:underline"
                    >
                      {BRAND.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-ekcel-blue/10 text-ekcel-blue">
                    <Clock className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-display text-sm font-bold text-ekcel-ink">Support Hours</h3>
                    <p className="mt-1 text-sm text-ekcel-muted">{BRAND.hours}</p>
                  </div>
                </div>
              </div>

              <a
                href={BRAND.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-7 flex w-full items-center justify-center gap-2.5 rounded-full bg-[#25D366] px-6 py-3.5 font-display text-xs font-bold uppercase tracking-wider text-white shadow-sm transition-all hover:bg-[#1fb858]"
              >
                <MessageCircle className="h-4 w-4" />
                Chat on WhatsApp Now
              </a>
            </div>

            {/* Native Tile Map (zero iframe — guaranteed 100% full-width on all phones & DevTools) */}
            <div className="overflow-hidden rounded-2xl border border-ekcel-line bg-ekcel-surface shadow-sm">
              <MysuruTileMap />
              <div className="flex items-center justify-between gap-3 border-t border-ekcel-line bg-white px-4 py-3">
                <span className="truncate text-xs font-medium text-ekcel-muted">
                  Kuvempunagar, Mysuru – 570023
                </span>
                <a
                  href={BRAND.mapsDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-ekcel-blue/10 px-3.5 py-1.5 font-display text-[10px] font-bold uppercase tracking-wider text-ekcel-blue transition-colors hover:bg-ekcel-blue hover:text-white"
                >
                  Google Maps
                  <ExternalLink className="h-3 w-3" />
                </a>
              </div>
            </div>
          </div>

          {/* Right Contact Form */}
          <div className="w-full min-w-0 lg:col-span-7">
            <div className="h-full rounded-2xl border border-ekcel-line bg-ekcel-paper p-5 sm:p-10">
              <h3 className="font-display text-2xl font-bold text-ekcel-ink">Send an Enquiry</h3>
              <p className="mt-2 text-sm text-ekcel-muted">
                Share a few details and our student support team will help you choose the right CS
                stage and schedule.
              </p>

              {submitted ? (
                <div className="mt-10 rounded-2xl border border-ekcel-blue/20 bg-white p-8 text-center shadow-sm">
                  <CheckCircle2 className="mx-auto h-12 w-12 text-ekcel-blue" />
                  <h4 className="mt-4 font-display text-xl font-bold text-ekcel-ink">
                    Thank you, {name || 'aspirant'}!
                  </h4>
                  <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-ekcel-muted">
                    Your enquiry details are ready. For the fastest response from the Ekcel Academy
                    team, send this message directly on WhatsApp or call us at {BRAND.phoneDisplay}.
                  </p>
                  <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
                    <a
                      href={whatsappPrefillUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 rounded-full bg-ekcel-blue px-6 py-3.5 font-display text-xs font-bold uppercase tracking-wider text-white transition-colors hover:bg-ekcel-blue-dark"
                    >
                      <MessageCircle className="h-4 w-4" />
                      Send via WhatsApp
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(false);
                        setName('');
                        setPhone('');
                        setMessage('');
                      }}
                      className="rounded-full border border-ekcel-line bg-white px-6 py-3.5 font-display text-xs font-semibold uppercase tracking-wider text-ekcel-ink hover:border-ekcel-blue"
                    >
                      New Enquiry
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-8 space-y-5">
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="mb-2 block font-display text-xs font-bold uppercase tracking-wider text-ekcel-ink"
                      >
                        Full Name *
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Student or parent name"
                        className="w-full rounded-xl border border-ekcel-line bg-white px-4 py-3.5 text-sm text-ekcel-ink placeholder:text-ekcel-muted/60 focus:border-ekcel-blue focus:outline-none focus:ring-2 focus:ring-ekcel-blue/15"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-phone"
                        className="mb-2 block font-display text-xs font-bold uppercase tracking-wider text-ekcel-ink"
                      >
                        Phone / WhatsApp *
                      </label>
                      <input
                        id="contact-phone"
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+91 98765 43210"
                        className="w-full rounded-xl border border-ekcel-line bg-white px-4 py-3.5 text-sm text-ekcel-ink placeholder:text-ekcel-muted/60 focus:border-ekcel-blue focus:outline-none focus:ring-2 focus:ring-ekcel-blue/15"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-stage"
                      className="mb-2 block font-display text-xs font-bold uppercase tracking-wider text-ekcel-ink"
                    >
                      CS Stage of Interest
                    </label>
                    <select
                      id="contact-stage"
                      value={stage}
                      onChange={(e) => setStage(e.target.value)}
                      className="w-full rounded-xl border border-ekcel-line bg-white px-4 py-3.5 text-sm text-ekcel-ink focus:border-ekcel-blue focus:outline-none focus:ring-2 focus:ring-ekcel-blue/15"
                    >
                      <option>CSEET (Foundation Stage)</option>
                      <option>CS Executive Programme</option>
                      <option>CS Professional Programme</option>
                      <option>General Guidance / Parent Enquiry</option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="mb-2 block font-display text-xs font-bold uppercase tracking-wider text-ekcel-ink"
                    >
                      How can we help?
                    </label>
                    <textarea
                      id="contact-message"
                      rows={5}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Ask about batch timings, online classes, mentorship, or study guidance..."
                      className="w-full resize-none rounded-xl border border-ekcel-line bg-white px-4 py-3.5 text-sm text-ekcel-ink placeholder:text-ekcel-muted/60 focus:border-ekcel-blue focus:outline-none focus:ring-2 focus:ring-ekcel-blue/15"
                    />
                  </div>

                  <div className="flex flex-col gap-3 pt-2 sm:flex-row">
                    <button
                      type="submit"
                      className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-ekcel-blue px-7 py-4 font-display text-xs font-bold uppercase tracking-wider text-white shadow-md transition-all hover:bg-ekcel-blue-dark"
                    >
                      <Send className="h-4 w-4" />
                      Submit Enquiry
                    </button>
                    <a
                      href={whatsappPrefillUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 rounded-full border border-ekcel-blue/30 bg-white px-6 py-4 font-display text-xs font-bold uppercase tracking-wider text-ekcel-blue transition-colors hover:border-ekcel-blue hover:bg-ekcel-blue/5"
                    >
                      <MessageCircle className="h-4 w-4" />
                      Send on WhatsApp
                    </a>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
