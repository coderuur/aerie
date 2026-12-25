import type { KoreanLesson } from './korean';

export const KOREAN_EXTRA_LESSONS: KoreanLesson[] = [
  // A1.1 (+1 -> num 5)
  {
    slug: 'cift-unsuzler-ve-bilesik-unluler',
    num: 5,
    level: 'A1.1',
    title: 'Çift Ünsüzler (ㄲ, ㄸ, ㅃ, ㅆ, ㅉ), Soluklu Ünsüzler ve Bileşik Ünlüler',
    shortDesc:
      'Korecenin 3’lü ünsüz sistemi (yumuşak / soluklu / gergin) ve ㅐ/ㅔ, ㅘ/ㅝ gibi bileşik ünlülerin pratik okunuşu.',
    readMinutes: 6,
    searchKeywords: 'cift unsuzler soluklu unsuzler bilesik unluler kk tt pp ss jj ae oe wa wo a1.1',
    summaryPoints: [
      'Korecede ünsüzler 3 aileye ayrılır: Yalın (ㄱ, ㄷ, ㅂ, ㅅ, ㅈ), Soluklu/nefesli (ㅋ, ㅌ, ㅍ, ㅊ) ve Çift/gergin (ㄲ, ㄸ, ㅃ, ㅆ, ㅉ).',
      'Soluklu harflerde ağızdan belirgin nefes çıkar (ㅋ = kʰ, ㅌ = tʰ, ㅍ = pʰ); çift ünsüzlerde nefes çıkmadan gergin ve keskin okunur.',
      'Modern Korecede ㅐ (ae) ile ㅔ (e) konuşmada neredeyse aynı ("e") okunur; ㅘ = wa (ㅗ+ㅏ), ㅝ = wo (ㅜ+ㅓ), ㅢ = ui (ㅡ+ㅣ).',
    ],
    sections: [
      {
        id: 'uclu-unsuz',
        no: '01',
        title: '3’lü Ünsüz Ailesi ve Bileşik Ünlüler',
        paragraphs: [
          'Aynı temel şekle bir çizgi eklenince soluklu, harf iki kez yazılınca gergin (çift) ünsüz oluşur:',
        ],
        table: {
          headers: ['Yalın', 'Soluklu (Nefesli)', 'Çift (Gergin)', 'Örnek Kelime'],
          rows: [
            ['ㄱ (g/k)', 'ㅋ (k)', 'ㄲ (kk)', '커피 (kahve) / 꽃 (çiçek)'],
            ['ㄷ (d/t)', 'ㅌ (t)', 'ㄸ (tt)', '토마토 (domates) / 딸기 (çilek)'],
            ['ㅂ (b/p)', 'ㅍ (p)', 'ㅃ (pp)', '피자 (pizza) / 빵 (ekmek)'],
            ['ㅈ (c/ç)', 'ㅊ (ç)', 'ㅉ (cc)', '차 (çay) / 짜다 (tuzlu)'],
            ['ㅅ (s)', '—', 'ㅆ (ss)', '사과 (elma) / 쓰다 (yazmak)'],
          ],
        },
        examples: [
          { ko: '빵과 우유를 샀어요.', roman: 'ppang-gwa u-yu-reul sa-sseo-yo', tr: 'Ekmek ve süt aldım.' },
          { ko: '와, 진짜 예뻐요!', roman: 'wa, jin-jja ye-ppeo-yo!', tr: 'Vay, gerçekten çok güzel!' },
        ],
      },
    ],
    quiz: [
      {
        prompt: '"빵" (ekmek) kelimesindeki "ㅃ" hangi ünsüz grubundadır?',
        options: ['Yalın ünsüz', 'Soluklu ünsüz', 'Çift (gergin) ünsüz'],
        correct: 2,
        explanation: 'ㅂ harfinin iki kez yazılmasıyla oluşan "ㅃ" nefes vermeden gergin okunan çift ünsüzdür.',
      },
    ],
  },

  // A1.2 (+1 -> num 4)
  {
    slug: 'rica-ve-emir-korece',
    num: 4,
    level: 'A1.2',
    title: 'Kibar Rica ve Teklif: -(으)세요 (Lütfen Yapın) ve -(으)ㄹ까요? (Yapalım mı?)',
    shortDesc:
      'Restoranda sipariş vermek ("주세요"), nazikçe rica etmek ("앉으세요") ve arkadaşça öneri sunmak ("같이 갈까요?").',
    readMinutes: 6,
    searchKeywords: 'rica emir seyo euseyo juseyo teklif eulkkayo siparis a1.2',
    summaryPoints: [
      '-(으)세요: Nazik rica ve emir ("Lütfen … yapın"). Ünlü/ㄹ bitişli köke "-세요" (가세요, 주세요), ünsüz bitişli köke "-으세요" (앉으세요, 읽으세요).',
      'Bir şey isterken "İsim + 주세요" (물 주세요 = Su lütfen) Kore’de her gün kullanacağın en pratik kalıptır.',
      '-(으)ㄹ까요?: Karşıdakinin fikrini soran nazik teklif ("… yapalım mı?"): 같이 점심 먹을까요?',
    ],
    sections: [
      {
        id: 'rica-teklif',
        no: '01',
        title: 'Kibar Rica ve Teklif Kalıpları',
        paragraphs: [
          'Kök "ㄹ" ile bitiyorsa (만들다, 팔다) "ㄹ" düşer ve doğrudan "-세요" gelir (만드세요)!',
        ],
        examples: [
          { ko: '여기에 앉으세요.', roman: 'yeo-gi-e an-jeu-se-yo', tr: 'Lütfen buraya oturun.' },
          { ko: '아이스 아메리카노 한 잔 주세요.', roman: 'a-i-seu a-me-ri-ka-no han jan ju-se-yo', tr: 'Bir bardak buzlu Americano lütfen.' },
          { ko: '내일 같이 영화 볼까요?', roman: 'nae-il ga-chi yeong-hwa bol-kka-yo?', tr: 'Yarın birlikte film izleyelim mi?' },
        ],
      },
    ],
    quiz: [
      {
        prompt: '"읽다" (okumak — ünsüz bitişli kök) fiiliyle "Lütfen okuyun" nasıl söylenir?',
        options: ['읽세요', '읽으세요', '읽을까요'],
        correct: 1,
        explanation: 'Ünsüzle biten köklere "-으세요" eklenir: 읽으세요 (il-geu-se-yo).',
      },
    ],
  },

  // A2.1 (+1 -> num 4)
  {
    slug: 'yetenek-ve-zorunluluk-korece',
    num: 4,
    level: 'A2.1',
    title: 'Yetenek (-(으)ㄹ 수 있어요/없어요) ve Zorunluluk (-아야/어야 돼요)',
    shortDesc:
      'Türkçedeki "-ebilirim / -emem" ile "-meliyim / zorundayım" ifadelerinin Korece temel şablonları.',
    readMinutes: 6,
    searchKeywords: 'yetenek eul su isseoyo eopseoyo zorunluluk aya eoya dwaeyo a2.1',
    summaryPoints: [
      '-(으)ㄹ 수 있어요 = "-ebilirim" (yetenek/imkân); -(으)ㄹ 수 없어요 = "-emem".',
      '-아야 / -어야 돼요 (veya 해요) = "-meliyim / zorundayım". (ㅏ/ㅗ köklerde -아야, diğerlerinde -어야, 하다 → 해야 돼요).',
      'İzin istemek için "-아/어도 돼요?" ("… yapsam olur mu?") kullanılır.',
    ],
    sections: [
      {
        id: 'yetenek-zorunluluk',
        no: '01',
        title: 'Yetenek, Zorunluluk ve İzin',
        paragraphs: [
          'Bu üç kalıp A2 konuşma pratiğinde günlük ihtiyaçların büyük kısmını çözer:',
        ],
        table: {
          headers: ['Anlam', 'Kalıp', 'Örnek'],
          rows: [
            ['Yapabilmek', '-(으)ㄹ 수 있어요', '한국어를 읽을 수 있어요. (Korece okuyabiliyorum)'],
            ['Yapamamak', '-(으)ㄹ 수 없어요', '오늘은 갈 수 없어요. (Bugün gidemiyorum)'],
            ['Zorunda olmak', '-아야/어야 돼요', '내일 일찍 일어나야 돼요. (Yarın erken kalkmalıyım)'],
            ['İzin istemek', '-아/어도 돼요?', '여기에 앉아도 돼요? (Buraya oturabilir miyim?)'],
          ],
        },
        examples: [
          { ko: '저는 수영할 수 있어요.', roman: 'jeo-neun su-yeong-hal su i-sseo-yo', tr: 'Ben yüzebiliyorum.' },
          { ko: '지금 숙제를 해야 돼요.', roman: 'ji-geum suk-je-reul hae-ya dwae-yo', tr: 'Şimdi ödevimi yapmam gerekiyor.' },
        ],
      },
    ],
    quiz: [
      {
        prompt: '"공부하다" (çalışmak) fiiliyle "Çalışmalıyım" cümlesi hangisidir?',
        options: ['공부할 수 없어요', '공부해야 돼요', '공부해도 돼요'],
        correct: 1,
        explanation: '하다 + -아야/어야 돼요 → 해야 돼요 (공부해야 돼요 = çalışmalıyım).',
      },
    ],
  },

  // A2.2 (+2 -> nums 2, 3)
  {
    slug: 'sifat-ve-isim-niteleme',
    num: 2,
    level: 'A2.2',
    title: 'Korecede Sıfatlarla ve Fiillerle İsim Niteleme (-ㄴ/은, -는, -(으)ㄹ)',
    shortDesc:
      'Türkçedeki "-en, -diğim, -ecek" ortaçlarının birebir karşılığı: "okuduğum kitap" (읽은 책) ve "okuyacağım kitap" (읽을 책).',
    readMinutes: 7,
    searchKeywords: 'isim niteleme ortac sifat eun neun eul niteleyici 관형사형 a2.2',
    summaryPoints: [
      'Korecede sıfatlar (예쁘다, 크다) isimden önce gelirken "-(으)ㄴ" eki alır: 크다 → 큰 집 (büyük ev), 작다 → 작은 방 (küçük oda).',
      'Fiillerle isim nitelerken zaman ekle belirlenir: Geçmiş = -(으)ㄴ (읽은 책 = okuduğum kitap), Şimdi = -는 (읽는 책 = okuduğum/okumakta olduğum kitap), Gelecek = -(으)ㄹ (읽을 책 = okuyacağım kitap).',
      'İngilizcedeki "Relative Clause" gibi arka tarafa değil, tıpkı Türkçedeki gibi İSMİN ÖNÜNE yazılır!',
    ],
    sections: [
      {
        id: 'niteleme-tablo',
        no: '01',
        title: 'Sıfat ve Fiil Niteleme Tablosu',
        paragraphs: [
          'Türkçe bilenler için Korecenin en büyük hediyesi: niteleyen tüm öbek tıpkı Türkçedeki gibi ismin SOLUNDA durur:',
        ],
        table: {
          headers: ['Tür / Zaman', 'Ek', 'Örnek', 'Türkçe'],
          rows: [
            ['Sıfat (Şimdiki)', '-(으)ㄴ', '좋은 책 / 예쁜 꽃', 'iyi kitap / güzel çiçek'],
            ['Fiil (Şimdiki)', '-는', '제가 마시는 커피', 'içtiğim (şu an) kahve'],
            ['Fiil (Geçmiş)', '-(으)ㄴ', '어제 본 영화', 'dün izlediğim film'],
            ['Fiil (Gelecek)', '-(으)ㄹ', '내일 만날 친구', 'yarın buluşacağım arkadaş'],
          ],
        },
        examples: [
          { ko: '어제 읽은 책이 정말 재미있었어요.', roman: 'eo-je il-geun chae-gi jeong-mal jae-mi-i-sseo-sseo-yo', tr: 'Dün okuduğum kitap gerçekten çok eğlenceliydi.' },
          { ko: '지금 듣는 노래가 뭐예요?', roman: 'ji-geum deun-neun no-rae-ga mwo-ye-yo?', tr: 'Şu an dinlediğin şarkı ne?' },
        ],
      },
    ],
    quiz: [
      {
        prompt: '"Yarın gideceğim yer" (가다 + yer: 곳 — gelecek ortaç) nasıl kurulur?',
        options: ['간 곳', '가는 곳', '갈 곳'],
        correct: 2,
        explanation: 'Gelecek zaman isim nitelemesi "-(으)ㄹ" ile yapılır: 가다 → 갈 곳.',
      },
    ],
  },
  {
    slug: 'deneyim-ve-deneme-korece',
    num: 3,
    level: 'A2.2',
    title: 'Denemek (-아/어 보다), Deneyim (-(으)ㄴ 적이 있다) ve Şimdiki Süreç (-고 있다)',
    shortDesc:
      'İngilizcedeki Present Perfect deneyimi ("Hiç Kore’ye gittin mi?") ve Present Continuous ("Şu an çalışıyorum") karşılıkları.',
    readMinutes: 6,
    searchKeywords: 'denemek a eo boda deneyim jeogi itda simdiki surec go itda a2.2',
    summaryPoints: [
      '-고 있어요: Tam şu anda devam eden eylem ("Şu an yemek yiyorum" → 지금 밥을 먹고 있어요).',
      '-아/어 봐요 / -아/어 보세요: "Bir dene / tadına bak / deneyip gör" (먹어 보세요 = Bir tadına bakın).',
      '-(으)ㄴ 적이 있어요 / 없어요: Hayat deneyimi ("… yapmışlığım var / hiç yapmadım").',
    ],
    sections: [
      {
        id: 'uc-kalip',
        no: '01',
        title: 'Süreç, Deneme ve Hayat Deneyimi',
        paragraphs: [
          'Bu üç yapı Korece konuşmanı anında doğal ve canlı hâle getirir:',
        ],
        examples: [
          { ko: '지금 음악을 듣고 있어요.', roman: 'ji-geum eu-ma-geul deut-go i-sseo-yo', tr: 'Şu anda müzik dinliyorum.' },
          { ko: '김치를 먹어 봤어요?', roman: 'gim-chi-reul meo-geo bwa-sseo-yo?', tr: 'Kimchi yemeyi denedin mi / hiç yedin mi?' },
          { ko: '저는 제주도에 간 적이 있어요.', roman: 'jeo-neun je-ju-do-e gan jeo-gi i-sseo-yo', tr: 'Jeju Adası’na gitmişliğim var.' },
        ],
      },
    ],
    quiz: [
      {
        prompt: '"Şu anda kitap okuyorum" (tam şu an süren eylem: 읽다 + -고 있다) hangisidir?',
        options: ['책을 읽고 있어요.', '책을 읽은 적이 있어요.', '책을 읽어 보세요.'],
        correct: 0,
        explanation: 'Tam şu an devam eden eylemler "-고 있어요" ile kurulur: 읽고 있어요.',
      },
    ],
  },

  // B1.1 (+1 -> num 1; duzensiz-fiiller-korece is num 2)
  {
    slug: 'kosul-ve-amac-korece',
    num: 1,
    level: 'B1.1',
    title: 'Koşul (-(으)면 — Eğer) ve Amaç (-(으)러 가다 / -(으)려고)',
    shortDesc:
      'Türkçedeki "-se/-sa" koşul eki ile "-mek için" amaç yapıları arasındaki ince kullanım farkı.',
    readMinutes: 6,
    searchKeywords: 'kosul eumyeon eger amac eureo gada euryeogo icin b1.1',
    summaryPoints: [
      '-(으)면: Koşul ("eğer …-se / -dığında"). Ünlü/ㄹ köklere "-면" (가면, 살면), ünsüz köklere "-으면" (먹으면, 시간이 있으면).',
      '-(으)러 + 가다/오다: Sadece gitmek/gelmek gibi HAREKET fiilleriyle amaç bildirir ("Kahve içmeye gidiyorum" → 커피를 마시러 가요).',
      '-(으)려고: TÜM fiillerle amaç/niyet bildirir ("Korece öğrenmek için kitap aldım" → 한국어를 배우려고 책을 샀어요).',
    ],
    sections: [
      {
        id: 'kosul-amac-tablo',
        no: '01',
        title: '-(으)면, -(으)러 ve -(으)려고 Farkı',
        paragraphs: [
          'Dikkat: "-(으)러" yalnızca arkada 가다/오다/다니다 gibi yer değiştirme fiili varken kullanılır; satın almak, çalışmak gibi fiillerle "-(으)려고" gerekir!',
        ],
        examples: [
          { ko: '시간이 있으면 같이 커피 마셔요.', roman: 'si-gan-i i-sseu-myeon ga-chi keo-pi ma-syeo-yo', tr: 'Vaktin varsa birlikte kahve içelim.' },
          { ko: '도서관에 공부하러 가요.', roman: 'do-seo-gwan-e gong-bu-ha-reo ga-yo', tr: 'Kütüphaneye ders çalışmaya gidiyorum. (hareket → -(으)러)' },
          { ko: '시험에 합격하려고 매일 연습해요.', roman: 'si-heo-me hap-gyeo-ka-ryeo-go mae-il yeon-seu-pae-yo', tr: 'Sınavı geçmek için her gün pratik yapıyorum. (genel amaç → -(으)려고)' },
        ],
      },
    ],
    quiz: [
      {
        prompt: '"Yağmur yağarsa (비가 오다) evde kalacağım" cümlesinde doğru koşul biçimi hangisidir?',
        options: ['비가 오면', '비가 오러', '비가 오려고'],
        correct: 0,
        explanation: 'Koşul ("-se/-sa") eki "-(으)면"dir; 오다 ünlüyle bittiği için "비가 오면" olur.',
      },
    ],
  },

  // B1.2 (+1 -> num 1)
  {
    slug: 'saygi-eki-si-ve-ozel-fiiller',
    num: 1,
    level: 'B1.2',
    title: 'Özne Saygı Eki -(으)시- ve Özel Saygı Fiilleri (드시다, 주무시다, 계시다)',
    shortDesc:
      'Korecede yalnızca dinleyiciye değil, cümlenin ÖZNESİNE (anne-baba, öğretmen, büyükler) duyulan saygıyı fiile işlemek.',
    readMinutes: 7,
    searchKeywords: 'saygi eki si eusi honorifics desida jumusida gyesida kkeso b1.2',
    summaryPoints: [
      'Cümlenin öznesi saygı duyulan bir kişiyse (선생님, 할머니, 부모님) fiil köküne "-(으)시-" eklenir: 가다 → 가시다 → 가세요 (gidiyorlar/gidiyorsunuz).',
      'Özne eki "이/가" yerine saygılı "께서" kullanılabilir (선생님께서 오셨어요 = Öğretmenimiz geldi).',
      'Bazı temel fiillerin bambaşka özel saygı karşılıkları vardır: 먹다 → 드시다, 자다 → 주무시다, 있다 → 계시다, 말하다 → 말씀하시다.',
    ],
    sections: [
      {
        id: 'saygi-tablo',
        no: '01',
        title: 'Normal Fiil → Özel Saygı Fiili (높임말)',
        paragraphs: [
          'Dikkat: Kendin hakkında konuşurken ASLA "-(으)시-" veya özel saygı fiili kullanma!',
        ],
        table: {
          headers: ['Normal', 'Saygılı (높임말)', 'Şimdiki (해요체)', 'Anlam'],
          rows: [
            ['먹다 / 마시다', '드시다', '드세요', 'yemek / içmek'],
            ['자다', '주무시다', '주무세요', 'uyumak'],
            ['있다 (bulunmak)', '계시다', '계세요', 'bulunmak / olmak'],
            ['말하다', '말씀하시다', '말씀하세요', 'konuşmak / söylemek'],
            ['집 / 이름 / 나이', '댁 / 성함 / 연세', '—', 'ev / ad / yaş'],
          ],
        },
        examples: [
          { ko: '할머니께서 지금 주무세요.', roman: 'hal-meo-ni-kke-seo ji-geum ju-mu-se-yo', tr: 'Büyükannem şu an uyuyor.' },
          { ko: '선생님께서 한국어를 가르치세요.', roman: 'seon-saeng-nim-kke-seo han-gu-geo-reul ga-reu-chi-se-yo', tr: 'Öğretmenimiz Korece öğretiyor.' },
        ],
      },
    ],
    quiz: [
      {
        prompt: '"Büyükbabam (할아버지) evde bulunuyor" cümlesinde "있다" yerine hangi özel saygı fiili kullanılır?',
        options: ['드세요', '계세요', '주무세요'],
        correct: 1,
        explanation: 'Bulunmak (있다) fiilinin saygı karşılığı "계시다 → 계세요"dur.',
      },
    ],
  },

  // B2.1 (+1 -> num 1)
  {
    slug: 'dolayli-aktarim-ve-tahmin-korece',
    num: 1,
    level: 'B2.1',
    title: 'Dolaylı Aktarım (-다고 하다) ve Tahmin (-(으)ㄴ/는 것 같아요)',
    shortDesc:
      'Korecede en sık kullanılan yumuşak görüş/tahmin kalıbı ("Sanırım…") ve başkasının sözünü aktarma (간접화법).',
    readMinutes: 7,
    searchKeywords: 'dolayli aktarim dago hada rago hada tahmin geot gatayo sanirim b2.1',
    summaryPoints: [
      '-(으)ㄴ / -는 / -(으)ㄹ 것 같아요: "Galiba / sanırım …" — Koreliler doğrudan kesin konuşmak yerine nazik tahmin olarak bu kalıbı çok sık kullanır.',
      'Dolaylı aktarım (Düz cümle): Fiil şimdiki = "-ㄴ/는다고 해요", sıfat = "-다고 해요", geçmiş = "-았/었다고 해요".',
      'Konuşmada "-다고 해요" sıkça "-대요" şeklinde kısalır (비가 온대요 = Yağmur yağıyormuş).',
    ],
    sections: [
      {
        id: 'tahmin-aktarim-tablo',
        no: '01',
        title: 'Tahmin (것 같아요) ve Dolaylı Aktarım Örnekleri',
        paragraphs: [
          'Zaman ayrımı isim niteleme ortaçlarıyla birebir aynıdır:',
        ],
        table: {
          headers: ['Yapı', 'Zaman / Tür', 'Örnek'],
          rows: [
            ['-(으)ㄹ 것 같아요', 'Gelecek tahmin', '내일 비가 올 것 같아요. (Yarın yağmur yağacak gibi)'],
            ['-는 것 같아요', 'Şimdiki tahmin (fiil)', '지금 비가 오는 것 같아요. (Şu an yağmur yağıyor gibi)'],
            ['-(으)ㄴ 것 같아요', 'Şimdiki tahmin (sıfat)', '요즘 많이 바쁜 것 같아요. (Bu aralar çok meşgul gibi)'],
            ['-ㄴ/는다고 해요', 'Şimdiki aktarım (fiil)', '민수가 내일 온다고 했어요. (Minsu yarın geleceğini söyledi)'],
            ['-다고 해요', 'Sıfat aktarımı', '그 영화가 재미있다고 해요. (O filmin güzel olduğunu söylüyorlar)'],
          ],
        },
        examples: [
          { ko: '오늘 저녁에 눈이 올 것 같아요.', roman: 'o-neul jeo-nyeo-ge nu-ni ol geot ga-ta-yo', tr: 'Bu akşam kar yağacak gibi görünüyor.' },
          { ko: '친구가 서울에 산다고 했어요.', roman: 'chin-gu-ga seo-u-re san-da-go hae-sseo-yo', tr: 'Arkadaşım Seul’de yaşadığını söyledi.' },
        ],
      },
    ],
    quiz: [
      {
        prompt: '"Yarın hava sıcak olacak gibi (tahmin — 덥다 → 더울)" kalıbının sonu hangisidir?',
        options: ['더울 것 같아요', '더운 적이 있어요', '더워야 돼요'],
        correct: 0,
        explanation: 'Tahmin ve yumuşak görüş bildirmek için "-(으)ㄹ 것 같아요" kullanılır: 더울 것 같아요.',
      },
    ],
  },
];
