import {useState} from 'react';
import {Award, CheckCircle2, Compass, MapPin, ShieldCheck, User} from 'lucide-react';
import {MEDIA_ASSETS, SITE_INFO} from '../data/siteConfig';

const ABOUT_FEATURES = [
  {
    title: 'M.E.B. Onaylı Usta Öğretici',
    detail: 'Resmi yeterlilik ve sertifikalı eğitmenlik',
    icon: ShieldCheck,
  },
  {
    title: 'Profesyonel Direksiyon Eğitimi',
    detail: 'Kurallara ve güvenli sürüşe dayalı metot',
    icon: Award,
  },
  {
    title: 'Öğrenci Odaklı Eğitim Yaklaşımı',
    detail: 'Öğrenme hızınıza uyarlanan bireysel tempo',
    icon: Compass,
  },
  {
    title: 'Diyarbakır’da Hizmet',
    detail: 'Bağlar ve şehir içi güzergâhlarda pratik',
    icon: MapPin,
  },
] as const;

export function AboutSection() {
  const [imageError, setImageError] = useState(false);

  return (
    <section id="hakkimda" className="bg-white py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Portrait Frame */}
          <div className="lg:col-span-5">
            <div className="relative h-full min-h-[360px] sm:min-h-[440px] overflow-hidden rounded-2xl border border-[#14243A]/10 bg-[#F7F7F5]">
              {!imageError ? (
                <img
                  src={MEDIA_ASSETS.aboutInstructor.src}
                  alt={MEDIA_ASSETS.aboutInstructor.alt}
                  referrerPolicy="no-referrer"
                  onError={() => setImageError(true)}
                  className="h-full w-full object-cover object-top"
                />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center bg-[#14243A] p-8 text-center text-white">
                  <User className="h-12 w-12 text-[#D8AA65]" aria-hidden="true" />
                  <p className="mt-3 font-display text-lg font-bold">
                    {SITE_INFO.instructorName}
                  </p>
                  <p className="mt-1 text-xs text-white/75">
                    {SITE_INFO.credential}
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* Bio & Credentials */}
          <div className="flex flex-col justify-center lg:col-span-7">
            <p className="text-xs font-semibold tracking-wider text-[#D8AA65]">
              Eğitmen Hakkında
            </p>

            <h2 className="mt-2 font-display text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#14243A] [text-wrap:balance]">
              Merhaba, Ben Şükran Ceylan
            </h2>

            <div className="mt-6 space-y-4 text-base leading-relaxed text-[#30343B]">
              <p>
                Direksiyon eğitimi sürecinde amacım yalnızca araç kullanmayı
                öğretmek değil, aynı zamanda öğrencilerimin trafikte
                kendilerine güvenmelerini sağlamaktır.
              </p>
              <p>
                M.E.B. onaylı Usta Öğretici olarak profesyonel direksiyon
                eğitimi sunuyor, her öğrencinin öğrenme hızına ve ihtiyaçlarına
                uygun bir eğitim yaklaşımı benimsiyorum.
              </p>
              <p>
                İlk defa direksiyon başına geçiyor olabilirsiniz veya ehliyet
                sınavına hazırlanıyor olabilirsiniz. Önemli olan doğru eğitimle
                kendinizi geliştirmek ve trafikte güvenle ilerlemektir.
              </p>
            </div>

            {/* Clean 2x2 hairline feature grid */}
            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {ABOUT_FEATURES.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="flex items-start gap-3.5 rounded-xl border border-[#14243A]/10 bg-[#F7F7F5]/65 p-4 transition-colors duration-150 hover:border-[#D8AA65]/60"
                  >
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#14243A] text-[#D8AA65]">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="font-display text-sm font-semibold text-[#14243A]">
                        {item.title}
                      </h3>
                      <p className="mt-0.5 text-xs leading-relaxed text-[#30343B]/80">
                        {item.detail}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="mt-7 flex items-center gap-2 text-xs font-medium text-[#30343B]/80">
              <CheckCircle2
                className="h-4 w-4 shrink-0 text-[#D8AA65]"
                aria-hidden="true"
              />
              <span>
                Kadın ve erkek tüm sürücü adayları için sabırlı, anlaşılır ve
                güvenli direksiyon eğitimi.
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
