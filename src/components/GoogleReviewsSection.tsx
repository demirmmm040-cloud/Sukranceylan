import {ExternalLink, ShieldCheck, Star} from 'lucide-react';
import {SITE_INFO} from '../data/siteConfig';

export function GoogleReviewsSection() {
  return (
    <section id="yorumlar" className="bg-white py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="overflow-hidden rounded-2xl border border-[#14243A]/12 bg-[#F7F7F5]">
          <div className="grid grid-cols-1 items-center gap-8 p-7 sm:p-10 lg:grid-cols-12 lg:gap-12 lg:p-12">
            {/* Left Rating Showcase */}
            <div className="flex flex-col items-start lg:col-span-5">
              <p className="text-xs font-semibold tracking-wider text-[#D8AA65]">
                Google İşletme Profili
              </p>

              <div className="mt-4 flex items-baseline gap-2">
                <span className="font-display text-5xl sm:text-6xl font-extrabold tracking-tight text-[#14243A] tabular-nums">
                  {SITE_INFO.googleRating}
                </span>
                <span className="font-display text-xl sm:text-2xl font-semibold text-[#30343B]/60 tabular-nums">
                  / {SITE_INFO.googleRatingMax}
                </span>
              </div>

              <div
                className="mt-3 flex items-center gap-1.5"
                aria-label="5 üzerinden 5 yıldız"
              >
                {Array.from({length: 5}).map((_, index) => (
                  <Star
                    key={index}
                    className="h-6 w-6 fill-[#D8AA65] text-[#D8AA65]"
                    aria-hidden="true"
                  />
                ))}
              </div>

              <p className="mt-3 font-display text-base sm:text-lg font-bold text-[#14243A] tabular-nums">
                {SITE_INFO.googleReviewCount} Google değerlendirmesi
              </p>

              <div className="mt-4 flex items-center gap-2 text-xs text-[#30343B]/80">
                <ShieldCheck
                  className="h-4 w-4 shrink-0 text-[#14243A]"
                  aria-hidden="true"
                />
                <span>Doğrulanmış Google İşletme Profili verisi</span>
              </div>
            </div>

            {/* Right Trust Copy & CTA */}
            <div className="flex flex-col justify-center border-t border-[#14243A]/10 pt-8 lg:col-span-7 lg:border-t-0 lg:border-l lg:pl-12 lg:pt-0">
              <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#14243A] [text-wrap:balance]">
                Öğrencilerimizin Güveni En Büyük Referansımız
              </h2>

              <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#30343B]">
                Eğitim alan öğrencilerimizin gerçek deneyimlerini ve
                değerlendirmelerini doğrudan Google İşletme Profili üzerinden
                inceleyebilirsiniz. Şeffaflık ilkemiz gereği sitemizde temsili
                veya kurgulanmış yorum metinleri yerine doğrudan doğrulanabilir
                Google profiline yönlendirme sunuyoruz.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3.5">
                <a
                  href={SITE_INFO.googleBusinessUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg bg-[#14243A] px-6 py-3 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-all duration-150 hover:bg-[#1e3554] hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14243A]"
                >
                  <span>Google&apos;da Bizi Değerlendirin</span>
                  <ExternalLink
                    className="h-4 w-4 text-[#D8AA65]"
                    aria-hidden="true"
                  />
                </a>

                <a
                  href={SITE_INFO.googleBusinessUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg border border-[#14243A]/20 bg-white px-5 py-3 text-sm font-semibold text-[#14243A] whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-[#14243A]/45 hover:bg-[#F7F7F5]"
                >
                  <span>267 Yorumu İncele</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
