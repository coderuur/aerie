export interface ExamplePart {
  text: string;
  u?: boolean;
}

export interface DemoCard {
  word: string;
  lang: 'de-DE' | 'en-US';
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
  name: 'FlashEagle',
  tagline: 'Öğrendiğin kelime zirvede kalsın.',
  description:
    'FlashEagle, Almanca ve İngilizce kelimeleri kişiye özel aralıklı tekrar algoritmasıyla kalıcı öğreten kelime uygulaması ve ücretsiz Türkçe gramer rehberi.',
  email: 'iletisim@flasheagle.app',
  year: 2026,
};

export const DEMO_CARDS: DemoCard[] = [
  {
    word: 'fliegen',
    lang: 'de-DE',
    mean: 'uçmak',
    kind: 'fiil · düzensiz',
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
    word: 'soar',
    lang: 'en-US',
    mean: 'yükselmek, süzülmek',
    kind: 'fiil · düzenli',
    isNew: true,
    forms: [
      ['past', 'soared'],
      ['past participle', 'soared'],
    ],
    q: 'The eagle soared above the clouds.',
    exParts: [{ text: 'The eagle ' }, { text: 'soared', u: true }, { text: ' above the clouds.' }],
    exTr: 'Kartal bulutların üzerine süzüldü.',
    next: ['<1 dk', '<10 dk', '3 gün'],
  },
  {
    word: 'der Gipfel',
    lang: 'de-DE',
    mean: 'zirve, doruk',
    kind: 'isim · eril',
    isNew: false,
    forms: [['çoğul', 'die Gipfel']],
    q: 'Wir erreichen bald den Gipfel.',
    exParts: [{ text: 'Wir erreichen bald den ' }, { text: 'Gipfel', u: true }, { text: '.' }],
    exTr: 'Yakında zirveye ulaşıyoruz.',
    next: ['<1 dk', '<10 dk', '11 gün'],
  },
  {
    word: 'aufwachen',
    lang: 'de-DE',
    mean: 'uyanmak',
    kind: 'ayrılabilir fiil · düzenli',
    isNew: false,
    forms: [
      ['Präteritum', 'wachte auf'],
      ['Partizip II', 'aufgewacht'],
      ['yardımcı fiil', 'sein'],
    ],
    q: 'Ich wache früh am Morgen auf.',
    exParts: [
      { text: 'Ich ' },
      { text: 'wache', u: true },
      { text: ' früh am Morgen ' },
      { text: 'auf', u: true },
      { text: '.' },
    ],
    exTr: 'Sabah erkenden uyanırım.',
    next: ['<1 dk', '<10 dk', '8 gün'],
  },
  {
    word: 'resilient',
    lang: 'en-US',
    mean: 'dayanıklı, çabuk toparlanan',
    kind: 'sıfat',
    isNew: true,
    forms: [['isim hâli', 'resilience']],
    q: 'Daily habits build a resilient memory.',
    exParts: [{ text: 'Daily habits build a ' }, { text: 'resilient', u: true }, { text: ' memory.' }],
    exTr: 'Günlük alışkanlıklar dayanıklı bir hafıza kurar.',
    next: ['<1 dk', '<10 dk', '5 gün'],
  },
  {
    word: 'entdecken',
    lang: 'de-DE',
    mean: 'keşfetmek',
    kind: 'ayrılmayan fiil · düzenli',
    isNew: false,
    forms: [
      ['Präteritum', 'entdeckte'],
      ['Partizip II', 'entdeckt'],
      ['yardımcı fiil', 'haben'],
    ],
    q: 'Heute entdecken wir neue Wörter.',
    exParts: [{ text: 'Heute ' }, { text: 'entdecken', u: true }, { text: ' wir neue Wörter.' }],
    exTr: 'Bugün yeni kelimeler keşfediyoruz.',
    next: ['<1 dk', '<10 dk', '14 gün'],
  },
];

export const EAGLE_REACTIONS = [
  'Sorun değil, birazdan yeniden süzülürüz!',
  'İyi gidiyorsun! Kısa bir tur sonra tekrar sorarım.',
  'Harika uçuş! Zirveye bir adım daha yaklaştın.',
];

