export interface ExamplePart {
  text: string;
  u?: boolean;
}

export type LangCode = 'de' | 'en' | 'ar' | 'ko';

export interface DemoCard {
  id: string;
  langKey: LangCode;
  langLabel: string;
  speechLang: 'de-DE' | 'en-US' | 'ar-SA' | 'ko-KR';
  rtl?: boolean;
  word: string;
  pronunciation?: string;
  mean: string;
  kind: string;
  isNew: boolean;
  forms: [string, string][];
  q: string;
  exParts: ExamplePart[];
  exTr: string;
  next: [string, string, string];
}

export const SITE = {
  name: 'Aerie',
  tagline: 'Öğrendiğin kelime dorukta kalsın.',
  description:
    'Aerie: Almanca, İngilizce, Arapça ve Korece kelimeleri kişiye özel aralıklı tekrar ile kalıcı öğreten kartal temalı dil platformu ve ücretsiz Türkçe gramer rehberi.',
  email: 'merhaba@aerie.app',
  year: 2026,
};

export const ALTITUDE_LEVELS = [
  { code: 'A1', meters: '1.200 m', name: 'Ana Kamp' },
  { code: 'A2', meters: '2.400 m', name: 'Sırt Hattı' },
  { code: 'B1', meters: '3.600 m', name: 'Bulut Üstü' },
  { code: 'B2', meters: '4.800 m', name: 'Zirve' },
] as const;

export const DEMO_CARDS: DemoCard[] = [
  {
    id: 'de-fliegen',
    langKey: 'de',
    langLabel: 'Almanca',
    speechLang: 'de-DE',
    word: 'fliegen',
    mean: 'uçmak',
    kind: 'Almanca · fiil · düzensiz',
    isNew: true,
    forms: [
      ['Präteritum', 'flog'],
      ['Partizip II', 'geflogen'],
      ['yardımcı fiil', 'sein'],
    ],
    q: 'Der Adler fliegt über die Berge.',
    exParts: [{ text: 'Der Adler ' }, { text: 'fliegt', u: true }, { text: ' über die Berge.' }],
    exTr: 'Kartal dağların üzerinde uçuyor.',
    next: ['<1 dk', '<10 dk', '4 gün'],
  },
  {
    id: 'ar-kitab',
    langKey: 'ar',
    langLabel: 'Arapça',
    speechLang: 'ar-SA',
    rtl: true,
    word: 'كِتَابٌ',
    pronunciation: 'kitâbun',
    mean: 'kitap',
    kind: 'Arapça · isim · kök: ك-ت-ب',
    isNew: true,
    forms: [
      ['çoğul', 'كُتُبٌ (kutub)'],
      ['kök', 'ك ت ب (yazmak)'],
    ],
    q: 'هٰذَا كِتَابٌ جَدِيدٌ.',
    exParts: [{ text: 'هٰذَا ' }, { text: 'كِتَابٌ', u: true }, { text: ' جَدِيدٌ.' }],
    exTr: 'Bu yeni bir kitaptır.',
    next: ['<1 dk', '<10 dk', '5 gün'],
  },
  {
    id: 'ko-doksu',
    langKey: 'ko',
    langLabel: 'Korece',
    speechLang: 'ko-KR',
    word: '독수리',
    pronunciation: 'dok-su-ri',
    mean: 'kartal',
    kind: 'Korece · isim · 3 hece bloğu',
    isNew: true,
    forms: [
      ['heceler', '독 + 수 + 리'],
      ['özne eki', '독수리가'],
    ],
    q: '독수리가 높이 날아요.',
    exParts: [{ text: '' }, { text: '독수리', u: true }, { text: '가 높이 날아요.' }],
    exTr: 'Kartal yükseğe uçuyor.',
    next: ['<1 dk', '<10 dk', '4 gün'],
  },
  {
    id: 'en-soar',
    langKey: 'en',
    langLabel: 'İngilizce',
    speechLang: 'en-US',
    word: 'soar',
    mean: 'yükselmek, süzülmek',
    kind: 'İngilizce · fiil · düzenli',
    isNew: false,
    forms: [
      ['past', 'soared'],
      ['participle', 'soared'],
    ],
    q: 'The eagle soared above the clouds.',
    exParts: [{ text: 'The eagle ' }, { text: 'soared', u: true }, { text: ' above the clouds.' }],
    exTr: 'Kartal bulutların üzerine süzüldü.',
    next: ['<1 dk', '<10 dk', '9 gün'],
  },
  {
    id: 'ar-salam',
    langKey: 'ar',
    langLabel: 'Arapça',
    speechLang: 'ar-SA',
    rtl: true,
    word: 'سَلَامٌ',
    pronunciation: 'selâmun',
    mean: 'barış, esenlik',
    kind: 'Arapça · isim · kök: س-ل-م',
    isNew: false,
    forms: [
      ['kök', 'س ل م'],
      ['Türkçe akraba', 'selam, selamet'],
    ],
    q: 'السَّلَامُ عَلَيْكُمْ',
    exParts: [{ text: '' }, { text: 'السَّلَامُ', u: true }, { text: ' عَلَيْكُمْ' }],
    exTr: 'Size esenlik olsun (Selamün aleyküm).',
    next: ['<1 dk', '<10 dk', '12 gün'],
  },
  {
    id: 'ko-gamsa',
    langKey: 'ko',
    langLabel: 'Korece',
    speechLang: 'ko-KR',
    word: '감사합니다',
    pronunciation: 'gam-sa-ham-ni-da',
    mean: 'teşekkür ederim (resmî)',
    kind: 'Korece · 존댓말 (saygılı)',
    isNew: false,
    forms: [
      ['samimi', '고마워 (go-ma-wo)'],
      ['günlük saygılı', '고마워요'],
    ],
    q: '도와주셔서 감사합니다.',
    exParts: [{ text: '도와주셔서 ' }, { text: '감사합니다', u: true }, { text: '.' }],
    exTr: 'Yardım ettiğiniz için teşekkür ederim.',
    next: ['<1 dk', '<10 dk', '8 gün'],
  },
  {
    id: 'de-gipfel',
    langKey: 'de',
    langLabel: 'Almanca',
    speechLang: 'de-DE',
    word: 'der Gipfel',
    mean: 'zirve, doruk',
    kind: 'Almanca · isim · eril',
    isNew: false,
    forms: [['çoğul', 'die Gipfel']],
    q: 'Wir erreichen bald den Gipfel.',
    exParts: [{ text: 'Wir erreichen bald den ' }, { text: 'Gipfel', u: true }, { text: '.' }],
    exTr: 'Yakında zirveye ulaşıyoruz.',
    next: ['<1 dk', '<10 dk', '11 gün'],
  },
  {
    id: 'en-resilient',
    langKey: 'en',
    langLabel: 'İngilizce',
    speechLang: 'en-US',
    word: 'resilient',
    mean: 'dayanıklı, çabuk toparlanan',
    kind: 'İngilizce · sıfat',
    isNew: true,
    forms: [['isim hâli', 'resilience']],
    q: 'Daily habits build a resilient memory.',
    exParts: [{ text: 'Daily habits build a ' }, { text: 'resilient', u: true }, { text: ' memory.' }],
    exTr: 'Günlük alışkanlıklar dayanıklı bir hafıza kurar.',
    next: ['<1 dk', '<10 dk', '6 gün'],
  },
];

