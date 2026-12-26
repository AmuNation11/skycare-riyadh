import rawConfig from '../config.json';

/**
 * ============================================================================
 *  DYNAMIC DERMATOLOGY, LASER & AESTHETIC CLINIC CONFIG LOADER
 *  Reads all clinic-specific fields from: src/config.json
 * ============================================================================
 */

export interface ClinicJsonConfig {
  slug: string;
  name: string;
  englishName?: string;
  city: string;
  address: string;
  phone: string;
  rating: string;
  reviews: string;
  currency?: string;
  primaryColor?: string;
  accentColor?: string;
  category?: string;
}

export interface ThemeConfig {
  primary: string;
  primaryHover: string;
  primaryForeground: string;
  accent: string;
  accentSoft: string;
  background: string;
  surface: string;
  surfaceAlt: string;
  text: string;
  textMuted: string;
  border: string;
  whatsapp: string;
  whatsappHover: string;
}

export interface ItemOption {
  id: string;
  label: string;
  priceDelta: number;
}

export interface ItemOptionGroup {
  id: string;
  title: string;
  required?: boolean;
  multiSelect?: boolean;
  options: ItemOption[];
}

export interface CatalogItem {
  id: string;
  name: string;
  shortDescription: string;
  description: string;
  price: number;
  compareAtPrice?: number;
  categoryId: string;
  image: string;
  badge?: string;
  featured?: boolean;
  popular?: boolean;
  tags: string[];
  prepTime?: string;
  caloriesOrDuration?: string;
  optionGroups?: ItemOptionGroup[];
}

export interface Category {
  id: string;
  label: string;
  description: string;
}

export interface Review {
  id: string;
  author: string;
  role: string;
  rating: number;
  date: string;
  text: string;
  orderedItem?: string;
  platform: 'Google' | 'Instagram' | 'Vezeeta' | 'Direct';
  avatarInitials: string;
}

export interface BusinessHour {
  day: string;
  shortDay: string;
  hours: string;
  isClosed?: boolean;
}

export interface SiteConfig {
  brand: {
    name: string;
    englishName: string;
    shortName: string;
    tagline: string;
    subTagline: string;
    monogram: string;
    currencySymbol: string;
    currencyPosition: 'prefix' | 'suffix';
    announcement: string;
    isAnnouncementEnabled: boolean;
  };
  theme: ThemeConfig;
  contact: {
    whatsappNumber: string;
    displayPhone: string;
    email: string;
    instagramHandle: string;
    instagramUrl: string;
    defaultBookingMessage: string;
    orderHeading: string;
    orderModes: Array<'زيارة العيادة' | 'استشارة عبر الواتساب' | 'متابعة علاجية'>;
  };
  hero: {
    eyebrow: string;
    headline: string;
    highlightedWord: string;
    description: string;
    primaryCta: string;
    secondaryCta: string;
    heroImage: string;
    heroImageAlt: string;
    ratingScore: string;
    ratingCount: string;
    floatingCardTitle: string;
    floatingCardSubtitle: string;
    stats: Array<{ value: string; label: string }>;
  };
  trustStrip: Array<{ title: string; subtitle: string; icon: 'flame' | 'clock' | 'sparkles' | 'shield' }>;
  categories: Category[];
  items: CatalogItem[];
  reviewsSection: {
    eyebrow: string;
    title: string;
    subtitle: string;
    averageRating: string;
    totalReviews: string;
    ctaLabel: string;
    items: Review[];
  };
  location: {
    eyebrow: string;
    title: string;
    city: string;
    addressLine1: string;
    addressLine2: string;
    neighborhood: string;
    landmark: string;
    parkingNote: string;
    mapQueryUrl: string;
    coordinatesLabel: string;
    openLabel: string;
    closedLabel: string;
    serviceRadius: string;
    hours: BusinessHour[];
  };
  footer: {
    blurb: string;
    copyrightOwner: string;
  };
}

function normalizeHex(hex: string | undefined, fallback: string): string {
  const clean = (hex || '').trim();
  return /^#[0-9a-fA-F]{6}$/.test(clean) ? clean : fallback;
}

