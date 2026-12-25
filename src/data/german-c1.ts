import type { LessonItem } from './lessons';

export const GERMAN_C1_LESSONS: LessonItem[] = [
  // A1.1 (+1 -> num 9)
  {
    slug: 'gunluk-diyaloglar-kafe-alisveris',
    level: 'A1.1',
    num: 9,
    title: 'Günlük Diyaloglar: Kafe, Fırın, Restoran ve Alışveriş Kalıpları',
    shortDesc:
      'İlk günden Almanca konuşulan bir şehirde tek başına sipariş vermek, hesap istemek ve market/fırın diyaloğu yürütmek.',
    readMinutes: 7,
    searchKeywords: 'gunluk diyaloglar kafe restoran firin alisveris siparis hesap zahlen a1.1',
    published: true,
    summaryPoints: [
      'Sipariş verirken "Ich möchte…" veya daha doğal olan "Ich hätte gern…" (… almak isterdim) kalıbı kullanılır.',
      'Hesap isterken "Zahlen, bitte!" veya "Könnte ich bitte bezahlen?" denir; bahşiş verirken yuvarlanan toplam söylenir ("Stimmt so!").',
      'Fiyat sorarken tekil için "Was kostet…?", çoğul için "Was kosten…?" kullanılır.',
    ],
    sections: [
      {
        id: 'kafe-kalip',
        no: '01',
        title: 'Kafe ve Restoranda Temel Kalıplar',
        paragraphs: [
          'Almanya, Avusturya ve İsviçre’de kafeye oturduğunda aşağıdaki 6 kalıp tüm akışı baştan sona sorunsuz yönetmeni sağlar:',
        ],
        table: {
          headers: ['Durum', 'Almanca Kalıp', 'Türkçe'],
          rows: [
            ['Sipariş verme', 'Ich hätte gern einen Cappuccino.', 'Bir cappuccino rica ediyorum.'],
            ['İçecek/ek istek', 'Noch ein Glas Wasser, bitte.', 'Bir bardak su daha, lütfen.'],
            ['Paket yaptırma', 'Zum Mitnehmen, bitte.', 'Paket olsun, lütfen.'],
            ['Hesap isteme', 'Die Rechnung, bitte! / Zahlen, bitte!', 'Hesabı alabilir miyim, lütfen!'],
            ['Ayrı/birlikte ödeme', 'Getrennt oder zusammen?', 'Ayrı mı, birlikte mi?'],
            ['Kartla ödeme', 'Kann ich mit Karte zahlen?', 'Kartla ödeyebilir miyim?'],
          ],
        },
      },
      {
        id: 'ornek-diyalog-de',
        no: '02',
        title: 'Örnek Mini Diyalog: Fırında (In der Bäckerei)',
        paragraphs: [
          'Gerçek bir sabah fırın diyaloğunu sesli dinleyerek tekrar et:',
        ],
        examples: [
          { de: 'Guten Morgen! Ich hätte gern zwei Brötchen und ein Croissant.', tr: 'Günaydın! İki küçük ekmek ve bir kruvasan rica ediyorum.' },
          { de: 'Sonst noch etwas? — Ja, noch einen Kaffee zum Mitnehmen, bitte.', tr: 'Başka bir şey ister misiniz? — Evet, bir de paket kahve lütfen.' },
          { de: 'Das macht zusammen 6,40 Euro. — Hier sind 7 Euro, stimmt so!', tr: 'Toplam 6,40 Euro tutuyor. — Buyurun 7 Euro, üstü kalsın!' },
        ],
        callout: {
          title: 'Sık Yapılan Hata: "Ich will…" Deme!',
          body: 'Kafe ve mağazalarda "Ich will einen Kaffee" (Kahve istiyorum) kaba duyulur; bunun yerine daima "Ich hätte gern…" veya "Ich möchte…" kullan.',
        },
      },
    ],
    quiz: [
      {
        prompt: 'Bir kafede garsondan kibar biçimde bir filtre kahve isterken hangisi en doğaldır?',
        options: ['Ich will Filterkaffee.', 'Ich hätte gern einen Filterkaffee, bitte.', 'Gib mir Filterkaffee.'],
        correct: 1,
        explanation: '"Ich hätte gern + Akkusativ" Almancada sipariş vermenin en doğal ve kibar kalıbıdır.',
      },
      {
        prompt: 'Üstü kalsın / bahşiş dahil tamamdır anlamındaki günlük kalıp hangisidir?',
        options: ['Zum Mitnehmen!', 'Stimmt so!', 'Getrennt, bitte!'],
        correct: 1,
        explanation: '"Stimmt so!" ödemede üstünü bırakırken kullanılan standart günlük ifadedir.',
      },
    ],
  },

  // A1.2 (+1 -> num 8)
  {
    slug: 'saglik-doktor-ve-yon-tarifi',
    level: 'A1.2',
    num: 8,
    title: 'Sağlık, Doktor Randevusu ve Şehirde Yol Tarifi',
    shortDesc:
      'Ağrı/şikâyet anlatımı ("Mir tut der Kopf weh" — Dativ!) ve şehir içinde adres sorma / tarif etme kalıpları.',
    readMinutes: 7,
    searchKeywords: 'saglik doktor randevu termin schmerzen wehtun yol tarifi geradeaus links rechts a1.2',
    published: true,
    summaryPoints: [
      'Ağrı anlatmanın iki temel yolu: "Ich habe Kopfschmerzen" (Baş ağrım var) veya Dativ ile "Mein Kopf tut mir weh" (Başım ağrıyor).',
      'Yol tarifinde temel yönler: geradeaus (dümdüz), links (sola), rechts (sağa), an der Ecke (köşede), gegenüber (karşısında).',
      '"wehtun" ayrılabilen ve Dativ alan bir fiildir: tekil organda "tut weh", çoğul organda "tun weh" olur.',
    ],
    sections: [
      {
        id: 'doktor-kalip',
        no: '01',
        title: 'Doktorda Şikâyet Bildirme ve Randevu',
        paragraphs: [
          'Vücut organı + "-schmerzen" birleşimiyle neredeyse tüm ağrıları anında söyleyebilirsin (Bauchschmerzen, Rückenschmerzen, Halsschmerzen):',
        ],
        table: {
          headers: ['Almanca', 'Yapı Notu', 'Türkçe'],
          rows: [
            ['Ich brauche einen Termin.', 'Akkusativ (der Termin)', 'Bir randevuya ihtiyacım var.'],
            ['Ich habe Fieber und Husten.', 'Artikelsiz', 'Ateşim ve öksürüğüm var.'],
            ['Mein Rücken tut mir weh.', 'Tekil + Dativ (mir)', 'Sırtım ağrıyor.'],
            ['Meine Beine tun mir weh.', 'Çoğul + Dativ (mir)', 'Bacaklarım ağrıyor.'],
          ],
        },
      },
      {
        id: 'yol-tarifi',
        no: '02',
        title: 'Şehirde Yol Sorma ve Tarif Alma',
        paragraphs: [
          'Adres sorarken "Wie komme ich zu…?" (…-ye nasıl giderim?) kalıbı Dativ alır (`zum Bahnhof`, `zur Apotheke`):',
        ],
        examples: [
          { de: 'Entschuldigung, wie komme ich zum Hauptbahnhof?', tr: 'Affedersiniz, ana tren garına nasıl giderim?' },
          { de: 'Gehen Sie immer geradeaus und an der zweiten Ampel links.', tr: 'Hep dümdüz gidin ve ikinci trafik ışığından sola dönün.' },
          { de: 'Die Apotheke ist direkt gegenüber dem Supermarkt.', tr: 'Eczane tam süpermarketin karşısında.' },
        ],
      },
    ],
    quiz: [
      {
        prompt: '"Ayaklarım ağrıyor" (die Füße — çoğul) cümlesinde doğru fiil çekimi hangisidir?',
        options: ['Meine Füße tut weh.', 'Meine Füße tun weh.', 'Meine Füße wehtun.'],
        correct: 1,
        explanation: '"die Füße" çoğul olduğu için ayrılabilen "wehtun" fiili "tun … weh" şeklinde çekilir.',
      },
      {
        prompt: 'Trafik ışığından sağa dönün anlamındaki doğru yön hangisidir?',
        options: ['geradeaus', 'links', 'rechts'],
        correct: 2,
        explanation: 'rechts = sağ, links = sol, geradeaus = dümdüz.',
      },
    ],
  },

  // A2.1 (+1 -> num 7)
  {
    slug: 'is-hayati-eposta-ve-telefon',
    level: 'A2.1',
    num: 7,
    title: 'İş Hayatı, Resmî E-posta (Anrede / Gruß) ve Telefon Kalıpları',
    shortDesc:
      'Almanca resmî ve yarı resmî e-posta yazmanın katı görgü kuralları, virgül/küçük harf detayı ve telefon açma kalıpları.',
    readMinutes: 7,
    searchKeywords: 'is hayati eposta brief anrede gruss sehr geehrte telefon kalip a2.1',
    published: true,
    summaryPoints: [
      'Hitap satırından (Sehr geehrte Frau Weber,) sonra VİRGÜL konur ve bir alt satır KÜÇÜK HARFLE başlar (isim veya "Ich" değilse!).',
      'İsmi biliyorsan "Sehr geehrte Frau … / Sehr geehrter Herr …"; bilmiyorsan "Sehr geehrte Damen und Herren," yazılır.',
      'Kapanıştan ("Mit freundlichen Grüßen") sonra VİRGÜL KONMAZ — İngilizceden en büyük noktalama farkıdır!',
    ],
    sections: [
      {
        id: 'eposta-yapisi',
        no: '01',
        title: 'Resmî vs. Yarı Resmî E-posta Şablonu',
        paragraphs: [
          'Goethe A2/B1/B2 yazma sınavlarında ve Alman şirketlerine yazarken bu şablon tam puan getirir:',
        ],
        table: {
          headers: ['Bölüm', 'Resmî (Sie)', 'Samimi / Ekip İçi (du)'],
          rows: [
            ['Hitap', 'Sehr geehrte Frau Klein,', 'Liebe Anna, / Hallo Lukas,'],
            ['Giriş', 'vielen Dank für Ihre schnelle Antwort.', 'vielen Dank für deine Nachricht.'],
            ['İstek / Ek', 'Im Anhang sende ich Ihnen die Unterlagen.', 'Ich schicke dir die Datei im Anhang.'],
            ['Kapanış (Virgülsüz!)', 'Mit freundlichen Grüßen', 'Viele Grüße / Liebe Grüße'],
          ],
        },
      },
      {
        id: 'telefon-kaliplari',
        no: '02',
        title: 'Telefonda Profesyonel Konuşma Örnekleri',
        paragraphs: [
          'Almancada telefonda konuşurken "am Apparat" veya "hier spricht…" kalıpları kullanılır:',
        ],
        examples: [
          { de: 'Guten Tag, hier spricht Deniz Kaya. Kann ich bitte Herrn Müller sprechen?', tr: 'İyi günler, ben Deniz Kaya. Bay Müller ile görüşebilir miyim lütfen?' },
          { de: 'Einen Moment bitte, ich verbinde Sie.', tr: 'Bir dakika lütfen, sizi bağlıyorum.' },
          { de: 'Könnten Sie mir bitte die Bestätigung per E-Mail schicken?', tr: 'Onayı bana e-posta ile gönderebilir misiniz lütfen?' },
        ],
        callout: {
          title: 'Sık Yapılan Hata: Kapanışta Virgül!',
          body: 'İngilizcedeki "Kind regards," alışkanlığıyla "Mit freundlichen Grüßen," yazmak Almancada imla hatasıdır. Kapanış satırının sonuna hiçbir noktalama konmaz.',
        },
      },
    ],
    quiz: [
      {
        prompt: 'Almanca resmî bir e-postada doğru kapanış hangisidir?',
        options: ['Mit freundlichen Grüßen,', 'Mit freundlichen Grüßen', 'Mit freundlichen Grüßen.'],
        correct: 1,
        explanation: 'Almanca imla kurallarına göre kapanış selamından sonra virgül veya nokta konmaz.',
      },
      {
        prompt: '"Sehr geehrte Frau Kaya," satırından hemen sonra gelen ilk kelime bir isim değilse nasıl başlar?',
        options: ['Küçük harfle (örn. vielen Dank…)', 'Her zaman büyük harfle', 'İki nokta ile'],
        correct: 0,
        explanation: 'Hitap satırı virgülle bittiği için cümle devam ediyor sayılır ve ilk kelime (özel/isim değilse) küçük harfle başlar.',
      },
    ],
  },

  // A2.2 (+1 -> num 7)
  {
    slug: 'dativ-ve-akkusativ-sira-kurali',
    level: 'A2.2',
    num: 7,
    title: 'Çift Nesne Sırası (Dativ + Akkusativ / Zamirler) ve TeKaMoLo Kuralı',
    shortDesc:
      '"Ich gebe dem Freund das Buch" ama "Ich gebe es ihm"! İki nesneli cümlelerde ve zarflarda (Zaman-Sebep-Biçim-Yer) kesin dizilim.',
    readMinutes: 7,
    searchKeywords: 'tekamolo sira kurali dativ akkusativ zamirler wortstellung mittelfeld a2.2',
    published: true,
    summaryPoints: [
      'İki nesne de İSİM ise: Önce DATIV, sonra AKKUSATIV gelir ("Ich schenke meinem Bruder ein Buch").',
      'Biri ZAMİR ise zamir öne geçer; İKİSİ DE ZAMİR ise sıra tersine döner: önce AKKUSATIV, sonra DATIV ("Ich schenke es ihm")!',
      'Zarfların doğal sırası TeKaMoLo’dur: Temporal (Ne zaman?) → Kausal (Neden?) → Modal (Nasıl?) → Lokal (Nerede/Nereye?).',
    ],
    sections: [
      {
        id: 'nesne-sirasi',
        no: '01',
        title: 'İki Nesnede 3 Sıralama Durumu',
        paragraphs: [
          'Aynı "Arkadaşıma kitabı veriyorum" cümlesinin isim ve zamir kombinasyonlarında nasıl yer değiştirdiğini gör:',
        ],
        table: {
          headers: ['Durum', 'Sıra', 'Örnek'],
          rows: [
            ['İkisi de isim', 'Dativ → Akkusativ', 'Ich gebe dem Freund das Buch.'],
            ['Dativ zamir, Akk. isim', 'Zamir (Dat.) → İsim (Akk.)', 'Ich gebe ihm das Buch.'],
            ['Akk. zamir, Dat. isim', 'Zamir (Akk.) → İsim (Dat.)', 'Ich gebe es dem Freund.'],
            ['İkisi de zamir', 'Akkusativ → Dativ', 'Ich gebe es ihm.'],
          ],
        },
      },
      {
        id: 'tekamolo-bolum',
        no: '02',
        title: 'TeKaMoLo Zarf Sırası',
        paragraphs: [
          'Bir cümlede zaman, sebep, biçim ve yer bir araya geldiğinde Alman kulağı şu sırayı bekler:',
        ],
        examples: [
          { de: 'Ich fahre morgen (Te) wegen der Arbeit (Ka) mit dem Zug (Mo) nach Frankfurt (Lo).', tr: 'Yarın iş yüzünden trenle Frankfurt’a gidiyorum.' },
          { de: 'Kannst du mir das Foto schicken? — Ja, ich schicke es dir sofort.', tr: 'Bana fotoğrafı gönderebilir misin? — Evet, hemen sana gönderiyorum.' },
        ],
      },
    ],
    quiz: [
      {
        prompt: '"Ich zeige ___ ___." (Onu [das Foto → es] ona [der Schwester → ihr] gösteriyorum — ikisi de zamir)',
        options: ['ihr es', 'es ihr', 'sie ihm'],
        correct: 1,
        explanation: 'İki nesne de zamir olduğunda Akkusativ zamiri (es) Dativ zamirinden (ihr) önce gelir: Ich zeige es ihr.',
      },
      {
        prompt: 'TeKaMoLo kuralına göre zaman zarfı (heute) ile yer zarfından (ins Kino) hangisi önce gelir?',
        options: ['Önce yer (ins Kino), sonra zaman (heute)', 'Önce zaman (heute), sonra yer (ins Kino)', 'Fark etmez, fiilden sonra yer gelir'],
        correct: 1,
        explanation: 'TeKaMoLo’da Temporal (zaman) başta, Lokal (yer) en sondadır: Wir gehen heute ins Kino.',
      },
    ],
  },

  // B1.1 (+2 -> nums 5, 6)
  {
    slug: 'lass-ve-brauchen-zu',
    level: 'B1.1',
    num: 5,
    title: 'lassen Fiilinin 3 Anlamı (Yaptırmak / İzin / Bırakmak) ve "nicht brauchen + zu"',
    shortDesc:
      'Saç kestirmek, araba tamir ettirmek ("lassen + Infinitiv") ve "müssen" fiilinin doğal olumsuz kardeşi ("nicht brauchen + zu").',
    readMinutes: 7,
    searchKeywords: 'lassen yaptirmak izin birakmak brauchen zu modalverben b1.1',
    published: true,
    summaryPoints: [
      'lassen + Infinitiv 1. Anlam (Yaptırmak): "Ich lasse mein Auto reparieren" (Arabamı tamir ettiriyorum).',
      'lassen + Infinitiv 2. Anlam (İzin vermek / bırakmak): "Lass mich bitte kurz ausreden!" (Lütfen sözümü bitirmeme izin ver).',
      '"Du musst das nicht machen" yerine Almancada çok daha doğal olan kalıp: "Du brauchst das nicht zu machen." (Yapmana gerek yok).',
    ],
    sections: [
      {
        id: 'lassen-anlamlari',
        no: '01',
        title: 'lassen: 3 Farklı Kullanım + Perfekt Kuralı',
        paragraphs: [
          'Dikkat: "lassen" yanında ikinci bir fiil varsa Perfekt’te çift mastar (Ersatzinfinitiv) oluşur: "Ich habe mein Fahrrad reparieren lassen" (gelassen DEĞİL!).',
        ],
        table: {
          headers: ['Anlam', 'Örnek', 'Türkçe'],
          rows: [
            ['Yaptırmak (hizmet)', 'Ich lasse mir die Haare schneiden.', 'Saçımı kestiriyorum.'],
            ['İzin vermek', 'Er lässt seinen Sohn allein reisen.', 'Oğlunun tek başına seyahat etmesine izin veriyor.'],
            ['Bir yerde bırakmak', 'Ich habe meinen Schirm im Bus gelassen.', 'Şemsiyemi otobüste bıraktım (tek fiil → gelassen!).'],
            ['Gerek yok (brauchen)', 'Sie brauchen heute nicht zu kommen.', 'Bugün gelmenize gerek yok.'],
          ],
        },
      },
      {
        id: 'brauchen-ornek',
        no: '02',
        title: 'Günlük Örnekler ve Dikkat Noktası',
        paragraphs: [
          '"brauchen + zu" yalnızca olumsuzluk veya kısıtlama (`nicht`, `kein`, `nur`) ile kullanılır:',
        ],
        examples: [
          { de: 'Wir haben die Wohnung professionell streichen lassen.', tr: 'Daireyi profesyonelce boyattık.' },
          { de: 'Du brauchst dir keine Sorgen zu machen.', tr: 'Endişelenmene hiç gerek yok.' },
          { de: 'Man braucht nur fünf Minuten zu warten.', tr: 'Sadece beş dakika beklemek gerekiyor.' },
        ],
      },
    ],
    quiz: [
      {
        prompt: '"Ich ___ mein Handy gestern reparieren ___." (Telefonumu dün tamir ettirdim)',
        options: ['habe / gelassen', 'habe / lassen', 'bin / lassen'],
        correct: 1,
        explanation: '"lassen" ikinci bir mastar fiille (reparieren) kullanıldığında Perfekt’te "haben + Infinitiv + lassen" olur.',
      },
      {
        prompt: '"Gelmene gerek yok" anlamındaki doğru cümle hangisidir?',
        options: ['Du brauchst nicht kommen.', 'Du brauchst nicht zu kommen.', 'Du darfst nicht zu kommen.'],
        correct: 1,
        explanation: 'Standart Almancada "nicht brauchen" her zaman "zu + Infinitiv" ile kullanılır.',
      },
    ],
  },
  {
    slug: 'partizip-ii-ve-passiv-alternativen',
    level: 'B1.1',
    num: 6,
    title: 'Edilgen Çatı Alternatifleri (Passiversatzformen): sich lassen, sein + zu, -bar',
    shortDesc:
      'B1–B2 metinlerinde "kann … werden" veya "muss … werden" demenin çok daha zarif ve kısa 4 akademik yolu.',
    readMinutes: 7,
    searchKeywords: 'passiversatzformen edilgen alternatifleri sich lassen sein zu bar lich b1.1',
    published: true,
    summaryPoints: [
      'sich lassen + Infinitiv = "kann … werden" (Das Problem lässt sich leicht lösen = Sorun kolayca çözülebilir).',
      'sein + zu + Infinitiv = "muss / kann … werden" (Der Antrag ist bis Freitag einzureichen = Başvuru Cumaya kadar teslim edilmelidir).',
      '-bar / -lich sıfat ekleri = "kann … werden" (trinkbar = içilebilir, lösbar = çözülebilir, verständlich = anlaşılabilir).',
    ],
    sections: [
      {
        id: 'passiv-alt-tablo',
        no: '01',
        title: 'Modal Passiv → 4 Zarif Alternatif',
        paragraphs: [
          'Aşağıdaki dönüşümler Goethe B2 ve TestDaF okuma-yazma bölümlerinin doğrudan test ettiği yapılardır:',
        ],
        table: {
          headers: ['Modal Passiv', 'Alternatif Yapı', 'Örnek'],
          rows: [
            ['kann gemacht werden', 'sich lassen + Infinitiv', 'Die Tür lässt sich nicht öffnen.'],
            ['muss / kann gemacht werden', 'sein + zu + Infinitiv', 'Die Regeln sind genau zu beachten.'],
            ['kann gemacht werden', 'Fiil kökü + -bar / -lich', 'Dieses Wasser ist problemlos trinkbar.'],
            ['wird / kann gemacht werden', 'man + aktif fiil', 'Hier kann man gut arbeiten.'],
          ],
        },
      },
      {
        id: 'passiv-alt-ornekler',
        no: '02',
        title: 'Akademik ve Günlük Örnekler',
        paragraphs: ['Bu kalıpları cümle içinde sesli tekrar ederek otomatikleştir:'],
        examples: [
          { de: 'Dieser Fehler lässt sich schnell korrigieren.', tr: 'Bu hata hızlıca düzeltilebilir.' },
          { de: 'Das Formular ist vollständig auszufüllen.', tr: 'Form eksiksiz doldurulmalıdır. (ayrılabilen fiilde "zu" ortaya!)' },
          { de: 'Die Entscheidung ist kaum nachvollziehbar.', tr: 'Karar neredeyse hiç anlaşılır değil.' },
        ],
      },
    ],
    quiz: [
      {
        prompt: '"Das Problem kann gelöst werden" cümlesinin "sich lassen" ile eşdeğeri hangisidir?',
        options: ['Das Problem lässt sich lösen.', 'Das Problem lässt zu lösen.', 'Das Problem ist sich lösen.'],
        correct: 0,
        explanation: '"sich lassen + Infinitiv" yapısı "kann + Partizip II + werden" ile eşdeğerdir.',
      },
      {
        prompt: '"Die Aufgabe ist sofort zu erledigen" cümlesi hangi modal anlamı taşır?',
        options: ['muss erledigt werden (yapılmalıdır)', 'darf nicht erledigt werden', 'wird nie erledigt'],
        correct: 0,
        explanation: '"sein + zu + Infinitiv" bağlama göre zorunluluk (muss) veya olasılık (kann) bildirir; "sofort" ile zorunluluktur.',
      },
    ],
  },

  // B1.2 (+2 -> nums 4, 5)
  {
    slug: 'verben-mit-vorsilben-anlam',
    level: 'B1.2',
    num: 4,
    title: 'Ön Eklerle Anlam Mühendisliği (ver-, zer-, ent-, be-, er-, um-/über-)',
    shortDesc:
      'Tek bir fiil kökünden (örn. stehen, kaufen, setzen) ön eklerle 10 farklı kelime üretmenin mantığı ve hem ayrılan hem ayrılmayan ön ekler.',
    readMinutes: 8,
    searchKeywords: 'vorsilben prafixe ver zer ent be er um uber durch anlam degisimi b1.2',
    published: true,
    summaryPoints: [
      'Ayrılmaz ön eklerin güçlü anlam ipuçları vardır: zer- = parçalamak (zerbrechen), ent- = uzaklaştırmak/çıkarmak (entfernen), miss- = yanlış/olumsuz (missverstehen).',
      'ver- sıkça yanlış yapmayı (sich verlaufen = kaybolmak) veya tüketmeyi/değişimi (verbessern = iyileştirmek) gösterir.',
      'durch-, über-, um-, unter-, wieder- hem ayrılabilen (somut anlam, vurgu ön ekte) hem ayrılmayan (mecaz anlam, vurgu kökte) olabilir!',
    ],
    sections: [
      {
        id: 'on-ek-harita',
        no: '01',
        title: 'Ayrılmaz Ön Eklerin Anlam Haritası',
        paragraphs: [
          'Bilmediğin bir Almanca fiilin ön ekine bakarak anlam yönünü büyük oranda tahmin edebilirsin:',
        ],
        table: {
          headers: ['Ön Ek', 'Tipik Anlam Yönü', 'Örnekler'],
          rows: [
            ['zer-', 'Parçalanma, yok olma', 'zerbrechen (kırıp parçalamak), zerreißen (yırtmak)'],
            ['ent-', 'Ayrılma, kurtulma, başlama', 'entdecken (keşfetmek), entfernen (uzaklaştırmak)'],
            ['be-', 'Geçişli (Akkusativ) yapma', 'antworten → beantworten (bir soruyu yanıtlamak)'],
            ['er-', 'Sonuca ulaşma, kazanma', 'erreichen (ulaşmak), erlernen (tamamen öğrenmek)'],
            ['ver-', 'Hata yapma / değişim', 'sich versprechen (dil sürçmesi), verändern (değiştirmek)'],
          ],
        },
      },
      {
        id: 'cift-on-ekler',
        no: '02',
        title: 'Hem Ayrılan Hem Ayrılmayan Ön Ekler (Vurgu Anlamı Değiştirir!)',
        paragraphs: [
          '"übersetzen" kelimesi vurguya göre iki bambaşka fiildir:',
        ],
        examples: [
          { de: 'Ich übersetze den Text ins Türkische. (überSETZen — ayrılmaz)', tr: 'Metni Türkçeye çeviriyorum. (mecaz anlam → ayrılmaz)' },
          { de: 'Die Fähre setzt die Passagiere über. (ÜBERsetzen — ayrılır)', tr: 'Feribot yolcuları karşıya geçiriyor. (somut anlam → ayrılır)' },
          { de: 'Wir umfahren den Stau. (umFAHRen — ayrılmaz) vs. Er fährt das Schild um. (UMfahren — ayrılır)', tr: 'Trafiğin etrafından dolanıyoruz vs. Tabelaya çarpıp deviriyor!' },
        ],
      },
    ],
    quiz: [
      {
        prompt: '"Ich ___ den Artikel heute." (übersetzen = tercüme etmek, ayrılmaz mecaz anlam)',
        options: ['setze … über', 'übersetze', 'habe übergesetzt'],
        correct: 1,
        explanation: 'Tercüme etmek anlamındaki "übersetzen" ayrılmazdır: ich übersetze (Perfekt: ich habe übersetzt).',
      },
      {
        prompt: 'Bir nesneyi parçalara ayırmak / kırmak anlamını en tipik veren ön ek hangisidir?',
        options: ['be-', 'zer-', 'ent-'],
        correct: 1,
        explanation: '"zer-" ön eki parçalanma ve dağılma anlamı taşır (zerbrechen, zerstören, zerschneiden).',
      },
    ],
  },
  {
    slug: 'tartisma-ve-fikir-beyani',
    level: 'B1.2',
    num: 5,
    title: 'B1–B2 Tartışma, Görüş Bildirme ve Sunum Kalıpları (Redemittel)',
    shortDesc:
      'Sözlü sınavlarda ve toplantılarda fikir savunmak, nazikçe karşı çıkmak, avantaj/dezavantaj tartmak ve sunumu yapılandırmak.',
    readMinutes: 7,
    searchKeywords: 'redemittel tartisma gorus bildirme sunum avantaj dezavantaj b1 b2 sinav b1.2',
    published: true,
    summaryPoints: [
      'Sürekli "Ich denke…" demek yerine "Meiner Meinung nach…", "Ich bin der Ansicht, dass…" ve "Aus meiner Sicht…" çeşitliliğini kullan.',
      'Karşı çıkarken doğrudan "Das ist falsch" yerine "Da bin ich anderer Meinung" veya "Einerseits…, andererseits…" kullan.',
      'Sunumda dinleyiciyi 3 adımla yönlendir: Giriş (Thema vorstellen) → Ana bölüm (Vor- und Nachteile) → Sonuç (Fazit ziehen).',
    ],
    sections: [
      {
        id: 'redemittel-tablo',
        no: '01',
        title: 'Sınav ve Toplantılar İçin Altın Kalıplar',
        paragraphs: [
          'Aşağıdaki 6 yapı, B1 ve B2 konuşma sınavlarında akıcılık ve üslup puanını doğrudan yükseltir:',
        ],
        table: {
          headers: ['İşlev', 'Almanca Kalıp'],
          rows: [
            ['Görüş bildirme', 'Meiner Meinung nach sollte man… / Ich bin davon überzeugt, dass…'],
            ['Katılma', 'Da stimme ich dir völlig zu. / Das sehe ich genauso.'],
            ['Kibar karşı çıkış', 'Ich verstehe deinen Punkt, aber ich sehe das etwas anders.'],
            ['İki yönü tartma', 'Einerseits bietet das große Vorteile, andererseits gibt es auch Risiken.'],
            ['Örnek verme', 'Ein gutes Beispiel dafür ist… / Nehmen wir zum Beispiel…'],
            ['Sonuç bağlama', 'Zusammenfassend lässt sich sagen, dass…'],
          ],
        },
      },
      {
        id: 'tartisma-ornekler',
        no: '02',
        title: 'Örnek Tartışma Cümleleri',
        paragraphs: ['Tonlamayı ve akışı sesli olarak dinleyip taklit et:'],
        examples: [
          { de: 'Meiner Ansicht nach spart Homeoffice viel Zeit, aber es erfordert klare Grenzen.', tr: 'Benim görüşüme göre evden çalışma çok zaman kazandırıyor ama net sınırlar gerektiriyor.' },
          { de: 'Einerseits sind digitale Bücher praktisch, andererseits lese ich abends lieber auf Papier.', tr: 'Bir yandan dijital kitaplar pratik, diğer yandan akşamları kâğıttan okumayı tercih ediyorum.' },
          { de: 'Zusammenfassend lässt sich sagen, dass regelmäßige Praxis entscheidend ist.', tr: 'Özetle düzenli pratiğin belirleyici olduğu söylenebilir.' },
        ],
      },
    ],
    quiz: [
      {
        prompt: '"Meiner Meinung nach ___ man jeden Tag zehn Minuten lesen." (Pozisyon 2 kuralı!)',
        options: ['man sollte', 'sollte man', 'zu sollen'],
        correct: 1,
        explanation: '"Meiner Meinung nach" 1. pozisyonu doldurduğu için çekimli fiil (sollte) 2. pozisyonda gelir.',
      },
      {
        prompt: '"Bir yandan …, diğer yandan …" karşılaştırma kalıbı hangisidir?',
        options: ['Entweder … oder', 'Einerseits … andererseits', 'Weder … noch'],
        correct: 1,
        explanation: 'İki yönlü dengeli tartışma için "einerseits … andererseits" kullanılır.',
      },
    ],
  },

  // B2.1 (+1 -> num 4)
  {
    slug: 'futur-ii-ve-gecmis-tahmini',
    level: 'B2.1',
    num: 4,
    title: 'Futur II (wird … gemacht haben): Gelecekte Tamamlanma & Geçmiş Tahmini',
    shortDesc:
      'Hem "Yarına kadar bitirmiş olacağım" hem de "Herhâlde otobüsü kaçırmıştır" (geçmişe dönük varsayım) anlatımı.',
    readMinutes: 6,
    searchKeywords: 'futur ii werden haben sein partizip ii tahmin tamamlanmis gelecek b2.1',
    published: true,
    summaryPoints: [
      'Formül: çekimli "werden" (2. sıra) + … + Partizip II + mastar "haben / sein" (en sonda).',
      '1. Kullanım (Gelecekte bitmiş eylem): "Bis Montag werde ich das Buch gelesen haben." (Pazartesiye kadar kitabı okumuş olacağım).',
      '2. Kullanım (Geçmişe dair tahmin — çok yaygın!): "Er wird den Brief wohl schon abgeschickt haben." (Mektubu herhâlde çoktan göndermiştir).',
    ],
    sections: [
      {
        id: 'futur2-tablo',
        no: '01',
        title: 'Futur I vs. Futur II Karşılaştırması',
        paragraphs: [
          'Zaman zarfı gelecekse ("bis morgen") tamamlanmış gelecek, zaman zarfı geçmişse ("gestern / schon / wohl") geçmiş tahmini anlaşılır:',
        ],
        table: {
          headers: ['Zaman', 'Yapı', 'Örnek'],
          rows: [
            ['Futur I', 'wird + Infinitiv', 'Sie wird morgen ankommen. (Yarın varacak)'],
            ['Futur II (Gelecek)', 'wird + P.II + haben/sein', 'Bis 18 Uhr wird sie angekommen sein. (18’e kadar varmış olacak)'],
            ['Futur II (Tahmin)', 'wird + wohl + P.II + haben/sein', 'Sie wird gestern angekommen sein. (Dün varmış olmalı)'],
          ],
        },
      },
      {
        id: 'futur2-ornekler',
        no: '02',
        title: 'Örnek Cümleler',
        paragraphs: ['Hareket/durum fiillerinde sonda "sein", diğerlerinde "haben" kullanılır:'],
        examples: [
          { de: 'Bis Ende des Monats werden wir das Projekt abgeschlossen haben.', tr: 'Ay sonuna kadar projeyi tamamlamış olacağız.' },
          { de: 'Anna antwortet nicht — sie wird ihr Handy wohl im Büro vergessen haben.', tr: 'Anna yanıt vermiyor — telefonunu herhâlde ofiste unutmuştur.' },
        ],
      },
    ],
    quiz: [
      {
        prompt: '"Bis morgen Abend ___ ich alle Aufgaben erledigt ___." (Futur II)',
        options: ['werde / haben', 'habe / werden', 'bin / worden'],
        correct: 0,
        explanation: 'Futur II: 2. sırada "werden" (werde), en sonda "Partizip II + haben/sein" (erledigt haben).',
      },
      {
        prompt: '"Er wird wohl schon nach Hause ___ ___." (gehen — hareket fiili, geçmiş tahmini)',
        options: ['gegangen haben', 'gegangen sein', 'gehen sein'],
        correct: 1,
        explanation: '"gehen" yardımcı fiil olarak "sein" alır: gegangen sein.',
      },
    ],
  },

  // B2.2 (+1 -> num 4)
  {
    slug: 'irreal-kosul-ve-karsilastirma-als-ob',
    level: 'B2.2',
    num: 4,
    title: 'Geçmişte Gerçek Dışı Koşul (Konjunktiv II Vergangenheit) ve "als ob"',
    shortDesc:
      '"Daha erken çıksaydım trene yetişirdim" (hätte/wäre + P.II) ve "Sanki her şeyi biliyormuş gibi konuşuyor" (als ob / als wenn).',
    readMinutes: 7,
    searchKeywords: 'konjunktiv ii vergangenheit irreal kosul hatte ware partizip als ob als wenn b2.2',
    published: true,
    summaryPoints: [
      'Geçmişe dair gerçek dışı pişmanlık/koşul: "hätte / wäre + Partizip II" ("Wenn ich früher aufgestanden wäre, hätte ich den Zug nicht verpasst").',
      '"wenn" bağlacı atılırsa çekimli "hätte/wäre" cümlenin en başına gelir ("Hätte ich das gewusst, wäre ich gekommen!").',
      '"als ob / als wenn" ("sanki …-mış gibi") yan cümle kurar ve daima Konjunktiv II (veya I) ile kullanılır.',
    ],
    sections: [
      {
        id: 'irreal-gecmis',
        no: '01',
        title: 'Şimdiki vs. Geçmiş Konjunktiv II',
        paragraphs: [
          'Şimdiki hayal (würde/hätte/wäre) ile artık değiştirilemeyen geçmiş pişmanlık (hätte/wäre + P.II) arasındaki net fark:',
        ],
        table: {
          headers: ['Zaman', 'Yapı', 'Örnek'],
          rows: [
            ['Şimdi / Gelecek', 'hätte/wäre/würde + Inf.', 'Wenn ich Zeit hätte, würde ich mitkommen.'],
            ['Geçmiş (Değiştirilemez)', 'hätte/wäre + Partizip II', 'Wenn ich Zeit gehabt hätte, wäre ich mitgekommen.'],
            ['"wenn"siz Devrik', 'Hätte/Wäre … , …', 'Hätte ich das gewusst, hätte ich dich angerufen.'],
            ['als ob (sanki)', 'als ob + … + K-II (sonda)', 'Er tut so, als ob er nichts gehört hätte.'],
          ],
        },
      },
      {
        id: 'als-ob-ornekler',
        no: '02',
        title: 'Örnek Cümleler',
        paragraphs: ['İki kalıbı doğal bağlamlarda incele:'],
        examples: [
          { de: 'Wären wir fünf Minuten früher losgefahren, hätten wir keinen Stau gehabt.', tr: 'Beş dakika daha erken yola çıksaydık trafiğe yakalanmazdık.' },
          { de: 'Es sieht so aus, als ob es gleich regnen würde.', tr: 'Sanki birazdan yağmur yağacakmış gibi görünüyor.' },
          { de: 'Sie spricht so sicher, als ob sie seit Jahren dort leben würde.', tr: 'Sanki yıllardır orada yaşıyormuş gibi kendinden emin konuşuyor.' },
        ],
      },
    ],
    quiz: [
      {
        prompt: '"Daha çok çalışsaydım sınavı geçerdim" (geçmişte olmuş bitmiş) hangisidir?',
        options: [
          'Wenn ich mehr gelernt hätte, hätte ich die Prüfung bestanden.',
          'Wenn ich mehr lerne, bestehe ich die Prüfung.',
          'Wenn ich mehr lernen würde, bestehe ich die Prüfung.',
        ],
        correct: 0,
        explanation: 'Geçmişte gerçek dışı koşulda her iki tarafta da "hätte/wäre + Partizip II" kullanılır.',
      },
      {
        prompt: '"Er lächelt, als ob nichts passiert ___." (passieren — sein ile geçmiş Konjunktiv II)',
        options: ['ist', 'wäre', 'hätte'],
        correct: 1,
        explanation: '"passieren" fiili "sein" alır ve "als ob" Konjunktiv II ister: passiert wäre.',
      },
    ],
  },

  // C1.1 (+2 -> nums 1, 2)
  {
    slug: 'c1-subjektive-ve-akademik-baglaclar',
    level: 'C1.1',
    num: 1,
    title: 'C1 Akademik Bağlaçlar: zumal, sofern, insofern, wenngleich, geschweige denn',
    shortDesc:
      'Üniversite dersleri, bilim makaleleri ve C1/TestDaF sınavlarında argüman derinliği katan yüksek düzey bağlaçlar.',
    readMinutes: 8,
    searchKeywords: 'c1 akademik baglaclar zumal sofern insofern wenngleich obschon geschweige denn c1.1',
    published: true,
    summaryPoints: [
      'zumal ("hele ki / özellikle de … olduğu için"): Zaten güçlü olan bir sebebi ekstra ağırlıkla pekiştirir (fiil sonda).',
      'sofern ("şayet / … koşuluyla") ve insofern (als) ("… bakımından / ölçüsünde"): Koşul ve sınır çizer.',
      'wenngleich / obschon ("her ne kadar …-se de"): "obwohl" bağlacının akademik/edebî eşdeğeridir; "geschweige denn" ("kaldı ki / hele … hiç") olumsuz ifadeyi güçlendirir.',
    ],
    sections: [
      {
        id: 'c1-baglac-tablo',
        no: '01',
        title: '5 Kritik C1 Bağlacı ve Eşdeğerleri',
        paragraphs: [
          'Bu bağlaçlar günlük "weil / wenn / obwohl" üçlüsünü akademik hassasiyete taşır:',
        ],
        table: {
          headers: ['C1 Bağlacı', 'Günlük Eşdeğer', 'Anlam Nüansı', 'Söz Dizimi'],
          rows: [
            ['zumal', 'besonders weil', 'hele ki / üstelik … olduğu için', 'Yan cümle (fiil sonda)'],
            ['sofern', 'wenn / falls', 'şayet / … şartıyla', 'Yan cümle (fiil sonda)'],
            ['wenngleich / obschon', 'obwohl', 'her ne kadar …-se de', 'Yan cümle (fiil sonda)'],
            ['insofern, als', 'in dem Maße, wie', 'şu açıdan ki / … ölçüsünde', 'Yan cümle (fiil sonda)'],
            ['geschweige denn', 'und erst recht nicht', 'kaldı ki / hele … hiç', 'Olumsuz cümleden sonra'],
          ],
        },
      },
      {
        id: 'c1-ornekler',
        no: '02',
        title: 'Makale ve Tartışma Düzeyinde Örnekler',
        paragraphs: ['Her cümledeki mantıksal bağlantıya dikkat ederek incele:'],
        examples: [
          { de: 'Der Vorschlag ist sinnvoll, zumal die Kosten deutlich niedriger liegen.', tr: 'Öneri mantıklı, hele ki maliyetler belirgin biçimde daha düşük olduğu için.' },
          { de: 'Wenngleich erste Erfolge sichtbar sind, bleibt noch viel zu tun.', tr: 'Her ne kadar ilk başarılar görünür olsa da yapılacak çok iş kalıyor.' },
          { de: 'Sofern keine Einwände bestehen, setzen wir den Plan ab Mai um.', tr: 'Şayet bir itiraz yoksa planı Mayıs’tan itibaren uyguluyoruz.' },
          { de: 'Er hatte kaum Zeit zum Lesen, geschweige denn zum Schreiben eines Berichts.', tr: 'Okumaya bile neredeyse vakti yoktu, kaldı ki bir rapor yazmaya.' },
        ],
      },
    ],
    quiz: [
      {
        prompt: '"Die Methode ist effektiv, ___ sie kaum Einarbeitungszeit erfordert." (hele ki / özellikle … olduğu için)',
        options: ['zumal', 'geschweige denn', 'trotzdem'],
        correct: 0,
        explanation: 'Ek ve güçlendirici sebep bildiren yan cümle bağlacı "zumal"dır.',
      },
      {
        prompt: '"geschweige denn" bağlacı hangi tür bir ana cümleden sonra kullanılır?',
        options: ['Sadece emir cümlesinden sonra', 'Olumsuz veya kısıtlayıcı (nicht, kaum, kein) bir ifadeden sonra', 'Sadece gelecek zamandan sonra'],
        correct: 1,
        explanation: '"geschweige denn" (kaldı ki / hele … hiç) daima olumsuz veya "kaum" gibi kısıtlayıcı bir cümleyi pekiştirir.',
      },
    ],
  },
  {
    slug: 'c1-nominalisierung-ve-metin-yogunlugu',
    level: 'C1.1',
    num: 2,
    title: 'C1 Metin Yoğunluğu: angesichts, anhand, infolge, mangels ve İleri Edatlar',
    shortDesc:
      'Akademik makalelerde, sözleşmelerde ve ciddi gazetecilikte tek edatla koca yan cümleleri özetleyen C1 Genitiv edatları.',
    readMinutes: 8,
    searchKeywords: 'c1 genitiv edatlari angesichts anhand infolge mangels zwecks kraft nominalstil c1.1',
    published: true,
    summaryPoints: [
      'angesichts (+Gen.) = "karşısında / göz önünde bulundurulduğunda"; anhand (+Gen.) = "yardımıyla / dayanarak".',
      'infolge (+Gen.) = "sonucunda / neticesinde"; mangels (+Gen.) = "eksikliğinden / yokluğundan dolayı".',
      'Bu edatlar + Nominalstil + Partizipialattribut birleştiğinde C1 akademik Almancanın tam yapısını oluşturur.',
    ],
    sections: [
      {
        id: 'c1-edatlar-tablo',
        no: '01',
        title: '6 Temel C1 Genitiv Edatı',
        paragraphs: [
          'Bu 6 edatı tanımak, uzun akademik paragrafları tek bakışta çözümlemeni sağlar:',
        ],
        table: {
          headers: ['C1 Edatı (+Gen.)', 'Türkçe Karşılık', 'Örnek İsim Öbeği'],
          rows: [
            ['angesichts', 'karşısında / göz önüne alındığında', 'angesichts der steigenden Nachfrage'],
            ['anhand', 'dayanarak / üzerinden / yardımıyla', 'anhand konkreter Daten'],
            ['infolge', 'sonucunda / yüzünden', 'infolge des starken Sturms'],
            ['mangels', 'yokluğundan / eksikliği nedeniyle', 'mangels ausreichender Beweise'],
            ['zwecks', 'amacıyla (resmî)', 'zwecks besserer Übersicht'],
            ['unabhängig von (+Dat.)', '-den bağımsız olarak', 'unabhängig von den Wetterbedingungen'],
          ],
        },
      },
      {
        id: 'c1-edat-ornekler',
        no: '02',
        title: 'C1 Metin Örnekleri',
        paragraphs: ['Uzun ifadeleri nasıl tek solukta netleştirdiklerine dikkat et:'],
        examples: [
          { de: 'Angesichts der aktuellen Entwicklungen muss das Konzept überarbeitet werden.', tr: 'Güncel gelişmeler karşısında konseptin gözden geçirilmesi gerekiyor.' },
          { de: 'Anhand der vorliegenden Studie lässt sich ein klarer Trend erkennen.', tr: 'Eldeki çalışmaya dayanarak net bir eğilim görülebiliyor.' },
          { de: 'Das Verfahren wurde mangels hinreichender Beweise eingestellt.', tr: 'Süreç, yeterli kanıt bulunmaması nedeniyle kapatıldı.' },
        ],
      },
    ],
    quiz: [
      {
        prompt: '"Verilere dayanarak / veriler üzerinden" anlamı için en doğru C1 edatı hangisidir?',
        options: ['mangels der Daten', 'anhand der Daten', 'infolge der Daten'],
        correct: 1,
        explanation: '"anhand + Genitiv" bir kaynak, örnek veya veriye dayanarak açıklama yaparken kullanılır.',
      },
      {
        prompt: '"mangels + Genitiv" hangi anlamı verir?',
        options: ['… sayesinde', '… eksikliğinden / yokluğundan dolayı', '… rağmen'],
        correct: 1,
        explanation: '"mangels" bir şeyin eksikliği veya yokluğu sebebiyle anlamını verir (der Mangel = eksiklik).',
      },
    ],
  },
];
