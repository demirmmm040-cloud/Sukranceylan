import {useEffect, useState} from 'react';
import {Menu, MessageCircle, X} from 'lucide-react';
import {SITE_INFO} from '../data/siteConfig';

const NAV_LINKS = [
  {label: 'Ana Sayfa', href: '#anasayfa'},
  {label: 'Hakkımda', href: '#hakkimda'},
  {label: 'Hizmetler', href: '#hizmetler'},
  {label: 'Yorumlar', href: '#yorumlar'},
  {label: 'Galeri', href: '#galeri'},
  {label: 'İletişim', href: '#iletisim'},
] as const;

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, {passive: true});
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-colors duration-200 ${
        scrolled
          ? 'bg-white/95 backdrop-blur-md border-b border-[#14243A]/10'
          : 'bg-white border-b border-[#14243A]/8'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-6 px-4 sm:px-6 lg:gap-8 lg:px-8">
        {/* Zone 1: Brand Lockup */}
        <a
          href="#anasayfa"
          className="flex flex-col leading-none shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#14243A]"
        >
          <span className="font-display text-sm sm:text-base font-extrabold tracking-tight text-[#14243A] whitespace-nowrap">
            {SITE_INFO.brandTitle}
          </span>
          <span className="mt-0.5 text-[11px] font-medium tracking-wide text-[#30343B]/75 whitespace-nowrap">
            {SITE_INFO.instructorName}
          </span>
        </a>

        {/* Zone 2: Single-line navigation links */}
        <nav
          aria-label="Ana Menü"
          className="hidden lg:flex items-center gap-6 text-sm font-medium text-[#30343B]"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative py-1 whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-[#14243A] after:absolute after:bottom-0 after:left-0 after:h-[1.5px] after:w-0 after:bg-[#D8AA65] after:transition-all after:duration-200 hover:after:w-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#14243A]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Primary Action + Mobile Menu Trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href={SITE_INFO.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center gap-2 rounded-lg bg-[#14243A] px-4 py-2.5 text-xs font-semibold text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#1e3454] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D8AA65]"
          >
            <MessageCircle className="h-3.5 w-3.5 text-[#D8AA65]" aria-hidden="true" />
            <span>WhatsApp Bilgi Al</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-menu"
            aria-label={mobileOpen ? 'Menüyü kapat' : 'Menüyü aç'}
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-[#14243A]/15 text-[#14243A] lg:hidden transition-colors hover:bg-[#F7F7F5] focus-visible:outline-2 focus-visible:outline-[#14243A]"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div
          id="mobile-menu"
          className="border-t border-[#14243A]/10 bg-white px-4 pb-5 pt-3 lg:hidden"
        >
          <nav aria-label="Mobil Menü" className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="flex min-h-[44px] items-center rounded-lg px-3 text-sm font-medium text-[#30343B] transition-colors hover:bg-[#F7F7F5] hover:text-[#14243A]"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <div className="mt-3 grid grid-cols-2 gap-2.5 border-t border-[#14243A]/10 pt-3">
            <a
              href={SITE_INFO.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileOpen(false)}
              className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-lg bg-[#14243A] px-3 py-2.5 text-xs font-semibold text-white whitespace-nowrap"
            >
              <MessageCircle className="h-3.5 w-3.5 text-[#D8AA65]" aria-hidden="true" />
              <span>WhatsApp</span>
            </a>
            <a
              href={SITE_INFO.phoneHref}
              onClick={() => setMobileOpen(false)}
              className="inline-flex min-h-[44px] items-center justify-center rounded-lg border border-[#14243A]/20 px-3 py-2.5 text-xs font-semibold text-[#14243A] whitespace-nowrap"
            >
              Hemen Ara
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
