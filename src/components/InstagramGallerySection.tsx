import {useEffect, useState} from 'react';
import {ArrowUpRight, Camera, Instagram, X} from 'lucide-react';
import {
  type GalleryItem,
  INSTAGRAM_GALLERY,
  SITE_INFO,
} from '../data/siteConfig';

export function InstagramGallerySection() {
  const [selectedItem, setSelectedItem] = useState<GalleryItem | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  useEffect(() => {
    if (!selectedItem) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedItem(null);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedItem]);

  return (
    <section id="galeri" className="bg-[#F7F7F5] py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wider text-[#D8AA65]">
              Instagram Galerisi
            </p>
            <h2 className="mt-2 font-display text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#14243A] [text-wrap:balance]">
              Eğitimlerimizden Kareler
            </h2>
            <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#30343B]">
              Direksiyon eğitimlerimizi, eğitim sürecinden kesitleri ve
              paylaşımlarımızı Instagram hesabımızda keşfedin.
            </p>
          </div>

          <div className="flex flex-col items-start gap-4 lg:items-end">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs sm:text-sm font-medium text-[#14243A] tabular-nums">
              <span className="font-semibold">{SITE_INFO.instagramHandle}</span>
              <span aria-hidden="true" className="text-[#D8AA65]">
                ·
              </span>
              <span>{SITE_INFO.instagramFollowers} takipçi</span>
              <span aria-hidden="true" className="text-[#D8AA65]">
                ·
              </span>
              <span>{SITE_INFO.instagramPosts} gönderi</span>
            </div>

            <a
              href={SITE_INFO.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#14243A] px-5 py-2.5 text-xs sm:text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#1e3554] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14243A]"
            >
              <Instagram
                className="h-4 w-4 text-[#D8AA65]"
                aria-hidden="true"
              />
              <span>Instagram&apos;da Bizi Takip Edin</span>
            </a>
          </div>
        </div>

        {/* 6-Card Grid */}
        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {INSTAGRAM_GALLERY.map((item) => {
            const hasFailed = failedImages[item.id];

            if (item.type === 'editorial') {
              return (
                <a
                  key={item.id}
                  href={item.href ?? SITE_INFO.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex aspect-[4/3] flex-col justify-between rounded-2xl border border-[#14243A]/10 bg-[#14243A] p-6 text-white transition-all duration-200 hover:-translate-y-0.5 hover:border-[#D8AA65]"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-[#D8AA65]">
                      {item.label}
                    </span>
                    <ArrowUpRight
                      className="h-4 w-4 text-[#D8AA65] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </div>
                  <div>
                    <p className="font-display text-lg font-bold tracking-tight text-white">
                      {SITE_INFO.instagramHandle}
                    </p>
                    <p className="mt-2 text-xs sm:text-sm leading-relaxed text-white/80">
                      {item.caption}
                    </p>
                  </div>
                </a>
              );
            }

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setSelectedItem(item)}
                className="group relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-[#14243A]/10 bg-white text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14243A]"
              >
                {item.src && !hasFailed ? (
                  <img
                    src={item.src}
                    alt={item.alt ?? item.label}
                    referrerPolicy="no-referrer"
                    onError={() =>
                      setFailedImages((prev) => ({...prev, [item.id]: true}))
                    }
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center bg-[#14243A] p-6 text-center text-white">
                    <Camera
                      className="h-8 w-8 text-[#D8AA65]"
                      aria-hidden="true"
                    />
                    <span className="mt-2 text-xs font-medium text-white/80">
                      {item.label}
                    </span>
                  </div>
                )}

                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#14243A]/85 via-[#14243A]/35 to-transparent"
                />
                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-2 p-4 text-white">
                  <div>
                    <p className="font-display text-xs font-semibold text-[#D8AA65]">
                      {item.label}
                    </p>
                    <p className="mt-0.5 line-clamp-1 text-xs text-white/90">
                      {item.caption}
                    </p>
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        <p className="mt-5 text-xs text-[#30343B]/75">
          Güncel eğitim paylaşımları ve duyurular için{' '}
          <a
            href={SITE_INFO.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-[#14243A] underline underline-offset-2"
          >
            {SITE_INFO.instagramHandle}
          </a>{' '}
          Instagram hesabımızı takip edebilirsiniz.
        </p>
      </div>

      {/* Interactive Lightbox */}
      {selectedItem && selectedItem.src && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selectedItem.label}
          onClick={() => setSelectedItem(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#14243A]/85 p-4 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-2xl overflow-hidden rounded-2xl bg-white shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-[#14243A]/10 px-5 py-3.5">
              <div>
                <p className="font-display text-sm font-bold text-[#14243A]">
                  {selectedItem.label}
                </p>
                {selectedItem.isIllustrative && (
                  <p className="text-[11px] text-[#30343B]/70">
                    Temsili örnek görsel
                  </p>
                )}
              </div>
              <button
                type="button"
                onClick={() => setSelectedItem(null)}
                aria-label="Görseli kapat"
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-[#14243A] hover:bg-[#F7F7F5]"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
            <div className="aspect-[4/3] w-full bg-[#14243A]">
              <img
                src={selectedItem.src}
                alt={selectedItem.alt ?? selectedItem.label}
                referrerPolicy="no-referrer"
                className="h-full w-full object-contain"
              />
            </div>
            <div className="flex flex-wrap items-center justify-between gap-4 px-5 py-4">
              <p className="text-sm text-[#30343B]">{selectedItem.caption}</p>
              <a
                href={SITE_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#14243A] hover:underline whitespace-nowrap shrink-0"
              >
                <span>Instagram Profiline Git</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
