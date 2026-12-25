import type { ArabicLesson } from './arabic';

export const ARABIC_C1_LESSONS: ArabicLesson[] = [
  // A1.1 (+1 -> num 6)
  {
    slug: 'gunluk-diyalog-ve-tanisma-ar',
    num: 6,
    level: 'A1.1',
    title: 'Günlük Arapça Diyaloglar: Selamlaşma, Tanışma, Kafe ve Alışveriş',
    shortDesc:
      'Modern Standart Arapçada (Fusha) ilk günden kullanabileceğin temel karşılama, rica, teşekkür ve kafe/çarşı kalıpları.',
    readMinutes: 6,
    searchKeywords: 'gunluk diyalog tanisma kafe alisveris selam merhaba sukran afven a1.1',
    summaryPoints: [
      'Arapça selamlaşmalarda neredeyse her kalıbın geleneksel bir karşılığı vardır: صَبَاحُ الْخَيْرِ → صَبَاحُ النُّورِ.',
      'Kibar rica: "مِنْ فَضْلِكَ" (eril) / "مِنْ فَضْلِكِ" (dişil) = Lütfen; "أُرِيدُ…" = … istiyorum.',
      'Fiyat sorma: "بِكَمْ هٰذَا؟" (Bu ne kadar?) ve hesap isteme: "الْحِسَابُ مِنْ فَضْلِكَ".',
    ],
    sections: [
      {
        id: 'selam-karsilik',
        no: '01',
        title: 'Selamlaşma ve Karşılık Çiftleri',
        paragraphs: [
          'Arap dünyasında selamın karşılığını daha güzel bir ifadeyle vermek kültürel bir inceliktir:',
        ],
        table: {
          headers: ['İfade', 'Geleneksel Karşılığı', 'Türkçe'],
          rows: [
            ['السَّلَامُ عَلَيْكُمْ', 'وَعَلَيْكُمُ السَّلَامُ', 'Selamün aleyküm → Aleyküm selam'],
            ['صَبَاحُ الْخَيْرِ', 'صَبَاحُ النُّورِ', 'Günaydın (hayırlı sabahlar → nurlu sabahlar)'],
            ['مَسَاءُ الْخَيْرِ', 'مَسَاءُ النُّورِ', 'İyi akşamlar'],
            ['شُكْرًا جَزِيلًا', 'عَفْوًا', 'Çok teşekkürler → Rica ederim'],
            ['أَهْلًا وَسَهْلًا', 'أَهْلًا بِكَ / بِكِ', 'Hoş geldiniz → Hoş bulduk'],
          ],
        },
      },
      {
        id: 'kafe-ar',
        no: '02',
        title: 'Kafe ve Alışveriş Diyaloğu (Sesli Dinle)',
        paragraphs: ['Harekeli/harekesiz anahtarını deneyerek günlük cümleleri sesli tekrar et:'],
        examples: [
          { voweled: 'مَرْحَبًا! أُرِيدُ قَهْوَةً وَمَاءً مِنْ فَضْلِكَ.', plain: 'مرحبا! أريد قهوة وماء من فضلك.', translit: 'merhaben! urîdu kahveten ve mâen min fadlike', tr: 'Merhaba! Bir kahve ve su istiyorum lütfen.' },
          { voweled: 'بِكَمْ هٰذَا الْكِتَابُ؟', plain: 'بكم هذا الكتاب؟', translit: 'bi-kem hâze’l-kitâbu?', tr: 'Bu kitap ne kadar?' },
          { voweled: 'الْحِسَابُ مِنْ فَضْلِكَ. شُكْرًا جَزِيلًا!', plain: 'الحساب من فضلك. شكرا جزيلا!', translit: 'el-hisâbu min fadlike. şukren cezîlen!', tr: 'Hesap lütfen. Çok teşekkürler!' },
        ],
      },
    ],
    quiz: [
      {
        prompt: '"صَبَاحُ الْخَيْرِ" (Günaydın) selamının en yaygın geleneksel cevabı hangisidir?',
        options: ['صَبَاحُ النُّورِ', 'الْحِسَابُ', 'بِكَمْ هٰذَا'],
        correct: 0,
        explanation: '"صَبَاحُ الْخَيْرِ" selamına "صَبَاحُ النُّورِ" (sabâhu’n-nûr) şeklinde karşılık verilir.',
      },
      {
        prompt: '"Bu ne kadar?" sorusunun Arapça karşılığı hangisidir?',
        options: ['أَيْنَ هٰذَا؟', 'بِكَمْ هٰذَا؟', 'مَنْ هٰذَا؟'],
        correct: 1,
        explanation: 'Fiyat sorarken "بِكَمْ …؟" (bi-kem = kaça / ne kadar?) kullanılır.',
      },
    ],
  },

  // A1.2 (+1 -> num 5)
  {
    slug: 'zaman-gunler-ve-zarflar-ar',
    num: 5,
    level: 'A1.2',
    title: 'Haftanın Günleri ve Temel Zaman / Yer Zarfları (قَبْلَ / بَعْدَ / أَمَامَ / خَلْفَ)',
    shortDesc:
      'Sayı köklerinden gelen kolay gün adları ve arkasından gelen ismi daima kesralı (-i) yapan yer/zaman zarfları.',
    readMinutes: 6,
    searchKeywords: 'gunler haftanin gunleri zarflar kable bade emame halfe fevka tahte a1.2',
    summaryPoints: [
      'Pazar’dan Perşembe’ye gün adları doğrudan 1’den 5’e kadar sayılardan türer: الْأَحَد (1), الْإِثْنَيْن (2), الثُّلَاثَاء (3), الْأَرْبِعَاء (4), الْخَمِيس (5).',
      'Zaman ve yer zarfları (قَبْلَ önce, بَعْدَ sonra, أَمَامَ önünde, خَلْفَ arkasında, تَحْتَ altında, فَوْقَ üstünde) tıpkı İzâfet gibi arkasından gelen ismi KESRA (-i) yapar!',
    ],
    sections: [
      {
        id: 'zarflar-tablo',
        no: '01',
        title: '6 Temel Zaman ve Yer Zarfı (Zarf-ı Zaman & Mekân)',
        paragraphs: [
          'Bu 6 zarf günlük cümlelerin neredeyse yarısında konum ve zaman bağlantısı kurar:',
        ],
        table: {
          headers: ['Arapça', 'Okunuş', 'Anlam', 'Örnek (Sonu Kesra -i!)'],
          rows: [
            ['قَبْلَ / بَعْدَ', 'kable / ba‘de', 'önce / sonra', 'بَعْدَ الدَّرْسِ (dersten sonra)'],
            ['أَمَامَ / خَلْفَ', 'emâme / halfe', 'önünde / arkasında', 'أَمَامَ الْمَكْتَبَةِ (kütüphanenin önünde)'],
            ['فَوْقَ / تَحْتَ', 'fevka / tahte', 'üstünde / altında', 'تَحْتَ الشَّجَرَةِ (ağacın altında)'],
            ['بَيْنَ / بِجَانِبِ', 'beyne / bi-cânibi', 'arasında / yanında', 'بِجَانِبِ الْمَحَطَّةِ (istasyonun yanında)'],
          ],
        },
      },
      {
        id: 'zarf-ornekler',
        no: '02',
        title: 'Örnek Cümleler',
        paragraphs: ['Zarftan hemen sonra gelen belirli ismin son harekesinin kesra (-i) olduğuna dikkat et:'],
        examples: [
          { voweled: 'نَلْتَقِي يَوْمَ الْخَمِيسِ بَعْدَ الظُّهْرِ.', plain: 'نلتقي يوم الخميس بعد الظهر.', translit: 'neltekî yevme’l-hamîsi ba‘de’z-zuhri', tr: 'Perşembe günü öğleden sonra buluşuyoruz.' },
          { voweled: 'الْمَقْهَى أَمَامَ الْجَامِعَةِ.', plain: 'المقهى أمام الجامعة.', translit: 'el-makhâ emâme’l-câmi‘ati', tr: 'Kafe üniversitenin önünde.' },
          { voweled: 'أَقْرَأُ قَلِيلًا قَبْلَ النَّوْمِ.', plain: 'أقرأ قليلا قبل النوم.', translit: 'akra’u kalîlen kable’n-nevmi', tr: 'Uyumadan önce biraz okurum.' },
        ],
      },
    ],
    quiz: [
      {
        prompt: '"بَعْدَ" (sonra) zarfından sonra gelen "الْعَمَل" (iş) kelimesinin son harekesi ne olur?',
        options: ['بَعْدَ الْعَمَلُ (Damme)', 'بَعْدَ الْعَمَلِ (Kesra)', 'بَعْدَ الْعَمَلَ (Fetha)'],
        correct: 1,
        explanation: 'Zaman ve yer zarfları izâfet oluşturduğu için takip eden isim mecrûr (kesra) olur: بَعْدَ الْعَمَلِ.',
      },
      {
        prompt: '"Önünde" anlamındaki yer zarfı hangisidir?',
        options: ['خَلْفَ', 'أَمَامَ', 'تَحْتَ'],
        correct: 1,
        explanation: 'أَمَامَ = önünde, خَلْفَ = arkasında, تَحْتَ = altında.',
      },
    ],
  },

  // A2.1 (+1 -> num 5)
  {
    slug: 'mansub-ve-meczum-muzari',
    num: 5,
    level: 'A2.1',
    title: 'Muzâri Fiilin Son Hâlleri: أَنْ / لَنْ / لِـ (Mansûb) ve لَمْ / لَا (Meczûm)',
    shortDesc:
      'İki fiili "أَنْ" ile bağlamak ("Gitmek istiyorum" → أُرِيدُ أَنْ أَذْهَبَ) ve "لَمْ" ile geçmiş olumsuzluk kurmak.',
    readMinutes: 7,
    searchKeywords: 'mansub meczum muzari en len lem la nahiye fiil baglama a2.1',
    summaryPoints: [
      'Normal (Merfû) muzâri fiil sonu dammelidir: يَكْتُبُ (yazıyor).',
      'أَنْ (-mek/-mak), لَنْ (asla yapmayacak), لِـ (-mek için) gelince sonu FETHA (Mansûb) olur: أُرِيدُ أَنْ أَكْتُبَ.',
      'لَمْ (yapmadı — geçmiş olumsuzluk!) ve yasaklayıcı لَا (yapma!) gelince sonu SÜKÛN (Meczûm) olur: لَمْ يَكْتُبْ / لَا تَكْتُبْ.',
    ],
    sections: [
      {
        id: 'muzari-haller',
        no: '01',
        title: 'Muzâri Fiilin 3 Son Hâli Tek Tabloda',
        paragraphs: [
          'Bu üç basit son hareke değişimi Arapçada mastarlı cümle, amaç, geçmiş olumsuzluk ve yasağı bir arada çözer:',
        ],
        table: {
          headers: ['Hâl', 'Tetikleyen Edatlar', 'يَذْهَبُ Üzerinde', 'Anlam'],
          rows: [
            ['Merfû (Yalın)', 'Edat yok', 'يَذْهَبُ (-u)', 'Gidiyor / gider'],
            ['Mansûb (-a)', 'أَنْ، لَنْ، لِـ، كَيْ', 'أَنْ يَذْهَبَ (-a)', 'Gitmesi / gitmek (لَنْ = gitmeyecek)'],
            ['Meczûm (Sükûn)', 'لَمْ، لَا (yasak)', 'لَمْ يَذْهَبْ (-ْ)', 'Gitmedi! (لَا تَذْهَبْ = Gitme!)'],
          ],
        },
      },
      {
        id: 'mansub-ornekler',
        no: '02',
        title: 'Günlük Örnekler',
        paragraphs: ['İngilizcedeki "want to go" yapısının Arapçada "أُرِيدُ أَنْ أَذْهَبَ" olduğuna dikkat et:'],
        examples: [
          { voweled: 'أُرِيدُ أَنْ أَتَعَلَّمَ اللُّغَةَ الْعَرَبِيَّةَ.', plain: 'أريد أن أتعلم اللغة العربية.', translit: 'urîdu en ete‘alleme’l-lugate’l-arabiyyete', tr: 'Arapça öğrenmek istiyorum.' },
          { voweled: 'لَمْ أَسْمَعْ هٰذَا الْخَبَرَ أَمْسِ.', plain: 'لم أسمع هذا الخبر أمس.', translit: 'lem esma‘ hâze’l-habere emsi', tr: 'Dün bu haberi duymadım. (لَمْ + muzâri = geçmiş olumsuz!)' },
          { voweled: 'لَا تَنْسَ مِفْتَاحَكَ!', plain: 'لا تنس مفتاحك!', translit: 'lâ tense miftâhake!', tr: 'Anahtarını unutma!' },
        ],
      },
    ],
    quiz: [
      {
        prompt: '"لَمْ" edatı muzâri fiilin başına geldiğinde cümleye hangi zamanı ve anlamı katar?',
        options: ['Gelecek olumlu', 'Geçmiş olumsuz ("yapmadı") ve sonunu cezm (sükûn) yapar', 'Şimdiki soru'],
        correct: 1,
        explanation: 'لَمْ + muzâri fiil Fusha’da en standart geçmiş zaman olumsuzluğudur: لَمْ يَكْتُبْ (yazmadı).',
      },
      {
        prompt: '"أُرِيدُ أَنْ أَشْرَب___ شَايًا." ("أَنْ" sonrası fiil sonu)',
        options: ['أَشْرَبُ (-u)', 'أَشْرَبَ (-a)', 'أَشْرَبْ (-ْ)'],
        correct: 1,
        explanation: '"أَنْ" muzâri fiili mansûb (fethalı) yapar: أَنْ أَشْرَبَ.',
      },
    ],
  },

  // A2.2 (+1 -> num 4)
  {
    slug: 'baglaclar-ve-sebep-sonuc-ar',
    num: 4,
    level: 'A2.2',
    title: 'Arapça Bağlaçlar: لِأَنَّ (çünkü), لِذٰلِكَ (bu yüzden), بِالرَّغْمِ مِنْ (-e rağmen)',
    shortDesc:
      'Kısa cümleleri akıcı paragraflara bağlayan temel Arapça sebep, sonuç, zaman ve karşıtlık bağlaçları.',
    readMinutes: 6,
    searchKeywords: 'baglaclar lienne lizalike birragmi min indema lakinne a2.2',
    summaryPoints: [
      'لِأَنَّ (çünkü) ve لٰكِنَّ (fakat) "إِنَّ" kardeşleridir: arkasından zamir bitişebilir (لِأَنَّهُ = çünkü o) veya fethalı isim gelir.',
      'لِذٰلِكَ (bu yüzden), عِنْدَمَا (-dığında), بَيْنَمَا (-iken) doğrudan yeni cümle bağlar.',
      'بِالرَّغْمِ مِنْ (-e rağmen) arkasından İSİM (kesralı) veya "أَنَّ" + cümle alır.',
    ],
    sections: [
      {
        id: 'ar-baglac-tablo',
        no: '01',
        title: '6 Temel Arapça Bağlaç',
        paragraphs: ['Bu 6 bağlacı bildiğinde Arapça metinlerdeki mantık akışını kesintisiz takip edebilirsin:'],
        table: {
          headers: ['Bağlaç', 'Okunuş', 'Anlam', 'Yapı Notu'],
          rows: [
            ['لِأَنَّ', 'li-enne', 'çünkü', 'İsim (fethalı) veya bitişik zamir alır (لِأَنَّنِي)'],
            ['لِذٰلِكَ', 'li-zâlike', 'bu yüzden', 'Sonuç cümlesini başlatır'],
            ['لٰكِنْ / لٰكِنَّ', 'lâkin / lâkinne', 'fakat / ama', 'Karşıtlık kurar'],
            ['عِنْدَمَا', 'indemâ', '-dığında / zaman', 'Fiil cümlesiyle zaman bağlar'],
            ['بَيْنَمَا', 'beynemâ', '-iken / oysa', 'Eş zamanlılık veya kıyas'],
            ['بِالرَّغْمِ مِنْ', 'bi’r-ragmi min', '-e rağmen', 'İsim (mecrûr) veya أَنَّ alır'],
          ],
        },
      },
      {
        id: 'ar-baglac-ornek',
        no: '02',
        title: 'Bileşik Cümle Örnekleri',
        paragraphs: ['Bağlaçların cümleleri nasıl akıcılaştırdığını sesli dinle:'],
        examples: [
          { voweled: 'أُحِبُّ الْقِرَاءَةَ لِأَنَّهَا تُوَسِّعُ الْأُفُقَ.', plain: 'أحب القراءة لأنها توسع الأفق.', translit: 'uhibbu’l-kırâete li-ennehâ tuvessi‘u’l-ufuka', tr: 'Okumayı seviyorum çünkü ufku genişletiyor.' },
          { voweled: 'كَانَ الْجَوُّ مُمْطِرًا، لِذٰلِكَ بَقِينَا فِي الْبَيْتِ.', plain: 'كان الجو ممطرا، لذلك بقينا في البيت.', translit: 'kâne’l-cevvu mumtıran, li-zâlike bekînâ fi’l-beyti', tr: 'Hava yağmurluydu, bu yüzden evde kaldık.' },
          { voweled: 'بِالرَّغْمِ مِنَ التَّعَبِ، أَكْمَلْتُ الدَّرْسَ.', plain: 'بالرغم من التعب، أكملت الدرس.', translit: 'bi’r-ragmi mine’t-ta‘abi, ekmeltu’d-derse', tr: 'Yorgunluğa rağmen dersi tamamladım.' },
        ],
      },
    ],
    quiz: [
      {
        prompt: '"Bu yüzden / dolayısıyla" anlamındaki sonuç bağlacı hangisidir?',
        options: ['لِذٰلِكَ', 'عِنْدَمَا', 'قَبْلَ'],
        correct: 0,
        explanation: 'لِذٰلِكَ (li-zâlike) "bu yüzden / bu sebeple" anlamına gelir.',
      },
      {
        prompt: '"لِأَنَّ" bağlacı "çünkü ben" şeklinde 1. tekil zamirle nasıl birleşir?',
        options: ['لِأَنَّنِي (veya لِأَنِّي)', 'لِأَنَّهُ', 'لِأَنَّكُمْ'],
        correct: 0,
        explanation: '1. tekil şahıs bitişik zamiriyle لِأَنَّنِي / لِأَنِّي (li-ennenî / li-ennî) olur.',
      },
    ],
  },

  // B1.1 (+1 -> num 3)
  {
    slug: 'illetli-fiiller-ar',
    num: 3,
    level: 'B1.1',
    title: 'İlletli (Zayıf Harfli) Fiiller: قَالَ، كَانَ، مَشَى، وَجَدَ Mantığı',
    shortDesc:
      'Kökünde ا / و / ي (illet harfi) bulunan ve konuşmada en sık geçen fiillerin neden ve nasıl kısaldığını tek mantıkla çöz.',
    readMinutes: 7,
    searchKeywords: 'illetli fiiller ecvef nakis misal kale kane mesha vecede zayif fiiller b1.1',
    summaryPoints: [
      '3 zayıf (illet) harfi vardır: و (vav), ي (ye) ve ا (elif). Kökün başında (Misâl), ortasında (Ecvef) veya sonunda (Nâkıs) bulunabilir.',
      'Ecvef (orta harf zayıf — قَالَ / كَانَ): 1. ve 2. şahıs mâzîde ortadaki uzun ses düşer ve asıl kök ünlüsü çıkar: قَالَ → قُلْتُ (dedim), كَانَ → كُنْتُ (idim).',
      'Misâl (ilk harf و — وَجَدَ / وَصَلَ): Muzâride baştaki "و" düşer: وَجَدَ → يَجِدُ (buluyor), وَصَلَ → يَصِلُ (ulaşıyor).',
    ],
    sections: [
      {
        id: 'illet-gruplari',
        no: '01',
        title: 'Üç Temel İlletli Fiil Grubu',
        paragraphs: [
          'Bütün illetli fiilleri ezberlemek yerine şu 3 örüntüyü tanıman günlük metinlerin %95’ini çözer:',
        ],
        table: {
          headers: ['Tür', 'Mâzî (هُوَ)', 'Mâzî (أَنَا)', 'Muzâri (هُوَ)', 'Anlam'],
          rows: [
            ['Misâl (Başta و)', 'وَصَلَ (vasale)', 'وَصَلْتُ', 'يَصِلُ (و düşer!)', 'ulaşmak'],
            ['Ecvef (Ortada ا←و)', 'قَالَ (kâle)', 'قُلْتُ (kısalır!)', 'يَقُولُ (yekûlu)', 'söylemek'],
            ['Ecvef (Ortada ا←ي)', 'بَاعَ (bâ‘a)', 'بِعْتُ (bi‘tu)', 'يَبِيعُ (yebî‘u)', 'satmak'],
            ['Nâkıs (Sonda ى/ا)', 'مَشَى (meşâ)', 'مَشَيْتُ', 'يَمْشِي (yemşî)', 'yürümek'],
          ],
        },
      },
      {
        id: 'illet-ornekler',
        no: '02',
        title: 'Örnek Cümleler',
        paragraphs: ['Bu fiiller Arapçada en yüksek frekanslı fiiller arasındadır:'],
        examples: [
          { voweled: 'قُلْتُ لَهُ الْحَقِيقَةَ.', plain: 'قلت له الحقيقة.', translit: 'kultu lehu’l-hakîkate', tr: 'Ona gerçeği söyledim.' },
          { voweled: 'يَصِلُ الْقِطَارُ فِي السَّاعَةِ الثَّامِنَةِ.', plain: 'يصل القطار في الساعة الثامنة.', translit: 'yasılu’l-kıtâru fi’s-sâ‘ati’s-sâmineti', tr: 'Tren saat sekizde ulaşıyor.' },
          { voweled: 'مَشَيْنَا فِي شَوَارِعِ الْمَدِينَةِ الْقَدِيمَةِ.', plain: 'مشينا في شوارع المدينة القديمة.', translit: 'meşeynâ fî şevâri‘i’l-medîneti’l-kadîmeti', tr: 'Eski şehrin sokaklarında yürüdük.' },
        ],
      },
    ],
    quiz: [
      {
        prompt: '"وَصَلَ" (ulaştı — Misâl fiil) fiilinin muzâri ("ulaşıyor") biçimi hangisidir?',
        options: ['يَوْصِلُ', 'يَصِلُ', 'يَصُولُ'],
        correct: 1,
        explanation: 'Başı "و" olan Misâl fiillerde muzâride "و" düşer: وَصَلَ → يَصِلُ.',
      },
      {
        prompt: '"قَالَ" (söyledi — Ecvef fiil) fiilinin "أَنَا" (ben söyledim) çekimi hangisidir?',
        options: ['قَالْتُ', 'قُلْتُ', 'يَقُولُتُ'],
        correct: 1,
        explanation: 'Ecvef fiillerde 1. şahıs mâzîde ortadaki uzun elif düşer ve kök ünlüsü gelir: قُلْتُ.',
      },
    ],
  },

  // B1.2 (+1 -> num 2)
  {
    slug: 'kosul-cumleleri-sart-ar',
    num: 2,
    level: 'B1.2',
    title: 'Şart (Koşul) Cümleleri: إِذَا (olursa), إِنْ (eğer) ve لَوْ (keşke / gerçek dışı)',
    shortDesc:
      'Arapçada 3 şart edatı arasındaki kesin ayrım: beklenen koşul (إِذَا), muhtemel koşul (إِنْ) ve imkânsız/geçmiş varsayım (لَوْ … لَـ).',
    readMinutes: 7,
    searchKeywords: 'sart kosul cumleleri iza in lev eger keske b1.2',
    summaryPoints: [
      'إِذَا (izâ): Gerçekleşmesi beklenen / yüksek ihtimalli koşul; ardından çoğunlukla mâzî fiil gelir ama şimdiki/gelecek anlam verir!',
      'إِنْ (in): Belirsiz ihtimal ("eğer … olursa"); muzâri fiilleri cezm (sükûn) yapar.',
      'لَوْ (lev): Gerçek dışı veya geçmişe dönük varsayım ("olsaydı … olurdu"); cevap cümlesinin başına genellikle pekiştirme "لَـ" gelir.',
    ],
    sections: [
      {
        id: 'sart-tablosu',
        no: '01',
        title: 'Üç Temel Şart Edatı (إِذَا · إِنْ · لَوْ)',
        paragraphs: [
          'İngilizcedeki First vs. Second/Third Conditional ayrımı Arapçada doğrudan edat seçimiyle yapılır:',
        ],
        table: {
          headers: ['Edat', 'Okunuş', 'Olasılık / İşlev', 'Cevap İpucu'],
          rows: [
            ['إِذَا', 'izâ', 'Yüksek ihtimal / genel ("-dığında / olursa")', 'İsim cümlesi veya emirde cevap "فَـ" alır'],
            ['إِنْ', 'in', 'Açık ihtimal ("eğer")', 'İki muzâri fiili de meczûm yapar'],
            ['لَوْ', 'lev', 'Gerçek dışı / geçmiş ("olsaydı")', 'Olumlu cevap başına "لَـ" alır'],
          ],
        },
      },
      {
        id: 'sart-ornekler',
        no: '02',
        title: 'Örnek Şart Cümleleri',
        paragraphs: ['"إِذَا" sonrası fiilin şeklen mâzî olup anlamca gelecek verdiğine dikkat et:'],
        examples: [
          { voweled: 'إِذَا دَرَسْتَ جَيِّدًا، نَجَحْتَ فِي الِامْتِحَانِ.', plain: 'إذا درست جيدا، نجحت في الامتحان.', translit: 'izâ dereste ceyyiden, necahte fi’l-imtihâni', tr: 'İyi çalışırsan sınavda başarılı olursun.' },
          { voweled: 'لَوْ كَانَ عِنْدِي وَقْتٌ، لَسَافَرْتُ مَعَكُمْ.', plain: 'لو كان عندي وقت، لسافرت معكم.', translit: 'lev kâne indî vaktun, le-sâfertu me‘akum', tr: 'Vaktim olsaydı sizinle seyahat ederdim.' },
          { voweled: 'إِنْ تَجْتَهِدْ تَنْجَحْ.', plain: 'إن تجتهد تنجح.', translit: 'in tectehid tencah', tr: 'Gayret edersen başarırsın. (Her iki fiil meczûm!)' },
        ],
      },
    ],
    quiz: [
      {
        prompt: 'Gerçek dışı veya geçmişe dönük "olsaydı … olurdu" koşulunda hangi şart edatı kullanılır?',
        options: ['إِذَا', 'لَوْ', 'هَلْ'],
        correct: 1,
        explanation: 'Gerçek dışı varsayımlarda "لَوْ" (ve cevabında "لَـ") kullanılır.',
      },
      {
        prompt: '"إِذَا دَرَسْتَ" kalıbı şeklen mâzî olsa da cümleye hangi anlamı verir?',
        options: ['Sadece uzak geçmiş', 'Şimdiki / gelecek koşul ("çalışırsan")', 'Soru anlamı'],
        correct: 1,
        explanation: 'Arapçada şart edatlarından sonra gelen mâzî fiil anlamı şimdiki/geleceğe çevirir.',
      },
    ],
  },

  // B2.1 (+1 -> num 2)
  {
    slug: 'hal-ve-temyiz-ar',
    num: 2,
    level: 'B2.1',
    title: 'Hâl (جَاءَ ضَاحِكًا — Gülerek Geldi) ve Temyîz (أَكْثَرُ عِلْمًا)',
    shortDesc:
      'Eylemin hangi durumda yapıldığını anlatan Hâl ile karşılaştırma/miktar belirsizliğini gideren Temyîz — ikisi de belirsiz ve fethalı (Mansûb)!',
    readMinutes: 7,
    searchKeywords: 'hal temyiz mansub zarf karsilastirma ekseru ilmen b2.1',
    summaryPoints: [
      'Hâl ("Nasıl?" sorusuna yanıt verir): Eylem anında öznenin veya nesnenin durumunu bildirir; BELİRSİZ ve FETHALI (tenvînli -an) olur: دَخَلَ مُبْتَسِمًا (gülümseyerek girdi).',
      'Temyîz ("Hangi bakımdan?" sorusuna yanıt verir): İsm-i Tafdîl (أَكْثَرُ / أَقَلُّ) ve 11–99 sayılarından sonra gelir; yine BELİRSİZ ve FETHALI olur.',
      'Temyîz kalıbı sayesinde 3’lü kökten türemeyen her sıfatla karşılaştırma yapılabilir: أَكْثَرُ اهْتِمَامًا (daha ilgili).',
    ],
    sections: [
      {
        id: 'hal-temyiz-tablo',
        no: '01',
        title: 'Hâl vs. Temyîz Karşılaştırması',
        paragraphs: ['İkisi de belirsiz ve mansûb (ـًا) görünür ama cümlede cevapladıkları soru farklıdır:'],
        table: {
          headers: ['Yapı', 'Sorduğu Soru', 'Örnek', 'Türkçe'],
          rows: [
            ['Hâl (Durum)', 'Nasıl / hangi hâlde?', 'عَادَ الطَّالِبُ سَعِيدًا.', 'Öğrenci mutlu bir şekilde döndü.'],
            ['Temyîz (Karşılaştırma)', 'Hangi bakımdan?', 'هٰذَا الْكِتَابُ أَكْثَرُ فَائِدَةً.', 'Bu kitap fayda bakımından daha fazla (daha faydalı).'],
            ['Temyîz (11–99 Sayı)', 'Neyden kaç tane?', 'قَرَأْتُ عِشْرِينَ صَفْحَةً.', 'Yirmi sayfa okudum.'],
          ],
        },
      },
      {
        id: 'hal-ornekler',
        no: '02',
        title: 'B2 Örnek Cümleleri',
        paragraphs: ['"أَكْثَرُ + fethalı mastar" kalıbının ne kadar üretken olduğuna dikkat et:'],
        examples: [
          { voweled: 'اِسْتَمَعَ الْجُمْهُورُ إِلَى الْمُحَاضَرَةِ صَامِتًا.', plain: 'استمع الجمهور إلى المحاضرة صامتا.', translit: 'isteme‘a’l-cumhûru ile’l-muhâdarati sâmiten', tr: 'Dinleyiciler konferansı sessizce dinledi. (Hâl)' },
          { voweled: 'تُعَدُّ إِسْطَنْبُولُ أَكْثَرَ الْمُدُنِ تَنَوُّعًا.', plain: 'تعد إسطنبول أكثر المدن تنوعا.', translit: 'tu‘addu İstanbul eksere’l-muduni tenevvu‘an', tr: 'İstanbul çeşitlilik bakımından en zengin şehir sayılır. (Temyîz)' },
        ],
      },
    ],
    quiz: [
      {
        prompt: '"جَاءَ الطِّفْلُ ___." (Çocuk koşarak / gülerek geldi — Hâl)',
        options: ['ضَاحِكٌ', 'ضَاحِكًا', 'الضَّاحِكُ'],
        correct: 1,
        explanation: 'Hâl daima belirsiz ve mansûb (fethalı tenvînli) olur: ضَاحِكًا.',
      },
      {
        prompt: '11–99 arasındaki sayılardan (örn. عِشْرُونَ = 20) sonra gelen sayılan isim hangi hâlde olur?',
        options: ['Çoğul mecrûr', 'Tekil, belirsiz ve fethalı (Temyîz: عِشْرِينَ كِتَابًا)', 'Belirli dammeli'],
        correct: 1,
        explanation: '11–99 arası sayılar tekil, belirsiz mansûb (Temyîz) alır: عِشْرِينَ كِتَابًا.',
      },
    ],
  },

  // B2.2 (+1 -> num 1)
  {
    slug: 'haber-ve-basin-arapcasi',
    num: 1,
    level: 'B2.2',
    title: 'Basın ve Medya Arapçası: Gazete Başlıkları ve Harekesiz Okuma Stratejisi',
    shortDesc:
      'Al Jazeera / BBC Arabic tarzı haber metinlerinde her gün geçen kalıplar (أَكَّدَ أَنَّ، يُتَوَقَّعُ، بِشَأْنِ) ve harekesiz metin çözme yöntemi.',
    readMinutes: 7,
    searchKeywords: 'basin haber medya arapcasi gazete harekesiz okuma ekkede yutevakka b2.2',
    summaryPoints: [
      'Arapça haber başlıkları çoğunlukla fiil cümlesi yerine MASTAR ile başlar ("تَوْقِيعُ اتِّفَاقِيَّةٍ" = Bir anlaşmanın imzalanması).',
      'Haber aktarma fiilleri: أَعْلَنَ (duyurdu), أَكَّدَ (vurguladı/teyit etti), أَشَارَ إِلَى (işaret etti), صَرَّحَ (açıkladı).',
      'Harekesiz metin okurken 3 adım: 1) Ön/son ekleri ayır (الـ / بـ / ات / ون) → 2) 3’lü kökü yakala → 3) Cümledeki görevden harekeyi tahmin et.',
    ],
    sections: [
      {
        id: 'basin-kaliplari',
        no: '01',
        title: 'Medya Arapçasının En Sık 6 Kalıbı',
        paragraphs: ['Bu 6 kalıbı tanıdığında harekesiz bir haber paragrafının iskeletini saniyeler içinde görürsün:'],
        table: {
          headers: ['Kalıp', 'Okunuş', 'Türkçe'],
          rows: [
            ['أَكَّدَ الْمَصْدَرُ أَنَّ…', 'ekkede’l-masdaru enne…', 'Kaynak, … olduğunu teyit etti'],
            ['أَشَارَ التَّقْرِيرُ إِلَى…', 'eşâre’t-takrîru ilâ…', 'Rapor, … hususuna işaret etti'],
            ['مِنَ الْمُتَوَقَّعِ أَنْ…', 'mine’l-mutevakka‘i en…', '… beklenmektedir'],
            ['فِي إِطَارِ…', 'fî itâri…', '… çerçevesinde'],
            ['بِشَأْنِ / حَوْلَ…', 'bi-şe’ni / havle…', '… konusunda / hakkında'],
            ['عَلَى الرَّغْمِ مِنْ…', 'ale’r-ragmi min…', '… olmasına rağmen'],
          ],
        },
      },
      {
        id: 'haber-ornek',
        no: '02',
        title: 'Gerçek Haber Tarzı Örnekler (Harekeleri Kapatıp Dene!)',
        paragraphs: ['Önce harekeli oku, sonra yukarıdan "Harekeler: Gizli" yapıp gazete metni gibi tekrar oku:'],
        examples: [
          { voweled: 'أَعْلَنَتِ الْوِزَارَةُ عَنْ إِطْلَاقِ مَشْرُوعٍ جَدِيدٍ فِي إِطَارِ التَّحَوُّلِ الرَّقْمِيِّ.', plain: 'أعلنت الوزارة عن إطلاق مشروع جديد في إطار التحول الرقمي.', translit: 'a‘leneti’l-vizâretu an itlâki meşrû‘in cedîdin fî itâri’t-tehavuuli’r-rakamî', tr: 'Bakanlık, dijital dönüşüm çerçevesinde yeni bir projenin başlatıldığını duyurdu.' },
          { voweled: 'مِنَ الْمُتَوَقَّعِ أَنْ تَشْهَدَ الْمِنْطَقَةُ انْخِفَاضًا فِي دَرَجَاتِ الْحَرَارَةِ.', plain: 'من المتوقع أن تشهد المنطقة انخفاضا في درجات الحرارة.', translit: 'mine’l-mutevakka‘i en teşhede’l-mıntakatu inhifâdan fî derecâti’l-harârati', tr: 'Bölgede sıcaklıklarda düşüş yaşanması bekleniyor.' },
        ],
      },
    ],
    quiz: [
      {
        prompt: '"فِي إِطَارِ…" medya kalıbının Türkçe karşılığı nedir?',
        options: ['… çerçevesinde / kapsamında', '… aksine', '… öncesinde'],
        correct: 0,
        explanation: 'إِطَار (çerçeve) kelimesinden türeyen "فِي إِطَارِ…" "… çerçevesinde" demektir.',
      },
      {
        prompt: '"… beklenmektedir" anlamındaki yaygın haber girişi hangisidir?',
        options: ['مِنَ الْمُتَوَقَّعِ أَنْ…', 'لَمْ يَتَوَقَّعْ…', 'بِكَمْ هٰذَا…'],
        correct: 0,
        explanation: '"مِنَ الْمُتَوَقَّعِ أَنْ…" (mine’l-mutevakka‘i en) standart haber kalıbıdır.',
      },
    ],
  },

  // C1.1 (+1 -> num 1)
  {
    slug: 'c1-belagat-ve-ileri-uslup-ar',
    num: 1,
    level: 'C1.1',
    title: 'C1 İleri Üslup: أَمَّا … فَـ، لَا سِيَّمَا، مِنْ حَيْثُ ve Akademik Bağlayıcılar',
    shortDesc:
      'Klasik ve modern üst düzey Arapça makalelerin imza kalıpları: konu odaklama (أَمَّا … فَـ) ve akademik vurgu yapıları.',
    readMinutes: 8,
    searchKeywords: 'c1 belagat ileri uslup emma fe la siyyema min haysu akademik arapca c1.1',
    summaryPoints: [
      'أَمَّا … فَـ ("…-ye gelince"): Bir konuyu öne çıkarıp diğerinden ayırmak için kullanılır; cevap bölümünde "فَـ" ZORUNLUDUR!',
      'لَا سِيَّمَا ("özellikle / bilhassa"): Akademik yazıda en güçlü odaklama bağlacıdır.',
      'مِنْ حَيْثُ ("… bakımından / açısından") ve فَضْلًا عَنْ ("…-nin yanı sıra / üstelik") yoğun argüman kurar.',
    ],
    sections: [
      {
        id: 'c1-ar-tablo',
        no: '01',
        title: '5 Üst Düzey C1 Üslup Kalıbı',
        paragraphs: ['Makale, deneme ve ciddi sunumlarda anlatıma klasik ağırlık ve kesinlik kazandırırlar:'],
        table: {
          headers: ['Kalıp', 'Okunuş', 'Türkçe Karşılık'],
          rows: [
            ['أَمَّا … فَـ…', 'emmâ … fe-…', '…-ye gelince, …'],
            ['لَا سِيَّمَا', 'lâ siyyemâ', 'özellikle / bilhassa'],
            ['مِنْ حَيْثُ', 'min haysu', '… bakımından / açısından'],
            ['فَضْلًا عَنْ', 'fadlen an', '…-nin yanı sıra / kaldı ki'],
            ['بِغَضِّ النَّظَرِ عَنْ', 'bi-gaddi’n-nazari an', '…-den bağımsız olarak / göz ardı ederek'],
          ],
        },
      },
      {
        id: 'c1-ar-ornek',
        no: '02',
        title: 'C1 Akademik Örnekler',
        paragraphs: ['"أَمَّا" sonrasında cevap bölümünü başlatan "فَـ" bağlacına dikkat et:'],
        examples: [
          { voweled: 'أَمَّا اللُّغَةُ الْعَرَبِيَّةُ فَتَتَمَيَّزُ بِنِظَامِ الْجُذُورِ الثُّلَاثِيَّةِ.', plain: 'أما اللغة العربية فتتميز بنظام الجذور الثلاثية.', translit: 'emme’l-lugatu’l-arabiyyetu fe-tetemeyyezu bi-nizâmi’l-cuzûri’s-sulâsiyyeti', tr: 'Arapçaya gelince, üçlü kök sistemiyle öne çıkar.' },
          { voweled: 'يُفِيدُ التَّعَلُّمُ الْمُقَارَنُ كَثِيرًا، لَا سِيَّمَا فِي فَهْمِ الْقَوَاعِدِ.', plain: 'يفيد التعلم المقارن كثيرا، لا سيما في فهم القواعد.', translit: 'yufîdu’t-te‘allumu’l-mukârenu kesîran, lâ siyyemâ fî fehmi’l-kavâ‘idi', tr: 'Karşılaştırmalı öğrenme çok faydalıdır, özellikle de grameri anlamada.' },
        ],
      },
    ],
    quiz: [
      {
        prompt: '"أَمَّا" (…-ye gelince) ile başlayan cümlenin haber/cevap bölümünde hangi harf zorunlu olarak gelir?',
        options: ['و (ve)', 'فَـ (fe)', 'لَمْ (lem)'],
        correct: 1,
        explanation: '"أَمَّا … فَـ" ayrılmaz bir ikilidir; cevap bölümü mutlaka "فَـ" ile bağlanır.',
      },
      {
        prompt: '"Özellikle / bilhassa" anlamındaki C1 akademik bağlaç hangisidir?',
        options: ['لَا سِيَّمَا', 'بِكَمْ', 'قَبْلَ'],
        correct: 0,
        explanation: '"لَا سِيَّمَا" (lâ siyyemâ) "özellikle / bilhassa" anlamına gelir.',
      },
    ],
  },
];
