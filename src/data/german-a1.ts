import type { LessonItem } from './lessons';

export const GERMAN_A1_LESSONS: LessonItem[] = [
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
    slug: 'kisi-zamirleri-ve-fiil-cekimi',
    level: 'A1.1',
    num: 3,
    title: 'Kişi Zamirleri, sein, haben ve Şimdiki Zaman Fiil Çekimi',
    shortDesc:
      'Özne zamirleri (ich, du, er/sie/es…) ve Almanca fiillerin %85’ini kapsayan düzenli şimdiki zaman çekim kuralı.',
    readMinutes: 7,
    searchKeywords: 'kisi zamirleri fiil cekimi sein haben prasens duzenli fiiller a1',
    published: true,
    summaryPoints: [
      'Düzenli fiillerde mastar eki "-en" atılır ve özneye göre -e, -st, -t, -en, -t, -en eklenir.',
      'sein (olmak) ve haben (sahip olmak) en sık kullanılan iki düzensiz fiildir; ilk günden ezberlenmelidir.',
      'Almancada şimdiki zaman (Präsens) hem "yapıyorum" hem "yaparım" anlamını tek başına karşılar.',
    ],
    sections: [
      {
        id: 'duzenli-cekim',
        no: '01',
        title: 'Düzenli Fiil Çekimi: lernen (öğrenmek) + sein & haben',
        paragraphs: [
          'Kökü bulmak için fiilin sonundaki "-en" ekini çıkar (lernen → lern-) ve aşağıdaki kişi eklerini ekle. Yan sütunlarda ise iki temel düzensiz fiili karşılaştır:',
        ],
        table: {
          headers: ['Zamir', 'Ek', 'lernen', 'sein (olmak)', 'haben (sahip olmak)'],
          rows: [
            ['ich (ben)', '-e', 'lerne', 'bin', 'habe'],
            ['du (sen)', '-st', 'lernst', 'bist', 'hast'],
            ['er / sie / es (o)', '-t', 'lernt', 'ist', 'hat'],
            ['wir (biz)', '-en', 'lernen', 'sind', 'haben'],
            ['ihr (siz - samimi)', '-t', 'lernt', 'seid', 'habt'],
            ['sie / Sie (onlar / Siz)', '-en', 'lernen', 'sind', 'haben'],
          ],
        },
      },
      {
        id: 'unlu-degisimi',
        no: '02',
        title: 'Kök Ünlüsü Değişen Sık Fiiller (du & er/sie/es)',
        paragraphs: [
          'Bazı sık fiillerde sadece "du" ve "er/sie/es" çekiminde kök ünlüsü incelir (a → ä veya e → i/ie):',
        ],
        examples: [
          { de: 'Ich spreche Deutsch, aber er spricht auch Türkisch.', tr: 'Ben Almanca konuşuyorum, ama o Türkçe de konuşuyor. (sprechen → spricht)' },
          { de: 'Liest du gern Bücher?', tr: 'Kitap okumayı sever misin? (lesen → liest)' },
          { de: 'Der Zug fährt um acht Uhr ab.', tr: 'Tren saat sekizde kalkıyor. (fahren → fährt)' },
        ],
      },
    ],
    quiz: [
      {
        prompt: '"Wir ___ heute viel Zeit." (haben) Boşluğa hangisi gelmelidir?',
        options: ['hat', 'habt', 'haben'],
        correct: 2,
        explanation: '"wir" öznesiyle tüm Almanca fiiller (sein hariç) mastar hâliyle aynıdır: wir haben.',
      },
      {
        prompt: '"Er ___ sehr gut Deutsch." (sprechen) Doğru çekim hangisidir?',
        options: ['sprecht', 'spricht', 'sprechst'],
        correct: 1,
        explanation: '"sprechen" fiilinde e → i değişimi olur: er spricht.',
      },
    ],
  },
  {
    slug: 'cumle-duzeni-ve-sorular',
    level: 'A1.1',
    num: 4,
    title: 'Cümle Düzeni (Pozisyon 2) ve W-Soruları',
    shortDesc:
      'Almanca cümlenin altın yasası: çekimli fiil düz cümlede her zaman 2. pozisyonda, evet/hayır sorusunda 1. pozisyondadır.',
    readMinutes: 6,
    searchKeywords: 'cumle duzeni pozisyon 2 v2 kurali sorular w-fragen ja nein a1',
    published: true,
    summaryPoints: [
      'Düz cümlede (Aussagesatz) çekimli fiil daima 2. ögedir — 1. sırada özne değil zaman zarfı olsa bile.',
      '1. sıraya zaman veya yer geldiğinde özne hemen fiilin sağına (3. sıraya) geçer (Inversion).',
      'Evet/Hayır sorularında çekimli fiil cümlenin en başına (1. pozisyona) gelir.',
    ],
    sections: [
      {
        id: 'v2-kurali',
        no: '01',
        title: 'Pozisyon 2 Yasası ve Ters Çevirme (Inversion)',
        paragraphs: [
          'Türkçede "Bugün ben Berlin’e gidiyorum" diyebilirsin; Almancada "Heute" 1. sırayı alırsa fiil 2. sırayı korur ve özne 3. sıraya kayar:',
        ],
        table: {
          headers: ['1. Pozisyon', '2. Pozisyon (Fiil)', '3. Pozisyon', 'Devam'],
          rows: [
            ['Ich', 'lerne', 'heute', 'Deutsch.'],
            ['Heute', 'lerne', 'ich', 'Deutsch.'],
            ['Wann', 'lernst', 'du', 'Deutsch?'],
            ['— (Evet/Hayır)', 'Lernst', 'du', 'heute Deutsch?'],
          ],
        },
        examples: [
          { de: 'Morgen fahre ich nach Hamburg.', tr: 'Yarın Hamburg’a gidiyorum.' },
          { de: 'Woher kommst du?', tr: 'Nerelisin? (W-sorusunda fiil yine 2. sırada)' },
          { de: 'Kommst du heute mit?', tr: 'Bugün bizimle geliyor musun? (Evet/Hayır sorusu)' },
        ],
      },
    ],
    quiz: [
      {
        prompt: '"Yarın sinemaya gidiyoruz" cümlesinin doğru Almanca dizilimi hangisidir?',
        options: ['Morgen wir gehen ins Kino.', 'Morgen gehen wir ins Kino.', 'Wir morgen gehen ins Kino.'],
        correct: 1,
        explanation: '1. sırada "Morgen" olduğu için çekimli fiil (gehen) 2. sırada kalır ve özne (wir) 3. sıraya geçer.',
      },
    ],
  },
  {
    slug: 'olumsuzluk-nicht-kein',
    level: 'A1.1',
    num: 5,
    title: 'Olumsuzluk: nicht ve kein Arasındaki Net Fark',
    shortDesc:
      'İsimleri belirsiz/artikelsizken "kein", fiilleri, sıfatları ve belirli artikelli isimleri ise "nicht" ile olumsuz yapma kuralı.',
    readMinutes: 5,
    searchKeywords: 'olumsuzluk negation nicht kein keine keinen a1',
    published: true,
    summaryPoints: [
      'Belirsiz artikelli (ein/eine) veya artikelsiz bir ismi olumsuz yaparken her zaman "kein" kullanılır.',
      'Fiilleri, sıfatları, zarfları, özel isimleri ve belirli artikelli (der/die/das/mein) isimleri "nicht" olumsuz yapar.',
      '"kein" kelimesi tıpkı "ein" gibi cinsiyet ve hâle göre çekimlenir (kein, keine, keinen…).',
    ],
    sections: [
      {
        id: 'nicht-vs-kein',
        no: '01',
        title: 'Hangi Durumda Hangisi?',
        paragraphs: [
          'En kolay test: Olumlu cümlede "ein / eine" veya çoğul/artikelsiz bir isim varsa onun yerine doğrudan "kein" koy:',
        ],
        table: {
          headers: ['Olumlu', 'Olumsuz', 'Neden?'],
          rows: [
            ['Ich habe Zeit.', 'Ich habe keine Zeit.', 'Artikelsiz isim → keine'],
            ['Das ist ein Problem.', 'Das ist kein Problem.', 'Belirsiz artikel (ein) → kein'],
            ['Ich komme heute.', 'Ich komme heute nicht.', 'Fiili olumsuz yapar → nicht'],
            ['Das Buch ist teuer.', 'Das Buch ist nicht teuer.', 'Sıfatı olumsuz yapar → nicht'],
          ],
        },
        examples: [
          { de: 'Ich trinke keinen Kaffee, sondern Tee.', tr: 'Kahve değil, çay içiyorum. (der Kaffee → Akk. keinen)' },
          { de: 'Ich kenne den Film nicht.', tr: 'Bu filmi bilmiyorum. (belirli artikel "den" → nicht)' },
        ],
      },
    ],
    quiz: [
      {
        prompt: '"Ich habe ___ Hunger." (der Hunger — açlık, artikelsiz) Boşluğa hangisi gelir?',
        options: ['nicht', 'keinen', 'keine'],
        correct: 1,
        explanation: 'Artikelsiz eril isim + haben (Akkusativ) → "keinen Hunger".',
      },
    ],
  },
  {
    slug: 'akkusativ',
    level: 'A1.1',
    num: 6,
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
          { de: 'Wir lesen das neue Buch.', tr: 'Yeni kitabı okuyoruz.' },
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
    slug: 'modal-fiiller',
    level: 'A1.2',
    num: 1,
    title: 'Modal Fiiller: können, müssen, wollen, dürfen, sollen, mögen',
    shortDesc:
      'Yetenek, zorunluluk, izin ve istek anlatımı: modal fiil 2. sırada çekimlenir, ana fiil mastar olarak cümlenin sonuna gider.',
    readMinutes: 7,
    searchKeywords: 'modal fiiller modalverben konnen mussen wollen durfen sollen mogen a1.2',
    published: true,
    summaryPoints: [
      'Modal fiillerde "ich" ve "er/sie/es" çekimi birbirinin aynısıdır ve son ek almaz (ich kann / er kann).',
      'Cümle köprüsü (Satzklammer): 2. sırada çekimli modal fiil, cümlenin en sonunda mastar ana fiil.',
      '"nicht müssen" = zorunda değilsin; "nicht dürfen" = yasak / yapamazsın (kritik anlam farkı!).',
    ],
    sections: [
      {
        id: 'modal-tablo',
        no: '01',
        title: '6 Modal Fiilin Anlamı ve ich/er Çekimi',
        paragraphs: [
          'Altı modal fiilin tamamı günlük konuşmanın omurgasını oluşturur:',
        ],
        table: {
          headers: ['Modal Fiil', 'ich / er / sie / es', 'Anlam', 'Örnek'],
          rows: [
            ['können', 'kann', '-ebilmek (yetenek/imkân)', 'Ich kann schwimmen.'],
            ['müssen', 'muss', 'zorunda olmak', 'Ich muss früh aufstehen.'],
            ['wollen', 'will', 'istemek (net niyet)', 'Er will Arzt werden.'],
            ['dürfen', 'darf', 'izni olmak / yasak (nicht)', 'Hier darf man nicht rauchen.'],
            ['sollen', 'soll', '-meli (tavsiye/görev)', 'Du sollst mehr Wasser trinken.'],
            ['möchten', 'möchte', 'istemek (kibar)', 'Ich möchte einen Tee bestellen.'],
          ],
        },
        callout: {
          title: 'En Sık Karıştırılan İkili: nicht müssen vs. nicht dürfen',
          body: '"Du musst nicht kommen" = Gelmek zorunda değilsin (istersen gel). "Du darfst nicht kommen" = Gelmen yasak!',
        },
      },
    ],
    quiz: [
      {
        prompt: '"Burada fotoğraf çekmek yasaktır" anlamı için hangi modal fiil gerekir?',
        options: ['muss nicht', 'darf nicht', 'will nicht'],
        correct: 1,
        explanation: 'Yasak bildirmek için her zaman "nicht dürfen" (darf nicht) kullanılır.',
      },
    ],
  },
  {
    slug: 'ayrilabilen-fiiller',
    level: 'A1.2',
    num: 2,
    title: 'Ayrılabilen Fiiller (Trennbare Verben): aufstehen, einkaufen',
    shortDesc:
      'Ön eki cümle sonuna uçan fiiller (an-, auf-, aus-, ein-, mit-, vor-, zurück-) ve ayrılmayan ön ekler farkı.',
    readMinutes: 6,
    searchKeywords: 'ayrilabilen fiiller trennbare verben aufstehen einkaufen anrufen a1.2',
    published: true,
    summaryPoints: [
      'Ayrılabilen ön ek (auf-, ein-, an-, mit-…) şimdiki zamanda çekimli kökten kopup cümlenin en sonuna gider.',
      'Modal fiil varken ayrılabilen fiil ayrılmaz; mastar olarak bütün hâlde sonda kalır (Ich muss früh aufstehen).',
      'be-, ge-, er-, ver-, zer-, emp-, ent-, miss- ön ekleri ASLA ayrılmaz (verstehen → ich verstehe).',
    ],
    sections: [
      {
        id: 'ayrilma-mantigi',
        no: '01',
        title: 'Ön Ek Cümle Sonuna Nasıl Gider?',
        paragraphs: [
          'Konuşurken ayrılabilen fiillerde vurgu her zaman ön ektedir: AUFstehen, EINkaufen, ANrufen. Bu vurgu sana fiilin ayrıldığını haber verir:',
        ],
        examples: [
          { de: 'Ich stehe jeden Tag um sieben Uhr auf.', tr: 'Her gün saat yedide kalkıyorum. (aufstehen)' },
          { de: 'Wir kaufen am Samstag im Supermarkt ein.', tr: 'Cumartesi süpermarkette alışveriş yapıyoruz. (einkaufen)' },
          { de: 'Rufst du mich heute Abend an?', tr: 'Bu akşam beni arar mısın? (anrufen)' },
          { de: 'Ich verstehe die Frage gut.', tr: 'Soruyu iyi anlıyorum. (ver- ayrılmaz!)' },
        ],
      },
    ],
    quiz: [
      {
        prompt: '"Ich ___ das Fenster ___." (aufmachen — açmak) Doğru yerleştirme hangisidir?',
        options: ['aufmache / —', 'mache / auf', 'auf / mache'],
        correct: 1,
        explanation: 'auf- ayrılabilen ön ektir; kök 2. sırada çekimlenir (mache), ön ek en sona gider (auf).',
      },
    ],
  },
  {
    slug: 'dativ',
    level: 'A1.2',
    num: 3,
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
    slug: 'iyelik-ve-isaret',
    level: 'A1.2',
    num: 4,
    title: 'İyelik Artikelleri (mein, dein, sein, ihr) ve İşaret Sözcükleri',
    shortDesc:
      'Kime ait olduğunu kök belirler, son eki ise sahip olunan nesnenin cinsiyeti ve hâli belirler.',
    readMinutes: 6,
    searchKeywords: 'iyelik artikelleri possessivartikel mein dein sein ihr unser euer dieser a1.2',
    published: true,
    summaryPoints: [
      'Kök sahibini gösterir: ich → mein, du → dein, er/es → sein, sie (kadın) → ihr, wir → unser, ihr → euer.',
      'Son ek (hiçbir ek / -e / -en / -em / -er) tamamen takip eden ismin cinsiyetine ve hâline (Nom/Akk/Dat) göre gelir.',
      '"dieser / diese / dieses" (bu) tıpkı belirli artikel (der / die / das) gibi çekimlenir.',
    ],
    sections: [
      {
        id: 'iyelik-tablo',
        no: '01',
        title: 'Sahip → İyelik Kökü',
        paragraphs: [
          'Türkçe konuşanların en çok karıştırdığı nokta "sein" vs. "ihr" ayrımıdır: Sahip erkekse "sein", kadınsa "ihr" kullanılır; sahip olunan nesnenin cinsiyeti sadece son eki belirler!',
        ],
        table: {
          headers: ['Sahip', 'Kök', 'Eril / Nötr (Nom.)', 'Dişil / Çoğul (Nom.)'],
          rows: [
            ['ich', 'mein-', 'mein Tisch / mein Buch', 'meine Tasche / meine Bücher'],
            ['du', 'dein-', 'dein Freund / dein Auto', 'deine Mutter / deine Freunde'],
            ['er / es', 'sein-', 'sein Bruder', 'seine Schwester'],
            ['sie (o - kadın)', 'ihr-', 'ihr Vater', 'ihre Wohnung'],
            ['wir', 'unser-', 'unser Lehrer', 'unsere Stadt'],
            ['ihr (siz)', 'euer-', 'euer Zimmer', 'eure Katze (e düşer!)'],
          ],
        },
        examples: [
          { de: 'Anna sucht ihren Schlüssel.', tr: 'Anna anahtarını arıyor. (Sahip Anna → ihr-; der Schlüssel Akk. → -en)' },
          { de: 'Dieser Kaffee schmeckt sehr gut.', tr: 'Bu kahvenin tadı çok güzel.' },
        ],
      },
    ],
    quiz: [
      {
        prompt: '"Mark (erkek) arabasını (das Auto) yıkıyor." Doğru iyelik hangisidir?',
        options: ['seine Auto', 'sein Auto', 'ihr Auto'],
        correct: 1,
        explanation: 'Sahip erkek olduğu için "sein-", "das Auto" nötr Akkusativ olduğu için ek almaz: sein Auto.',
      },
    ],
  },
  {
    slug: 'perfekt',
    level: 'A1.2',
    num: 5,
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
          'Perfekt kurarken iki parçayı cümlenin başına ve sonuna yerleştirirsin: 2. sırada yardımcı fiil (haben/sein), en sonda ise Partizip II bulunur. "-ieren" ile biten fiiller (studieren → studiert) ve ayrılmayan ön ekli fiiller (verstehen → verstanden) başına "ge-" almaz.',
        ],
        table: {
          headers: ['Fiil Türü', 'Mastar', 'Partizip II', 'Yardımcı Fiil'],
          rows: [
            ['Düzenli', 'lernen / machen', 'gelernt / gemacht', 'haben'],
            ['Düzensiz', 'trinken / schreiben', 'getrunken / geschrieben', 'haben'],
            ['Hareket / Durum', 'fahren / aufstehen', 'gefahren / aufgestanden', 'sein'],
            ['-ieren / Ayrılmaz', 'studieren / besuchen', 'studiert / besucht', 'haben'],
          ],
        },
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
];
