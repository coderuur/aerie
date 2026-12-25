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
  tagline: 'Dilleri yüksekten kavra, kalıcı öğren.',
  description:
    'Aerie: Almanca, Arapça, Korece ve İngilizceyi Türkçe mantığı, sesli kart stüdyosu ve interaktif alfabe araçlarıyla öğreten açık dil platformu.',
  email: 'merhaba@aerie.app',
  year: 2026,
};

export const ALTITUDE_LEVELS = [
  { code: 'A1', meters: '1.200 m', name: 'Başlangıç Kampı' },
  { code: 'A2', meters: '2.400 m', name: 'Geçit Hattı' },
  { code: 'B1', meters: '3.600 m', name: 'Bulut Üstü' },
  { code: 'B2', meters: '4.800 m', name: 'Doruk' },
] as const;

export const DEMO_CARDS: DemoCard[] = [
  {
    id: 'de-beobachten',
    langKey: 'de',
    langLabel: 'Almanca',
    speechLang: 'de-DE',
    word: 'beobachten',
    mean: 'gözlemlemek, dikkatle izlemek',
    kind: 'Almanca · ayrılmayan fiil · düzenli',
    isNew: true,
    forms: [
      ['Präteritum', 'beobachtete'],
      ['Partizip II', 'beobachtet'],
      ['yardımcı fiil', 'haben'],
    ],
    q: 'Der Adler beobachtet das ganze Tal.',
    exParts: [{ text: 'Der Adler ' }, { text: 'beobachtet', u: true }, { text: ' das ganze Tal.' }],
    exTr: 'Kartal bütün vadiyi gözlemliyor.',
    next: ['<1 dk', '<10 dk', '4 gün'],
  },
  {
    id: 'ar-ufuq',
    langKey: 'ar',
    langLabel: 'Arapça',
    speechLang: 'ar-SA',
    rtl: true,
    word: 'أُفُقٌ',
    pronunciation: 'ufukun',
    mean: 'ufuk',
    kind: 'Arapça · isim · Türkçe ile ortak',
    isNew: true,
    forms: [
      ['çoğul', 'آفَاقٌ (âfâk)'],
      ['kök', 'أ ف ق'],
    ],
    q: 'نَنْظُرُ إِلَى الْأُفُقِ الْبَعِيدِ.',
    exParts: [{ text: 'نَنْظُرُ إِلَى ' }, { text: 'الْأُفُقِ', u: true }, { text: ' الْبَعِيدِ.' }],
    exTr: 'Uzak ufka bakıyoruz.',
    next: ['<1 dk', '<10 dk', '5 gün'],
  },
  {
    id: 'ko-haneul',
    langKey: 'ko',
    langLabel: 'Korece',
    speechLang: 'ko-KR',
    word: '하늘',
    pronunciation: 'ha-nıl',
    mean: 'gökyüzü',
    kind: 'Korece · isim · 2 hece bloğu',
    isNew: true,
    forms: [
      ['parçalar', 'ㅎ+ㅏ / ㄴ+ㅡ+ㄹ'],
      ['özne eki', '하늘이'],
    ],
    q: '오늘 하늘이 정말 맑아요.',
    exParts: [{ text: '오늘 ' }, { text: '하늘', u: true }, { text: '이 정말 맑아요.' }],
    exTr: 'Bugün gökyüzü gerçekten çok berrak.',
    next: ['<1 dk', '<10 dk', '4 gün'],
  },
  {
    id: 'en-horizon',
    langKey: 'en',
    langLabel: 'İngilizce',
    speechLang: 'en-US',
    word: 'horizon',
    mean: 'ufuk, görüş alanı',
    kind: 'İngilizce · isim',
    isNew: false,
    forms: [
      ['çoğul', 'horizons'],
      ['kalıp', 'on the horizon'],
    ],
    q: 'Sunlight broke over the crimson horizon.',
    exParts: [{ text: 'Sunlight broke over the crimson ' }, { text: 'horizon', u: true }, { text: '.' }],
    exTr: 'Güneş ışığı kızıl ufkun üzerinden doğdu.',
    next: ['<1 dk', '<10 dk', '10 gün'],
  },
  {
    id: 'ar-rihla',
    langKey: 'ar',
    langLabel: 'Arapça',
    speechLang: 'ar-SA',
    rtl: true,
    word: 'رِحْلَةٌ',
    pronunciation: 'rihletun',
    mean: 'yolculuk, sefer',
    kind: 'Arapça · isim · kök: ر-ح-ل',
    isNew: false,
    forms: [
      ['çoğul', 'رِحْلَاتٌ (rihlât)'],
      ['kök', 'ر ح ل'],
    ],
    q: 'هٰذِهِ رِحْلَةٌ مُمْتِعَةٌ.',
    exParts: [{ text: 'هٰذِهِ ' }, { text: 'رِحْلَةٌ', u: true }, { text: ' مُمْتِعَةٌ.' }],
    exTr: 'Bu keyifli bir yolculuk.',
    next: ['<1 dk', '<10 dk', '9 gün'],
  },
  {
    id: 'ko-baram',
    langKey: 'ko',
    langLabel: 'Korece',
    speechLang: 'ko-KR',
    word: '바람',
    pronunciation: 'ba-ram',
    mean: 'rüzgâr',
    kind: 'Korece · isim · 2 hece bloğu',
    isNew: false,
    forms: [
      ['parçalar', 'ㅂ+ㅏ / ㄹ+ㅏ+ㅁ'],
      ['fiille', '바람이 불어요'],
    ],
    q: '시원한 바람이 불어요.',
    exParts: [{ text: '시원한 ' }, { text: '바람', u: true }, { text: '이 불어요.' }],
    exTr: 'Serin bir rüzgâr esiyor.',
    next: ['<1 dk', '<10 dk', '8 gün'],
  },
  {
    id: 'de-aussicht',
    langKey: 'de',
    langLabel: 'Almanca',
    speechLang: 'de-DE',
    word: 'die Aussicht',
    mean: 'manzara, görünüm',
    kind: 'Almanca · isim · dişil',
    isNew: false,
    forms: [
      ['çoğul', 'die Aussichten'],
      ['kök', 'aus + Sicht'],
    ],
    q: 'Die Aussicht von hier oben ist klar.',
    exParts: [{ text: 'Die ' }, { text: 'Aussicht', u: true }, { text: ' von hier oben ist klar.' }],
    exTr: 'Buradan yukarıdan manzara çok net.',
    next: ['<1 dk', '<10 dk', '12 gün'],
  },
  {
    id: 'en-clarity',
    langKey: 'en',
    langLabel: 'İngilizce',
    speechLang: 'en-US',
    word: 'clarity',
    mean: 'berraklık, zihin açıklığı',
    kind: 'İngilizce · isim',
    isNew: true,
    forms: [['sıfat hâli', 'clear']],
    q: 'Short daily drills bring real clarity.',
    exParts: [{ text: 'Short daily drills bring real ' }, { text: 'clarity', u: true }, { text: '.' }],
    exTr: 'Kısa günlük tekrarlar gerçek bir netlik kazandırır.',
    next: ['<1 dk', '<10 dk', '6 gün'],
  },
];

