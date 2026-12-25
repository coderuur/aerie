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
  tip: string;
  next: [string, string, string];
}

export interface PhraseComparison {
  id: string;
  tr: string;
  context: string;
  items: {
    lang: string;
    code: LangCode;
    speechLang: 'de-DE' | 'en-US' | 'ar-SA' | 'ko-KR';
    rtl?: boolean;
    text: string;
    pron?: string;
    note: string;
  }[];
}

export const SITE = {
  name: 'Aerie',
  tagline: 'Dört dili Türkçe mantığıyla, tek stüdyoda öğren.',
  description:
    'Aerie: Almanca, İngilizce, Arapça ve Korece için CEFR uyumlu ücretsiz konu anlatımları, sesli kelime stüdyosu, Arapça Hareke anahtarı ve Korece Hangul çözücü.',
  email: 'merhaba@aerie.app',
  year: 2026,
};

export const HERO_COMPARISONS: PhraseComparison[] = [
  {
    id: 'coffee',
    tr: 'Bir kahve alabilir miyim?',
    context: 'Günlük kibar istek',
    items: [
      {
        lang: 'Almanca',
        code: 'de',
        speechLang: 'de-DE',
        text: 'Ich hätte gern einen Kaffee.',
        note: 'Konjunktiv II (hätte gern) + eril Akkusativ (einen Kaffee).',
      },
      {
        lang: 'İngilizce',
        code: 'en',
        speechLang: 'en-US',
        text: 'Could I have a coffee, please?',
        note: 'Kibar istek için "Could I have…" kalıbı kullanılır.',
      },
      {
        lang: 'Arapça',
        code: 'ar',
        speechLang: 'ar-SA',
        rtl: true,
        text: 'قَهْوَةً مِنْ فَضْلِكَ.',
        pron: 'kahveten min fadlik',
        note: 'مِنْ فَضْلِكَ = lütfen; قَهْوَةً Türkçedeki "kahve" ile aynı kök.',
      },
      {
        lang: 'Korece',
        code: 'ko',
        speechLang: 'ko-KR',
        text: '커피 한 잔 주세요.',
        pron: 'keo-pi han jan ju-se-yo',
        note: 'Nesne başta + sayma birimi (한 잔 = bir fincan) + 주세요 (verir misiniz).',
      },
    ],
  },
  {
    id: 'learn',
    tr: 'Bugün yeni bir şey öğreniyorum.',
    context: 'Şimdiki zaman cümlesi',
    items: [
      {
        lang: 'Almanca',
        code: 'de',
        speechLang: 'de-DE',
        text: 'Heute lerne ich etwas Neues.',
        note: 'Zaman zarfı başa gelince çekimli fiil (lerne) yine 2. sırada kalır.',
      },
      {
        lang: 'İngilizce',
        code: 'en',
        speechLang: 'en-US',
        text: 'I am learning something new today.',
        note: 'Şu an süren eylem için Present Continuous (am + V-ing).',
      },
      {
        lang: 'Arapça',
        code: 'ar',
        speechLang: 'ar-SA',
        rtl: true,
        text: 'أَتَعَلَّمُ شَيْئًا جَدِيدًا الْيَوْمَ.',
        pron: 'eteallemu şey’en cedîden el-yevm',
        note: 'أَ- ön eki "ben" öznesini fiilin başına taşır (ع-ل-م = bilmek/öğrenmek).',
      },
      {
        lang: 'Korece',
        code: 'ko',
        speechLang: 'ko-KR',
        text: '오늘 새로운 것을 배워요.',
        pron: 'o-neul sae-ro-un geo-seul bae-wo-yo',
        note: 'Türkçeyle birebir SOV dizilimi: Zaman + Nesne(을) + Fiil(배워요).',
      },
    ],
  },
  {
    id: 'thanks',
    tr: 'Yardımın için çok teşekkür ederim.',
    context: 'Teşekkür ve minnet',
    items: [
      {
        lang: 'Almanca',
        code: 'de',
        speechLang: 'de-DE',
        text: 'Vielen Dank für deine Hilfe.',
        note: '"für" edatı her zaman Akkusativ ister (deine Hilfe).',
      },
      {
        lang: 'İngilizce',
        code: 'en',
        speechLang: 'en-US',
        text: 'Thank you so much for your help.',
        note: 'Sebep belirtirken "thank you for + isim / V-ing" yapısı kullanılır.',
      },
      {
        lang: 'Arapça',
        code: 'ar',
        speechLang: 'ar-SA',
        rtl: true,
        text: 'شُكْرًا جَزِيلًا عَلَى مُسَاعَدَتِكَ.',
        pron: 'şukren cezîlen alâ musâadetike',
        note: 'شُكْرًا (şükür kökü) + جَزِيلًا (bolca/çok).',
      },
      {
        lang: 'Korece',
        code: 'ko',
        speechLang: 'ko-KR',
        text: '도와주셔서 감사합니다.',
        pron: 'do-wa-ju-syeo-seo gam-sa-ham-ni-da',
        note: '감사합니다 (resmî teşekkür): ㅂ + ㄴ birleşerek "m-n" okunur.',
      },
    ],
  },
];

