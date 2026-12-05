import {ExternalLink, Instagram, MapPin, Phone} from 'lucide-react';
import {SITE_INFO} from '../data/siteConfig';

export function Footer() {
  return (
    <footer className="bg-[#14243A] text-white">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="grid grid-cols-1 gap-10 border-b border-white/12 pb-10 md:grid-cols-12">
          {/* Brand */}
          <div className="md:col-span-5">
            <p className="font-display text-lg font-bold tracking-tight text-white">
              {SITE_INFO.fullTitle}
            </p>
            <p className="mt-2 text-sm font-medium text-[#D8AA65]">
              &ldquo;Direksiyon başında kendinize güvenin!&rdquo;
            </p>
            <p className="mt-3 max-w-sm text-xs leading-relaxed text-white/70">
              {SITE_INFO.category} · {SITE_INFO.credential}
            </p>
          </div>

          {/* Contact */}
          <div className="md:col-span-4">
            <h3 className="font-display text-xs font-semibold tracking-wider text-[#D8AA65]">
              İletişim Bilgileri
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-white/85">
              <li>
                <a
                  href={SITE_INFO.phoneHref}
                  className="inline-flex items-center gap-2.5 transition-colors hover:text-[#D8AA65]"
                >
                  <Phone
                    className="h-4 w-4 shrink-0 text-[#D8AA65]"
                    aria-hidden="true"
                  />
                  <span className="tabular-nums">
                    Telefon: {SITE_INFO.phoneDisplay}
                  </span>
                </a>
              </li>
              <li className="flex items-start gap-2.5 text-white/80">
                <MapPin
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#D8AA65]"
                  aria-hidden="true"
                />
                <span>Adres: {SITE_INFO.addressFooter}</span>
              </li>
            </ul>
          </div>

          {/* Social & Profiles */}
          <div className="md:col-span-3">
            <h3 className="font-display text-xs font-semibold tracking-wider text-[#D8AA65]">
              Bağlantılar
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-white/85">
              <li>
                <a
                  href={SITE_INFO.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 transition-colors hover:text-[#D8AA65]"
                >
                  <Instagram className="h-4 w-4 text-[#D8AA65]" aria-hidden="true" />
                  <span>Instagram</span>
                </a>
              </li>
              <li>
                <a
                  href={SITE_INFO.threadsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 transition-colors hover:text-[#D8AA65]"
                >
                  <ExternalLink
                    className="h-4 w-4 text-[#D8AA65]"
                    aria-hidden="true"
                  />
                  <span>Threads</span>
                </a>
              </li>
              <li>
                <a
                  href={SITE_INFO.googleBusinessUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 transition-colors hover:text-[#D8AA65]"
                >
                  <ExternalLink
                    className="h-4 w-4 text-[#D8AA65]"
                    aria-hidden="true"
                  />
                  <span>Google İşletme Profili</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-4 text-xs text-white/65 sm:flex-row sm:items-center">
          <p>
            © 2026 Diyarbakır Direksiyon Şükran Ceylan. Tüm hakları saklıdır.
          </p>
          <div className="flex items-center gap-5">
            <a href="#anasayfa" className="hover:text-white">
              Ana Sayfa
            </a>
            <a href="#hizmetler" className="hover:text-white">
              Hizmetler
            </a>
            <a href="#iletisim" className="hover:text-white">
              İletişim
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
