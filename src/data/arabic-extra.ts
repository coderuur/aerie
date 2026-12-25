import type { ArabicLesson } from './arabic';

export const ARABIC_EXTRA_LESSONS: ArabicLesson[] = [
  // A1.1 (+1 -> num 5)
  {
    slug: 'isaret-zamirleri-ar',
    num: 5,
    level: 'A1.1',
    title: 'İşaret İsimleri (هٰذَا / هٰذِهِ / ذٰلِكَ / تِلْكَ) ve Cümle Farkı',
    shortDesc:
      '"Bu bir kitaptır" (هٰذَا كِتَابٌ) ile "bu kitap" (هٰذَا الْكِتَابُ) arasındaki tek "الـ" farkı ve yakın-uzak işaretler.',
    readMinutes: 5,
    searchKeywords: 'isaret isimleri haza hazihi zalike tilke haulai a1.1',
    summaryPoints: [
      'Yakın: هٰذَا (bu - eril), هٰذِهِ (bu - dişil ve insan dışı çoğul!), هٰؤُلَاءِ (bunlar - insan çoğulu).',
      'Uzak: ذٰلِكَ (şu/o - eril), تِلْكَ (şu/o - dişil ve insan dışı çoğul!), أُولٰئِكَ (şunlar - insan çoğulu).',
      'İşaretten sonra gelen isimde "الـ" YOKSA tam cümledir ("هٰذَا كِتَابٌ" = Bu bir kitaptır); "الـ" VARSA öbektir ("هٰذَا الْكِتَابُ" = Bu kitap…).',
    ],
    sections: [
      {
        id: 'isaret-tablo',
        no: '01',
        title: 'Yakın ve Uzak İşaret İsimleri',
        paragraphs: [
          'Dikkat: Arapçada insan dışı çoğullar (kitaplar, evler, kalemler) dişil tekil sayıldığı için "هٰذِهِ" veya "تِلْكَ" alır:',
        ],
        table: {
          headers: ['Konum', 'Eril Tekil', 'Dişil Tekil / Akılsız Çoğul', 'İnsan Çoğulu'],
          rows: [
            ['Yakın (Bu)', 'هٰذَا (hâzâ)', 'هٰذِهِ (hâzihi)', 'هٰؤُلَاءِ (hâulâi)'],
            ['Uzak (Şu/O)', 'ذٰلِكَ (zâlike)', 'تِلْكَ (tilke)', 'أُولٰئِكَ (ulâike)'],
          ],
        },
        examples: [
          { voweled: 'هٰذَا قَلَمٌ جَدِيدٌ.', plain: 'هذا قلم جديد.', translit: 'hâzâ kalemun cedîdun', tr: 'Bu yeni bir kalemdir.' },
          { voweled: 'هٰذَا الْقَلَمُ جَدِيدٌ.', plain: 'هذا القلم جديد.', translit: 'hâze’l-kalemu cedîdun', tr: 'Bu kalem yenidir.' },
          { voweled: 'هٰذِهِ كُتُبٌ مُفِيدَةٌ.', plain: 'هذه كتب مفيدة.', translit: 'hâzihi kutubun mufîdetun', tr: 'Bunlar faydalı kitaplardır. (akılsız çoğul → هٰذِهِ)' },
        ],
      },
    ],
    quiz: [
      {
        prompt: '"تِلْكَ" (tilke) işaret ismi hangisi için kullanılır?',
        options: ['Uzak eril tekil', 'Uzak dişil tekil (ve akılsız çoğul)', 'Yakın insan çoğulu'],
        correct: 1,
        explanation: 'تِلْكَ (şu/o) uzak dişil tekil ve insan dışı çoğullar için kullanılır.',
      },
    ],
  },

  // A1.2 (+1 -> num 4)
  {
    slug: 'sayilar-ve-saatler-ar',
    num: 4,
    level: 'A1.2',
    title: 'Arapça Sayılar (1–100), Cinsiyet Tersliği (3–10) ve Saat Söyleme',
    shortDesc:
      '1–2 sayılarında uyum, 3–10 arası sayılarda ünlü cinsiyet tersliği kuralı ve saatleri sıra sayısıyla söylemek.',
    readMinutes: 7,
    searchKeywords: 'sayilar saatler vahid isnan selase cinsiyet tersligi saah a1.2',
    summaryPoints: [
      '1 ve 2 sayıları sayılan isimle cinsiyet açısından UYUŞUR (كِتَابٌ وَاحِدٌ, سَيَّارَةٌ وَاحِدَةٌ).',
      '3 ile 10 arasındaki sayılar sayılan ismin TEKİLİNİN cinsiyetine TERS olur ve isim çoğul-mecrûr gelir (ثَلَاثَةُ كُتُبٍ = üç kitap; كِتَابٌ eril → sayı dişil ثَلَاثَةُ).',
      'Saatler sıra sayısının dişil biçimiyle söylenir: السَّاعَةُ الثَّالِثَةُ (Saat üç).',
    ],
    sections: [
      {
        id: 'sayilar-tablo',
        no: '01',
        title: '1’den 10’a Temel Sayılar',
        paragraphs: [
          'Günlük hayatta en çok 1–10 sayıları ve saat kalıpları karşına çıkar:',
        ],
        table: {
          headers: ['Rakam', 'Arapça (Dişil / Eril)', 'Okunuş'],
          rows: [
            ['1 / 2', 'وَاحِدٌ / اِثْنَانِ', 'vâhid / isnân'],
            ['3 / 4', 'ثَلَاثَةٌ / أَرْبَعَةٌ', 'selâse / erbaa'],
            ['5 / 6', 'خَمْسَةٌ / سِتَّةٌ', 'hamse / sitte'],
            ['7 / 8', 'سَبْعَةٌ / ثَمَانِيَةٌ', 'seb‘a / semâniye'],
            ['9 / 10', 'تِسْعَةٌ / عَشَرَةٌ', 'tis‘a / aşere'],
          ],
        },
        examples: [
          { voweled: 'ثَلَاثَةُ أَقْلَامٍ', plain: 'ثلاثة أقلام', translit: 'selâsetu eklâmin', tr: 'Üç kalem (قَلَمٌ eril → sayı ة ile dişil)' },
          { voweled: 'ثَلَاثُ سَاعَاتٍ', plain: 'ثلاث ساعات', translit: 'selâsu sâ‘âtin', tr: 'Üç saat (سَاعَةٌ dişil → sayı ة’siz eril)' },
          { voweled: 'السَّاعَةُ الْخَامِسَةُ وَالنِّصْفُ.', plain: 'الساعة الخامسة والنصف.', translit: 'es-sâ‘atu’l-hâmisetu ve’n-nısf', tr: 'Saat beş buçuk.' },
        ],
      },
    ],
    quiz: [
      {
        prompt: '"سَاعَةٌ" (saat — dişil) kelimesiyle "5 saat" nasıl yazılır? (3–10 cinsiyet tersliği)',
        options: ['خَمْسَةُ سَاعَاتٍ', 'خَمْسُ سَاعَاتٍ', 'خَمْسٌ سَاعَةٌ'],
        correct: 1,
        explanation: 'سَاعَةٌ dişil olduğu için 3–10 arası sayı eril (ة’siz) olur: خَمْسُ سَاعَاتٍ.',
      },
    ],
  },

  // A2.1 (+1 -> num 4)
  {
    slug: 'emir-fiili-ar',
    num: 4,
    level: 'A2.1',
    title: 'Emir Fiili (Fi‘l-i Emr): Muzâri Fiilden 2 Adımda Emir Kurma',
    shortDesc:
      'تَكْتُبُ → اُكْتُبْ! Muzâri ön ekini at, sonu cezmle (sükûn), gerekirse başa vasıl hemzesi ekle — hepsi bu kadar.',
    readMinutes: 6,
    searchKeywords: 'emir fiili fili emr uktub izheb iftah muzari cezm a2.1',
    summaryPoints: [
      'Adım 1: 2. tekil muzâri fiilin başındaki "تَـ" harfini at ve son harfi sükûnla (تَكْتُبُ → كْتُبْ).',
      'Adım 2: İlk harf sükûnluysa (okunamıyorsa) başa vasıl elifi ekle: orta harfin harekesi damme (ـُ) ise "اُ" (اُكْتُبْ), fetha veya kesra ise "اِ" (اِذْهَبْ / اِجْلِسْ).',
      'Dişil muhatap için sonuna "ـِي" (اُكْتُبِي), çoğul için "ـُوا" (اُكْتُبُوا) eklenir.',
    ],
    sections: [
      {
        id: 'emir-adimlar',
        no: '01',
        title: 'Muzâri → Emir Dönüşüm Tablosu',
        paragraphs: [
          'Orta kök harfinin harekesine bakarak baştaki elifin "u" mu yoksa "i" mi okunacağını kesin olarak bulursun:',
        ],
        table: {
          headers: ['Muzâri (أَنْتَ)', 'Emir (Eril)', 'Emir (Dişil)', 'Türkçe'],
          rows: [
            ['تَكْتُبُ (orta: u)', 'اُكْتُبْ (uktub)', 'اُكْتُبِي (uktubî)', 'Yaz!'],
            ['تَذْهَبُ (orta: a)', 'اِذْهَبْ (izheb)', 'اِذْهَبِي (izhebî)', 'Git!'],
            ['تَجْلِسُ (orta: i)', 'اِجْلِسْ (iclis)', 'اِجْلِسِي (iclisî)', 'Otur!'],
            ['تَقْرَأُ (orta: a)', 'اِقْرَأْ (ikra’)', 'اِقْرَئِي (ikraî)', 'Oku!'],
          ],
        },
        examples: [
          { voweled: 'اِفْتَحِ الْبَابَ مِنْ فَضْلِكَ.', plain: 'افتح الباب من فضلك.', translit: 'iftahi’l-bâbe min fadlike', tr: 'Lütfen kapıyı aç.' },
          { voweled: 'اِشْرَبِ الْمَاءَ.', plain: 'اشرب الماء.', translit: 'işrabi’l-mâe', tr: 'Suyu iç.' },
        ],
      },
    ],
    quiz: [
      {
        prompt: '"تَدْخُلُ" (giriyorsun — orta harf خ dammeli) fiilinin eril tekil emir hâli hangisidir?',
        options: ['اِدْخُلْ', 'اُدْخُلْ', 'تَدْخُلْ'],
        correct: 1,
        explanation: 'Orta kök harfi dammeli (خُ) olduğu için vasıl elifi de dammeli olur: اُدْخُلْ (udhul = Gir!).',
      },
    ],
  },

  // A2.2 (+2 -> nums 2, 3)
  {
    slug: 'kane-ve-inne',
    num: 2,
    level: 'A2.2',
    title: 'كَانَ (İdi — Geçmiş İsim Cümlesi) ve إِنَّ (Şüphesiz / Ki) Kardeşleri',
    shortDesc:
      'İsim cümlesini geçmişe çeviren كَانَ ile vurgu ve yan cümle kuran إِنَّ / أَنَّ / لٰكِنَّ ailesinin tam ters i‘râb etkisi.',
    readMinutes: 7,
    searchKeywords: 'kane ve kardesleri inne ve kardesleri idi gecmis isim cumlesi enne lakinne a2.2',
    summaryPoints: [
      'كَانَ (kâne = idi) isim cümlesinin başına gelince özneyi dammeli (-u) bırakır, HABERİ fethalı (-a) yapar: كَانَ الطَّقْسُ جَمِيلًا.',
      'إِنَّ (inne = şüphesiz) ve kardeşleri (أَنَّ = ki, لٰكِنَّ = ama, لِأَنَّ = çünkü) bunun TAM TERSİNİ yapar: özneyi fethalı (-a), haberi dammeli (-u) bırakır!',
      'كَانَ fiilinin olumsuz kardeşi لَيْسَ (değildir) de haberi fethalı (-a) yapar.',
    ],
    sections: [
      {
        id: 'kane-inne-tablo',
        no: '01',
        title: 'Aynı Cümlede كَانَ ve إِنَّ Etkisi',
        paragraphs: [
          'Başlangıç cümlemiz: "الطَّقْسُ جَمِيلٌ" (Hava güzeldir — ikisi de dammeli). Şimdi iki aileye bakalım:',
        ],
        table: {
          headers: ['Yapı', 'Özne (İsim)', 'Yüklem (Haber)', 'Örnek'],
          rows: [
            ['Normal İsim Cümlesi', 'Damme (-u)', 'Damme (-u)', 'الطَّقْسُ جَمِيلٌ (Hava güzeldir)'],
            ['كَانَ (ve لَيْسَ)', 'Damme (-u)', 'Fetha (-a)', 'كَانَ الطَّقْسُ جَمِيلًا (Hava güzeldi)'],
            ['إِنَّ / لٰكِنَّ / لِأَنَّ', 'Fetha (-a)', 'Damme (-u)', 'إِنَّ الطَّقْسَ جَمِيلٌ (Hava gerçekten güzel)'],
          ],
        },
        examples: [
          { voweled: 'كُنْتُ فِي أَنْقَرَةَ أَمْسِ.', plain: 'كنت في أنقرة أمس.', translit: 'kuntu fî Ankara emsi', tr: 'Dün Ankara’daydım.' },
          { voweled: 'أَعْرِفُ أَنَّ اللُّغَةَ مُمْتِعَةٌ.', plain: 'أعرف أن اللغة ممتعة.', translit: 'a‘rifu enne’l-lugate mumti‘atun', tr: 'Dilin keyifli olduğunu biliyorum.' },
        ],
      },
    ],
    quiz: [
      {
        prompt: '"كَانَ الْبَيْتُ ___." (Ev büyüktü) كَانَ haberi fethalı (-a) yaptığına göre hangisi doğrudur?',
        options: ['كَبِيرٌ', 'كَبِيرًا', 'كَبِيرٍ'],
        correct: 1,
        explanation: 'كَانَ haberini mansûb (fethalı) yapar: كَانَ الْبَيْتُ كَبِيرًا.',
      },
    ],
  },
  {
    slug: 'sifat-ve-karsilastirma-ar',
    num: 3,
    level: 'A2.2',
    title: 'Sıfatlar, Renkler ve Karşılaştırma Kalıbı (أَفْعَلُ مِنْ — İsm-i Tafdîl)',
    shortDesc:
      'Tek bir 3’lü kök kalıbıyla (أَفْعَلُ) hem "daha büyük" (أَكْبَرُ مِنْ) hem "en büyük" (الْأَكْبَرُ) üretmek.',
    readMinutes: 6,
    searchKeywords: 'sifatlar renkler karsilastirma ismi tafdil efal ekber esgar a2.2',
    summaryPoints: [
      '3 harfli sıfatların karşılaştırma (daha) ve üstünlük (en) biçimi aynı kalıptan ürer: أَفْعَلُ (ef‘alu).',
      'كَبِيرٌ (büyük) → أَكْبَرُ (daha büyük); صَغِيرٌ (küçük) → أَصْغَرُ; جَمِيلٌ (güzel) → أَجْمَلُ; سَرِيعٌ (hızlı) → أَسْرَعُ.',
      '"…-den daha" derken "أَفْعَلُ + مِنْ" (أَكْبَرُ مِنْ) kullanılır; cinsiyete göre değişmez! "En …" derken başına "الـ" veya arkasına izâfet gelir.',
    ],
    sections: [
      {
        id: 'tafdil-tablo',
        no: '01',
        title: 'İsm-i Tafdîl (أَفْعَلُ) Dönüşümleri',
        paragraphs: [
          'Türkçedeki "ekber" (en büyük) ve "asgarî" (en küçük) kelimeleri doğrudan bu kalıptan gelir:',
        ],
        table: {
          headers: ['Sıfat', 'Karşılaştırma (أَفْعَلُ)', 'Okunuş', 'Anlam'],
          rows: [
            ['كَبِيرٌ', 'أَكْبَرُ', 'ekberu', 'daha / en büyük'],
            ['صَغِيرٌ', 'أَصْغَرُ', 'esgaru', 'daha / en küçük'],
            ['جَمِيلٌ', 'أَجْمَلُ', 'ecmelu', 'daha / en güzel'],
            ['سَرِيعٌ', 'أَسْرَعُ', 'esra‘u', 'daha / en hızlı'],
            ['سَهْلٌ', 'أَسْهَلُ', 'eshelu', 'daha / en kolay'],
          ],
        },
        examples: [
          { voweled: 'الْقِطَارُ أَسْرَعُ مِنَ الْحَافِلَةِ.', plain: 'القطار أسرع من الحافلة.', translit: 'el-kıtâru esra‘u mine’l-hâfileti', tr: 'Tren otobüsten daha hızlıdır.' },
          { voweled: 'هٰذِهِ أَجْمَلُ مَدِينَةٍ فِي الْبِلَادِ.', plain: 'هذه أجمل مدينة في البلاد.', translit: 'hâzihi ecmelu medînetin fi’l-bilâd', tr: 'Bu, ülkedeki en güzel şehirdir.' },
        ],
      },
    ],
    quiz: [
      {
        prompt: '"سَهْلٌ" (kolay) sıfatının "daha kolay" (أَفْعَلُ) kalıbındaki karşılığı hangisidir?',
        options: ['أَسْهَلُ', 'سَاهِلٌ', 'مَسْهُولٌ'],
        correct: 0,
        explanation: 'س-ه-ل kökünü أَفْعَلُ kalıbına yerleştirince أَسْهَلُ (eshelu = daha kolay) elde edilir.',
      },
    ],
  },

  // B1.1 (+1 -> num 2 -> note harfi-cerler-ve-irab is num 1? let's verify nums!)
  {
    slug: 'ism-i-mevsul-ar',
    num: 1,
    level: 'B1.1',
    title: 'İlgi Zamirleri (İsm-i Mevsûl: الَّذِي / الَّتِي / الَّذِينَ) ile Uzun Cümleler',
    shortDesc:
      'İngilizcedeki "who/which" ve Türkçedeki "-en/-dığı" ortaçlarının Arapça karşılığı — ve belirsiz isimde neden düşer?',
    readMinutes: 6,
    searchKeywords: 'ismi mevsul ellezi elleti ellezine ilgi zamiri sifat cumlesi b1.1',
    summaryPoints: [
      'Belirli (الـ) bir ismi niteleyen cümle bağlanırken İsm-i Mevsûl kullanılır: الَّذِي (eril tekil), الَّتِي (dişil tekil + akılsız çoğul!), الَّذِينَ (eril insan çoğulu).',
      'İsim BELİRSİZ (tenvînli) ise İsm-i Mevsûl ASLA KULLANILMAZ; cümle doğrudan ismin arkasına gelir ("قَرَأْتُ كِتَابًا يُعْجِبُنِي").',
      'Yan cümlede nitelediği isme dönen bir zamir (âid) bulunur: "الْكِتَابُ الَّذِي قَرَأْتُهُ" (Okuduğum kitap — sonundaki ـهُ = onu).',
    ],
    sections: [
      {
        id: 'mevsul-tablo',
        no: '01',
        title: 'Temel İsm-i Mevsûl Zamirleri',
        paragraphs: [
          'Belirli vs. belirsiz isim ayrımı Arapça gazete ve kitap okurken cümleleri anında çözmeni sağlar:',
        ],
        table: {
          headers: ['İsm-i Mevsûl', 'Okunuş', 'Hangi İsim İçin?'],
          rows: [
            ['الَّذِي', 'ellezî', 'Belirli eril tekil'],
            ['الَّتِي', 'elletî', 'Belirli dişil tekil ve insan dışı çoğul'],
            ['الَّذِينَ', 'ellezîne', 'Belirli eril insan çoğulu'],
            ['(Kullanılmaz!)', '—', 'Belirsiz (tenvînli) tüm isimler'],
          ],
        },
        examples: [
          { voweled: 'هٰذَا هُوَ الْكِتَابُ الَّذِي قَرَأْتُهُ.', plain: 'هذا هو الكتاب الذي قرأته.', translit: 'hâzâ huve’l-kitâbu’llezî kara’tuhu', tr: 'Okuduğum kitap işte budur.' },
          { voweled: 'الْمَدِينَةُ الَّتِي أَسْكُنُ فِيهَا هَادِئَةٌ.', plain: 'المدينة التي أسكن فيها هادئة.', translit: 'el-medînetu’lletî eskunu fîhâ hâdietun', tr: 'İçinde yaşadığım şehir sakindir.' },
        ],
      },
    ],
    quiz: [
      {
        prompt: '"الْكُتُبُ ___ اِشْتَرَيْتُهَا" (Satın aldığım kitaplar — akılsız çoğul) Boşluğa hangisi gelir?',
        options: ['الَّذِي', 'الَّتِي', 'الَّذِينَ'],
        correct: 1,
        explanation: 'İnsan dışı çoğullar (الْكُتُبُ) tekil dişil kabul edildiği için "الَّتِي" kullanılır.',
      },
    ],
  },

  // B1.2 (+1 -> num 1)
  {
    slug: 'fiil-bablari-evzan',
    num: 1,
    level: 'B1.2',
    title: 'Arapça Fiil Babları (Evzân): Tek Kökten Anlam Türetme Mühendisliği',
    shortDesc:
      'I. Babdan X. Baba (فَعَلَ، فَعَّلَ، أَفْعَلَ، تَفَعَّلَ، اِسْتَفْعَلَ) kalıp değiştikçe anlamın matematiksel olarak dönüşmesi.',
    readMinutes: 8,
    searchKeywords: 'fiil bablari evzan mezid bablar feale feale efale tefeale istefale b1.2',
    summaryPoints: [
      'I. Bab (فَعَلَ): Yalın kök fiil (عَلِمَ = bildi).',
      'II. Bab (فَعَّلَ — orta şedde) ve IV. Bab (أَفْعَلَ): Çoğunlukla ettirgen ("yaptırmak / öğretmek"): عَلَّمَ (öğretti), أَعْلَمَ (bildirdi).',
      'V. Bab (تَفَعَّلَ): Dönüşlü ("kendi kendine öğrenmek" → تَعَلَّمَ). X. Bab (اِسْتَفْعَلَ): İstemek/aramak (اِسْتَعْلَمَ = bilgi istedi).',
    ],
    sections: [
      {
        id: 'bab-tablosu',
        no: '01',
        title: 'ع - ل - م (Bilmek) Kökünün 5 Farklı Babı',
        paragraphs: [
          'Türkçedeki "ilim, muallim, talim, istilam, malumat" kelimelerinin tamamı bu bab sisteminin doğrudan ürünleridir:',
        ],
        table: {
          headers: ['Bab', 'Kalıp', 'ع-ل-م Örneği', 'Mastar', 'Anlam Kayması'],
          rows: [
            ['I. Bab', 'فَعَلَ', 'عَلِمَ (alime)', 'عِلْمٌ (ilim)', 'Bildi (temel anlam)'],
            ['II. Bab', 'فَعَّلَ', 'عَلَّمَ (alleme)', 'تَعْلِيمٌ (talim)', 'Öğretti (ettirgen)'],
            ['III. Bab', 'فَاعَلَ', 'كَاتَبَ (kâtebe)', 'مُكَاتَبَةٌ', 'Karşılıklı yazıştı (işteş)'],
            ['V. Bab', 'تَفَعَّلَ', 'تَعَلَّمَ (te‘alleme)', 'تَعَلُّمٌ', 'Öğrendi (dönüşlü)'],
            ['X. Bab', 'اِسْتَفْعَلَ', 'اِسْتَعْلَمَ (ista‘leme)', 'اِسْتِعْلَامٌ', 'Bilgi istedi / danıştı'],
          ],
        },
        examples: [
          { voweled: 'الْمُعَلِّمُ يُعَلِّمُ وَالطَّالِبُ يَتَعَلَّمُ.', plain: 'المعلم يعلم والطالب يتعلم.', translit: 'el-muallimu yu‘allimu ve’t-tâlibu yete‘allemu', tr: 'Öğretmen öğretir (II. Bab), öğrenci öğrenir (V. Bab).' },
          { voweled: 'اِسْتَخْدَمْتُ هٰذَا الْبَرْنَامَجَ.', plain: 'استخدمت هذا البرنامج.', translit: 'istahdemtu hâze’l-bernâmece', tr: 'Bu programı kullandım (X. Bab: اِسْتَخْدَمَ).' },
        ],
      },
    ],
    quiz: [
      {
        prompt: '"اِسْتَفْعَلَ" (X. Bab) kalıbı fiile en sık hangi temel anlamı katar?',
        options: ['Bir şeyi istemek / aramak / kullanmak', 'Sadece renk bildirmek', 'Çoğul yapmak'],
        correct: 0,
        explanation: 'X. Bab (اِسْتَفْعَلَ) çoğunlukla isteme/talep etme anlamı verir: غَفَرَ (bağışladı) → اِسْتَغْفَرَ (bağışlanma diledi).',
      },
    ],
  },

  // B2.1 (+1 -> num 1)
  {
    slug: 'edilgen-ve-masdar-ar',
    num: 1,
    level: 'B2.1',
    title: 'Edilgen Fiil (Meçhul: كُتِبَ / يُكْتَبُ) ve İsm-i Fâil / İsm-i Mef‘ûl',
    shortDesc:
      'Sadece harekeleri değiştirerek fiili edilgen yapmak ve Türkçeden tanıdık "kâtip / mektup, hâkim / mahkûm" türetim şablonu.',
    readMinutes: 7,
    searchKeywords: 'edilgen mechul kutibe yuktebu ismi fail ismi meful mastar b2.1',
    summaryPoints: [
      'Mâzî edilgen (Meçhul): Sondan bir önceki harf KESRA, ondan önceki harekeli harfler DAMME olur (كَتَبَ → كُتِبَ = yazıldı).',
      'Muzâri edilgen: İlk harf DAMME, sondan bir önceki harf FETHA olur (يَكْتُبُ → يُكْتَبُ = yazılıyor/yazılır).',
      'I. Babda İsm-i Fâil (yapan) = فَاعِلٌ (كَاتِبٌ = yazan/kâtip); İsm-i Mef‘ûl (yapılan) = مَفْعُولٌ (مَكْتُوبٌ = yazılmış/mektup).',
    ],
    sections: [
      {
        id: 'mechul-tablo',
        no: '01',
        title: 'Etken → Edilgen ve Sıfat-Fiil Türetimi',
        paragraphs: [
          'Arapça haberlerde "açıldı, imzalandı, duyuruldu" ifadelerinin tamamı bu tek ses kuralıyla kurulur:',
        ],
        table: {
          headers: ['Biçim', 'Etken (Ma‘lûm)', 'Edilgen (Meçhul)', 'Anlam'],
          rows: [
            ['Mâzî (Geçmiş)', 'فَتَحَ (feteha)', 'فُتِحَ (futiha)', 'açtı → açıldı'],
            ['Muzâri (Şimdiki)', 'يَفْتَحُ (yeftehu)', 'يُفْتَحُ (yuftehu)', 'açar → açılır'],
            ['İsm-i Fâil (Yapan)', 'فَاتِحٌ (fâtihun)', '—', 'açan / fetheden'],
            ['İsm-i Mef‘ûl (Yapılan)', '—', 'مَفْتُوحٌ (meftûhun)', 'açılmış / açık'],
          ],
        },
        examples: [
          { voweled: 'فُتِحَ الْمَتْحَفُ الْجَدِيدُ أَمْسِ.', plain: 'فتح المتحف الجديد أمس.', translit: 'futiha’l-methafu’l-cedîdu emsi', tr: 'Yeni müze dün açıldı.' },
          { voweled: 'يُكْتَبُ التَّقْرِيرُ كُلَّ أُسْبُوعٍ.', plain: 'يكتب التقرير كل أسبوع.', translit: 'yuktebu’t-takrîru kulle usbû‘in', tr: 'Rapor her hafta yazılır.' },
        ],
      },
    ],
    quiz: [
      {
        prompt: '"يَقْرَأُ" (okuyor) muzâri fiilinin edilgen (okunuyor) biçimi hangisidir?',
        options: ['يُقْرَأُ (yukra’u)', 'قُرِئَ (kuri’e)', 'قَارِئٌ (kâri’un)'],
        correct: 0,
        explanation: 'Muzâri edilgende ilk harf damme (يُـ), sondan bir önceki harf fetha (ـَ) olur: يُقْرَأُ.',
      },
    ],
  },
];
