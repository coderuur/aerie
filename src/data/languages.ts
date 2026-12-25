export interface ArabicExample {
  voweled: string;
  plain: string;
  translit: string;
  tr: string;
}

export interface ArabicLesson {
  slug: string;
  num: number;
  level: string;
  altitude: string;
  title: string;
  shortDesc: string;
  readMinutes: number;
  summaryPoints: string[];
  sections: {
    id: string;
    no: string;
    title: string;
    paragraphs: string[];
    callout?: { title: string; body: string };
    letterTable?: { name: string; isolated: string; initial: string; medial: string; final: string; sound: string }[];
    examples?: ArabicExample[];
  }[];
  quiz: {
    prompt: string;
    options: string[];
    correct: number;
    explanation: string;
  }[];
}

export const ARABIC_LESSONS: ArabicLesson[] = [
  {
    slug: 'alfabe-ve-birlesme',
    num: 1,
    level: 'A1.1',
    altitude: '1.200 m · Ana Kamp',
    title: 'Arap Alfabesi: Sağdan Sola ve Harf Birleşme Mantığı',
    shortDesc:
      '28 harfin yalnızca 6 tanesi kendinden sonrakine birleşmez; geri kalanların tamamı tek bir pratik kuralla akar.',
    readMinutes: 6,
    summaryPoints: [
      'Arapça sağdan sola (RTL) yazılır ve okunur; büyük-küçük harf ayrımı yoktur.',
      'Her harf kelimedeki konumuna göre (yalın, başta, ortada, sonda) şekil uyumu gösterir.',
      'Sadece 6 harf (ا د ذ ر ز و) kendinden sonraki harfe birleşmez — bu 6 harfi bildiğinde tüm birleşmeler çözülür.',
    ],
    sections: [
      {
        id: 'birlesme-tablosu',
        no: '01',
        title: 'Sık Kullanılan Harflerin 4 Konumu',
        paragraphs: [
          'Arapçada harfler el yazısı gibi birbirine bağlanır. Aşağıdaki temel harflerin kelimenin başında, ortasında ve sonunda nasıl aktığına dikkat et:',
        ],
        letterTable: [
          { name: 'Bâ (ب)', isolated: 'ب', initial: 'بـ', medial: 'ـبـ', final: 'ـب', sound: 'b' },
          { name: 'Tâ (ت)', isolated: 'ت', initial: 'تـ', medial: 'ـتـ', final: 'ـت', sound: 't' },
          { name: 'Sîn (س)', isolated: 'س', initial: 'سـ', medial: 'ـسـ', final: 'ـس', sound: 's' },
          { name: 'Kâf (ك)', isolated: 'ك', initial: 'كـ', medial: 'ـكـ', final: 'ـك', sound: 'k' },
          { name: 'Mîm (م)', isolated: 'م', initial: 'مـ', medial: 'ـمـ', final: 'ـم', sound: 'm' },
          { name: 'Nûn (ن)', isolated: 'ن', initial: 'نـ', medial: 'ـنـ', final: 'ـن', sound: 'n' },
        ],
        callout: {
          title: '6 Ayrık Harf Kuralı (ا د ذ ر ز و)',
          body: 'Elif (ا), Dal (د), Zel (ذ), Ra (ر), Ze (ز) ve Vav (و) sağdaki harfe bağlanır ama solundaki (sonraki) harfe asla bağlanmaz.',
        },
      },
      {
        id: 'ilk-kelimeler',
        no: '02',
        title: 'İlk Okuma Örnekleri (Hareke Anahtarını Dene!)',
        paragraphs: [
          'Yukarıdaki "Harekesiz / Harekeli" düğmesiyle sesli işaretleri açıp kapatabilir, ses simgesine dokunarak telaffuzu dinleyebilirsin:',
        ],
        examples: [
          { voweled: 'مَرْحَبًا', plain: 'مرحبا', translit: 'merhaben', tr: 'Merhaba' },
          { voweled: 'نَسْرٌ', plain: 'نسر', translit: 'nesrun', tr: 'Kartal' },
          { voweled: 'بَيْتٌ', plain: 'بيت', translit: 'beytun', tr: 'Ev' },
          { voweled: 'قَلَمٌ', plain: 'قلم', translit: 'kalemun', tr: 'Kalem' },
        ],
      },
    ],
    quiz: [
      {
        prompt: 'Aşağıdaki harflerden hangisi kendinden SONRAKİ (solundaki) harfe birleşmez?',
        options: ['ب (Bâ)', 'ر (Ra)', 'م (Mîm)'],
        correct: 1,
        explanation: 'Ra (ر), kendinden sonrakine birleşmeyen 6 ayrık harften (ا د ذ ر ز و) biridir.',
      },
      {
        prompt: 'Arapçada "نَسْرٌ" (nesrun) kelimesinin anlamı nedir?',
        options: ['Deniz', 'Kartal', 'Kitap'],
        correct: 1,
        explanation: 'نَسْرٌ (nesr) Arapçada "kartal" anlamına gelir.',
      },
    ],
  },
  {
    slug: 'harekeler-ve-okuma',
    num: 2,
    level: 'A1.1',
    altitude: '1.200 m · Ana Kamp',
    title: 'Harekeler: Kısa Ünlüleri Okumak ve Harekesizliğe Geçmek',
    shortDesc:
      'Fetha (a/e), Kesra (i), Damme (u), Sükûn ve Şedde işaretlerinin mantığı ve harekesiz metin okuma pratiği.',
    readMinutes: 5,
    summaryPoints: [
      'Arapçada kısa ünlüler harf olarak değil, harfin üstüne/altına konan harekelerle yazılır.',
      'Fetha (ـَ) → a/e, Kesra (ـِ) → i, Damme (ـُ) → u/ü sesi verir.',
      'Günlük gazete ve kitaplarda harekeler yazılmaz; bu yüzden Aerie’deki Hareke Anahtarı ile erken pratik yapabilirsin.',
    ],
    sections: [
      {
        id: 'uc-hareke',
        no: '01',
        title: 'Üç Temel Hareke ve Şedde',
        paragraphs: [
          'Aynı "ك" (k) harfinin üzerine farklı harekeler geldiğinde sesinin nasıl değiştiğine bak:',
        ],
        examples: [
          { voweled: 'كَتَبَ', plain: 'كتب', translit: 'ke-te-be', tr: 'Yazdı (hepsi Fetha: e/a)' },
          { voweled: 'كُتِبَ', plain: 'كتب', translit: 'ku-ti-be', tr: 'Yazıldı (Damme + Kesra + Fetha)' },
          { voweled: 'شُكْرًا', plain: 'شكرا', translit: 'şukren', tr: 'Teşekkürler' },
          { voweled: 'مُعَلِّمٌ', plain: 'معلم', translit: 'muallimun', tr: 'Öğretmen (Şedde harfi çift okutur)' },
        ],
      },
    ],
    quiz: [
      {
        prompt: 'Harfin ALTINA konulan ve "i" sesi veren harekenin adı nedir?',
        options: ['Fetha', 'Kesra', 'Damme'],
        correct: 1,
        explanation: 'Kesra (ـِ) harfin altına yazılır ve "i" sesi verir.',
      },
    ],
  },
  {
    slug: 'turkce-ortak-kokler',
    num: 3,
    level: 'A1.2',
    altitude: '1.800 m · Ana Kamp',
    title: 'Türkçeden Zaten Bildiğin Arapça Kök Sistemi (3 Ünsüz)',
    shortDesc:
      'Arapçada neredeyse her kelime 3 ünsüzlü bir kökten ürer — ve yüzlerce kökü Türkçeden zaten biliyorsun!',
    readMinutes: 6,
    summaryPoints: [
      'Arapça kelimelerin kalbi 3 ünsüzlü köktür (örn. ك-ت-ب = yazmak).',
      'Kök ünsüzlerinin arasına farklı kalıplar girerek yeni ama bağlantılı kelimeler oluşur.',
      'Türkçedeki kitap, mektup, kâtip, mektep kelimelerinin tamamı aynı ك-ت-ب kökünden gelir.',
    ],
    sections: [
      {
        id: 'ktb-koku',
        no: '01',
        title: 'Tek Kökten 5 Kelime: ك - ت - ب (k-t-b)',
        paragraphs: [
          'Üç ünsüzü tanıdığında hiç görmediğin bir kelimenin bile anlam alanını tahmin edebilirsin:',
        ],
        examples: [
          { voweled: 'كِتَابٌ', plain: 'كتاب', translit: 'kitâb', tr: 'Kitap' },
          { voweled: 'كَاتِبٌ', plain: 'كاتب', translit: 'kâtib', tr: 'Yazar / Kâtip' },
          { voweled: 'مَكْتَبٌ', plain: 'مكتب', translit: 'mekteb', tr: 'Masa / Ofis' },
          { voweled: 'مَكْتَبَةٌ', plain: 'مكتبة', translit: 'mektebe', tr: 'Kütüphane / Kitapçı' },
          { voweled: 'مَكْتُوبٌ', plain: 'مكتوب', translit: 'mektûb', tr: 'Yazılmış / Mektup' },
        ],
      },
    ],
    quiz: [
      {
        prompt: 'مَكْتَبَةٌ (mektebe) kelimesi hangi 3 ünsüzlü kökten türemiştir?',
        options: ['س-ل-م (s-l-m)', 'ك-ت-ب (k-t-b)', 'ع-ل-م (a-l-m)'],
        correct: 1,
        explanation: 'Başındaki "م" yer bildiren ön ektir; kök ünsüzler ك-ت-ب (yazmak/kitap) şeklindedir.',
      },
    ],
  },
];

