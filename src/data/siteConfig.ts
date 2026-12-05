export const WHATSAPP_DEFAULT_MESSAGE =
  'Merhaba Şükran Hanım, direksiyon eğitimi hakkında bilgi almak istiyorum.';

export function buildWhatsAppUrl(customMessage?: string): string {
  const text = encodeURIComponent(customMessage ?? WHATSAPP_DEFAULT_MESSAGE);
  return `https://wa.me/905456300702?text=${text}`;
}

export const SITE_INFO = {
  brandTitle: 'DİYARBAKIR DİREKSİYON',
  instructorName: 'Şükran Ceylan',
  fullTitle: 'Diyarbakır Direksiyon Şükran Ceylan',
  category: 'Sürücü Eğitimi / Profesyonel Direksiyon Eğitimi',
  credential: 'M.E.B. Onaylı Usta Öğretici',
  phoneDisplay: '0545 630 70 02',
  phoneHref: 'tel:+905456300702',
  whatsappHref: buildWhatsAppUrl(),
  addressFull: 'Bağcılar, Orhan Doğan Cd 20/BC, 21000 Bağlar/Diyarbakır, Türkiye',
  addressShort: 'Bağcılar, Orhan Doğan Cd 20/BC, 21000 Bağlar/Diyarbakır',
  addressFooter: 'Bağcılar, Orhan Doğan Cd 20/BC, Diyarbakır',
  googleBusinessUrl: 'https://g.co/kgs/7s7omdh',
  googleMapEmbedUrl:
    'https://maps.google.com/maps?q=Ba%C4%9Fc%C4%B1lar%2C%20Orhan%20Do%C4%9Fan%20Cd%2020%2FBC%2C%2021000%20Ba%C4%9Flar%2FDiyarbak%C4%B1r&t=&z=15&ie=UTF8&iwloc=&output=embed',
  instagramHandle: '@diyarbakirdireksiyon',
  instagramUrl: 'https://www.instagram.com/diyarbakirdireksiyon/',
  threadsUrl: 'https://www.threads.com/@diyarbakirdireksiyon',
  googleRating: '5.0',
  googleRatingMax: '5.0',
  googleReviewCount: 267,
  instagramFollowers: '10.1K',
  instagramFollowersLong: '10.1 bin',
  instagramPosts: 434,
  instagramFollowing: '3.647',
} as const;

/**
 * Görselleri kolayca değiştirmek için yalnızca aşağıdaki dosya yollarını güncellemeniz yeterlidir.
 * Tüm görseller /public/assets/... dizininden veya harici güvenli yollardan yüklenebilir.
 */
export const MEDIA_ASSETS = {
  heroInstructor: {
    src: '/assets/aistudio/unnamed__53__0b757a22.webp',
    alt: 'M.E.B. Onaylı Usta Öğretici Şükran Ceylan eğitim aracı yanında Diyarbakır gün batımında',
  },
  aboutInstructor: {
    src: '/assets/aistudio/unnamed__50__44e490b3.webp',
    alt: 'Direksiyon eğitmeni Şükran Ceylan eğitim aracının kapısında gülümserken',
  },
  examLineup: {
    src: '/assets/aistudio/unnamed__51__c4cffafe.webp',
    alt: 'Diyarbakır direksiyon eğitim ve sınav araçları',
  },
  trainingTrackSample: {
    src: '/assets/aistudio/unnamed__52__9c848f4b.webp',
    alt: 'Örnek sürüş parkuru ve eğitim aracı görseli',
  },
} as const;

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  description: string;
  whatsappMessage: string;
  featured?: boolean;
}

