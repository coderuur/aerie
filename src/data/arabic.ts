import { ARABIC_EXTRA_LESSONS } from './arabic-extra';
import { ARABIC_C1_LESSONS } from './arabic-c1';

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
  title: string;
  shortDesc: string;
  readMinutes: number;
  searchKeywords: string;
  summaryPoints: string[];
  sections: {
    id: string;
    no: string;
    title: string;
    paragraphs: string[];
    callout?: { title: string; body: string };
    letterTable?: { name: string; isolated: string; initial: string; medial: string; final: string; sound: string }[];
    table?: { headers: string[]; rows: string[][] };
    examples?: ArabicExample[];
  }[];
  quiz: {
    prompt: string;
    options: string[];
    correct: number;
    explanation: string;
  }[];
}

export const ARABIC_LEVELS = ['A1.1', 'A1.2', 'A2.1', 'A2.2', 'B1.1', 'B1.2', 'B2.1', 'B2.2', 'C1.1'] as const;

const ARABIC_CORE_LESSONS: ArabicLesson[] = [
  {
    slug: 'alfabe-ve-birlesme',
    num: 1,
    level: 'A1.1',
    title: 'Arap Alfabesi: Sağdan Sola ve Harf Birleşme Mantığı',
    shortDesc:
      '28 harfin yalnızca 6 tanesi kendinden sonrakine birleşmez; geri kalanların tamamı tek bir pratik kuralla akar.',
    readMinutes: 6,
    searchKeywords: 'alfabe harfler birlesme rtl sagdan sola a1.1',
    summaryPoints: [
      'Arapça sağdan sola (RTL) yazılır ve okunur; büyük-küçük harf ayrımı yoktur.',
      'Her harf kelimedeki konumuna göre (yalın, başta, ortada, sonda) şekil uyumu gösterir.',
      'Sadece 6 harf (ا د ذ ر ز و) kendinden sonraki (solundaki) harfe birleşmez.',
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
          body: 'Elif (ا), Dal (د), Zel (ذ), Ra (ر), Ze (ز) ve Vav (و) sağdaki (önceki) harfe bağlanır ama solundaki (sonraki) harfe asla bağlanmaz.',
        },
      },
      {
        id: 'ilk-kelimeler',
        no: '02',
        title: 'İlk Okuma Örnekleri (Hareke Anahtarını Dene!)',
        paragraphs: [
          'Yukarıdaki "Harekeler: Açık / Gizli" düğmesiyle sesli işaretleri açıp kapatabilir, hoparlör düğmesine basarak Fusha telaffuzu dinleyebilirsin:',
        ],
        examples: [
          { voweled: 'مَرْحَبًا', plain: 'مرحبا', translit: 'merhaben', tr: 'Merhaba' },
          { voweled: 'شَمْسٌ', plain: 'شمس', translit: 'şemsun', tr: 'Güneş' },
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
        prompt: 'Arapçada "قَلَمٌ" (kalemun) kelimesinin anlamı nedir?',
        options: ['Deniz', 'Kalem', 'Güneş'],
        correct: 1,
        explanation: 'قَلَمٌ (kalem) Türkçeyle aynı kökten gelir ve "kalem" anlamındadır.',
      },
    ],
  },
  {
    slug: 'harekeler-ve-okuma',
    num: 2,
    level: 'A1.1',
    title: 'Harekeler: Kısa Ünlüleri Okumak ve Harekesizliğe Geçmek',
    shortDesc:
      'Fetha (a/e), Kesra (i), Damme (u), Sükûn, Şedde ve Tenvîn işaretlerinin mantığı ve harekesiz metin pratiği.',
    readMinutes: 5,
    searchKeywords: 'harekeler fetha kesra damme sukun sedde tenvin okuma a1.1',
    summaryPoints: [
      'Arapçada kısa ünlüler harf olarak değil, harfin üstüne/altına konan harekelerle yazılır.',
      'Fetha (ـَ) → a/e, Kesra (ـِ) → i, Damme (ـُ) → u/ü sesi verir; Kesra alan Elif hemzesi aşağı yazılır (إِ).',
      'Günlük gazete ve kitaplarda harekeler yazılmaz; bu yüzden Hareke Anahtarı ile erken aşamada pratik yapabilirsin.',
    ],
    sections: [
      {
        id: 'uc-hareke',
        no: '01',
        title: 'Üç Temel Hareke ve Şedde',
        paragraphs: [
          'Aynı "ك ت ب" (k-t-b) kökünün harekeleri değiştiğinde anlamın etken ve edilgen olarak nasıl değiştiğine dikkat et:',
        ],
        examples: [
          { voweled: 'كَتَبَ', plain: 'كتب', translit: 'ke-te-be', tr: 'Yazdı (üç Fetha: etken geçmiş)' },
          { voweled: 'كُتِبَ', plain: 'كتب', translit: 'ku-ti-be', tr: 'Yazıldı (Damme + Kesra + Fetha: edilgen)' },
          { voweled: 'شُكْرًا', plain: 'شكرا', translit: 'şukren', tr: 'Teşekkürler' },
          { voweled: 'مُعَلِّمٌ', plain: 'معلم', translit: 'muallimun', tr: 'Öğretmen (Şedde "ل" harfini çift okutur)' },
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
    slug: 'semsiye-ve-kameriye',
    num: 3,
    level: 'A1.1',
    title: 'Belirlilik Takısı الـ (El-): Şemsî ve Kamerî Harfler',
    shortDesc:
      'İngilizcedeki "the" karşılığı olan "الـ" takısı: neden "el-kamer" (ay) okunurken "eş-şems" (güneş) okunur?',
    readMinutes: 5,
    searchKeywords: 'el takisi belirlilik semsi kameri harfler el-kamer es-sems a1.1',
    summaryPoints: [
      'Belirsiz isim sonunda tenvîn (-un) taşır (كِتَابٌ = bir kitap); başına "الـ" gelince belirli olur ve tenvîn düşer (الْكِتَابُ = kitap).',
      '28 harfin 14’ü Kamerî (Ay), 14’ü Şemsî (Güneş) harftir.',
      'Kamerî harflerde "ل" açıkça okunur (el-kamer); Şemsî harflerde "ل" yazılır ama okunmaz, sonraki harf şeddeli (çift) okunur (eş-şems).',
    ],
    sections: [
      {
        id: 'sems-kamer',
        no: '01',
        title: 'Kamerî vs. Şemsî Okunuş Farkı',
        paragraphs: [
          'Şemsî harfler (ت ث د ذ ر ز س ش ص ض ط ظ ل ن) dilin ön kısmıyla çıktığı için "l" sesi doğal olarak sonraki harfe erir:',
        ],
        examples: [
          { voweled: 'الْقَمَرُ', plain: 'القمر', translit: 'el-kameru', tr: 'Ay (Kamerî: "l" okunur)' },
          { voweled: 'الْكِتَابُ', plain: 'الكتاب', translit: 'el-kitâbu', tr: 'Kitap (Kamerî: "l" okunur)' },
          { voweled: 'الشَّمْسُ', plain: 'الشمس', translit: 'eş-şemsu', tr: 'Güneş (Şemsî: "l" erir, "ş" çiftlenir)' },
          { voweled: 'السَّلَامُ', plain: 'السلام', translit: 'es-selâmu', tr: 'Barış / Selam (Şemsî: "es-selâm")' },
        ],
      },
    ],
    quiz: [
      {
        prompt: '"الشَّمْسُ" kelimesi Fusha’da nasıl telaffuz edilir?',
        options: ['el-şemsu', 'eş-şemsu', 'en-şemsu'],
        correct: 1,
        explanation: 'Şîn (ش) Şemsî harf olduğu için "ل" okunmaz ve şîn çift okunur: eş-şemsu.',
      },
    ],
  },
  {
    slug: 'isim-cumlesi-ve-zamirler',
    num: 4,
    level: 'A1.1',
    title: 'İsim Cümlesi (Mübteda + Haber) ve Kişi Zamirleri',
    shortDesc:
      'Arapçada şimdiki zamanda "olmak (is/am/are)" fiiline gerek yoktur: iki kelimeyi yan yana koyarak tam cümle kur.',
    readMinutes: 6,
    searchKeywords: 'isim cumlesi mubteda haber zamirler ene ente huve hiye a1.1',
    summaryPoints: [
      'Şimdiki zamanda "to be" fiili yazılmaz: "أَنَا طَالِبٌ" (Ben öğrenciyim) sadece iki kelimedir.',
      'Klasik isim cümlesi: Belirli Özne (Mübteda) + Belirsiz Yüklem (Haber) — ikisi cinsiyet ve sayıda uyuşur.',
      'Temel zamirler: أَنَا (ben), أَنْتَ (sen-eril), أَنْتِ (sen-dişil), هُوَ (o-eril), هِيَ (o-dişil), نَحْنُ (biz).',
    ],
    sections: [
      {
        id: 'zamir-tablosu',
        no: '01',
        title: 'Temel Kişi Zamirleri ve İsim Cümleleri',
        paragraphs: [
          'Türkçede "Kitap yeni" derken fiil kullanmadığımız gibi Arapçada da özne belirli (الـ), haber belirsiz (tenvîn) geldiğinde cümle tamamlanır:',
        ],
        table: {
          headers: ['Arapça', 'Okunuş', 'Türkçe'],
          rows: [
            ['أَنَا', 'ene', 'Ben'],
            ['أَنْتَ / أَنْتِ', 'ente / enti', 'Sen (eril / dişil)'],
            ['هُوَ / هِيَ', 'huve / hiye', 'O (eril / dişil)'],
            ['نَحْنُ', 'nahnu', 'Biz'],
            ['أَنْتُمْ / هُمْ', 'entum / hum', 'Siz / Onlar (çoğul)'],
          ],
        },
        examples: [
          { voweled: 'أَنَا طَالِبٌ.', plain: 'أنا طالب.', translit: 'ene tâlibun', tr: 'Ben (erkek) öğrenciyim.' },
          { voweled: 'هِيَ طَالِبَةٌ.', plain: 'هي طالبة.', translit: 'hiye tâlibetun', tr: 'O (kadın) öğrencidir.' },
          { voweled: 'الْبَيْتُ كَبِيرٌ.', plain: 'البيت كبير.', translit: 'el-beytu kebîrun', tr: 'Ev büyüktür.' },
        ],
      },
    ],
    quiz: [
      {
        prompt: '"Ev büyüktür" (İsim cümlesi: belirli özne + belirsiz haber) hangisidir?',
        options: ['الْبَيْتُ الْكَبِيرُ', 'الْبَيْتُ كَبِيرٌ', 'بَيْتٌ الْكَبِيرُ'],
        correct: 1,
        explanation: 'Mübteda belirli (الْبَيْتُ), haber belirsiz (كَبِيرٌ) olduğunda tam cümle olur; ikisi de belirli olursa "büyük ev" sıfat tamlaması olur.',
      },
    ],
  },
  {
    slug: 'turkce-ortak-kokler',
    num: 1,
    level: 'A1.2',
    title: 'Türkçeden Zaten Bildiğin Arapça Kök Sistemi (3 Ünsüz)',
    shortDesc:
      'Arapçada neredeyse her kelime 3 ünsüzlü bir kökten ürer — ve yüzlerce kökü Türkçeden zaten biliyorsun.',
    readMinutes: 6,
    searchKeywords: 'kok sistemi cezr vezin ktb kitap mektup turkce ortak kelimeler a1.2',
    summaryPoints: [
      'Arapça kelimelerin temeli 3 ünsüzlü köktür (cezr); örn. ك-ت-ب = yazmak.',
      'Kök ünsüzlerinin arasına kalıplar (vezinler) girerek birbiriyle bağlantılı yeni kelimeler oluşur.',
      'Türkçedeki kitap, mektup, kâtip ve mektep kelimelerinin tamamı aynı ك-ت-ب kökünden gelir.',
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
          { voweled: 'كِتَابٌ', plain: 'كتاب', translit: 'kitâbun', tr: 'Kitap' },
          { voweled: 'كَاتِبٌ', plain: 'كاتب', translit: 'kâtibun', tr: 'Yazar / Kâtip' },
          { voweled: 'مَكْتَبٌ', plain: 'مكتب', translit: 'mektebun', tr: 'Çalışma masası / Ofis' },
          { voweled: 'مَكْتَبَةٌ', plain: 'مكتبة', translit: 'mektebetun', tr: 'Kütüphane / Kitapçı' },
          { voweled: 'مَكْتُوبٌ', plain: 'مكتوب', translit: 'mektûbun', tr: 'Yazılmış / Mektup' },
        ],
      },
    ],
    quiz: [
      {
        prompt: 'مَكْتَبَةٌ (mektebetun) kelimesi hangi 3 ünsüzlü kökten türemiştir?',
        options: ['س-ل-م (s-l-m)', 'ك-ت-ب (k-t-b)', 'ع-ل-م (a-l-m)'],
        correct: 1,
        explanation: 'Başındaki "م" yer bildiren ön ektir; kök ünsüzler ك-ت-ب (yazmak/kitap) şeklindedir.',
      },
    ],
  },
  {
    slug: 'eril-disil-ve-cogul',
    num: 2,
    level: 'A1.2',
    title: 'Eril / Dişil (Tâ-i Merbûta ة), İkil (Tesniye) ve Çoğul Yapısı',
    shortDesc:
      'Arapçada tekil ve çoğulun yanında özel bir "ikil (2 adet)" biçimi vardır; düzenli ve kırık çoğulları tanı.',
    readMinutes: 7,
    searchKeywords: 'eril disil ta merbuta tesniye ikil cogul cem teksir a1.2',
    summaryPoints: [
      'Dişil kelimelerin büyük çoğunluğu kapalı te "ة / ـة" (Tâ-i Merbûta) ile biter (مُعَلِّمٌ → مُعَلِّمَةٌ).',
      'İkil (Tesniye — tam 2 adet): Kelime sonuna "ـَانِ" (-âni) eklenir: كِتَابَانِ (iki kitap).',
      'Kırık çoğul (Cem‘-i Teksîr) kalıp değiştirir (كِتَابٌ → كُتُبٌ, قَلَمٌ → أَقْلَامٌ); insan dışı çoğullar dilbilgisinde tekil dişil sayılır!',
    ],
    sections: [
      {
        id: 'sayi-cinsiyet',
        no: '01',
        title: 'Tekil · İkil · Çoğul Karşılaştırması',
        paragraphs: [
          'Türkçedeki "kitaplar, kalemler, okullar" gibi Arapçada da düzenli çoğul ekleri (ـُونَ / ـَاتٌ) yanında çok kullanılan kırık çoğullar vardır:',
        ],
        examples: [
          { voweled: 'مُعَلِّمٌ ← مُعَلِّمَانِ ← مُعَلِّمُونَ', plain: 'معلم ← معلمان ← معلمون', translit: 'muallimun → muallimâni → muallimûne', tr: 'Öğretmen → İki öğretmen → Öğretmenler (eril düzenli)' },
          { voweled: 'طَالِبَةٌ ← طَالِبَتَانِ ← طَالِبَاتٌ', plain: 'طالبة ← طالبتان ← طالبات', translit: 'tâlibetun → tâlibetâni → tâlibâtun', tr: 'Kız öğrenci → İki kız öğrenci → Kız öğrenciler (dişil düzenli)' },
          { voweled: 'كِتَابٌ ← كُتُبٌ', plain: 'كتاب ← كتب', translit: 'kitâbun → kutubun', tr: 'Kitap → Kitaplar (kırık çoğul)' },
        ],
        callout: {
          title: 'Altın Kural: Akılsız (İnsan Dışı) Çoğullar = Tekil Dişil!',
          body: '"Yeni kitaplar" derken sıfat tekil dişil olur: "كُتُبٌ جَدِيدَةٌ" (kutubun cedîdetun). Bu kural Arapça okumayı bir anda netleştirir.',
        },
      },
    ],
    quiz: [
      {
        prompt: '"İki kitap" anlamına gelen İkil (Tesniye) biçim hangisidir?',
        options: ['كِتَابٌ', 'كِتَابَانِ', 'كُتُبٌ'],
        correct: 1,
        explanation: 'Yalın hâlde ikil (2 adet) eki "ـَانِ" (-âni) şeklindedir: كِتَابَانِ.',
      },
    ],
  },
  {
    slug: 'iyelik-ekleri-ar',
    num: 3,
    level: 'A1.2',
    title: 'Bitişik Zamirler (İyelik): كِتَابِي، كِتَابُكَ، كِتَابُهَا',
    shortDesc:
      'Türkçedeki "-im, -in, -i" ekleri gibi Arapçada da iyelik kelimenin sonuna doğrudan bitişir.',
    readMinutes: 6,
    searchKeywords: 'iyelik ekleri bitisik zamirler muttasil kitabi kitabuke a1.2',
    summaryPoints: [
      'İyelik eki geldiğinde kelimenin başındaki "الـ" ve sonundaki tenvîn düşer.',
      'Temel bitişik ekler: ـِي (benim), ـكَ (senin-eril), ـكِ (senin-dişil), ـهُ (onun-eril), ـهَا (onun-dişil), ـنَا (bizim).',
      'Kapalı te "ة" ile biten kelimeler iyelik eki alınca açık te "ت"ye dönüşür (سَيَّارَةٌ → سَيَّارَتِي = arabam).',
    ],
    sections: [
      {
        id: 'iyelik-ornekler',
        no: '01',
        title: '"كِتَاب" (Kitap) Üzerinde İyelik Çekimi',
        paragraphs: [
          'Tıpkı Türkçede "kitap → kitabım, kitabın, kitabı" dediğimiz gibi Arapçada da zamir doğrudan ismin sonuna yapışır:',
        ],
        examples: [
          { voweled: 'كِتَابِي', plain: 'كتابي', translit: 'kitâbî', tr: 'Benim kitabım' },
          { voweled: 'كِتَابُكَ / كِتَابُكِ', plain: 'كتابك', translit: 'kitâbuke / kitâbuki', tr: 'Senin kitabın (eril / dişil)' },
          { voweled: 'كِتَابُهُ / كِتَابُهَا', plain: 'كتابه / كتابها', translit: 'kitâbuhu / kitâbuhâ', tr: 'Onun kitabı (eril / dişil)' },
          { voweled: 'كِتَابُنَا', plain: 'كتابنا', translit: 'kitâbunâ', tr: 'Bizim kitabımız' },
        ],
      },
    ],
    quiz: [
      {
        prompt: '"مَدْرَسَةٌ" (okul) kelimesine "benim" (ـِي) eki eklendiğinde kapalı te (ة) nasıl yazılır?',
        options: ['مَدْرَسَةِي', 'مَدْرَسَتِي', 'الْمَدْرَسَتِي'],
        correct: 1,
        explanation: 'İyelik eki geldiğinde "ة" açık "ت" olur ve "الـ" kullanılmaz: مَدْرَسَتِي (medresetî).',
      },
    ],
  },
  {
    slug: 'mazi-fiil-cekimi',
    num: 1,
    level: 'A2.1',
    title: 'Geçmiş Zaman (Mâzî Fiil): Kökten Çekim Tablosu',
    shortDesc:
      'Arapça sözlükte fiillerin temel hâli 3. tekil eril geçmiş zamandır (كَتَبَ = o yazdı); tüm kişiler son ekle çekilir.',
    readMinutes: 7,
    searchKeywords: 'mazi fiil gecmis zaman ketebe ketebtu fiil cekimi a2.1',
    summaryPoints: [
      'Mâzî (geçmiş) zamanda kişi ekleri daima fiilin SONUNA eklenir.',
      'Temel ekler: ـتُ (ben), ـتَ (sen-eril), ـتِ (sen-dişil), — (o-eril), ـتْ (o-dişil), ـنَا (biz).',
      'Fiil cümlesinde standart dizilim: Fiil + Özne + Nesne (VSO) şeklindedir.',
    ],
    sections: [
      {
        id: 'mazi-tablo',
        no: '01',
        title: 'كَتَبَ (Yazmak) Mâzî Çekimi',
        paragraphs: [
          'Kök ünsüzler sabit kalır, sadece sonundaki kişi eki değişir:',
        ],
        table: {
          headers: ['Zamir', 'Mâzî Biçim', 'Okunuş', 'Türkçe'],
          rows: [
            ['أَنَا (ben)', 'كَتَبْتُ', 'ketebtu', 'Yazdım'],
            ['أَنْتَ (sen-e)', 'كَتَبْتَ', 'ketebte', 'Yazdın'],
            ['أَنْتِ (sen-d)', 'كَتَبْتِ', 'ketebti', 'Yazdın'],
            ['هُوَ (o-e)', 'كَتَبَ', 'ketebe', 'Yazdı'],
            ['هِيَ (o-d)', 'كَتَبَتْ', 'ketebet', 'Yazdı'],
            ['نَحْنُ (biz)', 'كَتَبْنَا', 'ketebnâ', 'Yazdık'],
          ],
        },
        examples: [
          { voweled: 'قَرَأْتُ كِتَابًا جَدِيدًا.', plain: 'قرأت كتابا جديدا.', translit: 'kara’tu kitâben cedîden', tr: 'Yeni bir kitap okudum.' },
          { voweled: 'ذَهَبْنَا إِلَى الْمَكْتَبَةِ.', plain: 'ذهبنا إلى المكتبة.', translit: 'zehebnâ ile’l-mektebeti', tr: 'Kütüphaneye gittik.' },
        ],
      },
    ],
    quiz: [
      {
        prompt: '"شَرِبَ" (içti) fiilinin "أَنَا" (ben içtim) çekimi hangisidir?',
        options: ['شَرِبْتُ', 'شَرِبَتْ', 'شَرِبْنَا'],
        correct: 0,
        explanation: '1. tekil şahıs (ben) mâzî eki "-tu" (ـتُ) şeklindedir: شَرِبْتُ (şeribtu).',
      },
    ],
  },
  {
    slug: 'muzari-fiil-cekimi',
    num: 2,
    level: 'A2.1',
    title: 'Şimdiki ve Geniş Zaman (Muzâri) + Gelecek (سَـ / سَوْفَ)',
    shortDesc:
      'Ön ek harfleri (أَ - نَ - يَ - تَ) ile tek yapıda şimdiki/geniş zaman kurma ve başına "سَـ" ekleyerek geleceğe çevirme.',
    readMinutes: 7,
    searchKeywords: 'muzari fiil simdiki zaman genis zaman gelecek se sevfe ektubu a2.1',
    summaryPoints: [
      'Muzâri (şimdiki/geniş) zamanda kişi işareti fiilin BAŞINA eklenir: أَ (ben), تَ (sen/o-dişil), يَ (o-eril), نَ (biz).',
      'Gelecek zaman kurmak son derece kolaydır: Muzâri fiilin başına bitişik "سَـ" (yakın gelecek) veya ayrı "سَوْفَ" (uzak gelecek) getirilir.',
    ],
    sections: [
      {
        id: 'muzari-tablo',
        no: '01',
        title: 'يَكْتُبُ (Yazıyor / Yazar) Çekimi ve Gelecek',
        paragraphs: [
          'Başındaki tek harfe bakarak kimin konuştuğunu anında anlayabilirsin ("E-N-Y-T" harfleri):',
        ],
        table: {
          headers: ['Zamir', 'Muzâri', 'Okunuş', 'Gelecek (سَـ)'],
          rows: [
            ['أَنَا (ben)', 'أَكْتُبُ', 'ektubu', 'سَأَكْتُبُ (yazacağım)'],
            ['أَنْتَ (sen-e)', 'تَكْتُبُ', 'tektubu', 'سَتَكْتُبُ (yazacaksın)'],
            ['أَنْتِ (sen-d)', 'تَكْتُبِينَ', 'tektubîne', 'سَتَكْتُبِينَ'],
            ['هُوَ (o-e)', 'يَكْتُبُ', 'yektubu', 'سَيَكْتُبُ (yazacak)'],
            ['هِيَ (o-d)', 'تَكْتُبُ', 'tektubu', 'سَتَكْتُبُ (yazacak)'],
            ['نَحْنُ (biz)', 'نَكْتُبُ', 'nektubu', 'سَنَكْتُبُ (yazacağız)'],
          ],
        },
        examples: [
          { voweled: 'أَدْرُسُ اللُّغَةَ الْعَرَبِيَّةَ كُلَّ يَوْمٍ.', plain: 'أدرس اللغة العربية كل يوم.', translit: 'edrusu’l-lugate’l-arabiyyete kulle yevmin', tr: 'Her gün Arapça çalışıyorum.' },
          { voweled: 'سَنُسَافِرُ غَدًا.', plain: 'سنسافر غدا.', translit: 'senusâfiru gaden', tr: 'Yarın seyahat edeceğiz.' },
        ],
      },
    ],
    quiz: [
      {
        prompt: '"نَشْرَبُ" (neşrabu — içiyoruz) fiilini "içeceğiz" (yakın gelecek) yapmak için başına ne gelir?',
        options: ['سَـ → سَنَشْرَبُ', 'لَا → لَا نَشْرَبُ', 'هَلْ → هَلْ نَشْرَبُ'],
        correct: 0,
        explanation: 'Muzâri fiilin başına "سَـ" ön eki eklendiğinde yakın gelecek zaman oluşur: سَنَشْرَبُ.',
      },
    ],
  },
  {
    slug: 'soru-ve-olumsuzluk-ar',
    num: 3,
    level: 'A2.1',
    title: 'Soru Edatları (هَلْ / مَا / أَيْنَ) ve Olumsuzluk (لَا / لَيْسَ / لَمْ / لَنْ)',
    shortDesc:
      'Arapçada zamana göre değişen akıllı olumsuzluk edatları ve en temel 6 soru kelimesi.',
    readMinutes: 7,
    searchKeywords: 'soru edatlari hel eyne keyfe olumsuzluk la leyse lem len a2.1',
    summaryPoints: [
      'Evet/Hayır soruları cümle başına "هَلْ" (hel) getirilerek kurulur; cümlenin geri kalanı değişmez.',
      'İsim cümlesini "لَيْسَ" (değil), şimdiki/geniş fiili "لَا", geçmişi "مَا" veya "لَمْ + muzâri", geleceği "لَنْ + muzâri" olumsuz yapar.',
    ],
    sections: [
      {
        id: 'soru-olumsuz-tablo',
        no: '01',
        title: 'Temel Soru ve Olumsuzluk Edatları',
        paragraphs: [
          'Tek bir olumsuzluk edatı yerine cümle türüne ve zamana göre doğru edatı seçmek Fusha’yı çok net kılar:',
        ],
        table: {
          headers: ['Edat', 'Okunuş', 'Kullanım / Anlam'],
          rows: [
            ['هَلْ / أَيْنَ / كَيْفَ', 'hel / eyne / keyfe', 'Mı? / Nerede? / Nasıl?'],
            ['مَا / مَنْ / مَتَى', 'mâ / men / metâ', 'Ne? / Kim? / Ne zaman?'],
            ['لَا + muzâri', 'lâ', 'Şimdiki/geniş olumsuzluk (لَا أَعْرِفُ = bilmiyorum)'],
            ['لَيْسَ', 'leyse', 'İsim cümlesi olumsuzluğu (değildir)'],
            ['لَنْ + muzâri', 'len', 'Gelecek olumsuzluğu (asla/yapmayacak)'],
          ],
        },
        examples: [
          { voweled: 'أَيْنَ الْمَحَطَّةُ؟', plain: 'أين المحطة؟', translit: 'eyne’l-mahattatu?', tr: 'İstasyon nerede?' },
          { voweled: 'لَا أَفْهَمُ هٰذِهِ الْكَلِمَةَ.', plain: 'لا أفهم هذه الكلمة.', translit: 'lâ efhemu hâzihi’l-kelimete', tr: 'Bu kelimeyi anlamıyorum.' },
          { voweled: 'الطَّقْسُ لَيْسَ بَارِدًا الْيَوْمَ.', plain: 'الطقس ليس باردا اليوم.', translit: 'et-taksu leyse bâridan el-yevme', tr: 'Hava bugün soğuk değil.' },
        ],
      },
    ],
    quiz: [
      {
        prompt: '"Bilmiyorum" (muzâri fiil: أَعْرِفُ) cümlesini olumsuz yapmak için hangi edat kullanılır?',
        options: ['لَا → لَا أَعْرِفُ', 'هَلْ → هَلْ أَعْرِفُ', 'سَـ → سَأَعْرِفُ'],
        correct: 0,
        explanation: 'Şimdiki/geniş zaman (muzâri) fiillerin standart olumsuzluk edatı "لَا"dır.',
      },
    ],
  },
  {
    slug: 'izafet-tamlamasi',
    num: 1,
    level: 'A2.2',
    title: 'İsim Tamlaması (İzâfet) ve Sıfat Tamlaması Farkı',
    shortDesc:
      '"Öğretmenin kitabı" (İzâfet) ile "yeni kitap" (Sıfat tamlaması) arasındaki net yapısal fark — Osmanlıca tamlamalardan tanıdık mantık.',
    readMinutes: 7,
    searchKeywords: 'izafet isim tamlamasi sifat tamlamasi mudaf mudafun ileyh a2.2',
    summaryPoints: [
      'İzâfet (İsim Tamlaması): 1. isim ASLA "الـ" ve tenvîn almaz; 2. isim "الـ" alır ve sonu kesra (-i) okunur (كِتَابُ الطَّالِبِ = öğrencinin kitabı).',
      'Sıfat Tamlaması: Sıfat isimden SONRA gelir ve isimle 4 konuda birebir uyuşur (belirlilik, cinsiyet, sayı, hareke).',
    ],
    sections: [
      {
        id: 'izafet-vs-sifat',
        no: '01',
        title: 'İki Tamlamayı Yan Yana Karşılaştır',
        paragraphs: [
          'Belirlilik takısının (الـ) yalnızca ikinci kelimede mi yoksa her iki kelimede mi durduğuna bakarak tamlamanın türünü anında çözersin:',
        ],
        examples: [
          { voweled: 'كِتَابُ الطَّالِبِ', plain: 'كتاب الطالب', translit: 'kitâbu’t-tâlibi', tr: 'Öğrencinin kitabı (İzâfet: 1. kelimede الـ yok!)' },
          { voweled: 'الْكِتَابُ الْجَدِيدُ', plain: 'الكتاب الجديد', translit: 'el-kitâbu’l-cedîdu', tr: 'Yeni kitap (Sıfat tamlaması: ikisinde de الـ var!)' },
          { voweled: 'مِفْتَاحُ الْبَابِ', plain: 'مفتاح الباب', translit: 'miftâhu’l-bâbi', tr: 'Kapının anahtarı (İzâfet)' },
          { voweled: 'مَدِينَةٌ جَمِيلَةٌ', plain: 'مدينة جميلة', translit: 'medînetun cemîletun', tr: 'Güzel bir şehir (Belirsiz dişil sıfat tamlaması)' },
        ],
      },
    ],
    quiz: [
      {
        prompt: '"Kapının anahtarı" (İzâfet tamlaması) için doğru yazım hangisidir?',
        options: ['الْمِفْتَاحُ الْبَابِ', 'مِفْتَاحُ الْبَابِ', 'مِفْتَاحٌ الْبَابُ'],
        correct: 1,
        explanation: 'İzâfette ilk isim (Muzâf) ne "الـ" ne de tenvîn alır; ikinci isim kesra (-i) ile biter: مِفْتَاحُ الْبَابِ.',
      },
    ],
  },
  {
    slug: 'harfi-cerler-ve-irab',
    num: 2,
    level: 'B1.1',
    title: 'Harf-i Cerler (فِي / إِلَى / مِنْ / عَلَى) ve Temel İ‘râb Mantığı',
    shortDesc:
      'Kelime sonundaki tek harekenin cümledeki görevi belirlemesi: Merfû (-u), Mansûb (-a) ve Mecrûr (-i).',
    readMinutes: 7,
    searchKeywords: 'harfi cer edatlar fi ila min ala irab merfu mansub mecrur b1.1',
    summaryPoints: [
      'Arapçada ismin 3 temel hâli (İ‘râb) vardır: Özne → Damme (-u), Nesne → Fetha (-a), Harf-i cer / tamlama sonrası → Kesra (-i).',
      'فِي (-de/-da), إِلَى (-e/-a), مِنْ (-den/-dan), عَلَى (üstünde), مَعَ (ile), بِـ (ile) sonrası isim daima Kesra (-i) alır.',
      'Bu sistem Almancadaki Nominativ / Akkusativ / Dativ mantığıyla şaşırtıcı biçimde paraleldir!',
    ],
    sections: [
      {
        id: 'irab-tablo',
        no: '01',
        title: 'Üç Hâl (İ‘râb) ve Temel Harf-i Cerler',
        paragraphs: [
          'Aynı "الْكِتَاب" kelimesinin cümledeki görevine göre son harekesinin nasıl değiştiğini izle:',
        ],
        table: {
          headers: ['Hâl (İ‘râb)', 'Son Hareke', 'Görev', 'Örnek'],
          rows: [
            ['Merfû (Yalın)', 'ـُ (-u)', 'Özne (Fâil / Mübteda)', 'الْكِتَابُ مَفْتُوحٌ (Kitap açık)'],
            ['Mansûb (-i)', 'ـَ (-a)', 'Belirtili Nesne (Mef‘ûl)', 'قَرَأْتُ الْكِتَابَ (Kitabı okudum)'],
            ['Mecrûr (Edat)', 'ـِ (-i)', 'Harf-i cer sonrası', 'فِي الْكِتَابِ (Kitapta)'],
          ],
        },
        examples: [
          { voweled: 'أَسْكُنُ فِي إِسْطَنْبُولَ.', plain: 'أسكن في إسطنبول.', translit: 'eskunu fî İstanbul', tr: 'İstanbul’da yaşıyorum.' },
          { voweled: 'الْقَلَمُ عَلَى الطَّاوِلَةِ.', plain: 'القلم على الطاولة.', translit: 'el-kalemu ale’t-tâvileti', tr: 'Kalem masanın üzerinde.' },
          { voweled: 'رَجَعْتُ مِنَ الْعَمَلِ.', plain: 'رجعت من العمل.', translit: 'reca’tu mine’l-ameli', tr: 'İşten döndüm.' },
        ],
      },
    ],
    quiz: [
      {
        prompt: '"فِي الْبَيْت___" (evde) ifadesinde Harf-i cer (فِي) sonrası kelimenin son harekesi ne olur?',
        options: ['Damme (ـُ)', 'Fetha (ـَ)', 'Kesra (ـِ)'],
        correct: 2,
        explanation: 'Tüm Harf-i cerlerden sonra gelen isim Mecrûr olur ve tekil isimde Kesra (ـِ) alır: فِي الْبَيْتِ.',
      },
    ],
  },
];

export const ARABIC_LESSONS: ArabicLesson[] = [
  ...ARABIC_CORE_LESSONS,
  ...ARABIC_EXTRA_LESSONS,
  ...ARABIC_C1_LESSONS,
].sort((a, b) => {
  const lvlDiff =
    ARABIC_LEVELS.indexOf(a.level as (typeof ARABIC_LEVELS)[number]) -
    ARABIC_LEVELS.indexOf(b.level as (typeof ARABIC_LEVELS)[number]);
  return lvlDiff !== 0 ? lvlDiff : a.num - b.num;
});