export const EAGLE_REACTIONS = [
  'Sorun değil — kısa turda hemen pekiştirelim.',
  'İyi yakaladın! Bir tur sonra yeniden yoklayalım.',
  'Keskin görüş! Bu kelime artık hafızanda.',
];

export const FEATURES = [
  {
    no: '01',
    t: 'Kayıt Duvarı Olmadan Açık Pratik',
    s: 'Konu anlatımları, ders içi testler, Hangul çözücü ve Hareke anahtarı hesap veya e-posta istemeden anında çalışır.',
  },
  {
    no: '02',
    t: 'Arapça Hareke & Kök Köprüsü',
    s: 'Sağdan sola (RTL) harf birleşme tabloları, tek tıkla Harekeli ↔ Harekesiz geçişi ve Türkçedeki ortak kökler.',
  },
  {
    no: '03',
    t: 'Korece İnteraktif Hangul Stüdyosu',
    s: 'Hece bloklarını harf harf parçalayan görsel çözücü ve Türkçeyle aynı sondan eklemeli (SOV) cümle mantığı.',
  },
  {
    no: '04',
    t: 'Klavye Destekli Kart Stüdyosu',
    s: 'Space ile kartı çevir, 1-2-3 ile hızla değerlendir, tek dokunuşla 4 dilin gerçek sesli okunuşunu dinle.',
  },
  {
    no: '05',
    t: 'İrtifa Odaklı Net İlerleme',
    s: 'Karmaşık puan oyunları yerine 1.200m’den 4.800m’ye sade, ölçülebilir ve yığılma yapmayan bir çalışma ritmi.',
  },
  {
    no: '06',
    t: 'Sıfır Takip, Tam Cihaz Gizliliği',
    s: 'Reklam yok, dış analitik betiği yok, üçüncü taraf çerez yok; tüm ilerlemen yalnızca kendi tarayıcında saklanır.',
  },
];

export const FAQ_GROUPS = [
  {
    id: 'app',
    title: 'Aerie hakkında',
    items: [
      {
        q: 'Aerie diğer kelime ve gramer sitelerinden neyle ayrışır?',
        a: 'Aerie tek bir dile sıkışmaz: Almanca, Arapça, Korece ve İngilizceyi Türkçe mantığıyla bir araya getirir; e-posta kapılı PDF yerine doğrudan sayfa içi sesli pratik, Hangul çözücü ve Hareke anahtarı sunar.',
      },
      {
        q: 'Arapça veya Korece alfabeyi hiç bilmeden başlayabilir miyim?',
        a: 'Evet. Arapçada başta/ortada/sonda harf birleşme tabloları ve Hareke anahtarı; Korecede ise her heceyi sesli parçalara ayıran Hangul Blok Çözücü sıfırdan başlayanlar için tasarlandı.',
      },
      {
        q: 'İrtifa (Metre) göstergesi nasıl çalışır?',
        a: 'A1’den B2’ye giden yolculuğu 1.200m Başlangıç Kampı (A1), 2.400m Geçit Hattı (A2), 3.600m Bulut Üstü (B1) ve 4.800m Doruk (B2) aşamalarıyla takip edersin.',
      },
      {
        q: 'Çalışmak için üyelik açmam gerekiyor mu?',
        a: 'Hayır. Tüm dersler, sesli kart stüdyosu ve 120 günlük çalışma planı üyelik gerekmeden doğrudan açıktır.',
      },
    ],
  },
  {
    id: 'privacy',
    title: 'Veri ve güvenlik',
    items: [
      {
        q: 'Okuma ve 120 günlük plan ilerlemem nerede tutulur?',
        a: 'Yalnızca kendi cihazındaki tarayıcı belleğinde (aerie:*). Harici bir sunucuya kişisel profil gönderilmez.',
      },
      {
        q: 'Neden hiç dış izleyici veya reklam yok?',
        a: 'Aerie, katı SHA-256 Content-Security-Policy (connect-src none) ile çalışır; odaklanmanı bozan reklam, pop-up veya izleme çerezi barındırmaz.',
      },
    ],
  },
];
