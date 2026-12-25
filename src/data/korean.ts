import { KOREAN_EXTRA_LESSONS } from './korean-extra';
import { KOREAN_C1_LESSONS } from './korean-c1';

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
    wordHint: '한글 (Han-geul = Kore alfabesi)',
  },
  {
    char: '하',
    roman: 'ha',
    parts: [
      { jamo: 'ㅎ', role: 'İlk ünsüz', sound: 'h' },
      { jamo: 'ㅏ', role: 'Ünlü', sound: 'a' },
    ],
    wordHint: '하늘 (ha-neul = Gökyüzü)',
  },
  {
    char: '늘',
    roman: 'neul (nıl)',
    parts: [
      { jamo: 'ㄴ', role: 'İlk ünsüz', sound: 'n' },
      { jamo: 'ㅡ', role: 'Ünlü', sound: 'ı' },
      { jamo: 'ㄹ', role: 'Alt ünsüz (Batchim)', sound: 'l' },
    ],
    wordHint: '하늘 (ha-neul = Gökyüzü)',
  },
  {
    char: '사',
    roman: 'sa',
    parts: [
      { jamo: 'ㅅ', role: 'İlk ünsüz', sound: 's' },
      { jamo: 'ㅏ', role: 'Ünlü', sound: 'a' },
    ],
    wordHint: '사랑 (sa-rang = Sevgi)',
  },
  {
    char: '랑',
    roman: 'rang',
    parts: [
      { jamo: 'ㄹ', role: 'İlk ünsüz', sound: 'r / l' },
      { jamo: 'ㅏ', role: 'Ünlü', sound: 'a' },
      { jamo: 'ㅇ', role: 'Alt ünsüz (Batchim)', sound: 'ng' },
    ],
    wordHint: '사랑 (sa-rang = Sevgi)',
  },
  {
    char: '별',
    roman: 'byeol (byol)',
    parts: [
      { jamo: 'ㅂ', role: 'İlk ünsüz', sound: 'b' },
      { jamo: 'ㅕ', role: 'Ünlü', sound: 'yeo (yo)' },
      { jamo: 'ㄹ', role: 'Alt ünsüz (Batchim)', sound: 'l' },
    ],
    wordHint: '별 (byeol = Yıldız)',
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

export const KOREAN_LEVELS = ['A1.1', 'A1.2', 'A2.1', 'A2.2', 'B1.1', 'B1.2', 'B2.1', 'B2.2', 'C1.1'] as const;

const KOREAN_CORE_LESSONS: KoreanLesson[] = [
  {
    slug: 'hangul-okuma',
    num: 1,
    level: 'A1.1',
    title: 'Hangul’u 15 Dakikada Çözmek: Hece Bloklarının Mantığı',
    shortDesc:
      'Korece bir resim yazısı değil, son derece sistematik bir alfabedir: ünsüz + ünlü birleşir ve tek bir hece bloğu kurar.',
    readMinutes: 6,
    searchKeywords: 'hangul alfabe okuma hece blogu unlu unsuz jamo a1.1',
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
          'Korecede "ㅡ" harfi Türkçedeki "ı" sesine neredeyse birebir karşılık gelir — bu, Türkçe bilenler için büyük bir telaffuz avantajıdır.',
        ],
        table: {
          headers: ['Harf', 'Revised Romanization (Türkçe yaklaşım)', 'Hatırlama İpucu'],
          rows: [
            ['ㅏ / ㅓ', 'a / eo (açık o)', 'Çizgi sağa → a, sola → açık o'],
            ['ㅗ / ㅜ', 'o / u', 'Çizgi yukarı → o, aşağı → u'],
            ['ㅡ / ㅣ', 'eu (ı) / i', 'Yatay çizgi → ı, dikey çizgi → i'],
            ['ㄱ / ㄴ / ㅁ / ㅅ', 'g-k / n / m / s', 'ㅁ ağız şeklindedir → m'],
          ],
        },
      },
      {
        id: 'ilk-korece',
        no: '02',
        title: 'Sesli İlk Kelimeler',
        paragraphs: ['Her örneğin yanındaki hoparlör düğmesine basarak Korece (ko-KR) telaffuzu dinleyebilirsin:'],
        examples: [
          { ko: '안녕하세요', roman: 'an-nyeong-ha-se-yo', tr: 'Merhaba (saygılı)' },
          { ko: '하늘', roman: 'ha-neul (ha-nıl)', tr: 'Gökyüzü' },
          { ko: '친구', roman: 'chin-gu (çin-gu)', tr: 'Arkadaş' },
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
    slug: 'batchim-ve-ses-degisimleri',
    num: 2,
    level: 'A1.1',
    title: 'Batchim (Alt Ünsüz) ve Telaffuzu Değiştiren Temel Kurallar',
    shortDesc:
      'Hecenin altındaki ünsüzler sadece 7 sese indirgenir; sonraki hece ünlüyle başlarsa alt ünsüz öne kayar (ulama).',
    readMinutes: 6,
    searchKeywords: 'batchim alt unsuz telaffuz ulama geniz benzesmesi ses degisimi a1.1',
    summaryPoints: [
      'Hece sonunda (Batchim) hangi harf yazılırsa yazılsın yalnızca 7 ses çıkar: k, n, t, l, m, p, ng.',
      'Ulama (Liaison): Alt ünsüzden hemen sonra sessiz "ㅇ" ile başlayan hece gelirse alt ünsüz sonraki hecenin başına kayar (한국어 → 한구거).',
      'Geniz benzeşmesi: ㅂ + ㄴ → m-n (감사합니다 → 감사함니다); ㄱ + ㄴ → ng-n (학년 → 항년).',
    ],
    sections: [
      {
        id: 'batchim-kurallari',
        no: '01',
        title: 'En Sık 3 Ses Değişimi Örneği',
        paragraphs: [
          'Korece yazıldığı gibi değil, akıcı konuşma için bu 3 öngörülebilir kurala göre okunur:',
        ],
        table: {
          headers: ['Kural', 'Yazım', 'Gerçek Okunuş', 'Anlam'],
          rows: [
            ['Ulama (ㅇ’ye geçiş)', '한국어', '[한구거] han-gu-geo', 'Korece dili'],
            ['Ulama (ㅇ’ye geçiş)', '먹어요', '[머거요] meo-geo-yo', 'Yiyorum'],
            ['Geniz Benzeşmesi (ㅂ+ㄴ)', '감사합니다', '[감사함니다] gam-sa-ham-ni-da', 'Teşekkür ederim'],
            ['Batchim ㅅ → t', '옷', '[옫] ot', 'Kıyafet'],
          ],
        },
        examples: [
          { ko: '한국어를 공부해요.', roman: 'han-gu-geo-reul gong-bu-hae-yo', tr: 'Korece çalışıyorum.' },
          { ko: '같이 가요.', roman: 'ga-chi ga-yo (ㅌ+ㅣ → 치)', tr: 'Birlikte gidelim.' },
        ],
      },
    ],
    quiz: [
      {
        prompt: '"먹어요" (yiyorum) kelimesinde "ㄱ" alt ünsüzü sonraki ünlüye kaydığında nasıl okunur?',
        options: ['meok-eo-yo (kesik)', 'meo-geo-yo (머거요)', 'meo-neo-yo'],
        correct: 1,
        explanation: 'Batchim olan ㄱ sonraki sessiz ㅇ konumuna kayarak akıcı şekilde "meo-geo-yo" okunur.',
      },
    ],
  },
  {
    slug: 'turkce-ile-ayni-cumle',
    num: 3,
    level: 'A1.1',
    title: 'Türkçeyle Aynı Mantık: Sondan Eklemeli Cümle (SOV) ve Ekler',
    shortDesc:
      'Korecede de fiil cümlenin en sonundadır ve isimlere görev ekleri sondan eklenir: Türkçe konuşanlar için en doğal yapı.',
    readMinutes: 6,
    searchKeywords: 'sov cumle yapisi ekler eun neun i ga eul reul turkce paralellik a1.1',
    summaryPoints: [
      'Cümle dizilimi Türkçeyle birebir aynıdır: Özne + Nesne + Fiil (SOV).',
      'İsmin sonuna gelen görev ekleri (은/는 konu, 이/가 özne, 을/를 belirtme, 에 yönelme) Türkçedeki hal ekleri gibi çalışır.',
    ],
    sections: [
      {
        id: 'sov-paralellik',
        no: '01',
        title: 'Kelime Sırası Karşılaştırması',
        paragraphs: [
          '"Ben kahve içiyorum" cümlesini kelime kelime Koreceye yerleştirdiğinde sıralamanın hiç değişmediğini göreceksin:',
        ],
        table: {
          headers: ['Öğe', 'Türkçe', 'Korece', 'Okunuş'],
          rows: [
            ['Özne + Konu Eki', 'Ben', '저는', 'jeo-neun (co-nın)'],
            ['Nesne + Belirtme Eki', 'kahve(yi)', '커피를', 'keo-pi-reul (ko-pi-rıl)'],
            ['Fiil (En Sonda)', 'içiyorum', '마셔요', 'ma-syeo-yo (ma-şo-yo)'],
          ],
        },
        examples: [
          { ko: '저는 커피를 마셔요.', roman: 'jeo-neun keo-pi-reul ma-syeo-yo', tr: 'Ben kahve içiyorum.' },
          { ko: '친구가 학교에 가요.', roman: 'chin-gu-ga hak-gyo-e ga-yo', tr: 'Arkadaşım okula gidiyor.' },
        ],
        callout: {
          title: 'Ünlü / Ünsüz Uyumu Kuralı',
          body: 'Kelime ünsüzle (Batchim) bitiyorsa 은 / 이 / 을, ünlüyle bitiyorsa 는 / 가 / 를 seçilir: 물은 (su), 커피는 (kahve).',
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
    slug: 'ida-ve-itda',
    num: 4,
    level: 'A1.1',
    title: '이다 (olmak) ve 있다 / 없다 (var / yok) Temel Cümleleri',
    shortDesc:
      'Kendini tanıtmak ("Öğrenciyim" → 학생이에요) ve bir şeyin varlığını veya sahipliğini anlatmak (있어요 / 없어요).',
    readMinutes: 6,
    searchKeywords: 'ida ieyo yeyo itda eopda var yok kendini tanitma a1.1',
    summaryPoints: [
      '이다 ("-dir/-im") isme boşluksuz bitişir: ünsüzle bitiyorsa "이에요" (학생이에요), ünlüyle bitiyorsa "예요" (의사예요).',
      'Olumsuzu "이/가 아니에요" ("değildir"): 저는 의사가 아니에요.',
      '있다 (있어요 = var / sahip) ve 없다 (없어요 = yok) hem konum hem sahiplik bildirir.',
    ],
    sections: [
      {
        id: 'ida-itda-tablo',
        no: '01',
        title: 'Tanıtım ve Varlık Kalıpları',
        paragraphs: [
          'Türkçedeki "var / yok" mantığı Korecedeki "있어요 / 없어요" ile neredeyse birebir örtüşür:',
        ],
        examples: [
          { ko: '저는 터키 사람이에요.', roman: 'jeo-neun teo-ki sa-ram-i-e-yo', tr: 'Ben Türk’üm (Türkiye insanıyım).' },
          { ko: '여기는 도서관이에요.', roman: 'yeo-gi-neun do-seo-gwan-i-e-yo', tr: 'Burası kütüphanedir.' },
          { ko: '시간이 있어요. / 시간이 없어요.', roman: 'si-gan-i i-sseo-yo / eop-seo-yo', tr: 'Vaktim var. / Vaktim yok.' },
        ],
      },
    ],
    quiz: [
      {
        prompt: '"의사" (doktor) ünlü ile bittiği için "Doktorum" cümlesi nasıl kurulur?',
        options: ['의사이에요', '의사예요', '의사있어요'],
        correct: 1,
        explanation: 'Ünlü ile biten isimlere "예요" eklenir: 의사예요.',
      },
    ],
  },
  {
    slug: 'saygi-duzeyleri',
    num: 1,
    level: 'A1.2',
    title: 'Samimi ve Saygılı Ton: 반말 (Banmal) vs. 존댓말 (Jondaetmal)',
    shortDesc:
      'Korecede kiminle konuştuğuna göre fiilin sonu değişir: günlük hayatta en güvenli ve nazik biçim "-아요 / -어요"dur.',
    readMinutes: 5,
    searchKeywords: 'saygi duzeyleri banmal jondaetmal haeyoche resmi samimi a1.2',
    summaryPoints: [
      'Tanımadığın kişilerle ve büyüklerle her zaman saygılı dil (존댓말) kullanılır.',
      'Günlük konuşmada en yaygın ve güvenli nazik bitiş "-아요 / -어요" (해요체) biçimidir.',
      'Resmî "-ㅂ니다" biçiminde ㅂ harfi ㄴ’den önce geldiğinde geniz benzeşmesiyle "m" okunur (감사합니다 → gam-sa-ham-ni-da).',
    ],
    sections: [
      {
        id: 'uc-ton',
        no: '01',
        title: 'Aynı Fiilin 3 Saygı Düzeyi: 가다 (gitmek)',
        paragraphs: ['"Gidiyorum" (가다 - ga-da) fiilinin üç farklı ortamda nasıl söylendiğini karşılaştır:'],
        table: {
          headers: ['Düzey', 'Korece', 'Okunuş', 'Kime?'],
          rows: [
            ['Samimi (반말)', '가', 'ga', 'Yakın arkadaş, küçük kardeş'],
            ['Günlük Saygılı (해요체)', '가요', 'ga-yo', 'Herkesle güvenli günlük dil'],
            ['Resmî (하십시오체)', '갑니다', 'gam-ni-da', 'Sunum, haber, iş görüşmesi'],
          ],
        },
        examples: [
          {
            ko: '고마워 → 고마워요 → 감사합니다',
            roman: 'go-ma-wo → go-ma-wo-yo → gam-sa-ham-ni-da',
            tr: 'Sağ ol → Teşekkürler → Teşekkür ederim (resmî)',
          },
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
  {
    slug: 'simdiki-ve-gecmis-zaman',
    num: 2,
    level: 'A1.2',
    title: 'Fiil Çekimi: Şimdiki (-아요/어요) ve Geçmiş Zaman (-았어요/었어요)',
    shortDesc:
      'Korece ünlü uyumu! Kökün son ünlüsü ㅏ/ㅗ ise "-아요/-았어요", diğer tüm ünlülerde "-어요/-었어요", 하다 ise "해요/했어요".',
    readMinutes: 7,
    searchKeywords: 'fiil cekimi simdiki zaman gecmis zaman ayo eoyo asseoyo eosseoyo haeyo a1.2',
    summaryPoints: [
      'Sözlük biçimindeki "-다" atılır ve kökün son ünlüsüne bakılır (Türkçedeki ünlü uyumu gibi!).',
      'Son ünlü ㅏ veya ㅗ → -아요 (şimdi) / -았어요 (geçmiş). Örn: 보다 → 봐요 / 봤어요.',
      'Diğer tüm ünlüler → -어요 / -었어요 (먹다 → 먹어요 / 먹었어요). 하다 fiilleri → 해요 / 했어요.',
    ],
    sections: [
      {
        id: 'cekim-tablosu',
        no: '01',
        title: 'Üç Kuralda Tüm Temel Fiiller',
        paragraphs: [
          'Korecede fiiller özneye göre değişmez! "Ben, sen, o, biz" hepsi aynı fiil çekimini kullanır:',
        ],
        table: {
          headers: ['Sözlük Hâli', 'Şimdiki / Geniş', 'Geçmiş Zaman', 'Anlam'],
          rows: [
            ['가다', '가요', '갔어요', 'gitmek'],
            ['보다', '봐요', '봤어요', 'bakmak / izlemek'],
            ['먹다', '먹어요', '먹었어요', 'yemek'],
            ['마시다', '마셔요', '마셨어요', 'içmek'],
            ['공부하다', '공부해요', '공부했어요', 'ders çalışmak'],
          ],
        },
        examples: [
          { ko: '어제 영화를 봤어요.', roman: 'eo-je yeong-hwa-reul bwa-sseo-yo', tr: 'Dün film izledim.' },
          { ko: '오늘 한국어를 공부해요.', roman: 'o-neul han-gu-geo-reul gong-bu-hae-yo', tr: 'Bugün Korece çalışıyorum.' },
        ],
      },
    ],
    quiz: [
      {
        prompt: '"먹다" (yemek — kök ünlüsü ㅓ) fiilinin geçmiş zamanı hangisidir?',
        options: ['먹았어요', '먹었어요', '먹했어요'],
        correct: 1,
        explanation: 'Kök ünlüsü ㅓ (ㅏ/ㅗ dışında) olduğu için "-었어요" eklenir: 먹었어요.',
      },
    ],
  },
  {
    slug: 'yer-ve-zaman-ekleri',
    num: 3,
    level: 'A1.2',
    title: 'Yer ve Zaman Ekleri: 에 vs. 에서 ve 부터 / 까지',
    shortDesc:
      'Korecede "evdeyim" (집에) ile "evde çalışıyorum" (집에서) farklı ek alır: sabit varlık/yönelme "에", aksiyon mekânı "에서".',
    readMinutes: 6,
    searchKeywords: 'yer ekleri zaman ekleri e eseo buteo kkaji bulunma yonelme a1.2',
    summaryPoints: [
      '에: Yönelme ("-e/-a": 학교에 가요), saat/gün zamanı (7시에) ve sabit bulunma (집에 있어요).',
      '에서: Bir eylemin YAPILDIĞI mekân ("-de/-da": 카페에서 공부해요) ve başlangıç noktası ("-den": 터키에서 왔어요).',
      '부터 (-den itibaren) ve 까지 (-e kadar) zaman aralığı bildirir (9시부터 5시까지).',
    ],
    sections: [
      {
        id: 'e-vs-eseo',
        no: '01',
        title: '에 ve 에서 Arasındaki Keskin Sınır',
        paragraphs: [
          'Bir yerde sadece BULUNUYORSAN (있다/없다) veya oraya GİDİYORSAN (가다/오다) "에"; orada yemek, çalışmak, buluşmak gibi bir AKSİYON yapıyorsan "에서" seç:',
        ],
        examples: [
          { ko: '저는 지금 집에 있어요.', roman: 'jeo-neun ji-geum ji-be i-sseo-yo', tr: 'Şu an evdeyim. (sabit durum → 에)' },
          { ko: '집에서 책을 읽어요.', roman: 'ji-be-seo chae-geul il-geo-yo', tr: 'Evde kitap okuyorum. (aksiyon → 에서)' },
          { ko: '아홉 시부터 다섯 시까지 일해요.', roman: 'a-hop si-bu-teo da-seot si-kka-ji il-hae-yo', tr: 'Saat dokuzdan beşe kadar çalışıyorum.' },
        ],
      },
    ],
    quiz: [
      {
        prompt: '"Kafede kahve içiyorum" (aksiyon: içmek) için hangi ek doğrudur?',
        options: ['카페에 커피를 마셔요', '카페에서 커피를 마셔요', '카페부터 커피를 마셔요'],
        correct: 1,
        explanation: 'İçmek bir aksiyon olduğu için eylemin geçtiği yer "에서" alır: 카페에서.',
      },
    ],
  },
  {
    slug: 'sayilar-korece',
    num: 1,
    level: 'A2.1',
    title: 'İki Sayı Sistemi: Öz Korece (하나, 둘) vs. Sino-Korece (일, 이)',
    shortDesc:
      'Korecede saat söylerken bile ikisi birlikte kullanılır: saat (시) Öz Korece, dakika (분) Sino-Korece!',
    readMinutes: 7,
    searchKeywords: 'sayilar hana dul set il i sam saat dakika sino korece oz korece a2.1',
    summaryPoints: [
      'Öz Korece (하나, 둘, 셋, 넷, 다섯…): Saatler (3시 = 세 시), yaş ve nesne sayma (개, 명, 잔) için kullanılır.',
      'Sino-Korece (일, 이, 삼, 사, 오…): Dakikalar (30분 = 삼십 분), tarihler, telefon numaraları ve para birimleri (원) için kullanılır.',
      'Öz Korece 1–4 sayıları sayma biriminden önce kısalır: 하나→한, 둘→두, 셋→세, 넷→네 (한 잔 = bir fincan).',
    ],
    sections: [
      {
        id: 'iki-sistem',
        no: '01',
        title: '1’den 5’e İki Sistemin Karşılaştırması',
        paragraphs: [
          'En akılda kalıcı pratik: Saat 2:30 demek için "두 시 삼십 분" (du si sam-sip bun) denir — saat Öz Korece, dakika Sino-Korece!',
        ],
        table: {
          headers: ['Sayı', 'Öz Korece (Saat/Adet)', 'Birim Önü', 'Sino-Korece (Dakika/Tarih/Para)'],
          rows: [
            ['1', '하나 (ha-na)', '한 (han)', '일 (il)'],
            ['2', '둘 (dul)', '두 (du)', '이 (i)'],
            ['3', '셋 (set)', '세 (se)', '삼 (sam)'],
            ['4', '넷 (net)', '네 (ne)', '사 (sa)'],
            ['5', '다섯 (da-seot)', '다섯', '오 (o)'],
          ],
        },
        examples: [
          { ko: '커피 두 잔 주세요.', roman: 'keo-pi du jan ju-se-yo', tr: 'İki fincan kahve lütfen.' },
          { ko: '지금 세 시 십오 분이에요.', roman: 'ji-geum se si si-bo bun-i-e-yo', tr: 'Şu an saat üç on beş.' },
        ],
      },
    ],
    quiz: [
      {
        prompt: '"Bir fincan kahve" (커피 ___ 잔) için doğru Öz Korece biçim hangisidir?',
        options: ['하나', '한', '일'],
        correct: 1,
        explanation: '하나 (1) sayma birimi (잔) öncesinde kısalıp "한" olur: 커피 한 잔.',
      },
    ],
  },
  {
    slug: 'olumsuzluk-korece',
    num: 2,
    level: 'A2.1',
    title: 'Olumsuzluk: 안 (yapmıyorum), 못 (yapamıyorum) ve -지 않다',
    shortDesc:
      'Kendi tercihinle yapmıyorsan "안", elinde olmayan sebeple yapamıyorsan "못" — ve 하다 fiillerinde nereye yerleşir?',
    readMinutes: 6,
    searchKeywords: 'olumsuzluk an mot ji anta yapmiyorum yapamiyorum a2.1',
    summaryPoints: [
      '안 + fiil: İstek / tercih olumsuzluğu ("Gitmiyorum" → 안 가요).',
      '못 + fiil: Yetenek veya dış engel olumsuzluğu ("Gidemiyorum" → 못 가요).',
      '"İsim + 하다" fiillerinde (공부하다, 운동하다) 안 ve 못 isimle 하다 ARASINA girer: 공부 안 해요!',
    ],
    sections: [
      {
        id: 'an-vs-mot',
        no: '01',
        title: '안, 못 ve Uzun Biçim (-지 않다)',
        paragraphs: [
          'Konuşmada kısa biçimler (안/못), yazıda ve daha dengeli ifadelerde "-지 않아요" sık kullanılır:',
        ],
        examples: [
          { ko: '저는 매운 음식을 안 먹어요.', roman: 'jeo-neun mae-un eum-si-geul an meo-geo-yo', tr: 'Ben acı yemek yemiyorum (tercih).' },
          { ko: '바빠서 오늘 못 가요.', roman: 'ba-ppa-seo o-neul mot ga-yo', tr: 'Meşgul olduğum için bugün gidemiyorum (engel).' },
          { ko: '어제 공부 안 했어요.', roman: 'eo-je gong-bu an hae-sseo-yo', tr: 'Dün ders çalışmadım. (공부 + 안 + 했어요!)' },
        ],
      },
    ],
    quiz: [
      {
        prompt: '"운동하다" (spor yapmak) fiilinin "Spor yapmıyorum" şeklindeki doğru kısa olumsuz biçimi hangisidir?',
        options: ['안 운동해요', '운동 안 해요', '운동해요 안'],
        correct: 1,
        explanation: '"İsim + 하다" fiillerinde "안" daima isimle "하다" arasına girer: 운동 안 해요.',
      },
    ],
  },
  {
    slug: 'gelecek-ve-istek',
    num: 3,
    level: 'A2.1',
    title: 'Gelecek Zaman (-(으)ㄹ 거예요) ve İstek (-고 싶어요)',
    shortDesc:
      'Planlarını anlatmak ("Gideceğim" → 갈 거예요) ve dileklerini söylemek ("Görmek istiyorum" → 보고 싶어요).',
    readMinutes: 6,
    searchKeywords: 'gelecek zaman eul geoyeyo istek go sipeoyo plan dilek a2.1',
    summaryPoints: [
      'Gelecek zaman: Ünlü/ㄹ ile biten köke "-ㄹ 거예요" (가다 → 갈 거예요), ünsüzle biten köke "-을 거예요" (먹다 → 먹을 거예요).',
      'İstek (-mek istiyorum): Fiil köküne doğrudan "-고 싶어요" eklenir (배우고 싶어요 = öğrenmek istiyorum).',
      '3. şahısların isteğini anlatırken "-고 싶어해요" biçimi kullanılır.',
    ],
    sections: [
      {
        id: 'gelecek-istek',
        no: '01',
        title: 'Plan ve İstek Örnekleri',
        paragraphs: [
          'Bu iki kalıbı bildiğinde günlük konuşmada gelecek planlarının ve isteklerinin neredeyse tamamını kurabilirsin:',
        ],
        examples: [
          { ko: '내일 친구를 만날 거예요.', roman: 'nae-il chin-gu-reul man-nal geo-ye-yo', tr: 'Yarın arkadaşımla buluşacağım.' },
          { ko: '주말에 책을 읽을 거예요.', roman: 'ju-ma-re chae-geul il-geul geo-ye-yo', tr: 'Hafta sonu kitap okuyacağım.' },
          { ko: '한국에 가고 싶어요.', roman: 'han-gu-ge ga-go si-peo-yo', tr: 'Kore’ye gitmek istiyorum.' },
          { ko: '보고 싶어요.', roman: 'bo-go si-peo-yo', tr: 'Seni özledim (kelimesi kelimesine: görmek istiyorum).' },
        ],
      },
    ],
    quiz: [
      {
        prompt: '"읽다" (okumak — ünsüz bitişli kök) fiilinin gelecek zamanı hangisidir?',
        options: ['읽ㄹ 거예요', '읽을 거예요', '읽고 싶어요'],
        correct: 1,
        explanation: 'Ünsüzle biten fiil kökleri gelecek zamanda "-을 거예요" alır: 읽을 거예요.',
      },
    ],
  },
  {
    slug: 'baglaclar-korece',
    num: 1,
    level: 'A2.2',
    title: 'Bağlaçlar: -고 (ve), -지만 (ama), -아서/어서 (için / çünkü)',
    shortDesc:
      'Kısa cümleleri akıcı bileşik cümlelere dönüştürmek: tüm bağlaçlar ilk fiilin köküne ek olarak yapışır.',
    readMinutes: 7,
    searchKeywords: 'baglaclar go jiman aseo eoseo cunku ama ve birlesik cumle a2.2',
    summaryPoints: [
      '-고 ("ve / -ip"): İki eylemi veya özelliği basitçe bağlar (커피를 마시고 공부해요).',
      '-지만 ("ama / -mesine rağmen"): Karşıtlık kurar (비싸지만 맛있어요 = pahalı ama lezzetli).',
      '-아서 / -어서 ("için / -dığından"): Sebep-sonuç bildirir; ÖNEMLİ: bu ekin önüne ASLA geçmiş zaman (-았/었) gelmez, zamanı cümle sonundaki fiil taşır!',
    ],
    sections: [
      {
        id: 'baglac-tablo',
        no: '01',
        title: 'Üç Altın Bağlaç Eki',
        paragraphs: [
          'Tıpkı Türkçedeki "-ip, -mesine rağmen, -dığı için" ulaçları gibi Korece bağlaçlar da fiilin sonuna eklenir:',
        ],
        examples: [
          { ko: '아침을 먹고 학교에 갔어요.', roman: 'a-chi-meul meok-go hak-gyo-e ga-sseo-yo', tr: 'Kahvaltı edip okula gittim.' },
          { ko: '한국어는 어렵지만 재미있어요.', roman: 'han-gu-geo-neun eo-ryeop-ji-man jae-mi-i-sseo-yo', tr: 'Korece zor ama eğlenceli.' },
          { ko: '비가 와서 집에 있었어요.', roman: 'bi-ga wa-seo ji-be i-sseo-sseo-yo', tr: 'Yağmur yağdığı için evde kaldım. ("왔어서" yanlış, "와서" doğru!)' },
        ],
      },
    ],
    quiz: [
      {
        prompt: '"Yorgun olduğum için erken uyudum" cümlesinde "피곤하다" + "-아서/어서" nasıl birleşir?',
        options: ['피곤했어서 일찍 잤어요', '피곤해서 일찍 잤어요', '피곤하지만 일찍 잤어요'],
        correct: 1,
        explanation: '"-아서/어서" öncesine geçmiş eki gelmez; 하다 → 해서 olur: 피곤해서 일찍 잤어요.',
      },
    ],
  },
  {
    slug: 'duzensiz-fiiller-korece',
    num: 2,
    level: 'B1.1',
    title: 'Sık Karşılaşılan Düzensiz Fiiller (ㅂ, ㄷ, 르 Değişimleri)',
    shortDesc:
      'Günlük konuşmada en sık duyduğun "추워요 (soğuk), 들어요 (dinliyorum), 몰라요 (bilmiyorum)" biçimlerinin arkasındaki 3 kısa kural.',
    readMinutes: 7,
    searchKeywords: 'duzensiz fiiller b d reu bulgyuchik chuwoyo deureoyo mollayo b1.1',
    summaryPoints: [
      'ㅂ düzensizliği: Ünlüyle başlayan ek gelince ㅂ düşer ve 우 (nadiren 오) olur: 춥다 (soğuk) → 추워요; 덥다 (sıcak) → 더워요.',
      'ㄷ düzensizliği: Ünlü gelince ㄷ → ㄹ dönüşür: 듣다 (dinlemek) → 들어요; 걷다 (yürümek) → 걸어요.',
      '르 düzensizliği: ㅡ düşer ve ㄹ çiftlenir: 모르다 (bilmemek) → 몰라요; 빠르다 (hızlı) → 빨라요.',
    ],
    sections: [
      {
        id: 'duzensiz-tablo',
        no: '01',
        title: '3 Temel Düzensizlik Kalıbı',
        paragraphs: [
          'Bu 3 dönüşüm yalnızca fiilden sonra ÜNLÜ ile başlayan bir ek (-아요/어요, -았/었어요) geldiğinde devreye girer; ünsüzle başlayan eklerde (-고, -지만) kök değişmez:',
        ],
        table: {
          headers: ['Tür', 'Sözlük Hâli', 'Şimdiki (-아요/어요)', 'Anlam'],
          rows: [
            ['ㅂ → 우', '춥다 / 고맙다', '추워요 / 고마워요', 'soğuk olmak / minnettar olmak'],
            ['ㄷ → ㄹ', '듣다 / 묻다', '들어요 / 물어요', 'dinlemek / sormak'],
            ['르 → ㄹ라/ㄹ러', '모르다 / 부르다', '몰라요 / 불러요', 'bilmemek / çağırmak-şarkı söylemek'],
          ],
        },
        examples: [
          { ko: '오늘 날씨가 아주 추워요.', roman: 'o-neul nal-ssi-ga a-ju chu-wo-yo', tr: 'Bugün hava çok soğuk.' },
          { ko: '매일 한국 음악을 들어요.', roman: 'mae-il han-guk eu-ma-geul deu-reo-yo', tr: 'Her gün Kore müziği dinliyorum.' },
          { ko: '죄송하지만 잘 몰라요.', roman: 'joe-song-ha-ji-man jal mol-la-yo', tr: 'Üzgünüm ama pek bilmiyorum.' },
        ],
      },
    ],
    quiz: [
      {
        prompt: '"듣다" (dinlemek — ㄷ düzensiz) fiilinin "-어요" çekimi hangisidir?',
        options: ['듣어요', '들어요', '드워요'],
        correct: 1,
        explanation: 'ㄷ düzensiz fiillerde ünlü gelince ㄷ → ㄹ olur: 들어요.',
      },
    ],
  },
];

export const KOREAN_LESSONS: KoreanLesson[] = [
  ...KOREAN_CORE_LESSONS,
  ...KOREAN_EXTRA_LESSONS,
  ...KOREAN_C1_LESSONS,
].sort((a, b) => {
  const lvlDiff =
    KOREAN_LEVELS.indexOf(a.level as (typeof KOREAN_LEVELS)[number]) -
    KOREAN_LEVELS.indexOf(b.level as (typeof KOREAN_LEVELS)[number]);
  return lvlDiff !== 0 ? lvlDiff : a.num - b.num;
});
