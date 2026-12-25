import type { LessonItem } from './lessons';

export const GERMAN_B_LESSONS: LessonItem[] = [
  {
    slug: 'genitiv',
    level: 'B1.1',
    num: 1,
    title: 'Genitiv (İsmin -in Hâli) ve Genitiv Edatları',
    shortDesc:
      'Aidiyet ve isim tamlamalarının resmî/yazılı yapısı (des …-(e)s / der) ile wegen, trotz, während, statt edatları.',
    readMinutes: 7,
    searchKeywords: 'genitiv ismin in hali des der wegen trotz wahrend statt b1.1',
    published: true,
    summaryPoints: [
      'Eril ve nötr isimlerde artikel "des" olur ve ismin sonuna "-s" veya tek heceli/sert bitişlilerde "-es" eklenir (des Tages).',
      'Dişil ve çoğul isimlerde artikel "der" olur; isme ek gelmez.',
      'wegen (yüzünden), trotz (-e rağmen), während (sırasında) ve (an)statt (yerine) edatları standart dilde Genitiv alır.',
    ],
    sections: [
      {
        id: 'genitiv-tablo',
        no: '01',
        title: 'Genitiv Çekim Tablosu ve 4 Büyük Edat',
        paragraphs: [
          'B1 ve B2 sınavlarında Genitiv tamlamaları ve edatları hem okuma parçalarında hem yazma puanında doğrudan fark yaratır:',
        ],
        table: {
          headers: ['Cinsiyet', 'Nominativ', 'Genitiv', 'İsim Son Eki'],
          rows: [
            ['Eril', 'der Tag', 'des Tages', '-(e)s'],
            ['Nötr', 'das Buch', 'des Buches', '-(e)s'],
            ['Dişil', 'die Stadt', 'der Stadt', '—'],
            ['Çoğul', 'die Kinder', 'der Kinder', '—'],
          ],
        },
        examples: [
          {
            de: 'Wegen des starken Regens blieben wir zu Hause.',
            tr: 'Şiddetli yağmur yüzünden evde kaldık.',
            marker: {
              label: 'Gen.',
              kind: 'gen',
              name: 'Genitiv (wegen des Regens)',
              tip: '"wegen" standart Almancada Genitiv alır; eril "der Regen" → "des Regens" olur.',
            },
          },
          {
            de: 'Trotz der langen Reise war sie sehr fit.',
            tr: 'Uzun yolculuğa rağmen çok dinçti.',
            marker: {
              label: 'Gen.',
              kind: 'gen',
              name: 'Dişil Genitiv (der Reise)',
              tip: 'Dişil isimlerde "die" Genitiv hâlinde "der" olur.',
            },
          },
        ],
      },
    ],
    quiz: [
      {
        prompt: '"Trotz ___ schlechten Wetters (das Wetter) gehen wir spazieren." Boşluğa hangisi gelir?',
        options: ['dem', 'des', 'der'],
        correct: 1,
        explanation: '"trotz" Genitiv alır; nötr "das Wetter" Genitiv’de "des … Wetters" olur.',
      },
    ],
  },
  {
    slug: 'passiv',
    level: 'B1.1',
    num: 2,
    title: 'Edilgen Çatı (Passiv): werden + Partizip II ve Durum Edilgeni',
    shortDesc:
      'İşi yapanın değil eylemin öne çıktığı yapılarda şimdiki, geçmiş, modal edilgen ve sein ile durum edilgeni (Zustandspassiv).',
    readMinutes: 8,
    searchKeywords: 'passiv edilgen cati werden worden zustandspassiv von durch b1.1',
    published: true,
    summaryPoints: [
      'Olay edilgeni (Vorgangspassiv) = çekimli "werden" + cümle sonunda Partizip II.',
      'Geçmiş (Präteritum Passiv) = "wurde + Partizip II"; Perfekt Passiv = "ist + Partizip II + worden" ("geworden" değil!).',
      'Eylemi yapan kişi/kurum "von + Dativ", araç/sebep ise "durch + Akkusativ" ile belirtilir.',
    ],
    sections: [
      {
        id: 'passiv-zamanlar',
        no: '01',
        title: 'Zamanlara Göre Edilgen Çatı',
        paragraphs: [
          'Aktif cümledeki Akkusativ nesne, edilgen cümlede yeni özne (Nominativ) olur:',
        ],
        table: {
          headers: ['Zaman', 'Yapı', 'Örnek'],
          rows: [
            ['Präsens Passiv', 'wird + Partizip II', 'Das Haus wird gebaut.'],
            ['Präteritum Passiv', 'wurde + Partizip II', 'Das Haus wurde 2024 gebaut.'],
            ['Perfekt Passiv', 'ist + P.II + worden', 'Das Haus ist renoviert worden.'],
            ['Modal + Passiv', 'Modal + P.II + werden', 'Der Antrag muss ausgefüllt werden.'],
            ['Zustandspassiv (Durum)', 'ist + Partizip II', 'Das Fenster ist geöffnet. (açık durumda)'],
          ],
        },
        examples: [
          { de: 'Der Brief wurde von der Behörde geschickt.', tr: 'Mektup kurum tarafından gönderildi.' },
          { de: 'Die Prüfung kann online gemacht werden.', tr: 'Sınav çevrim içi yapılabilir.' },
        ],
      },
    ],
    quiz: [
      {
        prompt: '"Die E-Mail ist gestern ___ ___." (Perfekt Passiv — gönderildi) Doğru bitiş hangisidir?',
        options: ['geschickt geworden', 'geschickt worden', 'schicken werden'],
        correct: 1,
        explanation: 'Perfekt Passiv yapısında "geworden" değil daima kısa biçim olan "worden" kullanılır.',
      },
    ],
  },
  {
    slug: 'ilgi-cumleleri',
    level: 'B1.1',
    num: 3,
    title: 'İlgi Cümleleri (Relativsätze): der, die, das, dessen, deren',
    shortDesc:
      'İsimleri arka taraftan niteleyen yan cümleler: cinsiyet ve sayı önceki isimden, hâl ise yan cümledeki görevden gelir.',
    readMinutes: 9,
    searchKeywords: 'ilgi cumleleri relativsatz relativpronomen dessen deren denen b1.1',
    published: true,
    summaryPoints: [
      'İlgi zamirinin cinsiyeti ve sayısı (tekil/çoğul) nitelediği isme, hâli (Nom/Akk/Dat/Gen) ise yan cümledeki fiil veya edata göre seçilir.',
      'İlgi zamirleri belirli artikellerle neredeyse aynıdır; sadece 4 fark vardır: Dativ çoğul "denen" ve Genitiv "dessen / deren".',
      'İlgi cümlesi bir yan cümledir; iki virgül arasına alınır ve çekimli fiil en sona gider.',
    ],
    sections: [
      {
        id: 'relativ-tablo',
        no: '01',
        title: 'İlgi Zamiri Tablosu (Sadece 4 Özel Biçim!)',
        paragraphs: [
          'Aşağıdaki tabloda belirli artikelden farklı olan 4 hücreye (denen, dessen, deren) odaklanman yeterli:',
        ],
        table: {
          headers: ['Hâl', 'Eril', 'Dişil', 'Nötr', 'Çoğul'],
          rows: [
            ['Nominativ', 'der', 'die', 'das', 'die'],
            ['Akkusativ', 'den', 'die', 'das', 'die'],
            ['Dativ', 'dem', 'der', 'dem', 'denen'],
            ['Genitiv', 'dessen', 'deren', 'dessen', 'deren'],
          ],
        },
        examples: [
          { de: 'Das ist der Kollege, dem ich geholfen habe.', tr: 'Yardım ettiğim iş arkadaşı bu. (eril + helfen → Dativ: dem)' },
          { de: 'Die Freunde, mit denen wir reisen, wohnen in Graz.', tr: 'Birlikte seyahat ettiğimiz arkadaşlar Graz’da yaşıyor. (çoğul + mit → denen)' },
          { de: 'Die Autorin, deren Buch wir lesen, kommt heute.', tr: 'Kitabını okuduğumuz yazar bugün geliyor. (dişil Genitiv → deren)' },
        ],
      },
    ],
    quiz: [
      {
        prompt: '"Die Kinder, ___ ich die Geschichte erzählt habe, waren begeistert." Boşluğa hangisi gelir?',
        options: ['die', 'den', 'denen'],
        correct: 2,
        explanation: 'Çoğul "die Kinder" + "erzählen + Dativ" → ilgi zamiri Dativ çoğulda "denen" olur.',
      },
    ],
  },
  {
    slug: 'zu-infinitiv',
    level: 'B1.2',
    num: 1,
    title: 'zu + Infinitiv, um … zu, ohne … zu ve statt … zu',
    shortDesc:
      'İkinci eylemi "zu + mastar" ile bağlamak ve amaç (um … zu / damit), eksiklik (ohne … zu) ile alternatif (statt … zu) anlatmak.',
    readMinutes: 7,
    searchKeywords: 'zu infinitiv um zu damit ohne zu statt zu b1.2',
    published: true,
    summaryPoints: [
      'Aynı özneyle amaç bildirirken "um … zu + mastar", özneler farklıysa "damit + yan cümle" kullanılır.',
      'Ayrılabilen fiillerde "zu" ön ek ile kök arasına girer: aufzustehen, einzukaufen, anzurufen.',
      'Modal fiiller, gehen, kommen, fahren, sehen ve hören sonrasında "zu" KULLANILMAZ.',
    ],
    sections: [
      {
        id: 'infinitiv-gruplari',
        no: '01',
        title: 'Dört Mastar Yapısı Karşılaştırması',
        paragraphs: [
          'Mastarlı yapılar cümleyi kısalttığı için B1–B2 yazma sınavlarında çok yüksek puan getirir:',
        ],
        table: {
          headers: ['Yapı', 'Anlam', 'Örnek'],
          rows: [
            ['… zu + Infinitiv', '-meyi / -meye', 'Ich versuche, jeden Tag pünktlich aufzustehen.'],
            ['um … zu + Infinitiv', '-mek için (aynı özne)', 'Ich lerne Deutsch, um in München zu studieren.'],
            ['ohne … zu + Infinitiv', '-meden / -meksizin', 'Er ging weg, ohne sich zu verabschieden.'],
            ['statt … zu + Infinitiv', '-mek yerine', 'Statt fernzusehen, liest sie einen Roman.'],
          ],
        },
        callout: {
          title: 'um … zu vs. damit',
          body: 'Özne aynıysa: "Ich spare Geld, um ein Auto zu kaufen." Özne farklıysa: "Ich erkläre es langsam, damit du es verstehst."',
        },
      },
    ],
    quiz: [
      {
        prompt: '"Er vergisst oft, mich ___." (anrufen — aramak) Doğru "zu" yerleşimi hangisidir?',
        options: ['zu anrufen', 'anzurufen', 'anrufen zu'],
        correct: 1,
        explanation: 'Ayrılabilen fiillerde "zu" daima ön ek ile kök arasına girer: anzurufen.',
      },
    ],
  },
  {
    slug: 'partikuller',
    level: 'B1.2',
    num: 2,
    title: 'Modal Partiküller: doch, mal, ja, eben, halt, wohl',
    shortDesc:
      'Sözlükte tek karşılığı olmayan ama Almancaya duygu, yumuşaklık, şaşkınlık veya kesinlik katan doğal konuşma parçacıkları.',
    readMinutes: 6,
    searchKeywords: 'modal partikuller modalpartikeln doch mal ja eben halt wohl b1.2',
    published: true,
    summaryPoints: [
      'Modal partiküller cümlenin gramerini değiştirmez, konuşmacının tavrını ve duygusunu taşır.',
      'Vurgusuz okunurlar ve cümlenin ortasında (çekimli fiilden sonra, yeni bilgiden önce) dururlar.',
      '"mal" rica ve emirleri yumuşatır; "doch" bilinen bir şeyi hatırlatır veya davet eder; "ja" ortak bilgi veya şaşkınlık bildirir.',
    ],
    sections: [
      {
        id: 'partikul-tablosu',
        no: '01',
        title: 'En Sık 5 Modal Partikülün Tonu',
        paragraphs: [
          'Aynı "Kapıyı kapat" veya "Buraya gel" cümlesinin tek bir partikülle nasıl yumuşadığına bak:',
        ],
        table: {
          headers: ['Partikül', 'Kattığı Duygu / Ton', 'Örnek'],
          rows: [
            ['mal', 'Yumuşatma ("bir / hele")', 'Kannst du mir mal helfen?'],
            ['doch', 'Hatırlatma / sıcak davet ("ya / ama")', 'Komm doch rein! / Das weißt du doch!'],
            ['ja', 'Şaşkınlık veya ortak bilgi ("ya / meğer")', 'Das ist ja eine tolle Überraschung!'],
            ['eben / halt', 'Kabulleniş ("işte, yapacak bir şey yok")', 'Das Wetter ist im November halt so.'],
            ['wohl', 'Tahmin ("herhâlde / galiba")', 'Er hat den Zug wohl verpasst.'],
          ],
        },
      },
    ],
    quiz: [
      {
        prompt: 'Bir ricayı daha dostane ve yumuşak yapmak için "Schau ___ hier!" boşluğuna hangisi en uygundur?',
        options: ['mal', 'trotz', 'weil'],
        correct: 0,
        explanation: '"mal" emir ve ricaları sertlikten çıkarıp samimi hâle getirir: "Schau mal hier!" (Şuraya bir bak!).',
      },
    ],
  },
  {
    slug: 'konjunktiv-i',
    level: 'B2.1',
    num: 1,
    title: 'Konjunktiv I ve Basın / Haber Dili (Dolaylı Aktarım)',
    shortDesc:
      'Gazete, haber bülteni ve akademik özetlerde başkalarının sözünü kendi yorumunu katmadan aktarma kipi.',
    readMinutes: 8,
    searchKeywords: 'konjunktiv i indirekte rede dolayli anlatim haber dili sei habe konne b2.1',
    published: true,
    summaryPoints: [
      'Konjunktiv I, fiilin mastar köküne "-e" (3. tekil) eklenerek kurulur: haben → habe, kommen → komme, können → könne; sein → sei.',
      'Konjunktiv I biçimi şimdiki zamanla (Indikativ) aynı çıkıyorsa (örn. çoğul "sie haben") karışıklığı önlemek için Konjunktiv II’ye ("sie hätten") geçilir.',
      'Aktarılan cümlede "dass" kullanılabilir veya doğrudan düz cümle düzeni korunabilir.',
    ],
    sections: [
      {
        id: 'k1-tablo',
        no: '01',
        title: '3. Tekil Kişide En Sık Konjunktiv I Biçimleri',
        paragraphs: [
          'Haber metinlerinin %90’ında dolaylı aktarım 3. tekil şahıs (er/sie/es/man) üzerinden yapılır:',
        ],
        table: {
          headers: ['Mastar', 'Indikativ (er/sie/es)', 'Konjunktiv I (er/sie/es)', 'Geçmiş (Perfekt K-I)'],
          rows: [
            ['sein', 'ist', 'sei', 'sei gewesen'],
            ['haben', 'hat', 'habe', 'habe gehabt'],
            ['werden', 'wird', 'werde', 'sei geworden'],
            ['können', 'kann', 'könne', 'habe … können'],
            ['sagen', 'sagt', 'sage', 'habe gesagt'],
          ],
        },
        examples: [
          { de: 'Die Ministerin erklärte, die Reform sei notwendig.', tr: 'Bakan, reformun gerekli olduğunu açıkladı.' },
          { de: 'Der Sprecher teilte mit, das Projekt habe bereits begonnen.', tr: 'Sözcü, projenin şimdiden başladığını bildirdi.' },
          { de: 'Die Zeugen sagten, sie hätten nichts gehört.', tr: 'Tanıklar hiçbir şey duymadıklarını söyledi. (sie haben = Indikativ → K-II: hätten)' },
        ],
      },
    ],
    quiz: [
      {
        prompt: '"Er sagt, er ___ heute keine Zeit." (haben — Konjunktiv I) Doğru biçim hangisidir?',
        options: ['hat', 'habe', 'hatte'],
        correct: 1,
        explanation: '3. tekil şahısta "haben" fiilinin Konjunktiv I biçimi "habe"dir.',
      },
    ],
  },
  {
    slug: 'cift-baglaclar',
    level: 'B2.1',
    num: 2,
    title: 'Çift Parçalı Bağlaçlar: sowohl … als auch, weder … noch, je … desto',
    shortDesc:
      'B2 tartışma ve kompozisyonlarının vazgeçilmezi olan iki parçalı bağlaçlar ve "je … desto" özel söz dizimi.',
    readMinutes: 7,
    searchKeywords: 'cift baglaclar zweiteilige konnektoren sowohl als auch weder noch zwar aber je desto b2.1',
    published: true,
    summaryPoints: [
      'sowohl … als auch (hem … hem de), nicht nur … sondern auch (sadece … değil, aynı zamanda …), weder … noch (ne … ne de), entweder … oder (ya … ya da).',
      'zwar … aber ("gerçi … ama") karşıt görüşleri dengeli sunmak için B2 tartışmalarının altın kalıbıdır.',
      'je + Komparativ (yan cümle: fiil sonda), desto + Komparativ (fiil hemen Komparativ’den sonra!).',
    ],
    sections: [
      {
        id: 'cift-tablo',
        no: '01',
        title: '6 Temel Çift Bağlaç ve Örnekleri',
        paragraphs: [
          'Bu bağlaçlar iki düşünceyi akıcı ve profesyonel bir yapıda tek cümleye toplar:',
        ],
        table: {
          headers: ['Bağlaç', 'Türkçe Karşılık', 'Örnek'],
          rows: [
            ['sowohl … als auch', 'hem … hem de', 'Sie spricht sowohl Deutsch als auch Koreanisch.'],
            ['weder … noch', 'ne … ne de', 'Er trinkt weder Kaffee noch schwarzen Tee.'],
            ['entweder … oder', 'ya … ya da', 'Wir fahren entweder mit dem Zug oder mit dem Bus.'],
            ['zwar … aber', 'gerçi … ama', 'Die Wohnung ist zwar klein, aber sehr hell.'],
            ['je … desto', 'ne kadar … o kadar', 'Je mehr man liest, desto größer wird der Wortschatz.'],
          ],
        },
        callout: {
          title: '"je … desto" Söz Dizimi Kuralı',
          body: '"je" yan cümle kurar (fiil sonda: Je früher du anfängst), "desto" ise hemen ardından Komparativ + çekimli fiil ister (desto leichter fällt es dir).',
        },
      },
    ],
    quiz: [
      {
        prompt: '"Je öfter ich übe, desto ___ spreche ich." Boşluğa hangisi gelmelidir?',
        options: ['gut', 'besser', 'am besten'],
        correct: 1,
        explanation: '"je … desto" kalıbında her iki tarafta mutlaka Komparativ (besser) kullanılır.',
      },
    ],
  },
  {
    slug: 'isim-uslubu',
    level: 'B2.2',
    num: 1,
    title: 'İsim Üslubu (Nominalstil) ve Resmî Metin Dönüşümü',
    shortDesc:
      'Yan cümleleri (Verbalstil) akademik, hukuki ve iş dünyası metinlerinde kullanılan yoğun isim öbeklerine (Nominalstil) çevirme sanatı.',
    readMinutes: 8,
    searchKeywords: 'nominalstil verbalstil isim uslubu resmi dil akademi b2.2',
    published: true,
    summaryPoints: [
      'Verbalstil (fiil üslubu) yan cümle bağlaçlarıyla (weil, obwohl, bevor, nachdem), Nominalstil (isim üslubu) ise edat + isim + Genitiv ile kurulur.',
      'weil → wegen (+ Gen.), obwohl → trotz (+ Gen.), bevor → vor (+ Dat.), nachdem → nach (+ Dat.), während → während (+ Gen.).',
      'Fiilden isim türetirken çoğunlukla mastar büyük harfle nötr isim olur (das Lesen) veya -ung ekiyle dişil isim kurulur (die Prüfung).',
    ],
    sections: [
      {
        id: 'donusum-tablosu',
        no: '01',
        title: 'Verbalstil → Nominalstil Dönüşüm Köprüsü',
        paragraphs: [
          'B2.2 okuma ve yazma bölümlerinde aynı anlamın iki farklı üslupta nasıl ifade edildiğini tanımak kritik önemdedir:',
        ],
        table: {
          headers: ['Verbalstil (Bağlaç + Fiil)', 'Nominalstil (Edat + İsim)'],
          rows: [
            ['Weil der Verkehr stark ist, …', 'Wegen des starken Verkehrs …'],
            ['Obwohl das Wetter schlecht war, …', 'Trotz des schlechten Wetters …'],
            ['Bevor das Meeting beginnt, …', 'Vor Beginn des Meetings …'],
            ['Nachdem der Vertrag unterschrieben wurde, …', 'Nach der Unterschrift des Vertrags …'],
            ['Wenn man regelmäßig übt, …', 'Bei regelmäßigem Üben …'],
          ],
        },
      },
    ],
    quiz: [
      {
        prompt: '"Obwohl die Preise steigen" (Fiyatlar artmasına rağmen) cümlesinin Nominalstil karşılığı hangisidir?',
        options: ['Wegen der steigenden Preise', 'Trotz der steigenden Preise', 'Vor den steigenden Preisen'],
        correct: 1,
        explanation: '"obwohl" (rağmen) bağlacının Nominalstil edat karşılığı "trotz + Genitiv"dir.',
      },
    ],
  },
  {
    slug: 'partizipialattribute',
    level: 'B2.2',
    num: 2,
    title: 'Sıfatlaşmış Ortaçlar (Partizip I & II ile Uzun Nitelemeler)',
    shortDesc:
      'Akademik Almancanın alametifarikası: ilgi cümlelerini ismin önüne sıfat gibi paketleyen Partizip I (aktif/süren) ve Partizip II (pasif/bitmiş).',
    readMinutes: 8,
    searchKeywords: 'partizip i ii partizipialattribute ortac sifatlasma akademik almanca b2.2',
    published: true,
    summaryPoints: [
      'Partizip I (Mastar + d, örn. lesend, steigend): Aktif ve aynı anda sürmekte olan eylemi anlatır ("okuyan, artan").',
      'Partizip II (gelesen, gebaut, gelöst): Pasif veya tamamlanmış durumu anlatır ("okunmuş, inşa edilmiş, çözülmüş").',
      'Her iki ortaç da ismin önüne geldiğinde normal sıfat gibi çekimlenir (der schnell fahrende Zug).',
    ],
    sections: [
      {
        id: 'p1-vs-p2',
        no: '01',
        title: 'İlgi Cümlesinden Ortaçlı Nitelemeye',
        paragraphs: [
          'Uzun bir gazete veya üniversite cümlesini çözerken ortacı her zaman sağındaki isimden sola doğru oku:',
        ],
        table: {
          headers: ['İlgi Cümlesi (Relativsatz)', 'Partizipialattribut (İsim Önü)', 'Tür'],
          rows: [
            ['die Preise, die stark steigen', 'die stark steigenden Preise', 'Partizip I (aktif/süren)'],
            ['ein Kind, das ruhig schläft', 'ein ruhig schlafendes Kind', 'Partizip I (aktif/süren)'],
            ['der Bericht, der gestern veröffentlicht wurde', 'der gestern veröffentlichte Bericht', 'Partizip II (pasif/bitmiş)'],
            ['das Problem, das schnell gelöst wurde', 'das schnell gelöste Problem', 'Partizip II (pasif/bitmiş)'],
          ],
        },
        examples: [
          { de: 'Der seit Jahren geplante Bahnhof wird endlich eröffnet.', tr: 'Yıllardır planlanan tren istasyonu nihayet açılıyor.' },
          { de: 'Die in Berlin lebende Künstlerin stellt heute aus.', tr: 'Berlin’de yaşayan sanatçı bugün sergi açıyor.' },
        ],
      },
    ],
    quiz: [
      {
        prompt: '"Gelen tren" (der Zug, der ankommt — aktif/süren) için doğru ortaç hangisidir?',
        options: ['der angekommene Zug', 'der ankommende Zug', 'der ankommen Zug'],
        correct: 1,
        explanation: 'Hâlen gelmekte olan (aktif, eş zamanlı) eylem için Partizip I (-d + sıfat eki) kullanılır: der ankommende Zug.',
      },
    ],
  },
];
