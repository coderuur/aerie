import type { KoreanLesson } from './korean';

export const KOREAN_C1_LESSONS: KoreanLesson[] = [
  // A1.1 (+1 -> num 6)
  {
    slug: 'gunluk-diyalog-kafe-restoran-ko',
    num: 6,
    level: 'A1.1',
    title: 'Günlük Korece Diyaloglar: Kafe, Restoran, Metro ve Alışveriş',
    shortDesc:
      'Seul’de bir kafeye veya restorana girdiğin ilk gün kullanacağın "저기요", "주세요", "얼마예요?" ve paket/hesap kalıpları.',
    readMinutes: 6,
    searchKeywords: 'gunluk diyalog kafe restoran metro alisveris jeogiyo juseyo eolmayeyo a1.1',
    summaryPoints: [
      'Garsona veya görevliye seslenirken "저기요!" (Affedersiniz / Bakar mısınız!) kullanılır.',
      'Sipariş: "İsim + sayı + 주세요" (아메리카노 한 잔 주세요); paket: "포장해 주세요" (po-jang-hae ju-se-yo).',
      'Fiyat sorma: "얼마예요?" (Ne kadar?); "Afiyetle yiyeceğim / yedim": "잘 먹겠습니다" / "잘 먹었습니다".',
    ],
    sections: [
      {
        id: 'seul-kalip',
        no: '01',
        title: 'Seul Günlük Hayatının 6 Altın Kalıbı',
        paragraphs: [
          'Kore’de restorana girerken ve çıkarken nezaket kalıpları kültürün önemli bir parçasıdır:',
        ],
        table: {
          headers: ['Durum', 'Korece', 'Okunuş', 'Türkçe'],
          rows: [
            ['Seslenme', '저기요!', 'jeo-gi-yo', 'Affedersiniz / Bakar mısınız!'],
            ['Fiyat sorma', '이거 얼마예요?', 'i-geo eol-ma-ye-yo?', 'Bu ne kadar?'],
            ['Paket isteme', '포장해 주세요.', 'po-jang-hae ju-se-yo', 'Paket yapar mısınız lütfen.'],
            ['Burada içme', '먹고 갈게요.', 'meok-go gal-ge-yo', 'Burada yiyip/içip gideceğim.'],
            ['Yemek öncesi', '잘 먹겠습니다!', 'jal meok-ge-sseum-ni-da', 'Afiyetle yiyeceğim (Elinize sağlık)!'],
            ['Yemek sonrası', '잘 먹었습니다!', 'jal meo-geo-sseum-ni-da', 'Çok güzel yedim (Elinize sağlık)!'],
          ],
        },
      },
      {
        id: 'kafe-diyalog-ko',
        no: '02',
        title: 'Kafe Diyaloğu (Sesli Dinle)',
        paragraphs: ['Her satırı sesli dinleyip telaffuzu taklit et:'],
        examples: [
          { ko: '안녕하세요! 따뜻한 라떼 한 잔 주세요.', roman: 'an-nyeong-ha-se-yo! tta-tteu-tan ra-tte han jan ju-se-yo', tr: 'Merhaba! Bir fincan sıcak latte lütfen.' },
          { ko: '매장에서 드시고 가세요? — 아니요, 포장해 주세요.', roman: 'mae-jang-e-seo deu-si-go ga-se-yo? — a-ni-yo, po-jang-hae ju-se-yo', tr: 'Burada mı içeceksiniz? — Hayır, paket olsun lütfen.' },
          { ko: '카드 결제 돼요? — 네, 가능합니다.', roman: 'ka-deu gyeol-je dwae-yo? — ne, ga-neung-ham-ni-da', tr: 'Kartla ödeme oluyor mu? — Evet, mümkün.' },
        ],
      },
    ],
    quiz: [
      {
        prompt: 'Bir dükkânda "Bu ne kadar?" diye sormak için hangisi kullanılır?',
        options: ['이거 얼마예요?', '어디에 가요?', '이름이 뭐예요?'],
        correct: 0,
        explanation: '"얼마예요?" (eol-ma-ye-yo?) fiyat sorma kalıbıdır.',
      },
      {
        prompt: 'Kafede içeceği paket yaptırmak istediğinde hangi ifadeyi söylersin?',
        options: ['포장해 주세요.', '잘 먹었습니다.', '안녕히 주무세요.'],
        correct: 0,
        explanation: '"포장" paketleme demektir: 포장해 주세요 (Paket yapın lütfen).',
      },
    ],
  },

  // A1.2 (+1 -> num 5)
  {
    slug: 'gunler-saatler-ve-zaman-zarflari-ko',
    num: 5,
    level: 'A1.2',
    title: 'Günler, Tarihler, Mevsimler ve Temel Zaman Zarfları',
    shortDesc:
      'Haftanın günleri (월·화·수·목·금·토·일 + 요일), Sino-Korece tarihler (월/일) ve "에" ALMAYAN özel zaman kelimeleri.',
    readMinutes: 6,
    searchKeywords: 'gunler tarihler mevsimler zaman zarflari eoje oneul naeil yoil a1.2',
    summaryPoints: [
      'Haftanın günleri daima "-요일" (yo-il) ile biter: 월요일 (Pzt), 화요일 (Sal), 수요일 (Çar), 목요일 (Per), 금요일 (Cum), 토요일 (Cmt), 일요일 (Paz).',
      'Tarihlerde Sino-Korece + 년 (yıl) / 월 (ay) / 일 (gün) kullanılır; 6. ay "유월" (yu-wol), 10. ay "시월" (si-wol) olarak kısalır!',
      'Kritik Kural: 어제 (dün), 오늘 (bugün), 내일 (yarın), 지금 (şimdi) kelimeleri ASLA "에" zaman eki almaz!',
    ],
    sections: [
      {
        id: 'gunler-tablo',
        no: '01',
        title: 'Zaman Eki "에" Alanlar vs. Almayanlar',
        paragraphs: [
          'Korecede saat, gün ve tarihlere "에" eklenir ama göreceli zaman kelimelerine (bugün/yarın/dün) eklenmez:',
        ],
        table: {
          headers: ['Grup', 'Korece', 'Doğru Kullanım'],
          rows: [
            ['"에" ALIR (Sabit)', '월요일 / 3시 / 5월 1일', '월요일에 만나요. (Pazartesi buluşalım)'],
            ['"에" ALMAZ (Göreceli)', '어제 / 오늘 / 내일 / 지금', '오늘 친구를 만나요. ("오늘에" YANLIŞ!)'],
            ['4 Mevsim', '봄 / 여름 / 가을 / 겨울', '가을에 날씨가 좋아요. (Sonbaharda hava güzel)'],
          ],
        },
      },
      {
        id: 'zaman-ornek-ko',
        no: '02',
        title: 'Örnek Cümleler',
        paragraphs: ['Tarih sırasının büyükten küçüğe (Yıl → Ay → Gün) gittiğine dikkat et:'],
        examples: [
          { ko: '오늘은 금요일이에요.', roman: 'o-neu-reun geu-myo-i-ri-e-yo', tr: 'Bugün Cuma.' },
          { ko: '내일 오후 두 시에 도서관에서 만나요.', roman: 'nae-il o-hu du si-e do-seo-gwa-ne-seo man-na-yo', tr: 'Yarın öğleden sonra saat ikide kütüphanede buluşalım.' },
          { ko: '제 생일은 시월 오 일이에요.', roman: 'je saeng-i-reun si-wol o i-ri-e-yo', tr: 'Doğum günüm 5 Ekim. (10. ay = 시월!)' },
        ],
      },
    ],
    quiz: [
      {
        prompt: 'Aşağıdaki ifadelerden hangisi dilbilgisi açısından DOĞRUDUR?',
        options: ['내일에 학교에 가요.', '내일 학교에 가요.', '어제에 영화를 봤어요.'],
        correct: 1,
        explanation: '내일, 오늘, 어제 gibi kelimeler "에" eki almaz: 내일 학교에 가요.',
      },
      {
        prompt: 'Ekim ayı (10. ay) Korecede nasıl okunur ve yazılır?',
        options: ['십월', '시월 (si-wol)', '열월'],
        correct: 1,
        explanation: '6. ay (유월) ve 10. ay (시월) telaffuz kolaylığı için alt ünsüzünü düşürür.',
      },
    ],
  },

  // A2.1 (+1 -> num 5)
  {
    slug: 'karsilastirma-ve-secim-korece',
    num: 5,
    level: 'A2.1',
    title: 'Karşılaştırma (보다 — -den Daha), En (제일 / 가장) ve Seçim (-(이)나)',
    shortDesc:
      'Türkçeyle aynı söz dizimi: "Otobüs(ten) daha hızlı" → 버스보다 더 빨라요! Ve "veya" anlamına gelen -(이)나.',
    readMinutes: 6,
    searchKeywords: 'karsilastirma boda deo jeil gajang secim ina na daha en a2.1',
    summaryPoints: [
      'A보다 B가 더 + sıfat/fiil: "B, A’dan daha …" (Korecede "보다" = "-den", "더" = "daha").',
      '"En" (Superlativ): Sıfatın/fiilin önüne "제일" (konuşmada yaygın) veya "가장" (yazıda/resmî) konur.',
      'İsimler arasında "veya / ya da": ünsüz bitişli isme "이나" (빵이나 밥), ünlü bitişli isme "나" (커피나 차).',
    ],
    sections: [
      {
        id: 'boda-tablo',
        no: '01',
        title: 'Karşılaştırma ve Seçim Kalıpları',
        paragraphs: ['Sıralama Türkçeyle neredeyse birebir örtüşür:'],
        table: {
          headers: ['Anlam', 'Kalıp', 'Örnek'],
          rows: [
            ['…-den daha', 'İsim + 보다 (더)', '지하철이 버스보다 더 빨라요.'],
            ['En …', '제일 / 가장 + sıfat', '한국 음식 중에 비빔밥을 제일 좋아해요.'],
            ['… veya … (isim)', 'İsim + (이)나', '주말에 영화나 드라마를 봐요.'],
            ['… veya … (fiil)', 'Fiil + -거나', '쉬는 날에 책을 읽거나 산책해요.'],
          ],
        },
      },
      {
        id: 'boda-ornekler',
        no: '02',
        title: 'Örnek Cümleler',
        paragraphs: ['"제일" ve "보다" ile kendi tercihlerini kolayca ifade edebilirsin:'],
        examples: [
          { ko: '오늘은 어제보다 더 따뜻해요.', roman: 'o-neu-reun eo-je-bo-da deo tta-tteu-tae-yo', tr: 'Bugün dünden daha sıcak.' },
          { ko: '저는 여름보다 가을을 더 좋아해요.', roman: 'jeo-neun yeo-reum-bo-da ga-eu-reul deo jo-a-hae-yo', tr: 'Ben sonbaharı yazdan daha çok seviyorum.' },
          { ko: '커피나 녹차 중에 뭐 드실래요?', roman: 'keo-pi-na nok-cha jung-e mwo deu-sil-lae-yo?', tr: 'Kahve veya yeşil çaydan hangisini alırsınız?' },
        ],
      },
    ],
    quiz: [
      {
        prompt: '"Kedi köpekten daha küçük" cümlesinde "köpekten" (강아지 + -den) nasıl yazılır?',
        options: ['강아지보다', '강아지에서', '강아지까지'],
        correct: 0,
        explanation: 'Karşılaştırmada "-den" eki görevini "보다" üstlenir: 강아지보다.',
      },
      {
        prompt: '"밥" (pilav — ünsüz bitişli) ile "빵" (ekmek) kelimelerini "veya" ile nasıl bağlarsın?',
        options: ['밥나 빵', '밥이나 빵', '밥보다 빵'],
        correct: 1,
        explanation: 'Ünsüzle biten isme "이나" eklenir: 밥이나 빵.',
      },
    ],
  },

  // A2.2 (+1 -> num 4)
  {
    slug: 'sebep-ve-arka-plan-korece',
    num: 4,
    level: 'A2.2',
    title: 'Korecenin En Sık 3 Bağlacı: -아서/어서 vs. -(으)니까 vs. -(으)ㄴ/는데',
    shortDesc:
      'İkisi de "çünkü" demek ama emir/teklif cümlesinde neden "-아서/어서" YASAK, "-(으)니까" ZORUNLU? Ve doğal konuşmanın kalbi "-(으)ㄴ/는데".',
    readMinutes: 7,
    searchKeywords: 'sebep baglaci aseo eoseo eunikka neunde eunde arka plan farki a2.2',
    summaryPoints: [
      '-아서/어서: Doğal, objektif sebep — ama arka cümlede EMİR ("-(으)세요") veya TEKLİF ("-(으)ㄹ까요 / -읍시다") KULLANILAMAZ!',
      '-(으)니까: Konuşmacının öznel gerekçesi ve EMİR / TEKLİF cümlelerinin tek doğru sebep bağlacıdır ("비가 오니까 우산을 쓰세요" = Yağmur yağıyor, şemsiye açın!).',
      '-(으)ㄴ/는데: Önce arka plan / bağlam kurar ("Şu an meşgulüm ama… / Dün kafeye gittim ve…") — Korecede gerçek akıcılığın anahtarıdır!',
    ],
    sections: [
      {
        id: 'uclu-fark-tablo',
        no: '01',
        title: '-아서/어서 vs. -(으)니까 vs. -(으)ㄴ/는데',
        paragraphs: [
          'TOPIK I–II sınavlarının en garanti sorusu bu iki sebep bağlacı arasındaki emir/teklif kuralıdır:',
        ],
        table: {
          headers: ['Bağlaç', 'Geçmiş Eki (-았/었)?', 'Emir / Teklif?', 'Örnek'],
          rows: [
            ['-아서/어서', 'ASLA almaz', 'YASAK', '배가 아파서 병원에 갔어요. (Karnım ağrıdığı için hastaneye gittim)'],
            ['-(으)니까', 'Alabilir (-았으니까)', 'SERBEST / İDEAL', '날씨가 추우니까 코트를 입으세요! (Hava soğuk, palto giyin!)'],
            ['-(으)ㄴ/는데', 'Alabilir (-았는데)', 'SERBEST', '시간이 없는데 빨리 출발할까요? (Vaktimiz yok, hızlıca çıkalım mı?)'],
          ],
        },
      },
      {
        id: 'arka-plan-ornekler',
        no: '02',
        title: 'Doğal Konuşma Örnekleri',
        paragraphs: ['"-(으)ㄴ/는데" sıfatlarda -(으)ㄴ데 (비싼데), fiillerde -는데 (가는데) olur:'],
        examples: [
          { ko: '길이 막히니까 지하철을 탑시다.', roman: 'gi-ri ma-ki-ni-kka ji-ha-cheo-reul tap-si-da', tr: 'Trafik tıkalı olduğu için metroya binelim. (Teklif → -(으)니까!)' },
          { ko: '이 카페 커피가 맛있는데 자리가 없어요.', roman: 'i ka-pe keo-pi-ga ma-sin-neun-de ja-ri-ga eop-seo-yo', tr: 'Bu kafenin kahvesi güzel ama boş yer yok.' },
          { ko: '어제 영화를 봤는데 정말 감동적이었어요.', roman: 'eo-je yeong-hwa-reul bwan-neun-de jeong-mal gam-dong-jeo-gi-eo-sseo-yo', tr: 'Dün bir film izledim ve gerçekten çok etkileyiciydi.' },
        ],
      },
    ],
    quiz: [
      {
        prompt: '"Hava yağmurlu, bu yüzden taksiye binin" (Emir: 타세요) cümlesinde doğru sebep bağlacı hangisidir?',
        options: ['비가 와서 택시를 타세요.', '비가 오니까 택시를 타세요.', '비가 오고 택시를 타세요.'],
        correct: 1,
        explanation: 'Arkada emir ("타세요") olduğu için "-아서/어서" kullanılamaz; "-(으)니까" zorunludur.',
      },
      {
        prompt: 'Konuşmada bir durumu tanıtıp arka plan kurmak için kullanılan bağlaç hangisidir?',
        options: ['-(으)ㄴ/는데', '-보다', '-(으)러'],
        correct: 0,
        explanation: '"-(으)ㄴ/는데" arka plan bilgisi, yumuşak karşıtlık ve açıklama girişi için kullanılır.',
      },
    ],
  },

  // B1.1 (+1 -> num 3)
  {
    slug: 'degisim-ve-durum-korece',
    num: 3,
    level: 'B1.1',
    title: 'Değişim Kalıpları: -아/어지다 (Hâle Gelmek) ve -게 되다 (Olur Hâle Gelmek)',
    shortDesc:
      '"Hava ısındı" (따뜻해졌어요 — sıfat değişimi) ile "Koreceyi sevmeye başladım / Seul’de çalışır oldum" (-게 되다 — fiil değişimi).',
    readMinutes: 6,
    searchKeywords: 'degisim kaliplari a eojida ge doeda gi sijakhada hale gelmek b1.1',
    summaryPoints: [
      'Sıfat + -아/어지다: Bir özelliğin zamanla değişmesi ("Soğudu" → 추워졌어요, "İyileşti" → 좋아졌어요).',
      'Fiil + -게 되다: Kendi doğrudan planından ziyade koşullar/süreç sonucu yeni bir duruma geçmek ("한국어를 잘하게 됐어요" = Koreceyi iyi konuşur hâle geldim).',
      'Fiil + -기 시작하다: Bir eyleme başlamak ("비가 오기 시작했어요" = Yağmur yağmaya başladı).',
    ],
    sections: [
      {
        id: 'degisim-tablo',
        no: '01',
        title: 'Sıfat Değişimi vs. Fiil Değişimi',
        paragraphs: ['Sıfatlarla "-아/어지다", eylem fiilleriyle "-게 되다" eşleşir — ikisini ayırmak çok kolaydır:'],
        table: {
          headers: ['Kalıp', 'Neyle Kullanılır?', 'Örnek', 'Türkçe'],
          rows: [
            ['-아/어지다', 'Sıfat (예쁘다, 춥다, 좋다)', '날씨가 갑자기 추워졌어요.', 'Hava aniden soğudu.'],
            ['-게 되다', 'Fiil (알다, 살다, 먹다)', '서울에서 일하게 되었어요.', 'Seul’de çalışır oldum (çalışmaya başladım).'],
            ['-기 시작하다', 'Fiil (오다, 배우다)', '작년부터 한국어를 배우기 시작했어요.', 'Geçen yıldan beri Korece öğrenmeye başladım.'],
          ],
        },
      },
      {
        id: 'degisim-ornekler',
        no: '02',
        title: 'Örnek Cümleler',
        paragraphs: ['Günlük gelişim ve süreç anlatımlarında bu 3 kalıp sıkça kullanılır:'],
        examples: [
          { ko: '매일 연습하니까 발음이 많이 좋아졌어요.', roman: 'mae-il yeon-seu-pa-ni-kka ba-reu-mi ma-ni jo-a-jyeo-sseo-yo', tr: 'Her gün pratik yaptığım için telaffuzum çok iyileşti.' },
          { ko: '우연히 그 책을 알게 되었어요.', roman: 'u-yeo-ni geu chae-geul al-ge doe-eo-sseo-yo', tr: 'Tesadüfen o kitabı tanır (bilir) oldum.' },
        ],
      },
    ],
    quiz: [
      {
        prompt: '"좋다" (iyi — sıfat) kelimesiyle "İyileşti / daha iyi hâle geldi" nasıl kurulur?',
        options: ['좋아졌어요', '좋기 시작했어요', '좋으러 갔어요'],
        correct: 0,
        explanation: 'Sıfatların zamanla değişimi "-아/어지다" ile kurulur: 좋다 → 좋아지다 → 좋아졌어요.',
      },
      {
        prompt: '"Yağmur yağmaya başladı" (비가 오다 + başlamak) hangisidir?',
        options: ['비가 오기 시작했어요.', '비가 오아졌어요.', '비가 오게 보다.'],
        correct: 0,
        explanation: 'Bir eylemin başlaması "Fiil kökü + -기 시작하다" ile anlatılır: 오기 시작했어요.',
      },
    ],
  },

  // B1.2 (+1 -> num 2)
  {
    slug: 'edilgen-ve-ettirgen-korece',
    num: 2,
    level: 'B1.2',
    title: 'Edilgen (피동: -이/히/리/기-) ve Ettirgen (사동: -게 하다) Çatı',
    shortDesc:
      '"Kapı açıldı" (열리다) vs. "Kapıyı açtım" (열다) ayrımı ve herkese uyan evrensel ettirgen formül (-게 하다).',
    readMinutes: 7,
    searchKeywords: 'edilgen pidong ettirgen sadong i hi ri gi ge hada cati b1.2',
    summaryPoints: [
      'Korecede sık fiillerin kendi edilgen karşılıkları vardır (보다→보이다 görünmek, 듣다→들리다 duyulmak, 열다→열리다 açılmak, 닫다→닫히다 kapanmak).',
      'Edilgen cümlede işi yapan canlı "에게 / 한테", kurum/nesne ise "에 의해" ile gösterilir.',
      'Evrensel ettirgen ("yaptırmak / sebep olmak"): Tüm fiillerle sorunsuz çalışan yapı "-게 하다"dır ("아이에게 책을 읽게 했어요" = Çocuğa kitap okuttum).',
    ],
    sections: [
      {
        id: 'pidong-tablo',
        no: '01',
        title: 'En Sık 5 Etken → Edilgen Çifti + Ettirgen',
        paragraphs: ['Bu 5 çifti bilmek Korece okuma ve dinlemede anlama oranını anında yükseltir:'],
        table: {
          headers: ['Etken (능동)', 'Edilgen (피동)', 'Anlam Farkı'],
          rows: [
            ['보다 (görmek)', '보이다 (görünmek)', '창문 밖으로 바다가 보여요. (Pencereden deniz görünüyor)'],
            ['듣다 (dinlemek/duymak)', '들리다 (duyulmak)', '목소리가 잘 안 들려요. (Sesin iyi duyulmuyor)'],
            ['열다 (açmak)', '열리다 (açılmak)', '문이 저절로 열렸어요. (Kapı kendiliğinden açıldı)'],
            ['닫다 (kapatmak)', '닫히다 (kapanmak)', '도서관이 벌써 닫혔어요. (Kütüphane çoktan kapandı)'],
            ['쓰다 (yazmak)', '쓰이다 (yazılmak/kullanılmak)', '이 단어는 자주 쓰여요. (Bu kelime sık kullanılır)'],
          ],
        },
      },
      {
        id: 'sadong-ornek',
        no: '02',
        title: 'Edilgen ve Ettirgen (-게 하다) Örnekleri',
        paragraphs: ['"-게 하다" hem yaptırmak hem de duygusal etki ("beni güldürdü") anlatır:'],
        examples: [
          { ko: '저기 멀리 남산타워가 보여요.', roman: 'jeo-gi meol-li nam-san-ta-wo-ga bo-yeo-yo', tr: 'Şurada uzakta Namsan Kulesi görünüyor.' },
          { ko: '그 음악은 저를 행복하게 해요.', roman: 'geu eu-ma-geun jeo-reul haeng-bo-ka-ge hae-yo', tr: 'O müzik beni mutlu ediyor. (-게 하다)' },
        ],
      },
    ],
    quiz: [
      {
        prompt: 'Telefonda "Sesiniz iyi duyulmuyor" demek için "듣다" fiilinin hangi edilgen biçimi kullanılır?',
        options: ['들어요', '들려요 (들리다)', '들고 있어요'],
        correct: 1,
        explanation: '"듣다" (dinlemek) → edilgen "들리다" (duyulmak): 잘 안 들려요.',
      },
      {
        prompt: 'Her fiille "yaptırmak / … hâline getirmek" anlamı kuran evrensel ettirgen kalıp hangisidir?',
        options: ['-게 하다', '-고 싶다', '-(으)러 가다'],
        correct: 0,
        explanation: '"-게 하다" Korecede tüm fiil ve sıfatlarla çalışan düzenli ettirgen yapıdır.',
      },
    ],
  },

  // B2.1 (+1 -> num 2)
  {
    slug: 'karsitlik-ve-pismanlik-korece',
    num: 2,
    level: 'B2.1',
    title: 'Güçlü Karşıtlık (-는데도, -기는 하지만) ve Pişmanlık (-(으)ㄹ걸 그랬어요)',
    shortDesc:
      '"Çok çalışmama rağmen…" (-는데도) ve "Keşke daha erken çıksaydım!" (-(으)ㄹ걸 그랬어요) ile B2 duygu derinliği.',
    readMinutes: 6,
    searchKeywords: 'karsitlik neundedo giman hajiman pismanlik eulgeol geuraesseoyo keske b2.1',
    summaryPoints: [
      '-(으)ㄴ/는데도 ("-mesine rağmen"): Basit "-지만"dan daha güçlü bir şaşkınlık veya beklentiye zıt sonuç bildirir.',
      '-기는 하지만 ("…-diği doğru ama"): Önce karşı tarafın haklı noktasını kabul edip sonra kendi çekinceni sunar (B2 tartışma kalıbı!).',
      '-(으)ㄹ걸 그랬어요 ("Keşke … yapsaydım"): Yapılmayan bir şey için geçmiş pişmanlığını anlatır.',
    ],
    sections: [
      {
        id: 'b2-ko-tablo',
        no: '01',
        title: 'Üç B2 İfade Kalıbı',
        paragraphs: ['Bu üç kalıp Korece konuşmayı ders kitabı tonundan çıkarıp gerçek insan doğallığına taşır:'],
        table: {
          headers: ['Kalıp', 'Anlam', 'Örnek'],
          rows: [
            ['-(으)ㄴ/는데도', '…-mesine rağmen (güçlü)', '약을 먹었는데도 아직 아파요.'],
            ['-기는 하지만', '…-diği doğru ama', '값이 비싸기는 하지만 품질이 아주 좋아요.'],
            ['-(으)ㄹ걸 그랬어요', 'Keşke … yapsaydım', '우산을 가져올걸 그랬어요!'],
          ],
        },
      },
      {
        id: 'b2-ko-ornekler',
        no: '02',
        title: 'Örnek Cümleler',
        paragraphs: ['Sesli dinleyerek pişmanlık ve karşıtlık tonlamasını hisset:'],
        examples: [
          { ko: '일찍 출발했는데도 차가 막혀서 늦었어요.', roman: 'il-jjik chul-ba-raen-neun-de-do cha-ga ma-kyeo-seo neu-jeo-sseo-yo', tr: 'Erken çıkmama rağmen trafik sıkıştığı için geç kaldım.' },
          { ko: '조금 더 일찍 예약할걸 그랬어요.', roman: 'jo-geum deo il-jjik ye-ya-kal-geol geu-rae-sseo-yo', tr: 'Keşke biraz daha erken rezervasyon yapsaydım.' },
        ],
      },
    ],
    quiz: [
      {
        prompt: '"Keşke dün daha erken uyusaydım" (자다 + pişmanlık) kalıbı hangisidir?',
        options: ['일찍 잘걸 그랬어요.', '일찍 자러 갔어요.', '일찍 자야 돼요.'],
        correct: 0,
        explanation: 'Geçmiş pişmanlık "-(으)ㄹ걸 그랬어요" ile kurulur: 일찍 잘걸 그랬어요.',
      },
      {
        prompt: '"…-mesine rağmen" anlamında güçlü karşıtlık veren ek hangisidir?',
        options: ['-(으)ㄴ/는데도', '-기 시작하다', '-(으)려고'],
        correct: 0,
        explanation: '"-(으)ㄴ/는데도" (veya -아/어도) beklenene zıt güçlü karşıtlık bildirir.',
      },
    ],
  },

  // B2.2 (+1 -> num 1)
  {
    slug: 'varsayim-ve-akademik-baglaclar-ko',
    num: 1,
    level: 'B2.2',
    title: 'TOPIK II Yazma Kalıpları: -기 때문에, -(으)므로, -는 반면(에), -에 따르면',
    shortDesc:
      'TOPIK II (53–54. yazma soruları) ve akademik raporlarda yüksek puan getiren resmî sebep, karşılaştırma ve kaynak gösterme yapıları.',
    readMinutes: 7,
    searchKeywords: 'topik ii yazma baglaclar gi ttaemune eumuro banmyeon ttareumyeon akademik b2.2',
    summaryPoints: [
      '-기 때문에 / -(으)므로: Yazı dilinde sebep bildiren iki temel yapı ("-(으)므로" daha resmî ve akademiktir).',
      '-는 반면(에): İki olguyu dengeli karşılaştırır ("…-irken, öte yandan / buna karşılık …").',
      '-에 따르면 … -(으)ㄴ/는다고 한다: Kaynak/anket aktarma ("Araştırmaya göre …").',
    ],
    sections: [
      {
        id: 'topik-tablo',
        no: '01',
        title: 'TOPIK II Kompozisyonunun 4 Demirbaşı',
        paragraphs: ['Bu 4 kalıp grafik yorumlama ve tartışma makalelerinin temel yapı taşlarıdır:'],
        table: {
          headers: ['Kalıp', 'İşlev', 'Örnek'],
          rows: [
            ['-(으)므로', 'Resmî sebep ("-dığından dolayı")', '시간이 부족하므로 핵심만 설명하겠습니다.'],
            ['-(으)ㄴ/는 반면(에)', 'Dengeli karşıtlık ("buna karşın")', '장점이 있는 반면에 단점도 존재합니다.'],
            ['-에 따르면', 'Kaynak gösterme ("…-ye göre")', '최근 조사에 따르면 독서 시간이 늘었다.'],
            ['-기 위해(서)', 'Resmî amaç ("-mek amacıyla")', '목표를 달성하기 위해 꾸준히 노력해야 한다.'],
          ],
        },
      },
      {
        id: 'topik-ornek',
        no: '02',
        title: 'Makale Düzeyinde Örnekler',
        paragraphs: ['Örnekleri sesli dinle ve bağlantı noktalarını incele:'],
        examples: [
          { ko: '온라인 수업은 편리한 반면에 집중하기 어려울 수 있습니다.', roman: 'on-la-in su-eo-beun pyeol-li-han ban-myeo-ne jip-jung-ha-gi eo-ryeo-ul su i-sseum-ni-da', tr: 'Çevrim içi dersler pratik olmasına karşın odaklanmak zor olabilir.' },
          { ko: '전문가들에 따르면 매일 짧은 반복 학습이 가장 효과적입니다.', roman: 'jeon-mun-ga-deu-re tta-reu-myeon mae-il jjal-beun ban-bok hak-seu-bi ga-jang hyo-gwa-jeo-gim-ni-da', tr: 'Uzmanlara göre her gün kısa tekrarlı öğrenme en etkili yöntemdir.' },
        ],
      },
    ],
    quiz: [
      {
        prompt: '"Araştırmaya göre…" (Kaynak gösterme) ifadesinin Korece karşılığı hangisidir?',
        options: ['조사에 따르면', '조사보다', '조사하려고'],
        correct: 0,
        explanation: '"İsim + -에 따르면" (…-ye göre) rapor ve haberlerde kaynak gösterme kalıbıdır.',
      },
      {
        prompt: 'Bir konunun avantajı ile dezavantajını "buna karşılık / öte yandan" diyerek bağlayan kalıp hangisidir?',
        options: ['-는 반면(에)', '-기 시작하다', '-아/어 보다'],
        correct: 0,
        explanation: '"-(으)ㄴ/는 반면(에)" iki zıt yönü akademik biçimde karşılaştırır.',
      },
    ],
  },

  // C1.1 (+1 -> num 1)
  {
    slug: 'c1-resmi-yazi-dili-ve-deyimler-ko',
    num: 1,
    level: 'C1.1',
    title: 'C1 Yazı Dili (-ㄴ/는다 Gazete Biçimi) ve Sık Kullanılan Deyimler (관용표현)',
    shortDesc:
      'Korece gazete, roman ve akademik makalelerde "-요 / -습니다" yerine kullanılan tarafsız yazı dili (해라체) ve günlük deyimler.',
    readMinutes: 7,
    searchKeywords: 'c1 yazi dili haerache neunda nda gazete makale deyimler gwanyongpyohyeon c1.1',
    summaryPoints: [
      'Yazı dili (해라체): Şimdiki zamanda fiiller "-ㄴ다 / -는다" alır (가다 → 간다, 먹다 → 먹는다); sıfatlar sözlük biçiminde kalır (크다, 중요하다)!',
      'Geçmiş zamanda hem fiil hem sıfat "-았/었다" olur (갔다, 좋았다); "이다" ise "(이)다" olarak kalır (학생이다).',
      'Vücut organlı deyimler Korecede çok yaygındır: 발이 넓다 (ayağı geniş = çevresi çok geniş), 눈이 높다 (gözü yüksek = seçici), 손이 크다 (eli büyük = çok cömert).',
    ],
    sections: [
      {
        id: 'yazi-dili-tablo',
        no: '01',
        title: 'Konuşma Dili (-아요/어요) → Makale / Gazete Yazı Dili',
        paragraphs: [
          'Korece bir haber veya kitap açtığında gördüğün "-ㄴ다 / -는다" bitişi kaba dil değil, tarafsız yazı dilidir:',
        ],
        table: {
          headers: ['Tür', 'Konuşma (해요체)', 'Yazı Dili (해라체)', 'Örnek'],
          rows: [
            ['Fiil (Şimdiki)', '가요 / 먹어요', '간다 / 먹는다', '많은 사람이 매일 지하철을 탄다.'],
            ['Sıfat (Şimdiki)', '중요해요 / 커요', '중요하다 / 크다', '꾸준한 연습이 무엇보다 중요하다.'],
            ['Geçmiş (Hepsi)', '갔어요 / 좋았어요', '갔다 / 좋았다', '지난해 관광객 수가 크게 늘었다.'],
            ['이다 (Olmak)', '학생이에요', '학생이다', '언어는 문화를 여는 열쇠이다.'],
          ],
        },
      },
      {
        id: 'deyimler-ko',
        no: '02',
        title: 'C1 Örnekleri ve Canlı Korece Deyimler',
        paragraphs: ['Yazı dili ile en sık duyacağın deyimleri birlikte incele:'],
        examples: [
          { ko: '언어를 배우는 것은 새로운 세계를 여는 일이다.', roman: 'eo-neo-reul bae-u-neun geo-seun sae-ro-un se-gye-reul yeo-neun i-ri-da', tr: 'Bir dil öğrenmek yeni bir dünyanın kapısını açmaktır. (Yazı dili)' },
          { ko: '그 친구는 발이 넓어서 모르는 사람이 없어요.', roman: 'geu chin-gu-neun ba-ri neol-beo-seo mo-reu-neun sa-ra-mi eop-seo-yo', tr: 'O arkadaşın çevresi o kadar geniş ki ("ayağı geniş") tanımadığı kimse yok.' },
          { ko: '우리 어머니는 손이 커서 음식을 항상 넉넉하게 만드세요.', roman: 'u-ri eo-meo-ni-neun so-ni keo-seo eum-si-geul hang-sang neok-neo-ka-ge man-deu-se-yo', tr: 'Annemin eli boldur ("eli büyük"), yemekleri hep bolca yapar.' },
        ],
      },
    ],
    quiz: [
      {
        prompt: 'Gazete / makale yazı dilinde (해라체) "읽다" (okumak — ünsüz bitişli fiil) şimdiki zamanda nasıl yazılır?',
        options: ['읽다', '읽는다', '읽요'],
        correct: 1,
        explanation: 'Ünsüzle biten eylem fiilleri yazı dili şimdiki zamanda "-는다" alır: 읽는다.',
      },
      {
        prompt: '"발이 넓다" (kelimesi kelimesine: ayağı geniş) Korece deyiminin mecaz anlamı nedir?',
        options: ['Çok hızlı koşmak', 'Çevresi ve tanıdığı çok geniş olmak', 'Büyük ayakkabı giymek'],
        correct: 1,
        explanation: '"발이 넓다" sosyal çevresi çok geniş, her yerde tanıdığı olan kişiler için kullanılır.',
      },
    ],
  },
];
