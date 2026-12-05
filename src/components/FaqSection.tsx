import {useState} from 'react';
import {ChevronDown, MessageCircle} from 'lucide-react';
import {FAQ_ITEMS, SITE_INFO} from '../data/siteConfig';

export function FaqSection() {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0]?.id ?? null);

  return (
    <section id="sss" className="bg-white py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <p className="text-xs font-semibold tracking-wider text-[#D8AA65]">
            Merak Edilenler
          </p>
          <h2 className="mt-2 font-display text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#14243A] [text-wrap:balance]">
            Sıkça Sorulan Sorular
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm sm:text-base text-[#30343B]/85">
            Direksiyon eğitimi süreci hakkında en çok sorulan soruların kısa
            yanıtlarını aşağıda bulabilirsiniz.
          </p>
        </div>

        <div className="mt-10 divide-y divide-[#14243A]/10 overflow-hidden rounded-2xl border border-[#14243A]/12 bg-white">
          {FAQ_ITEMS.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div key={item.id}>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`${item.id}-panel`}
                  onClick={() => setOpenId(isOpen ? null : item.id)}
                  className="flex w-full min-h-[56px] items-center justify-between gap-4 px-5 py-4 sm:px-6 sm:py-5 text-left transition-colors duration-150 hover:bg-[#F7F7F5]/70 focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#14243A]"
                >
                  <span className="font-display text-sm sm:text-base font-semibold text-[#14243A]">
                    {item.question}
                  </span>
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 text-[#D8AA65] transition-transform duration-200 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>

                {isOpen && (
                  <div
                    id={`${item.id}-panel`}
                    className="border-t border-[#14243A]/8 bg-[#F7F7F5]/50 px-5 py-4 sm:px-6 sm:py-5"
                  >
                    <p className="text-sm sm:text-[15px] leading-relaxed text-[#30343B]">
                      {item.answer}
                    </p>
                    {item.hasWhatsAppLink && (
                      <div className="mt-3.5">
                        <a
                          href={SITE_INFO.whatsappHref}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#14243A] underline decoration-[#D8AA65] decoration-2 underline-offset-4 hover:text-[#1e3554]"
                        >
                          <MessageCircle
                            className="h-3.5 w-3.5 text-[#D8AA65]"
                            aria-hidden="true"
                          />
                          <span>WhatsApp&apos;tan Hemen Bilgi Alın</span>
                        </a>
                      </div>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
