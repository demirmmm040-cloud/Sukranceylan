import {
  Award,
  Car,
  HeartHandshake,
  MapPin,
  ShieldCheck,
  UserCheck,
} from 'lucide-react';
import {ADVANTAGES} from '../data/siteConfig';

const ADVANTAGE_ICONS = [
  ShieldCheck,
  Award,
  UserCheck,
  HeartHandshake,
  Car,
  MapPin,
] as const;

export function WhyChooseSection() {
  return (
    <section
      id="neden-sukran-ceylan"
      className="bg-[#14243A] py-16 sm:py-20 lg:py-24 text-white"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-wider text-[#D8AA65]">
            Eğitim Yaklaşımımız
          </p>
          <h2 className="mt-2 font-display text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-white [text-wrap:balance]">
            Neden Şükran Ceylan ile Eğitim Almalısınız?
          </h2>
          <p className="mt-4 text-sm sm:text-base leading-relaxed text-white/80">
            Güvenli sürüş alışkanlığı yalnızca teknik kuralları bilmekle değil,
            doğru yönlendirme ve sabırlı pratikle kazanılır.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {ADVANTAGES.map((item, idx) => {
            const Icon = ADVANTAGE_ICONS[idx % ADVANTAGE_ICONS.length];
            return (
              <div
                key={item.id}
                className="flex flex-col rounded-2xl border border-white/12 bg-white/[0.03] p-6 transition-colors duration-150 hover:border-[#D8AA65]/60 hover:bg-white/[0.05]"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#D8AA65]/15 text-[#D8AA65]">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="mt-5 font-display text-lg font-semibold tracking-wide text-white">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-white/75">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