export const SERVICES: ServiceItem[] = [
  {
    id: 'ozel-direksiyon',
    number: '01',
    title: 'Özel Direksiyon Dersi',
    description:
      'Direksiyon pratiğinizi geliştirmek, araç kullanımında daha rahat ve kontrollü olmak için bireysel direksiyon eğitimi.',
    whatsappMessage:
      'Merhaba Şükran Hanım, Özel Direksiyon Dersi hakkında bilgi almak istiyorum.',
    featured: true,
  },
  {
    id: 'ehliyet-sinavi',
    number: '02',
    title: 'Ehliyet Sınavına Hazırlık',
    description:
      'Direksiyon sınavı öncesinde pratik yaparak araç hakimiyetinizi geliştirin ve sınav sürecine daha özgüvenli hazırlanın.',
    whatsappMessage:
      'Merhaba Şükran Hanım, Ehliyet Sınavına Hazırlık eğitimi hakkında bilgi almak istiyorum.',
  },
  {
    id: 'ilk-kez-arac',
    number: '03',
    title: 'İlk Kez Araç Kullanacaklar İçin Eğitim',
    description:
      'İlk kez direksiyon başına geçecek kişiler için temel araç kullanma becerilerini geliştirmeye yönelik eğitim.',
    whatsappMessage:
      'Merhaba Şükran Hanım, ilk kez araç kullanacaklar için temel direksiyon eğitimi hakkında bilgi almak istiyorum.',
  },
  {
    id: 'trafik-pratigi',
    number: '04',
    title: 'Trafik ve Araç Kullanma Pratiği',
    description:
      'Trafikte daha rahat hareket etmek, araç hakimiyetini geliştirmek ve sürüş özgüvenini artırmak isteyenler için pratik eğitim.',
    whatsappMessage:
      'Merhaba Şükran Hanım, Trafik ve Araç Kullanma Pratiği hakkında bilgi almak istiyorum.',
  },
];

export interface AdvantageItem {
  id: string;
  title: string;
  description: string;
}

export const ADVANTAGES: AdvantageItem[] = [
  {
    id: 'meb',
    title: 'M.E.B. Onaylı Usta Öğretici',
    description:
      'Milli Eğitim Bakanlığı onaylı usta öğretici belgesiyle resmi ve güvenilir sürüş eğitimi.',
  },
  {
    id: 'profesyonel',
    title: 'Profesyonel Direksiyon Eğitimi',
    description:
      'Kurallara dayalı, düzenli ve sistematik bir eğitim anlayışıyla güvenli sürüş temeli.',
  },
  {
    id: 'kisiye-ozel',
    title: 'Öğrenciye Özel Eğitim Yaklaşımı',
    description:
      'Her öğrencinin öğrenme hızına, seviyesine ve hedeflerine göre şekillenen bireysel odak.',
  },
  {
    id: 'sabirli',
    title: 'Sabırlı ve Destekleyici Öğrenme Süreci',
    description:
      'Heyecanı azaltan, sakin iletişime dayalı ve rahat bir öğrenme ortamı.',
  },
  {
    id: 'pratik',
    title: 'Direksiyon Pratiğini Geliştirmeye Odaklı Eğitim',
    description:
      'Direksiyon hakimiyeti, park ve trafik akışında kontrollü hareket etmeye odaklanan çalışma.',
  },
  {
    id: 'yerel',
    title: 'Diyarbakır’da Yerel Hizmet',
    description:
      'Bağlar ve Diyarbakır güzergâhlarında bölge trafiğini tanıyan eğitmenle birebir pratik.',
  },
];

export interface GalleryItem {
  id: string;
  type: 'photo' | 'editorial';
  src?: string;
  alt?: string;
  caption: string;
  label: string;
  isIllustrative?: boolean;
  href?: string;
}

/**
 * Instagram galeri kartları buradan kolayca düzenlenebilir veya yeni görseller eklenebilir.
 */
