import {useState, type MouseEvent} from 'react';
import {
  ExternalLink,
  Instagram,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
  Send,
} from 'lucide-react';
import {buildWhatsAppUrl, SERVICES, SITE_INFO} from '../data/siteConfig';

export function ContactSection() {
  const [studentName, setStudentName] = useState('');
  const [selectedService, setSelectedService] = useState(SERVICES[0].title);
  const [formError, setFormError] = useState('');

  const trimmedName = studentName.trim();
  const customWhatsAppUrl = buildWhatsAppUrl(
    `Merhaba Şükran Hanım, ben ${trimmedName}. "${selectedService}" hakkında bilgi almak istiyorum.`,
  );

  const handleQuickWhatsAppClick = (e: MouseEvent<HTMLAnchorElement>) => {
    if (!trimmedName) {
      e.preventDefault();
      setFormError('Lütfen adınızı yazın veya doğrudan aşağıdaki WhatsApp butonunu kullanın.');
      return;
    }
    setFormError('');
  };

  return (
    <section id="iletisim" className="bg-[#F7F7F5] py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-wider text-[#D8AA65]">
            İletişim ve Konum
          </p>
          <h2 className="mt-2 font-display text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#14243A] [text-wrap:balance]">
            Direksiyon Eğitimine Başlamaya Hazır mısınız?
          </h2>
          <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#30343B]">
            Eğitimler hakkında detaylı bilgi almak ve size uygun eğitim sürecini
            öğrenmek için hemen iletişime geçin.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left Column: Contact Cards, Buttons & Quick WhatsApp Builder */}
          <div className="flex flex-col gap-6 lg:col-span-6">
            {/* 4 Contact Cards */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <a
                href={SITE_INFO.phoneHref}
                className="flex flex-col justify-between rounded-2xl border border-[#14243A]/10 bg-white p-5 transition-colors duration-150 hover:border-[#D8AA65]"
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#14243A] text-[#D8AA65]">
                    <Phone className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <span className="text-xs font-semibold text-[#30343B]/75">
                    Telefon
                  </span>
                </div>
                <p className="mt-4 font-display text-base font-bold text-[#14243A] tabular-nums">
                  {SITE_INFO.phoneDisplay}
                </p>
              </a>

              <a
                href={SITE_INFO.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-col justify-between rounded-2xl border border-[#14243A]/10 bg-white p-5 transition-colors duration-150 hover:border-[#D8AA65]"
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#14243A] text-[#D8AA65]">
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <span className="text-xs font-semibold text-[#30343B]/75">
                    WhatsApp
                  </span>
                </div>
                <p className="mt-4 font-display text-base font-bold text-[#14243A] tabular-nums">
                  {SITE_INFO.phoneDisplay}
                </p>
              </a>

              <a
                href={SITE_INFO.googleBusinessUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-col justify-between rounded-2xl border border-[#14243A]/10 bg-white p-5 transition-colors duration-150 hover:border-[#D8AA65]"
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#14243A] text-[#D8AA65]">
                    <MapPin className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <span className="text-xs font-semibold text-[#30343B]/75">
                    Adres
                  </span>
                </div>
                <p className="mt-4 text-sm font-semibold leading-snug text-[#14243A]">
                  {SITE_INFO.addressShort}
                </p>
              </a>

              <a
                href={SITE_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-col justify-between rounded-2xl border border-[#14243A]/10 bg-white p-5 transition-colors duration-150 hover:border-[#D8AA65]"
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#14243A] text-[#D8AA65]">
                    <Instagram className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <span className="text-xs font-semibold text-[#30343B]/75">
                    Instagram
                  </span>
                </div>
                <p className="mt-4 font-display text-base font-bold text-[#14243A]">
                  {SITE_INFO.instagramHandle}
                </p>
              </a>
            </div>

            {/* 4 Action Buttons */}
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <a
                href={SITE_INFO.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg bg-[#14243A] px-5 py-3 text-sm font-semibold text-white whitespace-nowrap transition-colors duration-150 hover:bg-[#1e3554]"
              >
                <MessageCircle
                  className="h-4 w-4 text-[#D8AA65]"
                  aria-hidden="true"
                />
                <span>WhatsApp&apos;tan Yaz</span>
              </a>

              <a
                href={SITE_INFO.phoneHref}
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg border border-[#14243A]/20 bg-white px-5 py-3 text-sm font-semibold text-[#14243A] whitespace-nowrap transition-colors duration-150 hover:border-[#14243A]/50"
              >
                <Phone className="h-4 w-4 text-[#D8AA65]" aria-hidden="true" />
                <span>Hemen Ara</span>
              </a>

              <a
                href={SITE_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg border border-[#14243A]/20 bg-white px-5 py-3 text-sm font-semibold text-[#14243A] whitespace-nowrap transition-colors duration-150 hover:border-[#14243A]/50"
              >
                <Instagram
                  className="h-4 w-4 text-[#D8AA65]"
                  aria-hidden="true"
                />
                <span>Instagram&apos;dan Mesaj Gönder</span>
              </a>

              <a
                href={SITE_INFO.googleBusinessUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg border border-[#14243A]/20 bg-white px-5 py-3 text-sm font-semibold text-[#14243A] whitespace-nowrap transition-colors duration-150 hover:border-[#14243A]/50"
              >
                <Navigation
                  className="h-4 w-4 text-[#D8AA65]"
                  aria-hidden="true"
                />
                <span>Yol Tarifi Al</span>
              </a>
            </div>

            {/* Quick WhatsApp Message Builder */}
            <div className="rounded-2xl border border-[#14243A]/10 bg-white p-6">
              <h3 className="font-display text-base font-bold text-[#14243A]">
                Hızlı WhatsApp Mesajı Hazırla
              </h3>
              <p className="mt-1 text-xs text-[#30343B]/80">
                Adınızı ve ilgilendiğiniz eğitimi seçin, mesajınız hazır şekilde
                WhatsApp açılsın.
              </p>

              <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="student-name"
                    className="block text-xs font-medium text-[#14243A]"
                  >
                    Adınız Soyadınız
                  </label>
                  <input
                    id="student-name"
                    type="text"
                    value={studentName}
                    onChange={(e) => {
                      setStudentName(e.target.value);
                      if (formError) setFormError('');
                    }}
                    placeholder="Örn. Ayşe Yılmaz"
                    className="mt-1.5 w-full rounded-lg border border-[#14243A]/20 bg-[#F7F7F5]/60 px-3.5 py-2.5 text-sm text-[#14243A] placeholder:text-[#30343B]/45 focus:border-[#14243A] focus:bg-white focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="service-select"
                    className="block text-xs font-medium text-[#14243A]"
                  >
                    Eğitim Programı
                  </label>
                  <select
                    id="service-select"
                    value={selectedService}
                    onChange={(e) => setSelectedService(e.target.value)}
                    className="mt-1.5 w-full rounded-lg border border-[#14243A]/20 bg-[#F7F7F5]/60 px-3.5 py-2.5 text-sm text-[#14243A] focus:border-[#14243A] focus:bg-white focus:outline-none"
                  >
                    {SERVICES.map((service) => (
                      <option key={service.id} value={service.title}>
                        {service.title}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {formError && (
                <p role="alert" className="mt-2.5 text-xs font-medium text-red-700">
                  {formError}
                </p>
              )}

              <a
                href={trimmedName ? customWhatsAppUrl : '#iletisim'}
                target={trimmedName ? '_blank' : undefined}
                rel={trimmedName ? 'noopener noreferrer' : undefined}
                onClick={handleQuickWhatsAppClick}
                className="mt-4 inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg bg-[#D8AA65] px-5 py-2.5 text-sm font-bold text-[#14243A] transition-colors duration-150 hover:bg-[#cfa057] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14243A]"
              >
                <Send className="h-4 w-4" aria-hidden="true" />
                <span>WhatsApp ile Gönder</span>
              </a>
            </div>
          </div>

          {/* Right Column: Google Maps Location Card */}
          <div className="flex flex-col overflow-hidden rounded-2xl border border-[#14243A]/12 bg-white lg:col-span-6">
            <div className="relative min-h-[340px] flex-1 bg-[#14243A]/5">
              <iframe
                title="Diyarbakır Direksiyon Şükran Ceylan Konum Haritası"
                src={SITE_INFO.googleMapEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-full min-h-[340px] w-full border-0"
                allowFullScreen
              />
            </div>

            <div className="flex flex-col justify-between gap-4 border-t border-[#14243A]/10 bg-white p-5 sm:flex-row sm:items-center sm:p-6">
              <div>
                <p className="font-display text-sm font-bold text-[#14243A]">
                  {SITE_INFO.fullTitle}
                </p>
                <p className="mt-1 text-xs leading-relaxed text-[#30343B]/80">
                  {SITE_INFO.addressFull}
                </p>
              </div>

              <a
                href={SITE_INFO.googleBusinessUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-lg bg-[#14243A] px-4 py-2.5 text-xs font-semibold text-white whitespace-nowrap shrink-0 transition-colors hover:bg-[#1e3554]"
              >
                <span>Google İşletme Profili</span>
                <ExternalLink
                  className="h-3.5 w-3.5 text-[#D8AA65]"
                  aria-hidden="true"
                />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