export const DEMO_CARDS: DemoCard[] = [
  {
    id: 'de-beobachten',
    langKey: 'de',
    langLabel: 'Almanca',
    speechLang: 'de-DE',
    word: 'beobachten',
    mean: 'gözlemlemek, dikkatle izlemek',
    kind: 'Almanca · B1 · ayrılmayan fiil',
    isNew: true,
    forms: [
      ['Präteritum', 'beobachtete'],
      ['Partizip II', 'beobachtet'],
      ['yardımcı fiil', 'haben'],
    ],
    q: 'Wir beobachten die Wolken am Himmel.',
    exParts: [{ text: 'Wir ' }, { text: 'beobachten', u: true }, { text: ' die Wolken am Himmel.' }],
    exTr: 'Gökyüzündeki bulutları gözlemliyoruz.',
    tip: '"be-" ayrılmayan ön ek olduğu için Partizip II’de "ge-" almaz: beobachtet.',
    next: ['<1 dk', '<10 dk', '4 gün'],
  },
  {
    id: 'en-clarity',
    langKey: 'en',
    langLabel: 'İngilizce',
    speechLang: 'en-US',
    word: 'clarity',
    mean: 'berraklık, anlaşılırlık',
    kind: 'İngilizce · B1 · isim (sayılamayan)',
    isNew: true,
    forms: [
      ['sıfat', 'clear'],
      ['fiil', 'clarify'],
    ],
    q: 'Short daily reviews bring real clarity.',
    exParts: [{ text: 'Short daily reviews bring real ' }, { text: 'clarity', u: true }, { text: '.' }],
    exTr: 'Kısa günlük tekrarlar gerçek bir netlik kazandırır.',
    tip: 'Sayılamayan soyut isim olduğu için önünde genellikle "a/an" kullanılmaz.',
    next: ['<1 dk', '<10 dk', '5 gün'],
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
    kind: 'Arapça · A2 · isim · kök: أ-ف-ق',
    isNew: true,
    forms: [
      ['çoğul', 'آفَاقٌ (âfâk)'],
      ['kök', 'أ ف ق'],
    ],
    q: 'نَنْظُرُ إِلَى الْأُفُقِ الْبَعِيدِ.',
    exParts: [{ text: 'نَنْظُرُ إِلَى ' }, { text: 'الْأُفُقِ', u: true }, { text: ' الْبَعِيدِ.' }],
    exTr: 'Uzak ufka bakıyoruz.',
    tip: 'إِلَى (-e doğru) harfi cerri kendinden sonraki ismin sonunu Kesra (ـِ) yapar.',
    next: ['<1 dk', '<10 dk', '5 gün'],
  },
  {
    id: 'ko-haneul',
    langKey: 'ko',
    langLabel: 'Korece',
    speechLang: 'ko-KR',
    word: '하늘',
    pronunciation: 'ha-neul (ha-nıl)',
    mean: 'gökyüzü',
    kind: 'Korece · A1 · isim · 2 hece bloğu',
    isNew: true,
    forms: [
      ['parçalar', 'ㅎ+ㅏ / ㄴ+ㅡ+ㄹ'],
      ['özne eki', '하늘이'],
    ],
    q: '오늘 하늘이 정말 맑아요.',
    exParts: [{ text: '오늘 ' }, { text: '하늘', u: true }, { text: '이 정말 맑아요.' }],
    exTr: 'Bugün gökyüzü gerçekten çok berrak.',
    tip: '하늘 ünsüzle (ㄹ) bittiği için özne eki olarak "가" değil "이" alır: 하늘이.',
    next: ['<1 dk', '<10 dk', '4 gün'],
  },
  {
    id: 'en-figure-out',
    langKey: 'en',
    langLabel: 'İngilizce',
    speechLang: 'en-US',
    word: 'figure out',
    mean: 'çözmek, anlamak',
    kind: 'İngilizce · A2 · phrasal verb',
    isNew: false,
    forms: [
      ['past', 'figured out'],
      ['eş anlam', 'solve / understand'],
    ],
    q: 'I finally figured out this grammar rule.',
    exParts: [{ text: 'I finally ' }, { text: 'figured out', u: true }, { text: ' this grammar rule.' }],
    exTr: 'Sonunda bu dilbilgisi kuralını çözdüm.',
    tip: 'Zamir araya girer: "figure it out" (figure out it denmez!).',
    next: ['<1 dk', '<10 dk', '9 gün'],
  },
  {
    id: 'ar-rihla',
    langKey: 'ar',
    langLabel: 'Arapça',
    speechLang: 'ar-SA',
    rtl: true,
    word: 'رِحْلَةٌ',
    pronunciation: 'rihletun',
    mean: 'yolculuk, gezi',
    kind: 'Arapça · A1 · isim · kök: ر-ح-ل',
    isNew: false,
    forms: [
      ['çoğul', 'رِحْلَاتٌ (rihlât)'],
      ['cinsiyet', 'dişil (ة)'],
    ],
    q: 'هٰذِهِ رِحْلَةٌ مُمْتِعَةٌ.',
    exParts: [{ text: 'هٰذِهِ ' }, { text: 'رِحْلَةٌ', u: true }, { text: ' مُمْتِعَةٌ.' }],
    exTr: 'Bu keyifli bir yolculuk.',
    tip: 'Sonundaki "ة" (tâ merbûta) ismin dişil olduğunu gösterir; bu yüzden işaret zamiri هٰذِهِ seçilir.',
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
    kind: 'Korece · A1 · isim · 2 hece bloğu',
    isNew: false,
    forms: [
      ['parçalar', 'ㅂ+ㅏ / ㄹ+ㅏ+ㅁ'],
      ['sık kullanım', '바람이 불어요'],
    ],
    q: '시원한 바람이 불어요.',
    exParts: [{ text: '시원한 ' }, { text: '바람', u: true }, { text: '이 불어요.' }],
    exTr: 'Serin bir rüzgâr esiyor.',
    tip: '바람 kelimesi "ㅁ" ünsüzüyle bittiği için özne eki "이" gelir: 바람이.',
    next: ['<1 dk', '<10 dk', '8 gün'],
  },
  {
    id: 'de-aussicht',
    langKey: 'de',
    langLabel: 'Almanca',
    speechLang: 'de-DE',
    word: 'die Aussicht',
    mean: 'manzara, görünüm',
    kind: 'Almanca · A2 · isim · dişil',
    isNew: false,
    forms: [
      ['çoğul', 'die Aussichten'],
      ['bileşim', 'aus + die Sicht'],
    ],
    q: 'Die Aussicht von hier ist wunderschön.',
    exParts: [{ text: 'Die ' }, { text: 'Aussicht', u: true }, { text: ' von hier ist wunderschön.' }],
    exTr: 'Buradan manzara harika.',
    tip: 'Bileşik isimlerde artikeli daima son parça belirler: die Sicht → die Aussicht.',
    next: ['<1 dk', '<10 dk', '12 gün'],
  },
];