export const FEATURES = [
  {
    t: 'Uçuş temponu sen belirle',
    s: 'Günlük hedefini 10, 20, 30 veya 40 yeni kelime olarak seç. Enerjin yerindeyse o gün hedefini ikiye katla.',
  },
  {
    t: 'Kalıcı hafızanı zirveden izle',
    s: 'Kısa süreli ve uzun süreli hafızandaki kelimeleri ayrı ayrı gör; haftalık yükselişini istatistik ekranında takip et.',
  },
  {
    t: 'Her kelime bağlamı ve sesiyle',
    s: 'Kelimeleri yalnızca ezberleme: örnek cümle, çekim tablosu ve net sesli okunuşla doğal kullanımını kavra.',
  },
  {
    t: 'Zirve feneri ve seri takibi',
    s: 'Her gün dersini tamamladığında zirvedeki fener yanmaya devam eder. Ana ekran widgetları ve nazik hatırlatıcılar hep yanında.',
  },
  {
    t: 'Tekrarlar asla yığılmaz',
    s: 'Akıllı kısa süreli hafıza dengesi sayesinde bir gün aksatsan bile yüzlerce kart üst üste binmez.',
  },
  {
    t: 'Çevrimdışı da uçuşa devam',
    s: 'Uçakta, metroda veya dağ başında — internetin olmasa bile tüm destelerin cihazında seninle kalır.',
  },
];

export const FAQ_GROUPS = [
  {
    id: 'app',
    title: 'Uygulama ve öğrenme',
    items: [
      {
        q: 'Günlük seri saat kaçta sıfırlanır?',
        a: 'Yeni gün her sabah saat 04:00’da başlar. Zirve fenerini canlı tutmak için o 24 saatlik dilimde günlük hedefini tamamlaman yeterlidir.',
      },
      {
        q: 'Hangi dilleri çalışabilirim?',
        a: 'Başlangıçta Almanca ve İngilizce kelime desteleriyle yola çıkıyoruz. Web sitesindeki Türkçe anlatımlı Almanca gramer rehberi tamamen ücretsizdir.',
      },
      {
        q: 'Seviyemi ve günlük hedefimi sonradan değiştirebilir miyim?',
        a: 'Elbette. A1’den B2’ye kadar başlangıç seviyeni ve günlük kelime sayını istediğin an ayarlardan güncelleyebilirsin.',
      },
      {
        q: 'Zaten iyi bildiğim kelimeleri atlayabilir miyim?',
        a: 'Evet. Kart üzerindeki "Zaten biliyorum" seçeneğine dokunduğunda o kelime bir daha tekrar kuyruğuna girmez.',
      },
      {
        q: 'FlashEagle ücretli mi?',
        a: 'Web sitesindeki tüm gramer dersleri ve 120 günlük zirve planı ücretsizdir. Mobil uygulama 7 günlük ücretsiz deneme ile başlar, devamı için FlashEagle Pro sunulur.',
      },
    ],
  },
  {
    id: 'account',
    title: 'Hesap ve gizlilik',
    items: [
      {
        q: 'Sitedeki dersleri okumak için üyelik gerekiyor mu?',
        a: 'Hayır. Tüm konu anlatımlarını, arama filtresini ve 120 günlük ilerleme planını hesap açmadan kullanabilirsin.',
      },
      {
        q: 'Kaldığım yer ve 120 günlük ilerlemem nerede saklanır?',
        a: 'İlerlemen yalnızca kendi tarayıcının yerel depolamasında (localStorage) tutulur; dış sunuculara kişisel profil gönderilmez.',
      },
      {
        q: 'Reklam veya takip çerezi kullanıyor musunuz?',
        a: 'Hayır. FlashEagle reklam içermez ve üçüncü taraf takip çerezi bırakmaz.',
      },
    ],
  },
  {
    id: 'pro',
    title: 'FlashEagle Pro',
    items: [
      {
        q: 'FlashEagle Pro neler sunar?',
        a: 'Aynı anda birden fazla dil çalışma, sınırsız kelime havuzu, çevrimdışı sesli tekrarlar ve gelişmiş zirve temaları Pro paketine dahildir.',
      },
      {
        q: 'Aboneliğimi istediğim zaman iptal edebilir miyim?',
        a: 'Evet, abonelikler App Store veya Google Play hesap ayarlarından tek dokunuşla iptal edilebilir; dönem sonuna kadar erişimin sürer.',
      },
    ],
  },
];
