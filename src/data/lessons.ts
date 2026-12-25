export interface GrammarMarker {
  label: string;
  kind: 'akk' | 'dat' | 'gen';
  name: string;
  tip: string;
}

export interface QuizQuestion {
  prompt: string;
  options: string[];
  correct: number;
  explanation: string;
}

export interface LessonSection {
  id: string;
  no: string;
  title: string;
  paragraphs: string[];
  callout?: { title: string; body: string };
  table?: { headers: string[]; rows: string[][] };
  examples?: { de: string; tr: string; marker?: GrammarMarker }[];
}

export interface LessonItem {
  slug: string;
  level: string;
  num: number;
  title: string;
  shortDesc: string;
  readMinutes: number;
  searchKeywords: string;
  published: boolean;
  summaryPoints?: string[];
  sections?: LessonSection[];
  quiz?: QuizQuestion[];
}

export const LEVEL_ORDER = ['A1.1', 'A1.2', 'A2.1', 'A2.2', 'B1.1', 'B1.2', 'B2.1', 'B2.2'] as const;

export const LESSONS: LessonItem[] = [
  {
    slug: 'merhaba',
    level: 'A1.1',
    num: 1,
    title: 'Merhaba! İlk Selamlaşma ve Tanışma Kalıpları',
    shortDesc:
      'Gramer kurallarına dalmadan önce ilk günden kullanabileceğin temel selamlaşma, tanışma ve nezaket ifadeleri.',
    readMinutes: 5,
    searchKeywords: 'merhaba hallo selamlasma tanisma ilk kelimeler a1',
    published: true,
    summaryPoints: [
      'Günün saatine göre Guten Morgen, Guten Tag ve Guten Abend kullanılır.',
      'Samimi ortamda Hallo ve Tschüss, resmî ortamda Guten Tag ve Auf Wiedersehen tercih edilir.',
      'Kendini tanıtırken "Ich heiße …" veya "Ich bin …" kalıpları yeterlidir.',
    ],
    sections: [
      {
        id: 'selam',
        no: '01',
        title: 'Günün Saatlerine Göre Selamlaşma',
        paragraphs: [
          'Almancada konuşmaya başlarken karşındaki kişiyle olan mesafen önemlidir. Arkadaşlarınla "Hallo" diyebilirsin; resmî ortamlarda ise günün saatine uygun kalıp seçilir.',
        ],
        table: {
          headers: ['Almanca', 'Ne zaman?', 'Türkçe'],
          rows: [
            ['Guten Morgen', 'Sabah (~11:00’e kadar)', 'Günaydın'],
            ['Guten Tag', 'Gün içi', 'İyi günler'],
            ['Guten Abend', 'Akşam (~18:00 sonrası)', 'İyi akşamlar'],
            ['Gute Nacht', 'Uyumadan önce (vedalaşma)', 'İyi geceler'],
          ],
        },
      },
      {
        id: 'tanisma',
        no: '02',
        title: 'Kendini Tanıtmak ve Hal Hatır Sormak',
        paragraphs: [
          'Adını söylemenin en pratik iki yolu vardır: "Ich heiße …" (Adım …) ve "Ich bin …" (Ben …). İkisini de ilk günden rahatça kullanabilirsin.',
        ],
        examples: [
          { de: 'Hallo! Ich heiße Deniz. Wie heißt du?', tr: 'Merhaba! Benim adım Deniz. Senin adın ne?' },
          { de: 'Guten Tag, ich bin Emre. Freut mich!', tr: 'İyi günler, ben Emre. Memnun oldum!' },
          { de: 'Wie geht es dir? — Mir geht es gut, danke!', tr: 'Nasılsın? — İyiyim, teşekkürler!' },
        ],
        callout: {
          title: 'du vs. Sie Farkı',
          body: 'Arkadaşlara ve yaşıtlarına "du" (sen), tanımadığın yetişkinlere ve resmî kurumlara her zaman büyük harfle yazılan "Sie" (Siz) ile hitap edilir.',
        },
      },
    ],
    quiz: [
      {
        prompt: 'Resmî bir görüşmede akşam saat 19:30’da hangisini söylemek en doğrudur?',
        options: ['Guten Morgen', 'Guten Abend', 'Tschüss'],
        correct: 1,
        explanation: 'Akşam saatlerinde resmî ve nazik selamlaşma "Guten Abend" şeklindedir.',
      },
      {
        prompt: '"Benim adım Mert" cümlesinin doğru karşılığı hangisidir?',
        options: ['Ich heiße Mert.', 'Wie heißt Mert?', 'Gute Nacht Mert.'],
        correct: 0,
        explanation: 'Kendini tanıtırken "Ich heiße + isim" kalıbı kullanılır.',
      },
    ],
  },
  {
    slug: 'isimler-ve-artikeller',
    level: 'A1.1',
    num: 2,
    title: 'İsimler ve Artikeller: der, die, das Mantığı',
    shortDesc:
      'Almancada her ismin büyük harfle yazılması ve üç dilbilgisel cinsiyetin (eril, dişil, nötr) güvenilir tahmin ipuçları.',
    readMinutes: 7,
    searchKeywords: 'isimler artikeller der die das cinsiyet artikel a1',
    published: true,
    summaryPoints: [
      'Almancada tüm isimler cümle ortasında bile büyük harfle başlar.',
      'Üç belirli artikel vardır: der (eril), die (dişil), das (nötr); çoğulda tüm cinsiyetler "die" olur.',
      'Bazı son ekler (-ung, -heit, -keit, -schaft → die; -chen, -lein → das) artikeli kesin olarak belirler.',
    ],
    sections: [
      {
        id: 'uc-artikel',
        no: '01',
        title: 'Üç Temel Artikel ve Çoğul Kuralı',
        paragraphs: [
          'Türkçede isimlerin cinsiyeti yoktur; "masa", "lamba" ve "kitap" aynı şekilde kullanılır. Almancada ise her isim sabit bir artikelle birlikte öğrenilir.',
        ],
        table: {
          headers: ['Artikel', 'Tür', 'Örnek', 'Türkçe'],
          rows: [
            ['der', 'Eril (Maskulin)', 'der Tisch / der Kaffee', 'masa / kahve'],
            ['die', 'Dişil (Feminin)', 'die Lampe / die Stadt', 'lamba / şehir'],
            ['das', 'Nötr (Neutrum)', 'das Haus / das Buch', 'ev / kitap'],
            ['die (Pl.)', 'Çoğul (Plural)', 'die Tische / die Bücher', 'masalar / kitaplar'],
          ],
        },
      },
      {
        id: 'tahmin-ekleri',
        no: '02',
        title: 'Artikeli Ele Veren Son Ekler',
        paragraphs: [
          'Her kelimeyi sıfırdan ezberlemek zorunda değilsin. Aşağıdaki son ekler artikeli çok yüksek doğrulukla tahmin etmeni sağlar:',
        ],
        table: {
          headers: ['Son Ek', 'Artikel Kuralı', 'Örnekler'],
          rows: [
            ['-ung, -heit, -keit, -schaft', 'Her zaman die', 'die Übung, die Freiheit, die Möglichkeit'],
            ['-chen, -lein', 'Her zaman das', 'das Mädchen, das Brötchen'],
            ['-ment, -um', 'Çoğunlukla das', 'das Dokument, das Zentrum (istisna: der Konsum)'],
            ['-ling, -ismus', 'Her zaman der', 'der Frühling, der Tourismus'],
          ],
        },
        callout: {
          title: 'Altın Çalışma Alışkanlığı',
          body: 'Yeni bir isim gördüğünde yalnızca "Tisch" değil, mutlaka "der Tisch" şeklinde artikeliyle birlikte sesli tekrar et.',
        },
      },
    ],
    quiz: [
      {
        prompt: '"-ung" ekiyle biten "Wohnung" (daire) kelimesinin artikeli hangisidir?',
        options: ['der', 'die', 'das'],
        correct: 1,
        explanation: '"-ung" ile biten tüm Almanca isimler daima "die" artikeli alır.',
      },
      {
        prompt: '"-chen" küçültme ekiyle biten "Brötchen" (küçük ekmek) kelimesinin artikeli nedir?',
        options: ['der', 'die', 'das'],
        correct: 2,
        explanation: '"-chen" ve "-lein" ile biten isimler istisnasız "das" (nötr) olur.',
      },
    ],
  },
  {
    slug: 'akkusativ',
    level: 'A1.1',
    num: 3,
    title: 'Akkusativ (İsmin -i Hâli): "Kahveyi İçiyorum"',
    shortDesc:
      'Cümlede eylemden doğrudan etkilenen nesneyi göstermek: sadece eril (der → den) isimlerde değişen pratik sistem.',
    readMinutes: 6,
    searchKeywords: 'akkusativ ismin i hali den einen nesne a1',
    published: true,
    summaryPoints: [
      'Akkusativ, Türkçedeki "-i / -ı / -u / -ü" belirtme durumuna (neyi? kimi?) karşılık gelir.',
      'Sadece eril (der) artikel değişir → der olur den, ein olur einen.',
      'die, das ve çoğul die Akkusativ durumunda hiç değişmez.',
    ],
    sections: [
      {
        id: 'degisim-tablosu',
        no: '01',
        title: 'Tek Değişiklik Kuralı: Sadece Eril!',
        paragraphs: [
          'Akkusativ’i öğrenirken tabloyu karmaşık sanma. Aşağıdaki tabloda yalnızca ilk satırın değiştiğine dikkat et:',
        ],
        table: {
          headers: ['Cinsiyet', 'Nominativ (Yalın)', 'Akkusativ (-i Hâli)', 'Belirsiz (Akk.)'],
          rows: [
            ['Eril', 'der Kaffee', 'den Kaffee', 'einen Kaffee'],
            ['Dişil', 'die Karte', 'die Karte', 'eine Karte'],
            ['Nötr', 'das Buch', 'das Buch', 'ein Buch'],
            ['Çoğul', 'die Wörter', 'die Wörter', '— (keine Wörter)'],
          ],
        },
      },
      {
        id: 'ornekler',
        no: '02',
        title: 'Sık Kullanılan Akkusativ Fiilleri ve Örnekler',
        paragraphs: [
          'haben (sahip olmak), sehen (görmek), kaufen (satın almak), trinken (içmek) ve brauchen (ihtiyaç duymak) gibi fiiller doğrudan Akkusativ nesne ister.',
        ],
        examples: [
          {
            de: 'Ich sehe den neuen Film.',
            tr: 'Yeni filmi izliyorum / görüyorum.',
            marker: {
              label: 'Akk.',
              kind: 'akk',
              name: 'Akkusativ (den Film)',
              tip: '"sehen" fiili neyi/kimi sorusuna yanıt veren Akkusativ nesne ister; der Film → den Film.',
            },
          },
          {
            de: 'Ich trinke einen Kaffee.',
            tr: 'Bir kahve içiyorum.',
            marker: {
              label: 'Akk.',
              kind: 'akk',
              name: 'Belirsiz Akkusativ (einen)',
              tip: 'der Kaffee eril olduğu için belirsiz artikel "ein" → "einen" biçimine dönüşür.',
            },
          },
          {
            de: 'Wir lesen das neue Buch.',
            tr: 'Yeni kitabı okuyoruz.',
          },
        ],
      },
    ],
    quiz: [
      {
        prompt: '"Ich kaufe ___ Rucksack (der Rucksack)." Boşluğa hangisi gelmelidir?',
        options: ['ein', 'einen', 'einem'],
        correct: 1,
        explanation: '"kaufen" fiili Akkusativ alır ve "der Rucksack" eril olduğu için "einen" kullanılır.',
      },
      {
        prompt: '"Sie liest ___ Zeitung (die Zeitung)." Doğru seçenek hangisidir?',
        options: ['den', 'der', 'die'],
        correct: 2,
        explanation: 'Dişil (die) isimler Akkusativ durumunda değişmeden "die" olarak kalır.',
      },
    ],
  },
  {
    slug: 'dativ',
    level: 'A1.2',
    num: 1,
    title: 'Dativ (İsmin -e Hâli): "Arkadaşıma Yardım Ediyorum"',
    shortDesc:
      'Yönelme ve bulunma hâlinin temel yapısı: dem / der / dem / den + -n dönüşümleri ve en sık Dativ fiilleri.',
    readMinutes: 7,
    searchKeywords: 'dativ ismin e hali dem der helfen danken a1.2',
    published: true,
    summaryPoints: [
      'Dativ genelde "kime?" (Wem?) sorusuna yanıt verir ve Türkçedeki "-e / -a" ekine yaklaşır.',
      'Eril ve nötr → dem, dişil → der, çoğul → den (+ isim sonuna -n).',
      'helfen (yardım etmek), danken (teşekkür etmek) ve gehören (ait olmak) her zaman Dativ ister.',
    ],
    sections: [
      {
        id: 'dativ-tablo',
        no: '01',
        title: 'Dativ Artikel Dönüşüm Tablosu',
        paragraphs: [
          'Dativ’de dört satırın tamamı kendine özgü biçim alır. Kodlama olarak "m-r-m-n" (dem, der, dem, den) kalıbı çok hızlı ezberlenir.',
        ],
        table: {
          headers: ['Cinsiyet', 'Nominativ', 'Dativ (Belirli)', 'Dativ (Belirsiz)'],
          rows: [
            ['Eril', 'der Freund', 'dem Freund', 'einem Freund'],
            ['Dişil', 'die Freundin', 'der Freundin', 'einer Freundin'],
            ['Nötr', 'das Kind', 'dem Kind', 'einem Kind'],
            ['Çoğul', 'die Kinder', 'den Kindern', '— (meinen Kindern)'],
          ],
        },
      },
      {
        id: 'dativ-ornekler',
        no: '02',
        title: 'Günlük Konuşmada Dativ Örnekleri',
        paragraphs: [
          'Çoğul isim Dativ olduğunda eğer kelimenin sonu zaten -n veya -s ile bitmiyorsa sonuna bir "-n" eklenir (die Freunde → den Freunden).',
        ],
        examples: [
          {
            de: 'Ich helfe dem Nachbarn.',
            tr: 'Komşuya yardım ediyorum.',
            marker: {
              label: 'Dat.',
              kind: 'dat',
              name: 'Dativ + N-Deklination',
              tip: '"helfen" Dativ alır; "der Nachbar" özel N-çekimli eril isim olduğu için Dativ’de "-n" eklenir: dem Nachbarn.',
            },
          },
          {
            de: 'Das Buch gehört meiner Schwester.',
            tr: 'Kitap kız kardeşime ait.',
            marker: {
              label: 'Dat.',
              kind: 'dat',
              name: 'Dişil Dativ (meiner)',
              tip: 'Dişil isimlerde "meine" Dativ hâlinde "meiner" olur.',
            },
          },
        ],
      },
    ],
    quiz: [
      {
        prompt: '"Ich danke ___ Lehrerin (die Lehrerin)." Boşluğa hangisi gelir?',
        options: ['die', 'der', 'dem'],
        correct: 1,
        explanation: '"danken" Dativ alır; dişil (die) artikel Dativ’de "der" olur.',
      },
    ],
  },
  {
    slug: 'perfekt',
    level: 'A1.2',
    num: 2,
    title: 'Geçmiş Zaman (Perfekt): haben ve sein Seçimi',
    shortDesc:
      'Günlük konuşmada geçmişi anlatmanın ana yolu: yardımcı fiil + cümle sonunda Partizip II köprüsü.',
    readMinutes: 8,
    searchKeywords: 'perfekt gecmis zaman haben sein partizip a1.2 a2',
    published: true,
    summaryPoints: [
      'Konuşma Almancasında geçmiş olayların büyük çoğunluğu Perfekt ile anlatılır.',
      'Yapı: 2. sırada çekimli haben/sein + cümlenin en sonunda Partizip II.',
      'Yer değiştirme (gehen, fliegen, fahren) ve durum değişimi (aufwachen, einschlafen) fiilleri "sein" alır.',
    ],
    sections: [
      {
        id: 'kopru',
        no: '01',
        title: 'Cümle Köprüsü (Satzklammer)',
        paragraphs: [
          'Perfekt kurarken iki parçayı cümlenin başına ve sonuna yerleştirirsin: 2. sırada yardımcı fiil (haben/sein), en sonda ise Partizip II bulunur.',
        ],
        examples: [
          { de: 'Ich habe heute zwanzig neue Wörter gelernt.', tr: 'Bugün yirmi yeni kelime öğrendim.' },
          { de: 'Wir sind gestern nach Berlin gefahren.', tr: 'Dün Berlin’e gittik (araçla).' },
        ],
        callout: {
          title: 'Ne Zaman "sein"?',
          body: 'Bir noktadan başka bir noktaya hareket (kommen, gehen, reisen, fahren) veya bir hâlden başka bir hâle geçiş (einschlafen, aufwachen) varsa "sein" kullanılır.',
        },
      },
    ],
    quiz: [
      {
        prompt: '"Wir ___ nach München gefahren." Doğru yardımcı fiil hangisidir?',
        options: ['haben', 'sind', 'werden'],
        correct: 1,
        explanation: '"fahren" bir yer değiştirme fiili olduğu için Perfekt’te "sein" (wir sind) ile kurulur.',
      },
    ],
  },
  {
    slug: 'konjunktiv-ii',
    level: 'A2.2',
    num: 1,
    title: 'Konjunktiv II: Dilekler, Hayaller ve Kibar Ricalar',
    shortDesc:
      'Türkçedeki "-se / -erdi" anlamının Almanca karşılığı: würde + mastar, hätte, wäre ve modal biçimler.',
    readMinutes: 7,
    searchKeywords: 'konjunktiv ii dilek hayal kibarlik wurde hatte ware a2 b1',
    published: true,
    summaryPoints: [
      'Gerçek olmayan koşulları, hayalleri ve kibar istekleri anlatmak için Konjunktiv II kullanılır.',
      'Günlük dilde çoğu fiilde "würde + mastar" kullanılır; ancak haben (hätte), sein (wäre) ve modal fiiller (könnte, möchte) kendi kısa biçimleriyle kullanılır.',
    ],
    sections: [
      {
        id: 'temel-bicimler',
        no: '01',
        title: 'En Sık Kullanılan 4 Konjunktiv II Yapısı',
        paragraphs: [
          'Bir kafede nazikçe sipariş verirken veya "Zamanım olsaydı seyahat ederdim" derken hep aynı mekanizma devrededir.',
        ],
        table: {
          headers: ['Fiil', 'Konjunktiv II (ich)', 'Örnek'],
          rows: [
            ['haben', 'hätte', 'Wenn ich mehr Zeit hätte, würde ich mehr lesen.'],
            ['sein', 'wäre', 'Ich wäre jetzt gern am Meer.'],
            ['können', 'könnte', 'Könnten Sie mir bitte helfen?'],
            ['diğer fiiller', 'würde + Infinitiv', 'Ich würde gern fließend Deutsch sprechen.'],
          ],
        },
      },
    ],
    quiz: [
      {
        prompt: '"Keşke daha çok vaktim olsaydı" anlamı için hangisi doğrudur?',
        options: ['Wenn ich mehr Zeit habe', 'Wenn ich mehr Zeit hätte', 'Wenn ich mehr Zeit bin'],
        correct: 1,
        explanation: 'Gerçek dışı dilek ve koşulda "haben" fiilinin Konjunktiv II biçimi "hätte" kullanılır.',
      },
    ],
  },
  {
    slug: 'weil-dass-ob',
    level: 'A2.1',
    num: 1,
    title: 'Yan Cümleler: weil, dass, ob (Fiil Sona Gider)',
    shortDesc: 'Bağlaçlı yan cümlelerde çekimli fiilin cümle sonuna taşınma kuralı ve günlük kalıplar.',
    readMinutes: 6,
    searchKeywords: 'yan cumle weil dass ob baglaclar a2.1',
    published: false,
  },
  {
    slug: 'sifat-cekimi',
    level: 'A2.1',
    num: 2,
    title: 'Sıfat Çekimi: Belirli, Belirsiz ve Artikelsiz Sistem',
    shortDesc: 'Artikel sinyal veriyorsa -e/-en, vermiyorsa sinyali sıfatın taşıdığı tek mantıklı tablo.',
    readMinutes: 8,
    searchKeywords: 'sifat cekimi adjektivdeklination der gute mann a2.1',
    published: false,
  },
  {
    slug: 'passiv',
    level: 'B1.1',
    num: 1,
    title: 'Edilgen Çatı (Passiv): werden + Partizip II',
    shortDesc: 'İşi yapanın değil eylemin öne çıktığı yapılarda şimdiki, geçmiş ve modal edilgen kullanımı.',
    readMinutes: 8,
    searchKeywords: 'passiv edilgen cati werden b1.1',
    published: false,
  },
  {
    slug: 'ilgi-cumleleri',
    level: 'B1.1',
    num: 2,
    title: 'İlgi Cümleleri (Relativsätze): der, die, das, dessen',
    shortDesc: 'İsimleri arka taraftan niteleyen yan cümlelerin dört hâlde ve edatlarla kurulumu.',
    readMinutes: 9,
    searchKeywords: 'ilgi cumleleri relativsatz dessen deren b1.1',
    published: false,
  },
  {
    slug: 'partikuller',
    level: 'B1.2',
    num: 1,
    title: 'Modal Partiküller: doch, mal, ja, eben, halt',
    shortDesc: 'Cümleye duygu, yumuşaklık veya vurgu katan doğal konuşma parçacıkları.',
    readMinutes: 6,
    searchKeywords: 'partikuller doch mal ja eben halt b1.2',
    published: false,
  },
  {
    slug: 'konjunktiv-i',
    level: 'B2.1',
    num: 1,
    title: 'Konjunktiv I ve Basın / Haber Dili',
    shortDesc: 'Alıntı ve dolaylı aktarım cümlelerinde tarafsız anlatım kipi.',
    readMinutes: 8,
    searchKeywords: 'konjunktiv i dolayli anlatim haber dili b2.1',
    published: false,
  },
  {
    slug: 'isim-uslubu',
    level: 'B2.2',
    num: 1,
    title: 'İsim Üslubu (Nominalstil) ve Akademik Bağlaçlar',
    shortDesc: 'Yan cümleleri yoğun ve resmî isim öbeklerine dönüştürme teknikleri.',
    readMinutes: 9,
    searchKeywords: 'nominalstil isim uslubu resmi dil b2.2',
    published: false,
  },
];