export const INSTAGRAM_GALLERY: GalleryItem[] = [
  {
    id: 'galeri-1',
    type: 'photo',
    src: MEDIA_ASSETS.heroInstructor.src,
    alt: MEDIA_ASSETS.heroInstructor.alt,
    label: 'Eğitmen ve Araç',
    caption: 'Diyarbakır’da güvenli ve sakin sürüş eğitimi için araç başındayız.',
  },
  {
    id: 'galeri-2',
    type: 'photo',
    src: MEDIA_ASSETS.aboutInstructor.src,
    alt: MEDIA_ASSETS.aboutInstructor.alt,
    label: 'Birebir Eğitim',
    caption: 'Öğrencilerimizin trafikte özgüven kazanmasına odaklanan birebir dersler.',
  },
  {
    id: 'galeri-3',
    type: 'photo',
    src: MEDIA_ASSETS.examLineup.src,
    alt: MEDIA_ASSETS.examLineup.alt,
    label: 'Sınav Hazırlığı',
    caption: 'Direksiyon sınavı güzergâhı ve araç hakimiyeti çalışmaları.',
  },
  {
    id: 'galeri-4',
    type: 'photo',
    src: MEDIA_ASSETS.trainingTrackSample.src,
    alt: MEDIA_ASSETS.trainingTrackSample.alt,
    label: 'Örnek Parkur Görseli',
    caption: 'Temel manevra, park ve kontrol çalışmaları için temsili görsel.',
    isIllustrative: true,
  },
  {
    id: 'galeri-5',
    type: 'editorial',
    label: 'Instagram Topluluğu',
    caption: '10.1K takipçi ve 434 paylaşım ile eğitim sürecinden güncel paylaşımlar @diyarbakirdireksiyon hesabında.',
    href: SITE_INFO.instagramUrl,
  },
  {
    id: 'galeri-6',
    type: 'editorial',
    label: 'Threads Paylaşımları',
    caption: 'Sürüş pratiği notları ve duyurular için Threads profilimizi de ziyaret edebilirsiniz.',
    href: SITE_INFO.threadsUrl,
  },
];

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  hasWhatsAppLink?: boolean;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-1',
    question: 'Özel direksiyon dersi alabilir miyim?',
    answer:
      'Evet. Ehliyetiniz olsun ya da olmasın, direksiyon pratiğinizi geliştirmek ve araç hakimiyetinizi artırmak için özel direksiyon dersi hakkında bilgi alabilirsiniz. Size uygun programı konuşmak için WhatsApp üzerinden ulaşabilirsiniz.',
    hasWhatsAppLink: true,
  },
  {
    id: 'faq-2',
    question: 'Daha önce hiç araç kullanmadım, eğitim alabilir miyim?',
    answer:
      'Elbette. İlk kez direksiyon başına geçecek öğrenciler için temel araç tanıtımı, kalkış, duruş ve kontrollü sürüş adımlarıyla sakin ve adım adım ilerleyen bir eğitim yaklaşımı sunulmaktadır.',
  },
  {
    id: 'faq-3',
    question: 'Ehliyet sınavına hazırlanmak için ders alabilir miyim?',
    answer:
      'Evet. Direksiyon sınavı öncesinde araç hakimiyetinizi güçlendirmek, manevra ve park pratiği yapmak için sınav hazırlık eğitimleri hakkında detaylı bilgi alabilirsiniz.',
  },
  {
    id: 'faq-4',
    question: 'Direksiyon eğitimi için nasıl iletişime geçebilirim?',
    answer:
      '0545 630 70 02 numaralı telefondan doğrudan arayabilir veya sayfadaki WhatsApp butonları üzerinden tek tıkla mesaj göndererek müsaitlik ve eğitim süreci hakkında bilgi alabilirsiniz.',
    hasWhatsAppLink: true,
  },
  {
    id: 'faq-5',
    question: 'Eğitim ücretleri hakkında nasıl bilgi alabilirim?',
    answer:
      'Eğitim ücretleri ve ders planlaması ihtiyacınız olan eğitim türüne göre değerlendirilir. Güncel ücret ve uygunluk bilgisini doğrudan öğrenmek için WhatsApp üzerinden mesaj gönderebilirsiniz.',
    hasWhatsAppLink: true,
  },
  {
    id: 'faq-6',
    question: 'Diyarbakır’da nerede hizmet veriyorsunuz?',
    answer:
      'Bağcılar, Orhan Doğan Cd 20/BC, 21000 Bağlar/Diyarbakır konumunda ve Diyarbakır genelinde direksiyon eğitimi hizmeti sunulmaktadır. Konum ve güzergâh detayları için iletişime geçebilirsiniz.',
  },
];