export interface HangulBlock {
  char: string;
  roman: string;
  parts: { jamo: string; role: string; sound: string }[];
  wordHint: string;
}

export const HANGUL_BLOCKS: HangulBlock[] = [
  {
    char: '한',
    roman: 'han',
    parts: [
      { jamo: 'ㅎ', role: 'İlk ünsüz', sound: 'h' },
      { jamo: 'ㅏ', role: 'Ünlü', sound: 'a' },
      { jamo: 'ㄴ', role: 'Alt ünsüz (Batchim)', sound: 'n' },
    ],
    wordHint: '한국 (Han-guk = Kore)',
  },
  {
    char: '글',
    roman: 'geul (gıl)',
    parts: [
      { jamo: 'ㄱ', role: 'İlk ünsüz', sound: 'g / k' },
      { jamo: 'ㅡ', role: 'Ünlü', sound: 'ı' },
      { jamo: 'ㄹ', role: 'Alt ünsüz (Batchim)', sound: 'l' },
    ],
    wordHint: '한글 (Han-gıl = Kore alfabesi)',
  },
  {
    char: '독',
    roman: 'dok',
    parts: [
      { jamo: 'ㄷ', role: 'İlk ünsüz', sound: 'd' },
      { jamo: 'ㅗ', role: 'Ünlü', sound: 'o' },
      { jamo: 'ㄱ', role: 'Alt ünsüz (Batchim)', sound: 'k' },
    ],
    wordHint: '독수리 (dok-su-ri = Kartal)',
  },
  {
    char: '수',
    roman: 'su',
    parts: [
      { jamo: 'ㅅ', role: 'İlk ünsüz', sound: 's' },
      { jamo: 'ㅜ', role: 'Ünlü', sound: 'u' },
    ],
    wordHint: '독수리 (dok-su-ri = Kartal)',
  },
  {
    char: '리',
    roman: 'ri',
    parts: [
      { jamo: 'ㄹ', role: 'İlk ünsüz', sound: 'r / l' },
      { jamo: 'ㅣ', role: 'Ünlü', sound: 'i' },
    ],
    wordHint: '독수리 (dok-su-ri = Kartal)',
  },
  {
    char: '산',
    roman: 'san',
    parts: [
      { jamo: 'ㅅ', role: 'İlk ünsüz', sound: 's' },
      { jamo: 'ㅏ', role: 'Ünlü', sound: 'a' },
      { jamo: 'ㄴ', role: 'Alt ünsüz (Batchim)', sound: 'n' },
    ],
    wordHint: '산 (san = Dağ)',
  },
  {
    char: '별',
    roman: 'byeol (byol)',
    parts: [
      { jamo: 'ㅂ', role: 'İlk ünsüz', sound: 'b' },
      { jamo: 'ㅕ', role: 'Ünlü', sound: 'yo (eo)' },
      { jamo: 'ㄹ', role: 'Alt ünsüz (Batchim)', sound: 'l' },
    ],
    wordHint: '별 (byol = Yıldız)',
  },
  {
    char: '안',
    roman: 'an',
    parts: [
      { jamo: 'ㅇ', role: 'Sessiz yer tutucu', sound: '(başta okunmaz)' },
      { jamo: 'ㅏ', role: 'Ünlü', sound: 'a' },
      { jamo: 'ㄴ', role: 'Alt ünsüz (Batchim)', sound: 'n' },
    ],
    wordHint: '안녕 (an-nyeong = Merhaba)',
  },
];

