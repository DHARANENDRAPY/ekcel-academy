import { MessageCircle } from 'lucide-react';
import { BRAND } from '../data/siteData';

export default function WhatsAppFloat() {
  return (
    <a
      href={BRAND.whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Ekcel Academy on WhatsApp"
      className="group fixed bottom-5 right-5 z-40 inline-flex items-center gap-2.5 rounded-full bg-[#25D366] px-4 py-3.5 text-white shadow-xl shadow-black/20 transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#1fb858] sm:bottom-7 sm:right-7"
    >
      <MessageCircle className="h-5 w-5" />
      <span className="hidden font-display text-xs font-bold uppercase tracking-wider sm:inline">
        WhatsApp
      </span>
    </a>
  );
}
