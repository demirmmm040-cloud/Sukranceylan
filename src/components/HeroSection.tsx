import {useState} from 'react';
import {Car, MessageCircle, Phone} from 'lucide-react';
import {MEDIA_ASSETS, SITE_INFO} from '../data/siteConfig';

const TRUST_METRICS = [
  {
    value: '5.0',
    label: 'Google Puanı',
  },
  {
    value: '267',
    label: 'Google Değerlendirmesi',
  },
  {
    value: '10.1K',
    label: 'Instagram Takipçisi',
  },
  {
    value: 'M.E.B.',
    label: 'Onaylı Usta Öğretici',
  },
] as const;

export function HeroSection() {
  const [imageError, setImageError] = useState(false);

  return (
    <section
      id="anasayfa"
      className="relative overflow-hidden bg-[#F7F7F5] pt-10 pb-12 sm:pt-14 sm:pb-16 lg:pt-16 lg:pb-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* 2-Column Split */}
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Copy Column */}
          <div className="flex flex-col justify-center lg:col-span-6">
            <p className="text-xs sm:text-sm font-medium text-[#30343B]/80">
              <span>{SITE_INFO.credential}</span>
              <span aria-hidden="true" className="mx-2 text-[#D8AA65]">
                ·
              </span>
              <span>Bağlar, Diyarbakır</span>
            </p>

            <h1
              className="mt-4 font-display font-extrabold tracking-tight text-[#14243A] [text-wrap:balance]"
              style={{
                fontSize: 'clamp(2.25rem, 4vw, 3.6rem)',
                lineHeight: 1.08,
              }}
            >
              Direksiyon Başında Kendinize Güvenin!
            </h1>

            <p className="mt-5 max-w-xl text-base sm:text-[17px] leading-relaxed text-[#30343B]">
              Şükran Ceylan ile profesyonel direksiyon eğitimi alın. İster
              ehliyet sınavına hazırlanın ister trafikte daha özgüvenli olmayı
              hedefleyin. Size uygun eğitim için hemen iletişime geçin.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href={SITE_INFO.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-lg bg-[#14243A] px-6 py-3 text-sm font-semibold text-white whitespace-nowrap shrink-0 shadow-sm transition-all duration-150 hover:bg-[#1d3352] hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14243A]"
              >
                <MessageCircle
                  className="h-4 w-4 text-[#D8AA65]"
                  aria-hidden="true"
                />
                <span>WhatsApp&apos;tan Bilgi Al</span>
              </a>

              <a
                href={SITE_INFO.phoneHref}
                className="inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-lg border border-[#14243A]/20 bg-white px-6 py-3 text-sm font-semibold text-[#14243A] whitespace-nowrap shrink-0 transition-all duration-150 hover:border-[#14243A]/45 hover:bg-[#F7F7F5] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14243A]"
              >
                <Phone className="h-4 w-4 text-[#D8AA65]" aria-hidden="true" />
                <span className="tabular-nums">Hemen Ara</span>
              </a>
            </div>

            <p className="mt-5 text-xs text-[#30343B]/75">
              <span>Doğrudan iletişim: </span>
              <a
                href={SITE_INFO.phoneHref}
                className="font-semibold text-[#14243A] tabular-nums hover:underline"
              >
                {SITE_INFO.phoneDisplay}
              </a>
              <span aria-hidden="true" className="mx-2 text-[#D8AA65]">
                ·
              </span>
              <span>Bağlar / Diyarbakır</span>
            </p>
          </div>

          {/* Right Media Column (Easy-to-swap image path in siteConfig.ts) */}
          <div className="lg:col-span-6">
            <div className="relative h-full min-h-[320px] sm:min-h-[400px] lg:min-h-[440px] overflow-hidden rounded-2xl border border-[#14243A]/10 bg-[#14243A]">
              {!imageError ? (
                <img
                  src={MEDIA_ASSETS.heroInstructor.src}
                  alt={MEDIA_ASSETS.heroInstructor.alt}
                  referrerPolicy="no-referrer"
                  onError={() => setImageError(true)}
                  className="h-full w-full object-cover object-center"
                />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#14243A] to-[#1e3554] p-8 text-center text-white">
                  <Car className="h-12 w-12 text-[#D8AA65]" aria-hidden="true" />
                  <p className="mt-4 font-display text-lg font-bold">
                    {SITE_INFO.fullTitle}
                  </p>
                  <p className="mt-1 text-sm text-white/80">
                    {SITE_INFO.credential}
                  </p>
                </div>
              )}

              {/* Measured bottom contrast scrim for crisp readability */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#14243A]/85 via-[#14243A]/35 to-transparent"
              />
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5 sm:p-6 text-white">
                <div>
                  <p className="font-display text-sm sm:text-base font-semibold tracking-tight">
                    {SITE_INFO.instructorName}
                  </p>
                  <p className="text-xs text-white/85">
                    {SITE_INFO.credential} · Diyarbakır
                  </p>
                </div>
                <span className="font-display text-xs font-semibold text-[#D8AA65] tabular-nums whitespace-nowrap">
                  5.0 / 5.0 Google
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column Trust Strip Below Hero Split */}
        <div className="mt-10 sm:mt-12 grid grid-cols-2 divide-y divide-[#14243A]/10 overflow-hidden rounded-xl border border-[#14243A]/10 bg-white sm:grid-cols-4 sm:divide-x sm:divide-y-0">
          {TRUST_METRICS.map((metric) => (
            <div
              key={metric.label}
              className="flex flex-col justify-center px-5 py-4 sm:px-6 sm:py-5"
            >
              <span className="font-display text-xl sm:text-2xl font-bold tracking-tight text-[#14243A] tabular-nums">
                {metric.value}
              </span>
              <span className="mt-1 text-xs sm:text-sm text-[#30343B]/80">
                {metric.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