function mixHex(hex: string, target: [number, number, number], ratio: number): string {
  const clean = hex.replace('#', '');
  const r = parseInt(clean.slice(0, 2), 16);
  const g = parseInt(clean.slice(2, 4), 16);
  const b = parseInt(clean.slice(4, 6), 16);
  const mix = (a: number, c: number) =>
    Math.max(0, Math.min(255, Math.round(a * (1 - ratio) + c * ratio)))
      .toString(16)
      .padStart(2, '0');
  return `#${mix(r, target[0])}${mix(g, target[1])}${mix(b, target[2])}`;
}

function getMonogram(name: string, englishName?: string): string {
  if (englishName && englishName.trim()) {
    const words = englishName.trim().split(/\s+/);
    if (words.length >= 2) return `${words[0][0]}${words[1][0]}`.toUpperCase();
    return englishName.trim().slice(0, 2).toUpperCase();
  }
  return name.trim().slice(0, 1) || 'ع';
}

const cfg: ClinicJsonConfig = rawConfig as ClinicJsonConfig;
const primary = normalizeHex(cfg.primaryColor, '#0D4F4F');
const accent = normalizeHex(cfg.accentColor, '#C5A059');
const whatsappDigits = cfg.phone.replace(/[^\d]/g, '');
const slugClean = (cfg.slug || 'clinic').replace(/[^a-z0-9-]/gi, '').toLowerCase() || 'clinic';
const city = cfg.city || 'جدة';
const address = cfg.address || city;
const brandName = cfg.name;
const englishName = cfg.englishName || brandName;
const currency = cfg.currency || 'ر.س';

