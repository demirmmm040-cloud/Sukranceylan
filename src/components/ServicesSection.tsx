import {
  ArrowUpRight,
  Award,
  CarFront,
  Compass,
  Navigation,
} from 'lucide-react';
import {buildWhatsAppUrl, SERVICES} from '../data/siteConfig';

const SERVICE_ICONS = [CarFront, Award, Compass, Navigation] as const;

export function ServicesSection() {
  return (
    <section id="hizmetler" className="bg-[#F7F7F5] py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wider text-[#D8AA65]">
              Hizmetlerimiz
            </p>
            <h2 className="mt-2 font-display text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#14243A] [text-wrap:balance]">
              İhtiyacınıza Uygun Direksiyon Eğitimi Programları
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#30343B]/85">
            İlk defa direksiyon başına geçeceklerden sınav pratiği yapmak
            isteyenlere kadar her seviye için birebir uygulamalı eğitim.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          {SERVICES.map((service, index) => {
            const Icon = SERVICE_ICONS[index % SERVICE_ICONS.length];
            const waUrl = buildWhatsAppUrl(service.whatsappMessage);

            return (
              <article
                key={service.id}
                className="group flex flex-col justify-between rounded-2xl border border-[#14243A]/10 bg-white p-6 sm:p-8 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#D8AA65]/70 hover:shadow-sm"
              >
                <div>
                  <div className="flex items-center justify-between gap-4">
                    <span className="font-display text-sm font-bold text-[#D8AA65] tabular-nums">
                      {service.number}.
                    </span>
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#F7F7F5] text-[#14243A] transition-colors duration-150 group-hover:bg-[#14243A] group-hover:text-[#D8AA65]">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                  </div>

                  <h3 className="mt-5 font-display text-xl font-bold tracking-tight text-[#14243A]">
                    {service.title}
                  </h3>

                  <p className="mt-3 text-sm sm:text-[15px] leading-relaxed text-[#30343B]">
                    {service.description}
                  </p>
                </div>

                <div className="mt-7 border-t border-[#14243A]/8 pt-5">
                  <a
                    href={waUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[42px] items-center gap-2 rounded-lg bg-[#14243A] px-5 py-2.5 text-xs font-semibold text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#1e3554] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14243A]"
                  >
                    <span>Bilgi Al</span>
                    <ArrowUpRight
                      className="h-3.5 w-3.5 text-[#D8AA65]"
                      aria-hidden="true"
                    />
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
