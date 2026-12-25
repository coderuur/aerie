import type { LessonItem } from './lessons';

export const GERMAN_A2_LESSONS: LessonItem[] = [
  {
    slug: 'edatlar-akk-dat',
    level: 'A2.1',
    num: 1,
    title: 'Akkusativ, Dativ ve Çift Yönlü Edatlar (Wechselpräpositionen)',
    shortDesc:
      'durch/für/ohne her zaman Akkusativ, mit/nach/bei/seit/von/zu her zaman Dativ; an/auf/in/über/unter ise "Wohin? vs. Wo?" sorusuna bakar.',
    readMinutes: 8,
    searchKeywords: 'edatlar prapositionen wechselprapositionen wohin wo mit fur in auf a2.1',
    published: true,
    summaryPoints: [
      'Sabit Akkusativ edatları: durch, für, gegen, ohne, um.',
      'Sabit Dativ edatları: aus, außer, bei, mit, nach, seit, von, zu.',
      '9 çift yönlü edat (in, an, auf, über, unter, vor, hinter, neben, zwischen): Yönelme (Wohin?) → Akkusativ, Konum (Wo?) → Dativ.',
    ],
    sections: [
      {
        id: 'uc-grup',
        no: '01',
        title: 'Üç Edat Grubu Tek Tabloda',
        paragraphs: [
          'Bir edattan sonra hangi hâlin geleceğini bilmek Almancada en yüksek getirisi olan kurallardan biridir:',
        ],
        table: {
          headers: ['Grup', 'Edatlar', 'Örnek'],
          rows: [
            ['Her zaman Akkusativ', 'durch, für, gegen, ohne, um', 'Das Geschenk ist für meinen Bruder.'],
            ['Her zaman Dativ', 'aus, bei, mit, nach, seit, von, zu', 'Ich fahre mit dem Bus zur Arbeit.'],
            ['Çift Yönlü (Wohin → Akk.)', 'in, an, auf, neben, vor, hinter…', 'Ich lege das Buch auf den Tisch.'],
            ['Çift Yönlü (Wo → Dat.)', 'in, an, auf, neben, vor, hinter…', 'Das Buch liegt auf dem Tisch.'],
          ],
        },
        examples: [
          {
            de: 'Ich gehe in den Park.',
            tr: 'Parka gidiyorum. (Wohin? Nereye? → Akkusativ)',
            marker: {
              label: 'Akk.',
              kind: 'akk',
              name: 'Wohin? → Akkusativ',
              tip: 'Yönelme hareketi olduğu için "in + der Park" → "in den Park" olur.',
            },
          },
          {
            de: 'Ich bin im (= in dem) Park.',
            tr: 'Parktayım. (Wo? Nerede? → Dativ)',
            marker: {
              label: 'Dat.',
              kind: 'dat',
              name: 'Wo? → Dativ',
              tip: 'Sabit konum belirtildiği için "in + dem Park" → "im Park" olur.',
            },
          },
        ],
      },
    ],
    quiz: [
      {
        prompt: '"Die Lampe hängt über ___ Tisch (der Tisch)." (Sabit konum: Nerede?) Doğru seçim hangisidir?',
        options: ['den', 'dem', 'der'],
        correct: 1,
        explanation: 'Lamba sabit bir konumda asılı olduğu için (Wo?) Dativ gerekir: über dem Tisch.',
      },
    ],
  },
  {
    slug: 'prateritum',
    level: 'A2.1',
    num: 2,
    title: 'Präteritum: war, hatte, Modal Fiiller ve Yazı Dili Geçmişi',
    shortDesc:
      'Hikâyelerde ve haberlerde kullanılan tek kelimelik geçmiş zaman — konuşmada ise sein, haben ve modal fiillerde standarttır.',
    readMinutes: 6,
    searchKeywords: 'prateritum gecmis zaman war hatte konnte musste a2.1',
    published: true,
    summaryPoints: [
      'Günlük konuşmada Perfekt baskındır; ancak sein (war), haben (hatte) ve modal fiillerde (konnte, musste, wollte) neredeyse her zaman Präteritum kullanılır.',
      'Präteritum’da 1. tekil (ich) ve 3. tekil (er/sie/es) çekimleri her zaman aynıdır.',
      'Düzenli fiillerde köke "-te" eklenir: machen → machte, lernen → lernte.',
    ],
    sections: [
      {
        id: 'prateritum-tablo',
        no: '01',
        title: 'Konuşmada En Sık Kullanılan Präteritum Fiilleri',
        paragraphs: [
          'Aşağıdaki dört fiil grubunu Präteritum olarak bilmek günlük konuşmanı anında doğal hâle getirir:',
        ],
        table: {
          headers: ['Özne', 'sein', 'haben', 'können', 'müssen'],
          rows: [
            ['ich / er / sie / es', 'war', 'hatte', 'konnte', 'musste'],
            ['du', 'warst', 'hattest', 'konntest', 'musstest'],
            ['wir / sie / Sie', 'waren', 'hatten', 'konnten', 'mussten'],
            ['ihr', 'wart', 'hattet', 'konntet', 'musstet'],
          ],
        },
        examples: [
          { de: 'Gestern war ich sehr müde.', tr: 'Dün çok yorgundum.' },
          { de: 'Wir hatten leider keine Zeit.', tr: 'Maalesef vaktimiz yoktu.' },
          { de: 'Ich konnte das Fenster nicht öffnen.', tr: 'Pencereyi açamadım.' },
        ],
      },
    ],
    quiz: [
      {
        prompt: '"Dün uzun süre çalışmak zorunda kaldım" cümlesinin en doğal konuşma karşılığı hangisidir?',
        options: ['Gestern musste ich lange arbeiten.', 'Gestern muss ich lange arbeiten.', 'Gestern war ich lange arbeiten.'],
        correct: 0,
        explanation: 'Modal fiillerin geçmişi konuşmada Präteritum (musste) ile kurulur.',
      },
    ],
  },
  {
    slug: 'weil-dass-ob',
    level: 'A2.1',
    num: 3,
    title: 'Yan Cümleler: weil, dass, ob, wenn (Fiil Sona Gider)',
    shortDesc:
      'Bağlaçlı yan cümlelerde çekimli fiilin cümle sonuna taşınma kuralı ve ana cümleyle virgül ilişkisi.',
    readMinutes: 7,
    searchKeywords: 'yan cumle nebensatz weil dass ob wenn baglaclar a2.1',
    published: true,
    summaryPoints: [
      'weil (çünkü), dass (-diğini), ob (-ip -mediğini), wenn (eğer/-dığında) bağlaçları yan cümle (Nebensatz) başlatır.',
      'Yan cümlede çekimli fiil her zaman en sona gider; ayrılabilen fiil ise sonda tekrar birleşir.',
      'Yan cümle başa gelirse virgülden hemen sonra ana cümlenin çekimli fiili gelir (Fiil + Virgül + Fiil).',
    ],
    sections: [
      {
        id: 'nebensatz-kurali',
        no: '01',
        title: 'Dört Temel Yan Cümle Bağlacı',
        paragraphs: [
          'Almancada yan cümlelerin neredeyse tamamı tek bir söz dizimi kuralına uyar: virgül + bağlaç + özne + … + çekimli fiil.',
        ],
        table: {
          headers: ['Bağlaç', 'Anlam', 'Örnek'],
          rows: [
            ['weil', 'çünkü / -dığı için', 'Ich bleibe zu Hause, weil es regnet.'],
            ['dass', '-diğini / ki', 'Ich weiß, dass du gut Deutsch lernst.'],
            ['ob', '-ip -mediğini', 'Er fragt, ob wir morgen Zeit haben.'],
            ['wenn', 'eğer / ne zaman ki', 'Wenn ich Zeit habe, lese ich ein Buch.'],
          ],
        },
        examples: [
          { de: 'Weil der Zug Verspätung hat, komme ich später.', tr: 'Tren geciktiği için daha geç geliyorum. (Fiil, Fiil!)' },
          { de: 'Ich glaube, dass er um sieben Uhr aufsteht.', tr: 'Onun saat yedide kalktığını sanıyorum. (aufsteht sonda birleşti!)' },
        ],
        callout: {
          title: 'denn vs. weil Farkı',
          body: '"denn" (çünkü) ana cümle bağlacıdır (Pozisyon 0) ve fiilin yerini değiştirmez: "Ich bleibe zu Hause, denn es regnet."',
        },
      },
    ],
    quiz: [
      {
        prompt: '"Ich lerne Deutsch, weil ich in Berlin ___ ___." (çalışmak istiyorum) Doğru bitiş hangisidir?',
        options: ['will arbeiten', 'arbeiten will', 'arbeite will'],
        correct: 1,
        explanation: 'Yan cümlede çekimli fiil (will) daima en sonda yer alır: arbeiten will.',
      },
    ],
  },
  {
    slug: 'donuslu-fiiller',
    level: 'A2.1',
    num: 4,
    title: 'Dönüşlü Fiiller (Reflexive Verben): sich freuen, sich waschen',
    shortDesc:
      'Eylemin özneye geri döndüğü fiiller: sadece "ich" ve "du" zamirlerinde Akkusativ/Dativ farkı (mich/mir, dich/dir).',
    readMinutes: 6,
    searchKeywords: 'donuslu fiiller reflexive verben sich freuen erinnern waschen a2.1',
    published: true,
    summaryPoints: [
      'Çoğu dönüşlü fiil Akkusativ dönüşlü zamir alır: mich, dich, sich, uns, euch, sich.',
      'Cümlede ikinci bir Akkusativ nesne (örn. ellerimi, dişlerimi) varsa dönüşlü zamir Dativ olur (mir, dir).',
      'er/sie/es, wir, ihr ve sie/Sie için Akkusativ ve Dativ dönüşlü zamirler birebir aynıdır!',
    ],
    sections: [
      {
        id: 'refleksif-tablo',
        no: '01',
        title: 'Akkusativ vs. Dativ Dönüşlü Zamir',
        paragraphs: [
          'Kendini yıkıyorsan "Ich wasche mich" (Akkusativ); ama "ellerimi yıkıyorum" dersen eller Akkusativ nesne olduğu için "ich" dönüşlü zamiri Dativ’e geçer: "Ich wasche mir die Hände."',
        ],
        table: {
          headers: ['Özne', 'Akkusativ', 'Dativ (2. nesne varsa)'],
          rows: [
            ['ich', 'mich', 'mir'],
            ['du', 'dich', 'dir'],
            ['er / sie / es', 'sich', 'sich'],
            ['wir', 'uns', 'uns'],
            ['ihr', 'euch', 'euch'],
            ['sie / Sie', 'sich', 'sich'],
          ],
        },
        examples: [
          { de: 'Ich freue mich auf das Wochenende.', tr: 'Hafta sonunu dört gözle bekliyorum.' },
          { de: 'Ich putze mir jeden Morgen die Zähne.', tr: 'Her sabah dişlerimi fırçalıyorum.' },
          { de: 'Wir treffen uns um sechs Uhr.', tr: 'Saat altıda buluşuyoruz.' },
        ],
      },
    ],
    quiz: [
      {
        prompt: '"Ich wasche ___ das Gesicht." (Yüzümü yıkıyorum — das Gesicht = Akk. nesne) Boşluğa hangisi gelir?',
        options: ['mich', 'mir', 'sich'],
        correct: 1,
        explanation: '"das Gesicht" zaten Akkusativ nesne olduğu için dönüşlü zamir Dativ (mir) olur.',
      },
    ],
  },
  {
    slug: 'sifat-cekimi',
    level: 'A2.2',
    num: 1,
    title: 'Sıfat Çekimi (Adjektivdeklination): Tek Mantıklı Tablo',
    shortDesc:
      '48 hücre ezberlemek yerine tek ilke: Cinsiyet ve hâl sinyalini artikel veriyorsa sıfat sadece -e/-en alır; vermiyorsa sinyali sıfat taşır.',
    readMinutes: 8,
    searchKeywords: 'sifat cekimi adjektivdeklination der gute mann ein guter mann a2.2',
    published: true,
    summaryPoints: [
      'Belirli artikelden (der, die, das, dieser) sonra sıfat yalnızca "-e" veya "-en" alır.',
      'Dativ ve Genitiv’in tüm cinsiyetlerinde ve tüm çoğullarda belirli/belirsiz artikelden sonra ek daima "-en"dir.',
      'Artikel yoksa (kaltes Wasser, guter Kaffee) artikelin son harfi doğrudan sıfata yapışır.',
    ],
    sections: [
      {
        id: 'sinyal-mantigi',
        no: '01',
        title: 'Sinyal İlkesi: Zayıf, Karışık ve Güçlü Çekim',
        paragraphs: [
          'Almancada isim öbeğinde cinsiyet ve hâl bilgisinin (r, e, s, n, m) bir kez açıkça görünmesi yeterlidir:',
        ],
        table: {
          headers: ['Durum', 'Eril', 'Dişil', 'Nötr'],
          rows: [
            ['Belirli (Nom.)', 'der gute Kaffee', 'die gute Idee', 'das gute Buch'],
            ['Belirli (Akk.)', 'den guten Kaffee', 'die gute Idee', 'das gute Buch'],
            ['Belirsiz (Nom.)', 'ein guter Kaffee', 'eine gute Idee', 'ein gutes Buch'],
            ['Belirsiz (Akk.)', 'einen guten Kaffee', 'eine gute Idee', 'ein gutes Buch'],
            ['Artikelsiz (Nom.)', 'guter Kaffee', 'gute Idee', 'gutes Buch'],
            ['Tüm Dativler (Belirli/Belirsiz)', 'dem/einem guten …', 'der/einer guten …', 'dem/einem guten …'],
          ],
        },
        examples: [
          { de: 'Ich trinke gern heißen Tee.', tr: 'Sıcak çay içmeyi severim. (artikelsiz Akk. eril → -en)' },
          { de: 'Sie wohnt in einer kleinen Stadt.', tr: 'Küçük bir şehirde yaşıyor. (Dativ → -en)' },
        ],
      },
    ],
    quiz: [
      {
        prompt: '"Das ist ein ___ Film (der Film, Nominativ)." Boşluğa hangisi gelmelidir?',
        options: ['gut', 'guter', 'guten'],
        correct: 1,
        explanation: '"ein" eril cinsiyet sinyalini (-r) göstermediği için sinyali sıfat taşır: ein guter Film.',
      },
    ],
  },
  {
    slug: 'karsilastirma-komparativ',
    level: 'A2.2',
    num: 2,
    title: 'Karşılaştırma ve Üstünlük: Komparativ & Superlativ',
    shortDesc:
      'Türkçedeki "daha" ve "en": -er + als, so … wie, am …-sten ve sık düzensiz sıfatlar (gut → besser → am besten).',
    readMinutes: 6,
    searchKeywords: 'karsilastirma komparativ superlativ als wie besser hoher mehr a2.2',
    published: true,
    summaryPoints: [
      'Eşitlikte "so + sıfat + wie" (… kadar), farklılıkta "Komparativ (-er) + als" (…-den daha) kullanılır.',
      'Tek heceli a/o/u içeren sıfatların çoğu Umlaut alır: alt → älter, groß → größer, jung → jünger.',
      'Üç temel düzensiz sıra: gut – besser – am besten; viel – mehr – am meisten; gern – lieber – am liebsten.',
    ],
    sections: [
      {
        id: 'derecelendirme',
        no: '01',
        title: 'Düzenli ve Düzensiz Derecelendirme Tablosu',
        paragraphs: [
          'Superlativ yüklem olarak "am + sıfat + -sten" şeklinde, isimden önce ise artikel + sıfat çekimiyle ("der schnellste Zug") kullanılır:',
        ],
        table: {
          headers: ['Positiv', 'Komparativ', 'Superlativ', 'Türkçe'],
          rows: [
            ['schnell', 'schneller', 'am schnellsten', 'hızlı'],
            ['alt', 'älter', 'am ältesten', 'eski / yaşlı'],
            ['hoch', 'höher', 'am höchsten', 'yüksek'],
            ['gut', 'besser', 'am besten', 'iyi'],
            ['viel', 'mehr', 'am meisten', 'çok'],
            ['gern', 'lieber', 'am liebsten', 'severek'],
          ],
        },
        examples: [
          { de: 'Der Zug ist schneller als der Bus.', tr: 'Tren otobüsten daha hızlıdır.' },
          { de: 'Heute ist es genauso warm wie gestern.', tr: 'Bugün hava tıpkı dün kadar sıcak.' },
          { de: 'Ich trinke am liebsten Filterkaffee.', tr: 'En çok filtre kahve içmeyi severim.' },
        ],
      },
    ],
    quiz: [
      {
        prompt: '"Berlin ist größer ___ München." Boşluğa hangi karşılaştırma sözcüğü gelir?',
        options: ['wie', 'als', 'so'],
        correct: 1,
        explanation: 'Komparativ (-er) sonrasında her zaman "als" kullanılır; "wie" sadece eşitlikte (so … wie) gelir.',
      },
    ],
  },
  {
    slug: 'konjunktiv-ii',
    level: 'A2.2',
    num: 3,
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
        examples: [
          { de: 'Hätten Sie kurz Zeit für eine Frage?', tr: 'Bir soru için kısa vaktiniz var mıydı?' },
          { de: 'An deiner Stelle würde ich früher buchen.', tr: 'Senin yerinde olsaydım daha erken rezervasyon yapardım.' },
        ],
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
    slug: 'zaman-baglaclari',
    level: 'A2.2',
    num: 4,
    title: 'Zaman Bağlaçları: als, wenn, bevor, nachdem, während, seitdem',
    shortDesc:
      'Geçmişte tek kez olan olaylarda "als", tekrarlanan veya şimdiki/gelecek olaylarda "wenn" seçimi ve olay sırası.',
    readMinutes: 7,
    searchKeywords: 'zaman baglaclari temporale nebensatze als wenn bevor nachdem wahrend seitdem a2.2',
    published: true,
    summaryPoints: [
      'als: Geçmişte SADECE BİR KEZ gerçekleşmiş olay veya dönem için kullanılır (Als ich Kind war…).',
      'wenn: Şimdiki/gelecek zaman için veya geçmişte BİRDEN ÇOK KEZ tekrarlanan olaylarda (immer wenn) kullanılır.',
      'nachdem: Öncelik bildirir; ana cümle şimdiki zamansa yan cümle Perfekt, ana cümle geçmişse yan cümle Plusquamperfekt olur.',
    ],
    sections: [
      {
        id: 'als-vs-wenn',
        no: '01',
        title: 'Zaman Bağlaçları Karşılaştırması',
        paragraphs: [
          'Bu bağlaçların hepsi yan cümle kurar, yani çekimli fiil cümle sonuna gider:',
        ],
        table: {
          headers: ['Bağlaç', 'Anlam / Kullanım', 'Örnek'],
          rows: [
            ['als', 'Geçmişte tek seferlik "-dığında"', 'Als ich 18 war, zog ich nach Köln.'],
            ['wenn', 'Şimdi/gelecek veya tekrarlanan', 'Immer wenn es regnet, lese ich.'],
            ['bevor', '-meden önce', 'Bevor ich schlafe, lerne ich zehn Wörter.'],
            ['nachdem', '-dikten sonra', 'Nachdem ich gegessen habe, gehe ich spazieren.'],
            ['während', '-iken (eş zamanlı)', 'Während er kocht, hört er Musik.'],
          ],
        },
        examples: [
          { de: 'Als ich gestern ankam, regnete es stark.', tr: 'Dün vardığımda şiddetli yağmur yağıyordu. (tek seferlik geçmiş)' },
          { de: 'Seitdem ich in Wien wohne, fahre ich viel Rad.', tr: 'Viyana’da yaşadığımdan beri çok bisiklet sürüyorum.' },
        ],
      },
    ],
    quiz: [
      {
        prompt: '"___ ich ein Kind war, wohnten wir am Meer." (Çocukluk tek bir dönem) Hangisi doğrudur?',
        options: ['Wenn', 'Als', 'Bevor'],
        correct: 1,
        explanation: 'Geçmişteki tekil bir dönem veya tek seferlik olayda "als" kullanılır.',
      },
    ],
  },
];