export const EAGLE_REACTIONS = [
  'Sorun değil, birazdan yeniden süzülürüz!',
  'İyi gidiyorsun! Kısa bir tur sonra tekrar sorarım.',
  'Harika uçuş! Yeni bir irtifaya yükseldin.',
];

export const FEATURES = [
  {
    t: '4 Dil, Tek Zirve Sistemi',
    s: 'Almanca, İngilizce, Arapça (RTL + Hareke geçişi) ve Korece (Hangul blok çözücü) tek çatı altında, Türkçe mantığıyla.',
  },
  {
    t: 'İrtifa (Metre) ile Somut İlerleme',
    s: '1.200m Ana Kamp’tan 4.800m Zirve’ye: kısa ve uzun süreli hafızandaki kelimeleri ayrı ayrı takip et.',
  },
  {
    t: 'E-posta Duvarı Yok, Canlı Alıştırma Var',
    s: 'Ders sonu testleri, etkileşimli harf/hece çözücüler ve sesli okunuşlar doğrudan sayfada, tamamen açık.',
  },
  {
    t: 'Zirve Feneri ve Seri Takibi',
    s: 'Günlük hedefini tamamladığında doruktaki fener yanmaya devam eder. Yeni gün her sabah 04:00’da başlar.',
  },
  {
    t: 'Tekrarlar Asla Yığılmaz',
    s: 'Akıllı kısa süreli hafıza dengesi sayesinde bir gün mola versen bile yüzlerce kart üst üste binmez.',
  },
  {
    t: 'Çevrimdışı da Uçuşa Devam',
    s: 'Metroda, uçakta veya dağ başında — tüm destelerin ve sesli kartların cihazında seninle kalır.',
  },
];

export const FAQ_GROUPS = [
  {
    id: 'app',
    title: 'Aerie ve öğrenme yöntemi',
    items: [
      {
        q: 'Aerie hangi dilleri destekliyor?',
        a: 'Aerie’de şu an Almanca, Arapça, Korece ve İngilizce için Türkçe anlatımlı içerikler ve 4 dilli sesli kelime kartı pratiği bulunuyor.',
      },
      {
        q: 'Arapça ve Korece alfabeyi hiç bilmeden başlayabilir miyim?',
        a: 'Evet! Arapça bölümünde harflerin başta/ortada/sonda birleşme tablosu ve tek tıkla Harekeli/Harekesiz geçişi; Korece bölümünde ise her heceyi parçalarına ayıran interaktif Hangul Blok Çözücü var.',
      },
      {
        q: 'İrtifa (Metre) sistemi nedir?',
        a: 'A1’den B2’ye yükselişini 1.200m Ana Kamp (A1), 2.400m Sırt Hattı (A2), 3.600m Bulut Üstü (B1) ve 4.800m Zirve (B2) etaplarıyla görselleştirir.',
      },
      {
        q: 'Dersler ve alıştırmalar için e-posta veya üyelik gerekiyor mu?',
        a: 'Hayır. Tüm konu anlatımları, interaktif testler, Hangul çözücü, Hareke anahtarı ve 120 günlük plan hesap açmadan ücretsiz kullanılabilir.',
      },
      {
        q: 'Günlük seri saat kaçta sıfırlanır?',
        a: 'Yeni gün her sabah saat 04:00’da başlar; böylece gece geç çalışanlar serilerini kaybetmez.',
      },
    ],
  },
  {
    id: 'privacy',
    title: 'Gizlilik ve yerel depolama',
    items: [
      {
        q: 'İlerlemem nerede saklanır?',
        a: 'Okuduğun dersler, tema/yazı boyutu seçimin ve 120 günlük tırmanış işaretlerin yalnızca kendi tarayıcının yerel belleğinde (aerie:*) saklanır.',
      },
      {
        q: 'Reklam veya üçüncü taraf takip çerezi var mı?',
        a: 'Hayır. Aerie reklam göstermez, dış analitik betiği yüklemez ve katı Content-Security-Policy (connect-src none) ile çalışır.',
      },
    ],
  },
];
