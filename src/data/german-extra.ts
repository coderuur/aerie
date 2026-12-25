import type { LessonItem } from './lessons';

export const GERMAN_EXTRA_LESSONS: LessonItem[] = [
  // A1.1 (+2 -> nums 7, 8)
  {
    slug: 'sayilar-saatler-tarihler',
    level: 'A1.1',
    num: 7,
    title: 'Sayılar, Saatler, Günler ve Tarihler (um / am / im)',
    shortDesc:
      '21’den 99’a tersten okunan sayılar (einundzwanzig), resmî ve günlük saat söyleme, tarihlerde sıra sayıları.',
    readMinutes: 6,
    searchKeywords: 'sayilar saatler uhrzeit tarihler gunler aylar um am im a1.1',
    published: true,
    summaryPoints: [
      '21–99 arası sayılar birler basamağından okunur: 21 = einundzwanzig ("bir ve yirmi"), 45 = fünfundvierzig.',
      'Saatlerde "um" (um 8 Uhr), gün ve tarihlerde "am" (am Montag, am 5. Mai), ay ve mevsimlerde "im" (im Juli, im Sommer) kullanılır.',
      'Günlük saatte "halb vier" (dördün yarısı) 04:30 DEĞİL, 03:30 demektir — Türkçedeki "üç buçuk"un tam karşılığıdır!',
    ],
    sections: [
      {
        id: 'zaman-edatlari',
        no: '01',
        title: 'Saat, Gün ve Ay Edatları (um · am · im)',
        paragraphs: [
          'Zaman belirtirken sadece üç kısa edat neredeyse tüm ihtiyaçları karşılar:',
        ],
        table: {
          headers: ['Edat', 'Ne zaman?', 'Örnek', 'Türkçe'],
          rows: [
            ['um', 'Tam saatler', 'um 09:30 Uhr', 'saat 09:30’da'],
            ['am', 'Günler, gün bölümleri, tarihler', 'am Freitag / am Abend / am 1. Mai', 'Cuma günü / akşam / 1 Mayıs’ta'],
            ['im', 'Aylar, mevsimler', 'im Oktober / im Winter', 'Ekim’de / kışın'],
            ['— (edatsız)', 'Yıllar (veya im Jahr)', '2026 / im Jahr 2026', '2026’da'],
          ],
        },
        examples: [
          { de: 'Der Kurs beginnt um halb neun.', tr: 'Kurs saat sekiz buçukta (08:30) başlıyor.' },
          { de: 'Am Wochenende fahren wir ans Meer.', tr: 'Hafta sonu denize gidiyoruz.' },
          { de: 'Heute ist der dritte Oktober.', tr: 'Bugün üç Ekim. (1–19 sıra sayısı: -te; 20+: -ste)' },
        ],
        callout: {
          title: 'Dikkat: "halb + sonraki saat"',
          body: 'Almancada "halb" yaklaşan saatin yarısını gösterir: halb acht = 07:30, halb zwölf = 11:30!',
        },
      },
    ],
    quiz: [
      {
        prompt: '"Es ist halb sechs." Saat kaçtır?',
        options: ['06:30', '05:30', '06:15'],
        correct: 1,
        explanation: '"halb sechs" altının yarısı, yani 05:30 (beş buçuk) demektir.',
      },
      {
        prompt: '"___ Dienstag habe ich um 14 Uhr einen Termin." Boşluğa hangi edat gelir?',
        options: ['Um', 'Im', 'Am'],
        correct: 2,
        explanation: 'Haftanın günleriyle her zaman "am" (an + dem) kullanılır: Am Dienstag.',
      },
    ],
  },
  {
    slug: 'emir-kipi-imperativ',
    level: 'A1.1',
    num: 8,
    title: 'Emir Kipi (Imperativ): du, ihr ve Sie ile Rica ve Talimatlar',
    shortDesc:
      'Yol tarifi, yemek tarifi ve günlük ricalarda üç kişiye (sen, sizler, Siz) göre emir kipi kurma kuralı.',
    readMinutes: 5,
    searchKeywords: 'emir kipi imperativ komm kommt kommen sie bitte sei a1.1',
    published: true,
    summaryPoints: [
      'du (sen): "-st" ekini ve "du" zamirini at (du kommst → Komm!). Kök ünlüsü a→ä değişimi varsa Umlaut düşer (du fährst → Fahr!).',
      'ihr (sizler): Sadece "ihr" zamirini at, çekim aynen kalır (ihr kommt → Kommt!).',
      'Sie (resmî Siz): Fiil başa, "Sie" hemen arkasına gelir (Kommen Sie bitte herein!).',
    ],
    sections: [
      {
        id: 'imperativ-tablo',
        no: '01',
        title: 'Üç Kişide Imperativ Tablosu',
        paragraphs: [
          '"bitte" eklemek emir kipini anında kibar bir ricaya dönüştürür:',
        ],
        table: {
          headers: ['Fiil', 'du (sen)', 'ihr (sizler)', 'Sie (Siz - resmî)'],
          rows: [
            ['kommen', 'Komm!', 'Kommt!', 'Kommen Sie!'],
            ['sprechen (e→i)', 'Sprich!', 'Sprecht!', 'Sprechen Sie!'],
            ['fahren (a→ä düşer)', 'Fahr!', 'Fahrt!', 'Fahren Sie!'],
            ['sein (özel)', 'Sei!', 'Seid!', 'Seien Sie!'],
          ],
        },
        examples: [
          { de: 'Sprich bitte etwas langsamer!', tr: 'Lütfen biraz daha yavaş konuş!' },
          { de: 'Nehmen Sie die zweite Straße links.', tr: 'Soldan ikinci sokağa dönün (resmî).' },
          { de: 'Seid bitte pünktlich!', tr: 'Lütfen dakik olun! (ihr)' },
        ],
      },
    ],
    quiz: [
      {
        prompt: '"lesen" (du liest) fiilinin "du" (sen oku!) emir biçimi hangisidir?',
        options: ['Les!', 'Lies!', 'Liest!'],
        correct: 1,
        explanation: 'e → ie değişimi Imperativ’de korunur, sadece "-st" ve "du" atılır: Lies!',
      },
    ],
  },

  // A1.2 (+2 -> nums 6, 7)
  {
    slug: 'cogul-kurallari-ve-es-gibt',
    level: 'A1.2',
    num: 6,
    title: 'Çoğul Yapma Kuralları (-e, -er, -n/-en, -s) ve "es gibt" Kalıbı',
    shortDesc:
      'Almancada 5 temel çoğul eki örüntüsü ve Türkçedeki "var / yok" ifadesinin Akkusativ alan karşılığı: es gibt.',
    readMinutes: 6,
    searchKeywords: 'cogul plural kurallari es gibt var yok akkusativ a1.2',
    published: true,
    summaryPoints: [
      'Çoğulda tüm cinsiyetlerin (der, die, das) belirli artikeli "die" olur.',
      'Dişil isimlerin büyük çoğunluğu "-(e)n" (die Lampe → die Lampen), yabancı/kısa kelimeler "-s" (das Auto → die Autos), -er/-el/-en bitişli eril-nötrler ek almaz.',
      '"es gibt" (var) kalıbından sonra gelen isim DAİMA Akkusativ olur: Es gibt einen Park.',
    ],
    sections: [
      {
        id: 'plural-tablo',
        no: '01',
        title: '5 Ana Çoğul Örüntüsü',
        paragraphs: [
          'Yeni kelime öğrenirken artikelle birlikte çoğulunu da göz ucuyla not etmek (das Buch, die Bücher) çok hız kazandırır:',
        ],
        table: {
          headers: ['Çoğul Eki', 'Tipik Grup', 'Örnek (Tekil → Çoğul)'],
          rows: [
            ['-(e)n', 'Çoğu dişil isim (-e, -ung, -heit, -in)', 'die Frage → die Fragen / die Übung → die Übungen'],
            ['-e (bazen Umlaut)', 'Tek heceli eril ve nötr isimler', 'der Tisch → die Tische / der Stuhl → die Stühle'],
            ['-er (sıkça Umlaut)', 'Tek heceli nötr isimler', 'das Buch → die Bücher / das Haus → die Häuser'],
            ['-s', 'Ünlüyle biten yabancı kelimeler', 'das Foto → die Fotos / das Café → die Cafés'],
            ['— (ek yok / Umlaut)', '-er, -el, -en, -chen bitişli isimler', 'der Lehrer → die Lehrer / der Apfel → die Äpfel'],
          ],
        },
        examples: [
          {
            de: 'In dieser Straße gibt es einen kleinen Buchladen.',
            tr: 'Bu caddede küçük bir kitapçı var.',
            marker: {
              label: 'Akk.',
              kind: 'akk',
              name: 'es gibt + Akkusativ',
              tip: '"es gibt" her zaman Akkusativ ister; der Buchladen → einen Buchladen.',
            },
          },
          { de: 'Hier gibt es viele gute Cafés.', tr: 'Burada birçok güzel kafe var.' },
        ],
      },
    ],
    quiz: [
      {
        prompt: '"Gibt es hier ___ Supermarkt (der Supermarkt)?" Boşluğa hangisi gelir?',
        options: ['ein', 'einen', 'einem'],
        correct: 1,
        explanation: '"es gibt" kalıbı her zaman Akkusativ alır; eril "der Supermarkt" → "einen Supermarkt".',
      },
    ],
  },
  {
    slug: 'soru-kelimeleri-ve-baglaclar-und-aber',
    level: 'A1.2',
    num: 7,
    title: 'Ana Cümle Bağlaçları (und, aber, oder, denn, sondern) ve Pozisyon 0',
    shortDesc:
      'Fiilin yerini hiç bozmayan 5 temel bağlaç (ADUSO) ve "aber" ile "sondern" arasındaki net kullanım farkı.',
    readMinutes: 6,
    searchKeywords: 'ana cumle baglaclari aduso und aber oder denn sondern pozisyon 0 a1.2',
    published: true,
    summaryPoints: [
      'ADUSO bağlaçları (aber, denn, und, sondern, oder) 0. pozisyondadır; sonraki cümlede özne 1., fiil 2. sırada normal şekilde devam eder.',
      '"sondern" (aksine / bilakis) yalnızca ilk cümlede OLUMSUZLUK (nicht / kein) varsa ve yerine doğrudan alternatifi koyuyorsan kullanılır.',
      '"aber" (ama/fakat) hem olumlu hem olumsuz cümleden sonra kısıtlama veya karşıtlık ekler.',
    ],
    sections: [
      {
        id: 'aduso-tablo',
        no: '01',
        title: '5 Temel Bağlaç ve aber vs. sondern',
        paragraphs: [
          'Bu 5 bağlacı "weil/dass" gibi yan cümle bağlaçlarıyla karıştırma — burada fiil sona GİTMEZ:',
        ],
        table: {
          headers: ['Bağlaç', 'Anlam', 'Örnek'],
          rows: [
            ['und', 've', 'Ich lese ein Buch und höre Musik.'],
            ['oder', 'veya / ya da', 'Möchtest du Tee oder Kaffee?'],
            ['aber', 'ama / fakat', 'Das Zimmer ist klein, aber es ist hell.'],
            ['denn', 'çünkü (Pozisyon 0)', 'Ich nehme die Jacke mit, denn es ist kalt.'],
            ['sondern', 'değil, aksine (düzeltme)', 'Er wohnt nicht in Bonn, sondern in Köln.'],
          ],
        },
        examples: [
          { de: 'Ich habe kein Auto, aber ich habe ein Fahrrad.', tr: 'Arabam yok ama bisikletim var. (zıt ek bilgi → aber)' },
          { de: 'Das ist kein Tee, sondern Kaffee.', tr: 'Bu çay değil, kahve. (doğrudan düzeltme → sondern)' },
        ],
      },
    ],
    quiz: [
      {
        prompt: '"Ich komme nicht aus Österreich, ___ aus der Schweiz." Boşluğa hangisi gelmelidir?',
        options: ['denn', 'sondern', 'oder'],
        correct: 1,
        explanation: 'İlk yargı olumsuz ("nicht") ve ikinci kısım onu doğrudan düzelttiği için "sondern" kullanılır.',
      },
    ],
  },

  // A2.1 (+2 -> nums 5, 6)
  {
    slug: 'fiil-ve-edatlar-verben-mit-prapositionen',
    level: 'A2.1',
    num: 5,
    title: 'Sabit Edatlı Fiiller (warten auf, denken an) ve da-/wo- Bileşikleri',
    shortDesc:
      'Belirli edatla ayrılmaz ikili olan fiiller ve nesnelere gönderme yaparken kullanılan "darauf / worauf" sistemi.',
    readMinutes: 7,
    searchKeywords: 'verben mit prapositionen warten auf denken an freuen darauf worauf a2.1',
    published: true,
    summaryPoints: [
      'Bazı fiiller sabit bir edat ve sabit bir hâlle ezberlenir: warten auf (+Akk.), denken an (+Akk.), träumen von (+Dat.), sich interessieren für (+Akk.).',
      'Soru sorarken KİŞİ için "Edat + wen/wem" (Auf wen wartest du?), NESNE/DURUM için "wo(r) + Edat" (Worauf wartest du?) kullanılır.',
      'Kısaca gönderme yaparken NESNE/DURUM için "da(r) + Edat" kullanılır (Ich warte darauf). Edat ünlüyle başlıyorsa araya "-r-" girer.',
    ],
    sections: [
      {
        id: 'sabit-edat-tablo',
        no: '01',
        title: 'En Sık 6 Sabit Edatlı Fiil + wo(r)- / da(r)-',
        paragraphs: [
          'Edat ünlü harfle başlıyorsa (an, auf, über) telaffuz kolaylığı için "wo-r-auf" ve "da-r-auf" şeklinde "-r-" kaynaştırma harfi gelir:',
        ],
        table: {
          headers: ['Fiil + Edat + Hâl', 'Anlam', 'Soru (Nesne)', 'Gönderme (Nesne)'],
          rows: [
            ['warten auf + Akk.', 'birini/bir şeyi beklemek', 'Worauf wartest du?', 'Ich warte darauf.'],
            ['denken an + Akk.', 'düşünmek / aklında tutmak', 'Woran denkst du?', 'Ich denke daran.'],
            ['sich interessieren für + Akk.', 'ilgilenmek', 'Wofür interessierst du dich?', 'Ich interessiere mich dafür.'],
            ['sprechen über + Akk.', 'hakkında konuşmak', 'Worüber sprecht ihr?', 'Wir sprechen darüber.'],
            ['träumen von + Dat.', 'hayalini kurmak', 'Wovon träumst du?', 'Ich träume davon.'],
            ['teilnehmen an + Dat.', 'katılmak', 'Woran nimmst du teil?', 'Ich nehme daran teil.'],
          ],
        },
        examples: [
          { de: 'Auf wen wartest du? — Auf meinen Freund.', tr: 'Kimi bekliyorsun? — Arkadaşımı. (Kişi → Auf wen?)' },
          { de: 'Worauf wartest du? — Auf den Bus.', tr: 'Neyi bekliyorsun? — Otobüsü. (Nesne → Worauf?)' },
        ],
      },
    ],
    quiz: [
      {
        prompt: '"___ freust du dich?" (Ne için seviniyorsun — sich freuen auf, nesne/olay) Hangisi doğrudur?',
        options: ['Auf wen', 'Worauf', 'Wofür'],
        correct: 1,
        explanation: 'Olay/nesne sorulurken "wo + r + auf" → "Worauf" kullanılır.',
      },
    ],
  },
  {
    slug: 'indirekte-fragen-ve-es-oznesi',
    level: 'A2.1',
    num: 6,
    title: 'Dolaylı Sorular (Können Sie mir sagen, wo…?) ve "man" / "es" Öznesi',
    shortDesc:
      'Kibar soru sormanın anahtarı olan dolaylı soru yan cümleleri ve genel özne "man" ile hava/durum öznesi "es".',
    readMinutes: 6,
    searchKeywords: 'dolayli sorular indirekte fragen ob w-fragen man es a2.1',
    published: true,
    summaryPoints: [
      'Dolaylı soru bir yan cümledir; çekimli fiil en sona gider ve soru işareti yalnızca ana cümle soruysa konur.',
      'W-sorusu (wo, wann, wie) kendi soru kelimesiyle bağlanır; Evet/Hayır sorusu ise "ob" (-ip -mediği) ile bağlanır.',
      '"man" (insan / genel olarak herkes) daima 3. tekil şahıs gibi çekimlenir (Hier spricht man Deutsch).',
    ],
    sections: [
      {
        id: 'dolayli-tablo',
        no: '01',
        title: 'Doğrudan Soru → Kibar Dolaylı Soru',
        paragraphs: [
          'Yabancı birine adres veya bilgi sorarken dolaylı soru kalıbı anında nezaket kazandırır:',
        ],
        table: {
          headers: ['Doğrudan Soru', 'Dolaylı Soru (Fiil Sonda!)'],
          rows: [
            ['Wo ist der Bahnhof?', 'Können Sie mir sagen, wo der Bahnhof ist?'],
            ['Wann fährt der Zug ab?', 'Weißt du, wann der Zug abfährt?'],
            ['Ist das Museum heute geöffnet?', 'Ich möchte wissen, ob das Museum heute geöffnet ist.'],
          ],
        },
        examples: [
          { de: 'Entschuldigung, können Sie mir sagen, wie spät es ist?', tr: 'Affedersiniz, saatin kaç olduğunu söyleyebilir misiniz?' },
          { de: 'In der Bibliothek darf man nicht laut sprechen.', tr: 'Kütüphanede yüksek sesle konuşulmaz (konuşmak yasaktır).' },
        ],
      },
    ],
    quiz: [
      {
        prompt: '"Kommt er heute?" sorusunu "Ich weiß nicht, ___" ile dolaylı soruya çevir:',
        options: ['dass er heute kommt.', 'ob er heute kommt.', 'ob kommt er heute.'],
        correct: 1,
        explanation: 'Evet/Hayır soruları dolaylı soruya "ob" ile çevrilir ve fiil en sona gider: ob er heute kommt.',
      },
    ],
  },

  // A2.2 (+2 -> nums 5, 6)
  {
    slug: 'plusquamperfekt',
    level: 'A2.2',
    num: 5,
    title: 'Geçmişin Geçmişi (Plusquamperfekt): hatte / war + Partizip II',
    shortDesc:
      'Geçmişteki iki olaydan HANGİSİNİN daha önce bittiğini göstermek — özellikle "nachdem" ve "bevor" ile.',
    readMinutes: 6,
    searchKeywords: 'plusquamperfekt hatte war partizip ii nachdem gecmisin gecmisi a2.2',
    published: true,
    summaryPoints: [
      'Kurulum: Perfekt’teki "habe/bin" yerine Präteritum biçimi olan "hatte / war" + cümle sonunda Partizip II.',
      'İki geçmiş olay arasında zaman sırası kurar: Önce biten olay Plusquamperfekt, sonra olan olay Präteritum/Perfekt olur.',
      '"nachdem" (-dikten sonra) ile geçmişte anlatım yaparken yan cümlede Plusquamperfekt standarttır.',
    ],
    sections: [
      {
        id: 'plusquam-ornekler',
        no: '01',
        title: 'Önce Olan Olay vs. Sonra Olan Olay',
        paragraphs: [
          'Tıpkı İngilizcedeki Past Perfect (had + V3) ve Türkçedeki "-mıştı" gibi çalışır:',
        ],
        table: {
          headers: ['Zaman', 'Örnek (haben)', 'Örnek (sein)'],
          rows: [
            ['Perfekt (Geçmiş)', 'Ich habe gefrühstückt.', 'Der Zug ist abgefahren.'],
            ['Plusquamperfekt (Daha Önce)', 'Ich hatte gefrühstückt.', 'Der Zug war abgefahren.'],
          ],
        },
        examples: [
          { de: 'Nachdem ich gefrühstückt hatte, ging ich zur Arbeit.', tr: 'Kahvaltı ettikten sonra işe gittim. (1. kahvaltı → 2. iş)' },
          { de: 'Als wir am Bahnhof ankamen, war der Zug schon abgefahren.', tr: 'İstasyona vardığımızda tren çoktan kalkmıştı.' },
        ],
      },
    ],
    quiz: [
      {
        prompt: '"Nachdem er das Buch gelesen ___, gab er es mir zurück." Boşluğa hangisi gelmelidir?',
        options: ['hat', 'hatte', 'war'],
        correct: 1,
        explanation: 'Ana cümle geçmiş ("gab") olduğu için "nachdem" yan cümlesi Plusquamperfekt ister; lesen → hatte.',
      },
    ],
  },
  {
    slug: 'futur-i-ve-tahmin',
    level: 'A2.2',
    num: 6,
    title: 'Gelecek Zaman ve Tahmin (Futur I: werden + Infinitiv)',
    shortDesc:
      'Kesin niyet, söz verme, hava/ekonomi tahmini ve şimdiki zaman hakkında varsayım ("Er wird wohl im Stau stehen").',
    readMinutes: 5,
    searchKeywords: 'futur i gelecek zaman werden infinitiv tahmin wohl a2.2',
    published: true,
    summaryPoints: [
      'Yapı: 2. sırada çekimli "werden" (ich werde, du wirst, er wird, wir werden…) + cümle sonunda mastar fiil.',
      'Net zaman zarfı varken (Morgen fliege ich…) Almancada şimdiki zaman da gelecek anlamı verir; Futur I ise niyet, söz veya tahmini güçlendirir.',
      '"wohl / bestimmt / sicher" ile birlikte Futur I, şimdiki ana dair güçlü tahmin de bildirir.',
    ],
    sections: [
      {
        id: 'werden-cekim',
        no: '01',
        title: 'werden Çekimi ve 3 Temel Kullanımı',
        paragraphs: [
          '"du wirst" ve "er/sie/es wird" düzensiz çekimlerine dikkat et:',
        ],
        table: {
          headers: ['Özne', 'werden', 'Örnek', 'İşlev'],
          rows: [
            ['ich', 'werde', 'Ich werde nächstes Jahr B2 bestehen.', 'Karar / hedef'],
            ['du', 'wirst', 'Du wirst das sicher schaffen!', 'Cesaretlendirme / tahmin'],
            ['er / sie / es', 'wird', 'Es wird morgen stark regnen.', 'Hava tahmini'],
            ['wir / sie / Sie', 'werden', 'Wir werden pünktlich ankommen.', 'Söz verme'],
          ],
        },
        examples: [
          { de: 'Wo ist Lukas? — Er wird wohl noch im Büro sein.', tr: 'Lukas nerede? — Herhâlde hâlâ ofistedir. (şimdiki tahmin)' },
          { de: 'Ich verspreche, ich werde dir morgen schreiben.', tr: 'Söz veriyorum, sana yarın yazacağım.' },
        ],
      },
    ],
    quiz: [
      {
        prompt: '"___ du morgen auch kommen?" (werden — du çekimi) Doğru çekim hangisidir?',
        options: ['Werdest', 'Wirst', 'Wird'],
        correct: 1,
        explanation: '"werden" fiilinin "du" çekimi düzensizdir: du wirst.',
      },
    ],
  },

  // B1.1 (+1 -> num 4)
  {
    slug: 'n-deklination',
    level: 'B1.1',
    num: 4,
    title: 'N-Deklination (Zayıf Eril İsimler): der Mensch → den Menschen',
    shortDesc:
      'Sadece belirli bir grup eril ismin Nominativ tekil dışındaki TÜM hâllerde (Akk/Dat/Gen) sonuna -(e)n alma kuralı.',
    readMinutes: 6,
    searchKeywords: 'n-deklination zayif eril isimler mensch student kollege herr name b1.1',
    published: true,
    summaryPoints: [
      'N-Deklination neredeyse tamamen ERİL (der) canlı/meslek isimlerinde görülür (tek nötr istisna: das Herz).',
      'Nominativ tekilde yalın durur (der Student); Akkusativ, Dativ ve Genitiv tekilde sonuna -(e)n eklenir (den/dem/des Studenten).',
      'Kısa tanıma ipucu: "-e" ile biten eril canlı isimler (der Kollege, der Junge, der Kunde) ve "-ent / -ant / -ist / -oge" bitişliler (der Student, der Journalist, der Biologe).',
    ],
    sections: [
      {
        id: 'n-dek-tablo',
        no: '01',
        title: 'Hâllere Göre N-Deklination',
        paragraphs: [
          'Dikkat: "der Name" ve "der Gedanke" Genitiv’de "-ns" alır (des Namens), "der Herr" ise tekilde sadece "-n" alır (den/dem/des Herrn):',
        ],
        table: {
          headers: ['Hâl', 'der Kollege', 'der Student', 'der Name (özel)'],
          rows: [
            ['Nominativ', 'der Kollege', 'der Student', 'der Name'],
            ['Akkusativ', 'den Kollegen', 'den Studenten', 'den Namen'],
            ['Dativ', 'dem Kollegen', 'dem Studenten', 'dem Namen'],
            ['Genitiv', 'des Kollegen', 'des Studenten', 'des Namens'],
          ],
        },
        examples: [
          { de: 'Ich kenne diesen Journalisten persönlich.', tr: 'Bu gazeteciyi şahsen tanıyorum. (Akkusativ → -en)' },
          { de: 'Sie spricht gerade mit dem neuen Kunden.', tr: 'Şu an yeni müşteriyle konuşuyor. (Dativ → -n)' },
        ],
      },
    ],
    quiz: [
      {
        prompt: '"Ich frage ___ ___ (der Kollege — Akkusativ)." Doğru biçim hangisidir?',
        options: ['den Kollege', 'den Kollegen', 'dem Kollege'],
        correct: 1,
        explanation: '"der Kollege" N-Deklination grubundadır; Akkusativ tekilde "-n" alır: den Kollegen.',
      },
    ],
  },

  // B1.2 (+1 -> num 3)
  {
    slug: 'konzessiv-kausal-konsekutiv',
    level: 'B1.2',
    num: 3,
    title: 'Gelişmiş Bağlaçlar: obwohl, trotzdem, deshalb, sodass, falls, indem',
    shortDesc:
      'Sebep, sonuç, karşıtlık, koşul ve yöntem bağlaçları — hangisi yan cümle (fiil sonda), hangisi bağlaç zarfı (fiil 2. sırada)?',
    readMinutes: 7,
    searchKeywords: 'baglaclar obwohl trotzdem deshalb darum sodass falls indem konnektoren b1.2',
    published: true,
    summaryPoints: [
      'obwohl (-e rağmen), sodass (öyle ki), falls (eğer/olursa), indem (-erek/-arak) YAN CÜMLE bağlacıdır → çekimli fiil en sona gider.',
      'trotzdem (buna rağmen) ve deshalb / daher / deswegen (bu yüzden) BAĞLAÇ ZARFIDIR → 1. sırada dururlar ve hemen ardından çekimli fiil (2. sıra) gelir!',
      '"obwohl" ile "trotzdem" aynı mantığı iki farklı cümle yapısıyla anlatır.',
    ],
    sections: [
      {
        id: 'baglac-karsilastirma',
        no: '01',
        title: 'Yan Cümle Bağlacı vs. Bağlaç Zarfı (Pozisyon 1)',
        paragraphs: [
          'B1–B2 kompozisyonlarında aynı cümleyi bu iki gruba dönüştürebilmek çok güçlü bir üslup sağlar:',
        ],
        table: {
          headers: ['İlişki', 'Yan Cümle (Fiil Sonda)', 'Bağlaç Zarfı (Zarf + Fiil + Özne)'],
          rows: [
            ['Karşıtlık', 'Obwohl es regnet, gehen wir spazieren.', 'Es regnet. Trotzdem gehen wir spazieren.'],
            ['Sebep / Sonuç', 'Weil er müde ist, bleibt er zu Hause.', 'Er ist müde. Deshalb bleibt er zu Hause.'],
            ['Sonuç (öyle ki)', 'Er sprach so leise, sodass ich nichts verstand.', '—'],
            ['Yöntem (-erek)', 'Man lernt viel, indem man regelmäßig liest.', '—'],
            ['Koşul (ihtimal)', 'Falls du Fragen hast, ruf mich an.', '—'],
          ],
        },
        examples: [
          { de: 'Es war sehr spät; trotzdem hat sie das Kapitel beendet.', tr: 'Saat çok geç olmuştu; buna rağmen bölümü bitirdi.' },
          { de: 'Du sparst Strom, indem du das Licht ausschaltest.', tr: 'Işığı kapatarak elektrikten tasarruf edersin.' },
        ],
      },
    ],
    quiz: [
      {
        prompt: '"Ich hatte wenig Zeit. ___ habe ich den Text geschrieben." (Buna rağmen) Doğru seçim hangisidir?',
        options: ['Obwohl', 'Trotzdem', 'Indem'],
        correct: 1,
        explanation: 'Hemen ardından çekimli fiil ("habe") geldiği için 1. pozisyon zarfı olan "Trotzdem" gerekir.',
      },
    ],
  },

  // B2.1 (+1 -> num 3)
  {
    slug: 'subjektive-modalverben',
    level: 'B2.1',
    num: 3,
    title: 'Modal Fiillerin Öznel Kullanımı (Tahmin & Söylenti): muss, dürfte, soll, will',
    shortDesc:
      'B2’nin en incelikli konusu: "Er muss das vergessen haben" (%95 tahmin) ve "Er soll in Wien wohnen" (söyleniyor ki…).',
    readMinutes: 7,
    searchKeywords: 'subjektive modalverben tahmin soylenti muss durfte kann soll will b2.1',
    published: true,
    summaryPoints: [
      'Kesinlik merdiveni: muss (~%95 kesin) > müsste/dürfte (~%75 muhtemel) > kann/könnte/mag (~%50 ihtimal) > kann nicht (~%0 imkânsız).',
      'Söylenti / İddia: "soll" = başkaları öyle diyor ("…-diği söyleniyor"); "will" = kendisi öyle iddia ediyor ama şüpheli ("…-diğini ileri sürüyor").',
      'Geçmişe dair tahmin kurarken: Modal fiil + Partizip II + haben/sein (Er muss den Schlüssel verloren haben).',
    ],
    sections: [
      {
        id: 'oznel-tablo',
        no: '01',
        title: 'Kesinlik ve Söylenti Merdiveni',
        paragraphs: [
          'Aynı "Anahtarı evde unuttu" düşüncesinin konuşmacının eminlik derecesine göre nasıl değiştiğine bak:',
        ],
        table: {
          headers: ['Modal', 'Derece / Anlam', 'Örnek'],
          rows: [
            ['muss', '~%95 neredeyse kesin', 'Das Licht brennt — er muss zu Hause sein.'],
            ['dürfte', '~%75 kuvvetle muhtemel', 'Die Prüfung dürfte nicht allzu schwer sein.'],
            ['könnte / mag', '~%50 mümkün / olabilir', 'Sie könnte den Zug verpasst haben.'],
            ['kann nicht', '~%0 imkânsız', 'Das kann nicht wahr sein!'],
            ['soll', 'Başkalarının dediğine göre', 'Das neue Restaurant soll hervorragend sein.'],
            ['will', 'Kendi iddiasına göre (şüpheli)', 'Er will den ganzen Roman in einer Nacht gelesen haben.'],
          ],
        },
      },
    ],
    quiz: [
      {
        prompt: '"Bu filmin çok iyi olduğu söyleniyor (başkalarının yorumu)." Hangi modal fiil doğru anlamı verir?',
        options: ['Der Film will sehr gut sein.', 'Der Film soll sehr gut sein.', 'Der Film darf sehr gut sein.'],
        correct: 1,
        explanation: 'Başkalarından duyulan bilgi / söylenti için öznel "soll" kullanılır.',
      },
    ],
  },

  // B2.2 (+1 -> num 3)
  {
    slug: 'funktionsverbgefuge',
    level: 'B2.2',
    num: 3,
    title: 'İsim-Fiil Kalıpları (Funktionsverbgefüge): Resmî ve Akademik Dil',
    shortDesc:
      'Tek fiil yerine "eine Entscheidung treffen" (karar almak), "zur Verfügung stehen" (emrine amade olmak) gibi B2/C1 sabit kalıpları.',
    readMinutes: 7,
    searchKeywords: 'funktionsverbgefuge nvv entscheidung treffen verfugung stehen in anspruch nehmen b2.2',
    published: true,
    summaryPoints: [
      'Funktionsverbgefüge (isim + anlamı zayıflamış fiil) kalıplarında asıl anlamı İSİM taşır, fiil ise yalnızca zamanı ve çatıyı taşır.',
      'Kalıptaki fiil rastgele değiştirilemez: "eine Entscheidung machen" yanlış, "eine Entscheidung treffen" doğrudur.',
      'Birçok kalıp doğal olarak edilgen anlam taşır: "zur Diskussion stehen" (= diskutiert werden).',
    ],
    sections: [
      {
        id: 'fvg-tablo',
        no: '01',
        title: 'B2 Sınavlarında En Sık Çıkan 7 Kalıp',
        paragraphs: [
          'Bu kalıpları düz fiil eşdeğerleriyle birlikte öğrenmek hem okuma hızını hem yazma kaliteni dramatik biçimde yükseltir:',
        ],
        table: {
          headers: ['Funktionsverbgefüge', 'Düz Fiil Eşdeğeri', 'Türkçe'],
          rows: [
            ['eine Entscheidung treffen', 'entscheiden', 'karar vermek / almak'],
            ['eine Frage stellen', 'fragen', 'soru sormak'],
            ['in Betracht ziehen', 'erwägen', 'göz önünde bulundurmak'],
            ['zur Verfügung stehen', 'verfügbar sein', 'kullanıma hazır olmak'],
            ['in Anspruch nehmen', 'nutzen / brauchen', 'yararlanmak / (zaman) almak'],
            ['Kritik üben an (+Dat.)', 'kritisieren', 'eleştirmek'],
            ['Rücksicht nehmen auf (+Akk.)', 'berücksichtigen', 'dikkate almak / özen göstermek'],
          ],
        },
        examples: [
          { de: 'Wir müssen bald eine klare Entscheidung treffen.', tr: 'Yakında net bir karar vermeliyiz.' },
          { de: 'Bei Rückfragen stehe ich Ihnen gern zur Verfügung.', tr: 'Sorularınız olursa memnuniyetle yardımcı olurum (iş yazışması kalıbı).' },
        ],
      },
    ],
    quiz: [
      {
        prompt: '"Karar vermek" anlamındaki doğru Almanca Funktionsverbgefüge hangisidir?',
        options: ['eine Entscheidung machen', 'eine Entscheidung treffen', 'eine Entscheidung sagen'],
        correct: 1,
        explanation: '"die Entscheidung" her zaman "treffen" fiiliyle eşleşir: eine Entscheidung treffen.',
      },
    ],
  },
];