export const FEATURES = [
  {
    no: '01',
    t: 'Kayıt Duvarı Olmadan Açık Dersler',
    s: 'Almanca, İngilizce, Arapça ve Korece konu anlatımları, ders içi testler ve yazdırma/PDF çıktısı e-posta istemeden açıktır.',
  },
  {
    no: '02',
    t: 'Canlı 4 Dilli Karşılaştırma',
    s: 'Aynı Türkçe cümlenin dört farklı dilde nasıl kurulduğunu yan yana gör; söz dizimi farklarını tek bakışta kavra.',
  },
  {
    no: '03',
    t: 'Arapça RTL & Hareke Anahtarı',
    s: 'Doğru harekelendirilmiş Fusha örnekleri, harf birleşme tabloları, tek tıkla Harekeli ↔ Harekesiz geçişi ve ortak kökler.',
  },
  {
    no: '04',
    t: 'Korece İnteraktif Hangul Çözücü',
    s: 'Hece bloklarını ünsüz + ünlü + Batchim parçalarına ayıran sesli çözücü ve Türkçeyle paralel SOV cümle anlatımı.',
  },
  {
    no: '05',
    t: 'Temiz Yazdırma ve PDF Çıktısı',
    s: 'Özel @media print düzeni sayesinde her ders menüsüz, reklamsız ve mürekkep dostu bir çalışma kâğıdına dönüşür.',
  },
  {
    no: '06',
    t: 'Doğrulanmış Dil Standartları & Gizlilik',
    s: 'CEFR (A1–B2) uyumlu içerikler, katı SHA-256 CSP güvenliği, sıfır takip çerezi ve yalnızca cihazda tutulan ilerleme.',
  },
];