export interface KoreanLesson {
  slug: string;
  num: number;
  level: string;
  altitude: string;
  title: string;
  shortDesc: string;
  readMinutes: number;
  showHangulSolver?: boolean;
  summaryPoints: string[];
  sections: {
    id: string;
    no: string;
    title: string;
    paragraphs: string[];
    callout?: { title: string; body: string };
    table?: { headers: string[]; rows: string[][] };
    examples?: { ko: string; roman: string; tr: string }[];
  }[];
  quiz: {
    prompt: string;
    options: string[];
    correct: number;
    explanation: string;
  }[];
}

export const KOREAN_LESSONS: KoreanLesson[] = [
  {
    slug: 'hangul-okuma',
    num: 1,
    level: 'A1.1',
    altitude: '1.200 m · Ana Kamp',
    title: 'Hangul’u 15 Dakikada Çözmek: Hece Bloklarının Mantığı',
    shortDesc:
      'Korece bir resim yazısı değil, dünyanın en sistematik alfabesidir: ünsüz + ünlü birleşir ve kare bir hece bloğu kurar.',
    readMinutes: 6,
    showHangulSolver: true,
    summaryPoints: [
      'Hangul harfleri yan yana dizilmez; her hece 2 veya 3 harften oluşan tek bir kare bloktur.',
      'Ünlü dikey ise (ㅏ, ㅣ) ünsüzün sağına; yatay ise (ㅗ, ㅜ, ㅡ) ünsüzün altına yazılır.',
      'ㅇ harfi hecenin başında sessizdir (yer tutucu); hecenin altında (Batchim) ise "-ng" sesi verir.',
    ],
    sections: [
      {
        id: 'temel-harfler',
        no: '01',
        title: 'En Temel Ünlü ve Ünsüzler',
        paragraphs: [
          'Korecede "ㅡ" harfi Türkçedeki "ı" sesine neredeyse birebir karşılık gelir — bu Türkçeyi bilenler için dev bir avantajdır!',
        ],
        table: {
          headers: ['Harf', 'Okunuş (Türkçe)', 'Hatırlama İpucu'],
          rows: [
            ['ㅏ / ㅓ', 'a / o (açık)', 'Çizgi sağa → a, sola → açık o'],
            ['ㅗ / ㅜ', 'o / u', 'Çizgi yukarı → o, aşağı → u'],
            ['ㅡ / ㅣ', 'ı / i', 'Yatay çizgi → ı, dikey çizgi → i'],
            ['ㄱ / ㄴ / ㅁ / ㅅ', 'g-k / n / m / s', 'ㅁ ağız şeklindedir → m'],
          ],
        },
      },
      {
        id: 'ilk-korece',
        no: '02',
        title: 'Sesli İlk Kelimeler',
        paragraphs: ['Her örneğin yanındaki hoparlör düğmesine basarak Korece telaffuzu dinleyebilirsin:'],
        examples: [
          { ko: '안녕하세요', roman: 'an-nyeong-ha-se-yo', tr: 'Merhaba (saygılı)' },
          { ko: '독수리', roman: 'dok-su-ri', tr: 'Kartal' },
          { ko: '산', roman: 'san', tr: 'Dağ' },
          { ko: '물', roman: 'mul', tr: 'Su' },
        ],
      },
    ],
    quiz: [
      {
        prompt: '"한" hece bloğu hangi üç parçadan oluşur?',
        options: ['ㅎ + ㅏ + ㄴ', 'ㄱ + ㅗ + ㅁ', 'ㅅ + ㅜ + ㄹ'],
        correct: 0,
        explanation: 'ㅎ (h) + ㅏ (a) + altta ㄴ (n) birleşerek "han" (한) hecesini oluşturur.',
      },
      {
        prompt: 'ㅇ harfi bir hecenin BAŞINDA yer aldığında nasıl okunur?',
        options: ['"k" olarak', 'Sessizdir (okunmaz)', '"m" olarak'],
        correct: 1,
        explanation: 'ㅇ başta yer tutucudur ve okunmaz (örn. 아 = sadece "a"); sonda (Batchim) ise "-ng" olur.',
      },
    ],
  },
  {
    slug: 'turkce-ile-ayni-cumle',
    num: 2,
    level: 'A1.1',
    altitude: '1.200 m · Ana Kamp',
    title: 'Türkçeyle Aynı Mantık: Sondan Eklemeli Cümle (SOV)',
    shortDesc:
      'Korecede de fiil cümlenin en sonundadır ve isimlere ekler sondan eklenir: Türkçe konuşanlar için en doğal yapı!',
    readMinutes: 6,
    summaryPoints: [
      'Cümle dizilimi Türkçeyle birebir aynıdır: Özne + Nesne + Fiil (SOV).',
      'İsmin sonuna gelen görev ekleri (은/는 konu, 을/를 belirtme, 에 yönelme) Türkçedeki hal ekleri gibi çalışır.',
    ],
    sections: [
      {
        id: 'sov-paralellik',
        no: '01',
        title: 'Kelime Sırası Karşılaştırması',
        paragraphs: [
          '"Ben kahve içiyorum" cümlesini kelime kelime Koreceye koyduğunda sıralamanın hiç değişmediğini göreceksin:',
        ],
        table: {
          headers: ['Öğe', 'Türkçe', 'Korece', 'Okunuş'],
          rows: [
            ['Özne + Konu Eki', 'Ben', '저는', 'ceo-nın'],
            ['Nesne + Belirtme Eki', 'kahve(yi)', '커피를', 'ko-pi-rıl'],
            ['Fiil (En Sonda)', 'içiyorum', '마셔요', 'ma-şo-yo'],
          ],
        },
        examples: [
          { ko: '저는 커피를 마셔요.', roman: 'jeo-neun keo-pi-reul ma-syeo-yo', tr: 'Ben kahve içiyorum.' },
          { ko: '독수리가 산에 가요.', roman: 'dok-su-ri-ga san-e ga-yo', tr: 'Kartal dağa gidiyor.' },
        ],
        callout: {
          title: 'Ünlü / Ünsüz Uyumu Kuralı',
          body: 'Kelime ünsüzle bitiyorsa 은 / 을, ünlüyle bitiyorsa 는 / 를 seçilir: 산은 (dağ), 커피는 (kahve).',
        },
      },
    ],
    quiz: [
      {
        prompt: '"커피" (kahve) kelimesi ünlü ile bittiğine göre belirtme (-i) eki olarak hangisini alır?',
        options: ['을', '를', '은'],
        correct: 1,
        explanation: 'Ünlü ile biten kelimeler belirtme eki olarak "를" alır: 커피를.',
      },
    ],
  },
  {
    slug: 'saygi-duzeyleri',
    num: 3,
    level: 'A1.2',
    altitude: '1.800 m · Ana Kamp',
    title: 'Samimi ve Saygılı Ton: 반말 (Banmal) vs. 존댓말 (Jondaetmal)',
    shortDesc:
      'Korecede kiminle konuştuğuna göre fiilin sonu değişir: günlük hayatta en güvenli ve nazik biçim "-아요 / -어요"dur.',
    readMinutes: 5,
    summaryPoints: [
      'Tanımadığın kişilerle ve büyüklerle her zaman saygılı dil (존댓말) kullanılır.',
      'Günlük konuşmada en yaygın ve nazik bitiş "-아요 / -어요" (yo) biçimidir.',
      'Çok yakın arkadaşlarla "-요" atılarak samimi dile (반말) geçilir.',
    ],
    sections: [
      {
        id: 'uc-ton',
        no: '01',
        title: 'Aynı Cümlenin 3 Saygı Düzeyi',
        paragraphs: ['"Gidiyorum" (가다 - gada) fiilinin üç farklı ortamda nasıl söylendiğini karşılaştır:'],
        table: {
          headers: ['Düzey', 'Korece', 'Okunuş', 'Kime?'],
          rows: [
            ['Samimi (반말)', '가', 'ga', 'Yakın arkadaş, küçük kardeş'],
            ['Günlük Saygılı (해요체)', '가요', 'ga-yo', 'Herkesle güvenli günlük dil'],
            ['Resmî (하십시오체)', '갑니다', 'gam-ni-da', 'Sunum, haber, iş görüşmesi'],
          ],
        },
        examples: [
          { ko: '고마워 → 고마워요 → 감사합니다', roman: 'go-ma-wo → go-ma-wo-yo → gam-sa-ham-ni-da', tr: 'Sağ ol → Teşekkürler → Teşekkür ederim (resmî)' },
        ],
      },
    ],
    quiz: [
      {
        prompt: 'Yeni tanıştığın birine günlük hayatta en doğal ve saygılı "Gidiyorum" hangisidir?',
        options: ['가', '가요', '가다'],
        correct: 1,
        explanation: '"-요" ile biten "가요" (ga-yo) günlük hayatta her ortamda güvenli ve nazik biçimdir.',
      },
    ],
  },
];