export const siteConfig: SiteConfig = {
  brand: {
    name: brandName,
    englishName,
    shortName: brandName,
    tagline: `جلدية، ليزر وتجميل · ${city}`,
    subTagline: 'إزالة الشعر بالليزر، إبر النضارة، الفيلر والبوتوكس، والعناية المتقدمة بالبشرة.',
    monogram: getMonogram(brandName, cfg.englishName),
    currencySymbol: currency,
    currencyPosition: 'suffix',
    announcement: `عرض خاص في ${brandName}: خصم باقات الليزر وجلسة استشارة بشرة مجانية عند الحجز عبر الواتساب`,
    isAnnouncementEnabled: true,
  },

  theme: {
    primary,
    primaryHover: mixHex(primary, [0, 0, 0], 0.25),
    primaryForeground: '#FFFFFF',
    accent,
    accentSoft: mixHex(accent, [255, 255, 255], 0.87),
    background: '#F6F9F9',
    surface: '#FFFFFF',
    surfaceAlt: '#EBF2F2',
    text: '#0F2424',
    textMuted: '#506666',
    border: '#D8E4E4',
    whatsapp: '#1FA855',
    whatsappHover: '#178B45',
  },

  contact: {
    whatsappNumber: whatsappDigits,
    displayPhone: cfg.phone,
    email: `appointments@${slugClean}.sa`,
    instagramHandle: `@${slugClean.replace(/-/g, '.')}`,
    instagramUrl: 'https://instagram.com',
    defaultBookingMessage: `السلام عليكم ${brandName}، أرغب في حجز استشارة جلدية / ليزر / تجميل.`,
    orderHeading: `طلب حجز استشارة — ${brandName} (${city})`,
    orderModes: ['زيارة العيادة', 'استشارة عبر الواتساب', 'متابعة علاجية'],
  },

  hero: {
    eyebrow: `${city} · السبت – الخميس: 10:00 صباحاً – 10:00 مساءً`,
    headline: 'جمالك الطبيعي،',
    highlightedWord: `بأحدث تقنيات الجلدية والليزر في ${city}.`,
    description:
      'نجمع بين خبرة استشاريي الجلدية والتجميل وأحدث أجهزة الليزر المعتمدة عالمياً — إزالة الشعر بالليزر، إبر النضارة، الفيلر والبوتوكس، وعلاجات البشرة بخصوصية تامة.',
    primaryCta: 'استكشف خدماتنا',
    secondaryCta: 'احجز استشارتك الآن',
    heroImage: '/images/hero.jpg',
    heroImageAlt: `${brandName} — عيادات الجلدية والليزر والتجميل في ${city}`,
    ratingScore: cfg.rating || '4.7',
    ratingCount: `${cfg.reviews || '1,000'}+ تقييم`,
    floatingCardTitle: 'أجهزة ليزر وتجميل معتمدة',
    floatingCardSubtitle: 'بروتوكولات علاجية آمنة ومصممة خصيصاً لنوع بشرتك',
    stats: [
      { value: '15+', label: 'طبيب واستشاري' },
      { value: '100%', label: 'أجهزة معتمدة FDA' },
      { value: `${cfg.rating || '4.7'}★`, label: `تقييم المراجعين في ${city}` },
    ],
  },

  trustStrip: [
    {
      title: 'أحدث أجهزة الليزر',
      subtitle: 'تبريد مريح ونتائج آمنة لجميع أنواع البشرة',
      icon: 'sparkles',
    },
    {
      title: 'استشاريو جلدية وتجميل',
      subtitle: 'خطط علاجية مخصصة وطبيعية',
      icon: 'shield',
    },
    {
      title: 'حجز مواعيد فوري',
      subtitle: 'تأكيد مباشر عبر الواتساب',
      icon: 'clock',
    },
    {
      title: 'خصوصية ورفاهية تامة',
      subtitle: 'أجنحة علاج هادئة ومجهزة بالكامل',
      icon: 'flame',
    },
  ],

  categories: [
    {
      id: 'all',
      label: 'جميع الخدمات',
      description: 'كافة جلسات الجلدية، الليزر، التجميل والعناية بالبشرة',
    },
    {
      id: 'laser',
      label: 'إزالة الشعر بالليزر',
      description: 'جلسات وباقات ليزر للجسم الكامل والمناطق المحددة',
    },
    {
      id: 'injectables',
      label: 'التجميل والحقن',
      description: 'فيلر، بوتوكس، إبر النضارة وتحديد الملامح',
    },
    {
      id: 'skin',
      label: 'الجلدية والنضارة',
      description: 'هيدرافيشال، تقشير بارد، فراكشنال ليزر وعلاج التصبغات',
    },
    {
      id: 'consult',
      label: 'الاستشارات والفحص',
      description: 'تحليل البشرة الرقمي واستشارة أخصائي الجلدية',
    },
  ],

  items: [
    {
      id: 'laser-hair-removal',
      name: 'إزالة الشعر بالليزر (جسم كامل)',
      shortDescription: 'جلسة ليزر بتقنية التبريد المتقدمة لنتائج ناعمة وآمنة مع جلسة رتوش مجانية.',
      description:
        'جلسة إزالة شعر بالليزر بأحدث أجهزة الجنتل برو / سبلندر المعتمدة عالمياً والمناسبة لجميع درجات البشرة مع نظام تبريد فوري لتقليل الإحساس بالألم وضمان أعلى درجات الراحة.',
      price: 399,
      compareAtPrice: 550,
      categoryId: 'laser',
      image: '/images/dental-suite.jpg',
      badge: 'الأكثر طلباً',
      featured: true,
      popular: true,
      tags: ['ليزر', 'شامل الرتوش'],
      prepTime: '45 دقيقة',
      caloriesOrDuration: 'جلسة واحدة',
      optionGroups: [
        {
          id: 'package',
          title: 'اختر الباقة',
          required: true,
          options: [
            { id: 'single-session', label: 'جلسة واحدة (جسم كامل + رتوش)', priceDelta: 0 },
            { id: 'pack-3', label: 'باقة 3 جلسات (جسم كامل + رتوش)', priceDelta: 699 },
            { id: 'pack-6', label: 'باقة 6 جلسات (توفير أكبر)', priceDelta: 1550 },
          ],
        },
        {
          id: 'addons',
          title: 'مناطق إضافية',
          multiSelect: true,
          options: [
            { id: 'face-laser', label: 'إضافة جلسة ليزر للوجه', priceDelta: 150 },
            { id: 'bleaching', label: 'تشقير ليزر للحواجب أو الوجه', priceDelta: 180 },
          ],
        },
      ],
    },
    {
      id: 'filler-botox',
      name: 'حقن الفيلر والبوتوكس التجميلي',
      shortDescription: 'نتائج طبيعية ومتناسقة باستخدام أجود المنتجات المعتمدة بإشراف استشاريي التجميل.',
      description:
        'جلسة تقييم دقيقة للملامح يتبعها حقن فيلر أو بوتوكس بمواد أصلية معتمدة لإبراز الجمال الطبيعي، تنعيم الخطوط التعبيرية، واستعادة امتلاء البشرة بتوازن مثالي.',
      price: 1200,
      categoryId: 'injectables',
      image: '/images/hollywood-smile.jpg',
      badge: 'منتجات أصلية FDA',
      featured: true,
      popular: true,
      tags: ['تجميل', 'نتيجة طبيعية'],
      prepTime: '30 دقيقة',
      caloriesOrDuration: 'إشراف استشاري',
      optionGroups: [
        {
          id: 'type',
          title: 'نوع الإجراء',
          required: true,
          options: [
            { id: 'botox-upper', label: 'بوتوكس الخطوط التعبيرية (أعلى الوجه)', priceDelta: 0 },
            { id: 'filler-1ml', label: 'فيلر 1 مل (شفاه / خطوط / تحديد)', priceDelta: 250 },
            { id: 'combo', label: 'باقة فيلر + بوتوكس متكاملة', priceDelta: 1050 },
          ],
        },
      ],
    },
    {
      id: 'skin-boosters',
      name: 'إبر النضارة والتفتيح (سكين بوستر)',
      shortDescription: 'ترطيب عميق وتجديد حيوية البشرة بحمض الهيالورونيك والفيتامينات والجلوتاثيون.',
      description:
        'علاج طبي متطور يمنح البشرة إشراقة زجاجية وترطيباً عميقاً من الداخل، يقلل من المظهر المرهق والخطوط الدقيقة ويعيد للبشرة مرونتها ونعومتها.',
      price: 950,
      compareAtPrice: 1250,
      categoryId: 'injectables',
      image: '/images/orthodontics.jpg',
      badge: 'إشراقة فورية',
      featured: true,
      popular: true,
      tags: ['جلدية', 'نضارة البشرة'],
      prepTime: '25 دقيقة',
      caloriesOrDuration: 'جلسة كاملة',
      optionGroups: [
        {
          id: 'booster-type',
          title: 'نوع إبرة النضارة',
          required: true,
          options: [
            { id: 'profhilo', label: 'إبرة نضارة هيالورونيك (وجه)', priceDelta: 0 },
            { id: 'amber', label: 'إبرة نضارة وتفتيح (وجه + رقبة)', priceDelta: 450 },
          ],
        },
      ],
    },
    {
      id: 'hydrafacial',
      name: 'جلسة هيدرافيشال وتنظيف عميق للبشرة',
      shortDescription: 'تنظيف، تقشير لطيف، استخلاص الشوائب وترطيب بسيرومات مضادة للأكسدة.',
      description:
        'بروتوكول عناية متكامل يزيل الرؤوس السوداء والشوائب العميقة، يوحد ملمس البشرة ويمنحك توهجاً فورياً بدون أي احمرار أو فترة تعافٍ.',
      price: 380,
      compareAtPrice: 490,
      categoryId: 'skin',
      image: '/images/hero.jpg',
      badge: 'بدون فترة تعافٍ',
      featured: false,
      popular: true,
      tags: ['جلدية', 'عناية بالبشرة'],
      prepTime: '45 دقيقة',
      caloriesOrDuration: 'جلسة كاملة',
    },
    {
      id: 'cold-peel',
      name: 'التقشير البارد وتوحيد لون البشرة',
      shortDescription: 'علاج فعال للتصبغات، آثار الحبوب، والكلف لبشرة أكثر صفاءً وتجانساً.',
      description:
        'جلسة تقشير بارد آمن بإشراف طبيب الجلدية لتقليل التصبغات العميقة وتجديد خلايا البشرة مع برنامج عناية منزلي داعم.',
      price: 650,
      categoryId: 'skin',
      image: '/images/hollywood-smile.jpg',
      tags: ['جلدية', 'تفتيح'],
      prepTime: '30 دقيقة',
      caloriesOrDuration: 'جلسة طبية',
    },
    {
      id: 'derma-consultation',
      name: 'استشارة طبيب جلدية وتحليل بشرة رقمي',
      shortDescription: 'فحص شامل للبشرة أو الشعر مع وضع خطة علاجية متكاملة ومكتوبة.',
      description:
        'جلسة استشارة خاصة مع طبيب جلدية وتجميل لتقييم احتياجات البشرة وتحديد البروتوكول الأنسب من الليزر أو الحقن أو العناية العلاجية.',
      price: 150,
      compareAtPrice: 250,
      categoryId: 'consult',
      image: '/images/dental-suite.jpg',
      badge: 'عرض البداية',
      tags: ['استشارة', 'فحص رقمي'],
      prepTime: '25 دقيقة',
      caloriesOrDuration: 'شامل الخطة العلاجية',
    },
  ],

  reviewsSection: {
    eyebrow: `آراء مراجعينا في ${city}`,
    title: `تقييم ${cfg.rating || '4.7'} نجوم من أكثر من ${cfg.reviews || '1,000'} مراجع`,
    subtitle: 'نفخر بثقة مراجعينا وحرصنا على النتائج الطبيعية الآمنة وأعلى معايير الخصوصية.',
    averageRating: cfg.rating || '4.7',
    totalReviews: cfg.reviews || '1,000',
    ctaLabel: 'احجز استشارتك الآن',
    items: [
      {
        id: 'r1',
        author: 'لمى الشهري',
        role: `مراجعة موثقة · ${city}`,
        rating: 5,
        date: 'قبل يومين',
        text: `تجربتي في ${brandName} رائعة جداً، أجهزة الليزر مريحة والخدمة راقية والتنسيق عبر الواتساب سريع ومنظم.`,
        orderedItem: 'إزالة الشعر بالليزر (جسم كامل)',
        platform: 'Google',
        avatarInitials: 'ل ش',
      },
      {
        id: 'r2',
        author: 'سارة القحطاني',
        role: 'مراجعة موثقة',
        rating: 5,
        date: 'قبل أسبوع',
        text: 'الطبيبة شرحت لي كل تفاصيل إبر النضارة والفيلر والنتيجة طبيعية جداً وهادئة، العيادة نظيفة وفاخرة.',
        orderedItem: 'إبر النضارة والتفتيح (سكين بوستر)',
        platform: 'Google',
        avatarInitials: 'س ق',
      },
      {
        id: 'r3',
        author: 'دانة الحربي',
        role: 'مراجعة دائمة',
        rating: 5,
        date: 'قبل أسبوعين',
        text: 'أفضل جلسة هيدرافيشال جربتها، النتيجة واضحة من أول جلسة والمواعيد دقيقة جداً بدون انتظار.',
        orderedItem: 'جلسة هيدرافيشال وتنظيف عميق للبشرة',
        platform: 'Instagram',
        avatarInitials: 'د ح',
      },
    ],
  },

  location: {
    eyebrow: `موقعنا في ${city}`,
    title: `تفضل بزيارتنا في ${address}`,
    city,
    addressLine1: address,
    addressLine2: city,
    neighborhood: city,
    landmark: `${address} · مدخل خاص ومواقف مريحة للمراجعين`,
    parkingNote: 'مواقف سيارات مجانية للمراجعين أمام العيادة',
    mapQueryUrl: `https://maps.google.com/?q=${encodeURIComponent(`${address}, ${city}`)}`,
    coordinatesLabel: city,
    openLabel: 'نستقبل المواعيد اليوم',
    closedLabel: 'مغلق الآن',
    serviceRadius: `خدمة تنسيق المواعيد الفورية لجميع أحياء ${city}`,
    hours: [
      { day: 'السبت', shortDay: 'سبت', hours: '10:00 صباحاً – 10:00 مساءً' },
      { day: 'الأحد', shortDay: 'أحد', hours: '10:00 صباحاً – 10:00 مساءً' },
      { day: 'الإثنين', shortDay: 'إثنين', hours: '10:00 صباحاً – 10:00 مساءً' },
      { day: 'الثلاثاء', shortDay: 'ثلاثاء', hours: '10:00 صباحاً – 10:00 مساءً' },
      { day: 'الأربعاء', shortDay: 'أربعاء', hours: '10:00 صباحاً – 10:00 مساءً' },
      { day: 'الخميس', shortDay: 'خميس', hours: '10:00 صباحاً – 9:00 مساءً' },
      { day: 'الجمعة', shortDay: 'جمعة', hours: 'مغلق', isClosed: true },
    ],
  },

  footer: {
    blurb: `${brandName} في ${city} — رعاية متقدمة للجلدية والليزر والتجميل تجمع بين الخبرة الطبية وأرقى معايير الراحة والخصوصية.`,
    copyrightOwner: `${brandName} · ${englishName}`,
  },
};

export function formatPrice(amount: number): string {
  const formatted = amount.toFixed(amount % 1 === 0 ? 0 : 2);
  return siteConfig.brand.currencyPosition === 'prefix'
    ? `${siteConfig.brand.currencySymbol}${formatted}`
    : `${formatted} ${siteConfig.brand.currencySymbol}`;
}
