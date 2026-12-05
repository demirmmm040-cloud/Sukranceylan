import {MessageCircle} from 'lucide-react';
import {SITE_INFO} from '../data/siteConfig';

export function FloatingWhatsApp() {
  return (
    <a
      href={SITE_INFO.whatsappHref}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="WhatsApp üzerinden Şükran Ceylan ile iletişime geçin"
      className="fixed right-4 bottom-4 sm:right-6 sm:bottom-6 z-40 inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-full bg-[#15803d] px-4 py-3 sm:px-5 text-sm font-semibold text-white shadow-lg transition-transform duration-150 hover:scale-[1.03] hover:bg-[#166534] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14243A]"
    >
      <MessageCircle className="h-5 w-5 shrink-0" aria-hidden="true" />
      <span className="hidden sm:inline whitespace-nowrap">
        WhatsApp Bilgi Al
      </span>
    </a>
  );
}