export const SOURCES_LIST = [
  {
    lang: 'Genel Çerçeve',
    ref: 'CEFR — Avrupa Dilleri Ortak Çerçeve Programı (Council of Europe, A1–B2 seviye tanımları)',
  },
  {
    lang: 'Almanca',
    ref: 'Goethe-Institut A1–B2 Wortliste & Duden Grammatik kuralları',
  },
  {
    lang: 'İngilizce',
    ref: 'Cambridge English CEFR Referans Çerçevesi & Oxford Learner’s Grammar',
  },
  {
    lang: 'Arapça',
    ref: 'Modern Standart Arapça (Fusha) imla, hareke ve üçlü kök (cezr) kuralları',
  },
  {
    lang: 'Korece',
    ref: 'National Institute of Korean Language (국립국어원) Resmî Hangul ve Gözden Geçirilmiş Romanizasyon (Revised Romanization of Korean)',
  },
];

export const FAQ_GROUPS = [
  {
    id: 'app',
    title: 'Aerie ve çalışma sistemi',
    items: [
      {
        q: 'Aerie hangi dilleri içeriyor?',
        a: 'Şu anda Almanca, İngilizce, Arapça ve Korece için CEFR uyumlu Türkçe konu anlatımları, ders içi testler, sesli telaffuz ve 4 dilli kart stüdyosu bulunuyor.',
      },
      {
        q: 'Dersleri PDF olarak nasıl kaydedebilirim?',
        a: 'Her ders sayfasındaki "PDF / Yazdır" düğmesine bastığında tarayıcın özel baskı şablonunu (@media print) açar; üst menü ve butonlar gizlenir, doğrudan temiz PDF olarak kaydedebilirsin.',
      },
      {
        q: 'Arapça ve Korece alfabeyi hiç bilmeden başlayabilir miyim?',
        a: 'Evet. Arapça bölümünde harflerin başta/ortada/sonda birleşme tablosu ve Hareke anahtarı; Korece bölümünde ise interaktif Hangul Blok Çözücü sıfırdan başlayanlar için hazırlandı.',
      },
      {
        q: 'Çalışmak için üyelik veya e-posta gerekiyor mu?',
        a: 'Hayır. Tüm dersler, sesli kart stüdyosu, testler ve 120 günlük çalışma planı kayıt gerekmeden ücretsiz ve açıktır.',
      },
    ],
  },
  {
    id: 'privacy',
    title: 'Kaynakça, veri ve güvenlik',
    items: [
      {
        q: 'Ders içerikleri hangi dil standartlarına göre doğrulandı?',
        a: 'İçerikler CEFR (A1–B2), Goethe-Institut, Cambridge English, Modern Standart Arapça (Fusha) ve Kore Ulusal Dil Enstitüsü (국립국어원) kuralları esas alınarak özgün biçimde hazırlanır.',
      },
      {
        q: 'İlerlemem nerede saklanır?',
        a: 'Tema, yazı boyutu, okuma ilerlemesi ve 120 günlük plan işaretleri yalnızca kendi tarayıcının yerel belleğinde (aerie:*) saklanır; dış sunucuya gönderilmez.',
      },
    ],
  },
];