export interface StudyPhase {
  id: string;
  title: string;
  range: string;
  summary: string;
  days: { day: number; title: string; task: string; lessonSlug?: string }[];
}

export const SUMMIT_PHASES: StudyPhase[] = [
  {
    id: 'temel-tekrar',
    title: '1. Aşama · A1–A2 Temel Tekrar',
    range: 'Gün 1–15',
    summary: 'Artikeller, dört hâl, temel fiil çekimleri ve Perfekt köprüsü ile sağlam bir taban oluştur.',
    days: [
      { day: 1, title: 'Selamlaşma ve Temel Cümle Düzeni', task: 'İlk kalıpları sesli tekrar et ve 10 yeni kelime ekle.', lessonSlug: 'merhaba' },
      { day: 2, title: 'Artikeller ve Son Ek Kuralları', task: 'der/die/das son ek tablosunu ezberden yaz ve mini testi çöz.', lessonSlug: 'isimler-ve-artikeller' },
      { day: 3, title: 'Akkusativ (-i Hâli) Pekiştirme', task: 'Eril isimlerle 10 özgün Akkusativ cümlesi kur.', lessonSlug: 'akkusativ' },
      { day: 4, title: 'Dativ (-e Hâli) ve m-r-m-n Kuralı', task: 'helfen, danken ve gehören ile kendi hayatından cümleler yaz.', lessonSlug: 'dativ' },
      { day: 5, title: 'Perfekt: haben & sein Ayrımı', task: 'Dün yaptığın 8 eylemi Perfekt ile anlat.', lessonSlug: 'perfekt' },
    ],
  },
  {
    id: 'a2-b1',
    title: '2. Aşama · A2.2 → B1.1 Geçişi',
    range: 'Gün 16–50',
    summary: 'Yan cümleler, sıfat çekimi, edilgen çatı ve Konjunktiv II ile akıcı anlatıma geç.',
    days: [
      { day: 16, title: 'Konjunktiv II: Dilek ve Kibarlık', task: 'hätte, wäre ve würde + mastar ile 6 senaryo yaz.', lessonSlug: 'konjunktiv-ii' },
      { day: 24, title: 'Yan Cümlelerde Fiil Konumu', task: 'weil, dass ve ob bağlaçlarıyla bileşik cümle kurma pratiği.' },
      { day: 35, title: 'Edilgen Çatı (Passiv) Kurulumu', task: 'Günlük haber başlıklarını aktiften pasife çevir.' },
      { day: 50, title: 'B1 Kontrol Noktası Denemesi', task: 'Okuma ve yazma bölümlerini süre tutarak çöz, eksiklerini not al.' },
    ],
  },
  {
    id: 'b1-b2',
    title: '3. Aşama · B1.2 → B2.2 Derinleşme',
    range: 'Gün 51–95',
    summary: 'Modal partiküller, Konjunktiv I, isim üslubu ve uzun sıfat gruplarıyla B2 metinlerini rahatça çöz.',
    days: [
      { day: 55, title: 'Modal Partiküllerle Doğal Tonlama', task: 'doch, mal, ja ve halt ile konuşma tonunu zenginleştir.' },
      { day: 72, title: 'Konjunktiv I ile Haber Özeti', task: 'Almanca bir haberi üç cümlelik dolaylı aktarımla özetle.' },
      { day: 90, title: 'Nominalstil Dönüşüm Pratiği', task: 'Yan cümleleri resmî isim öbeklerine çevir.' },
    ],
  },
  {
    id: 'sinav-hazirlik',
    title: '4. Aşama · B2 Sınav Provası',
    range: 'Gün 96–120',
    summary: 'Zamanlı okuma, tartışma kalıpları, yapılandırılmış sunum ve tam deneme sınavlarıyla sınava hazırlan.',
    days: [
      { day: 100, title: '1. Tam B2 Deneme Sınavı', task: 'Okuma + yazma + dinleme bölümlerini gerçek sınav süresinde tamamla.' },
      { day: 112, title: 'Zayıf Konu Kapatma Günü', task: 'Denemede hata yapılan gramer kurallarının özetlerini tekrar et.' },
      { day: 120, title: 'Son Tekrar ve Dinlenme Günü', task: 'Kısa bir kelime turu yap ve sınava zihnin dinlenmiş şekilde gir.' },
    ],
  },
];
