import type { EnglishLesson } from './english';

export const ENGLISH_C1_LESSONS: EnglishLesson[] = [
  // A1.1 (+1 -> num 6)
  {
    slug: 'gunluk-konusma-kafe-seyahat-en',
    num: 6,
    level: 'A1.1',
    title: 'Günlük İngilizce: Kafe, Otel, Havaalanı ve Alışveriş Diyalogları',
    shortDesc:
      'Yurt dışına çıktığın ilk gün işini görecek doğal nezaket kalıpları ("Could I have…", "I’d like…") ve kısa diyaloglar.',
    readMinutes: 6,
    searchKeywords: 'gunluk ingilizce kafe otel havaalani alisveris diyalog could i have a1.1',
    summaryPoints: [
      'İngilizcede "Give me a coffee" veya "I want a coffee" sert duyulur; yerine "Could I have a coffee, please?" veya "I’d like…" kullanılır.',
      'Paket istemek: "to go" (ABD) veya "to take away" (İngiltere).',
      'Anlamadığında çekinme: "Sorry, could you repeat that a bit slower?"',
    ],
    sections: [
      {
        id: 'seyahat-kalip',
        no: '01',
        title: '4 Temel Ortamda Altın Kalıplar',
        paragraphs: [
          'Kafe, otel, havaalanı ve mağazada en çok ihtiyaç duyacağın doğal ifadeler:',
        ],
        table: {
          headers: ['Ortam', 'Doğal İngilizce Kalıp', 'Türkçe'],
          rows: [
            ['Kafe', 'Could I have a flat white to go, please?', 'Paket bir flat white alabilir miyim, lütfen?'],
            ['Restoran', 'Could we get the bill / check, please?', 'Hesabı alabilir miyiz, lütfen?'],
            ['Otel', 'I have a reservation under the name Kaya.', 'Kaya adına bir rezervasyonum var.'],
            ['Havaalanı', 'Which gate does the flight to Berlin leave from?', 'Berlin uçağı hangi kapıdan kalkıyor?'],
            ['Mağaza', 'Can I try this on in a medium?', 'Bunun orta bedenini deneyebilir miyim?'],
          ],
        },
      },
      {
        id: 'kafe-diyalog-en',
        no: '02',
        title: 'Sesli Günlük Diyalog Örnekleri',
        paragraphs: ['Her cümleyi sesli dinleyip aynı ritimle tekrar et:'],
        examples: [
          { en: 'Hi! Could I get an iced latte with oat milk, please?', tr: 'Merhaba! Yulaf sütlü buzlu latte alabilir miyim lütfen?' },
          { en: 'Would you like that for here or to go? — For here, thanks.', tr: 'Burada mı içeceksiniz paket mi? — Burada, teşekkürler.' },
          { en: 'Excuse me, is Wi-Fi included in the room rate?', tr: 'Affedersiniz, Wi-Fi oda fiyatına dâhil mi?' },
        ],
      },
    ],
    quiz: [
      {
        prompt: 'Bir kafede en doğal ve kibar sipariş kalıbı hangisidir?',
        options: ['Give me one tea.', 'Could I have a cup of tea, please?', 'I must take tea.'],
        correct: 1,
        explanation: '"Could I have … , please?" İngilizcede günlük siparişlerin en doğal nezaket kalıbıdır.',
      },
      {
        prompt: 'İngiltere’de (UK) "paket olsun" demek için en yaygın ifade hangisidir?',
        options: ['to take away', 'to bring home', 'for walking'],
        correct: 0,
        explanation: 'İngiltere’de "to take away", ABD’de "to go" kullanılır.',
      },
    ],
  },

  // A1.2 (+1 -> num 5)
  {
    slug: 'question-tags-ve-kisa-cevaplar',
    num: 5,
    level: 'A1.2',
    title: 'Soru Eklentileri (Question Tags: isn’t it?) ve "So do I / Neither do I"',
    shortDesc:
      'Konuşmada onay almak ("Değil mi?") ve karşındakine akıcı biçimde katılmak ("Ben de / Ben de değil").',
    readMinutes: 6,
    searchKeywords: 'question tags isnt it dont you so do i neither do i kisa cevaplar a1.2',
    summaryPoints: [
      'Ters kutup kuralı: Cümle OLUMLU ise tag OLUMSUZ ("It’s warm, isn’t it?"); cümle OLUMSUZ ise tag OLUMLU olur ("You don’t like coffee, do you?").',
      'İstisna: "I am late, aren’t I?" ("amn’t I" diye bir biçim yoktur!).',
      'Katılma: Olumlu cümleye "So + yardımcı fiil + I" ("So do I"), olumsuz cümleye "Neither + yardımcı fiil + I" ("Neither have I").',
    ],
    sections: [
      {
        id: 'tag-tablo',
        no: '01',
        title: 'Question Tags ve Katılma Kalıpları',
        paragraphs: [
          'Cümledeki yardımcı fiil hangisiyse (is, do, did, have, can, will) tag ve "So/Neither" cevabında da AYNI yardımcı fiil tekrarlanır:',
        ],
        table: {
          headers: ['Cümle', 'Question Tag', 'Katılma ("Ben de")'],
          rows: [
            ['She works in Ankara.', '…, doesn’t she?', 'So do I.'],
            ['You have seen this film.', '…, haven’t you?', 'So have I.'],
            ['They didn’t call yesterday.', '…, did they?', 'Neither did I.'],
            ['He can’t drive yet.', '…, can he?', 'Neither can I.'],
            ['I’m right about this.', '…, aren’t I? (özel!)', 'So am I.'],
          ],
        },
      },
      {
        id: 'tag-ornekler',
        no: '02',
        title: 'Konuşma Örnekleri',
        paragraphs: ['Tonlama aşağı inerse onay bekler, yukarı çıkarsa gerçek soru sorar:'],
        examples: [
          { en: 'The weather is gorgeous today, isn’t it?', tr: 'Bugün hava harika, değil mi?' },
          { en: 'I haven’t visited Seoul yet. — Neither have I!', tr: 'Henüz Seul’ü ziyaret etmedim. — Ben de!' },
          { en: 'Let’s take a short break, shall we?', tr: 'Kısa bir mola verelim, olur mu? ("Let’s" → "shall we?")' },
        ],
      },
    ],
    quiz: [
      {
        prompt: '"You lived in Izmir before, ___?" Boşluğa hangi Question Tag gelir?',
        options: ['haven’t you', 'didn’t you', 'don’t you'],
        correct: 1,
        explanation: 'Ana cümle olumlu Past Simple ("lived") olduğu için tag olumsuz Past Simple olur: didn’t you?',
      },
      {
        prompt: 'Arkadaşın "I can’t swim" dedi. "Ben de yüzemiyorum" demek için hangisi doğrudur?',
        options: ['So can I.', 'Neither can I.', 'Neither can’t I.'],
        correct: 1,
        explanation: 'Olumsuz cümleye katılırken "Neither + olumlu yardımcı fiil + I" kullanılır: Neither can I.',
      },
    ],
  },

  // A2.1 (+1 -> num 5)
  {
    slug: 'quantifiers-all-both-either-neither',
    num: 5,
    level: 'A2.1',
    title: 'Belirleyiciler: both, either, neither, each, every ve all / whole',
    shortDesc:
      'İki şey arasında seçim yaparken "both / either / neither", grup genellemesinde ise "each vs. every" ve "all vs. the whole".',
    readMinutes: 6,
    searchKeywords: 'quantifiers both either neither each every all whole belirleyiciler a2.1',
    summaryPoints: [
      'both (ikisi de — çoğul fiil), either (ikisinden biri — tekil), neither (ikisi de değil — tekil ve zaten olumsuz!).',
      'each: gruptaki her bir öğeye TEK TEK odaklanır (2 öğe için bile kullanılır); every: 3+ öğelik grubu BÜTÜN olarak görür.',
      '"all the day" yerine tekil sayılabilen zaman/nesnede "the whole day" (bütün gün) çok daha doğaldır.',
    ],
    sections: [
      {
        id: 'ikili-belirleyici',
        no: '01',
        title: 'İki Şey İçin: both · either · neither',
        paragraphs: [
          'Türkçedeki "hem … hem, ya … ya, ne … ne" ikililerinin İngilizce omurgası bu üç kelimedir:',
        ],
        table: {
          headers: ['Kelime', 'Anlam', 'İsim / Fiil', 'Örnek'],
          rows: [
            ['both … and', 'ikisi de', 'Çoğul', 'Both cafes are open on Sundays.'],
            ['either … or', 'ikisinden biri', 'Tekil isim', 'You can take either bus; both go downtown.'],
            ['neither … nor', 'ikisi de değil', 'Tekil isim (olumlu fiil!)', 'Neither option works for me.'],
            ['each / every', 'her bir / her', 'Tekil isim + tekil fiil', 'Every student has a card. / Each card has a number.'],
          ],
        },
      },
      {
        id: 'quantifier-ornekler',
        no: '02',
        title: 'Sık Karıştırılan Noktalar ve Örnekler',
        paragraphs: ['"neither" cümleyi zaten olumsuz yaptığı için yanına "don’t/isn’t" koyma:'],
        examples: [
          { en: 'Neither of the two answers is completely accurate.', tr: 'İki cevaptan hiçbiri tamamen doğru değil.' },
          { en: 'We spent the whole afternoon exploring the bookshop.', tr: 'Bütün öğleden sonrayı kitapçıyı gezerek geçirdik.' },
          { en: 'Both German and Korean have very logical grammar systems.', tr: 'Hem Almanca hem Korece son derece mantıklı gramer sistemlerine sahip.' },
        ],
      },
    ],
    quiz: [
      {
        prompt: '"___ of my parents speaks Arabic, so I’m learning it on my own." (İkisi de konuşmuyor)',
        options: ['Both', 'Neither', 'Either'],
        correct: 1,
        explanation: 'Fiil olumlu ("speaks") ve anlam "ikisi de değil" olduğu için "Neither" kullanılır.',
      },
      {
        prompt: '"She read ___ book in a single weekend." (bütün kitabı)',
        options: ['the whole', 'all of a', 'every the'],
        correct: 0,
        explanation: 'Tekil sayılabilen bir bütün için "the whole + isim" kullanılır: the whole book.',
      },
    ],
  },

  // A2.2 (+1 -> num 4)
  {
    slug: 'future-continuous-ve-future-perfect',
    num: 4,
    level: 'A2.2',
    title: 'Future Continuous (will be + V-ing) ve Future Perfect (will have + V3)',
    shortDesc:
      'Gelecekte tam bir anda SÜRÜYOR olacak eylemler ("Yarın bu saatte uçuyor olacağım") ile o ana kadar BİTMİŞ olacak eylemler.',
    readMinutes: 6,
    searchKeywords: 'future continuous will be ing future perfect will have v3 by then gelecek a2.2',
    summaryPoints: [
      'Future Continuous (`will be + V-ing`): Gelecekte belirli bir anda devam etmekte olacak eylemi anlatır ("This time tomorrow, I’ll be flying to Munich").',
      'Future Perfect (`will have + V3`): Gelecekteki bir sınıra kadar ("by Friday, by 2028") tamamlanmış olacak eylemi anlatır.',
      'İpucu zarfları: "at this time tomorrow" → Future Continuous; "by + gelecek zaman" → Future Perfect.',
    ],
    sections: [
      {
        id: 'iki-gelecek-tablo',
        no: '01',
        title: 'Süren Gelecek vs. Bitmiş Gelecek',
        paragraphs: [
          'Aynı "projeyi bitirmek / çalışmak" konusunu iki farklı gelecek merceğinden gör:',
        ],
        table: {
          headers: ['Zaman', 'Formül', 'Sinyal İfadesi', 'Örnek'],
          rows: [
            ['Future Continuous', 'will be + V-ing', 'at 8 p.m. / this time next week', 'At 9 p.m., we will be having dinner.'],
            ['Future Perfect', 'will have + V3', 'by Friday / by the time…', 'By Friday, we will have finished the report.'],
          ],
        },
      },
      {
        id: 'gelecek-ornekler',
        no: '02',
        title: 'Örnek Cümleler',
        paragraphs: ['Günlük ve iş planlarında bu iki yapı çok profesyonel bir netlik verir:'],
        examples: [
          { en: 'Don’t call at 7 — I’ll be driving through the tunnel.', tr: 'Saat 7’de arama — tünelden geçiyor olacağım.' },
          { en: 'By the end of this year, I will have completed all 144 lessons.', tr: 'Bu yılın sonuna kadar 144 dersin tamamını bitirmiş olacağım.' },
          { en: 'Will you be using the meeting room this afternoon?', tr: 'Bu öğleden sonra toplantı odasını kullanıyor olacak mısın? (kibar soru)' },
        ],
      },
    ],
    quiz: [
      {
        prompt: '"By next June, she ___ ___ her master’s degree." (complete — gelecek sınıra kadar bitmiş)',
        options: ['will be completing', 'will have completed', 'has completed'],
        correct: 1,
        explanation: '"By next June" (Gelecek Haziran’a kadar) sinyali Future Perfect (`will have + V3`) gerektirir.',
      },
      {
        prompt: '"This time next week, we ___ ___ on the beach." (relax — o anda sürüyor olacak)',
        options: ['will be relaxing', 'will have relaxed', 'relaxed'],
        correct: 0,
        explanation: 'Gelecekte belirli bir anda devam etmekte olacak eylem için Future Continuous (`will be relaxing`) kullanılır.',
      },
    ],
  },

  // B1.1 (+1 -> num 4)
  {
    slug: 'linking-words-contrast-cause',
    num: 4,
    level: 'B1.1',
    title: 'Akıcı Bağlaçlar: although, despite, in spite of, whereas, however, therefore',
    shortDesc:
      'IELTS, TOEFL ve iş yazışmalarının temel farkı: hangi bağlaçtan sonra TAM CÜMLE, hangisinden sonra İSİM / V-ing gelir?',
    readMinutes: 7,
    searchKeywords: 'linking words although even though despite in spite of whereas however therefore b1.1',
    summaryPoints: [
      'although / even though / whereas + ÖZNE + FİİL (tam cümle): "Although it was raining, we went out."',
      'despite / in spite of + İSİM veya V-ing (tam cümle DEĞİL!): "Despite the rain…" / "Despite being tired…" ("despite of" YANLIŞTIR!).',
      'however (ancak) ve therefore (bu nedenle) yeni cümleyi (veya noktalı virgülden sonrasını) başlatır ve hemen arkasına VİRGÜL alır.',
    ],
    sections: [
      {
        id: 'baglac-siniflari',
        no: '01',
        title: 'Tam Cümle Alanlar vs. İsim/V-ing Alanlar',
        paragraphs: [
          'İngilizce yazma sınavlarında en sık puan kaybettiren hata "despite" sonrasında özne+fiil yazmak veya "despite of" demektir:',
        ],
        table: {
          headers: ['Bağlaç', 'Arkasından Ne Gelir?', 'Örnek'],
          rows: [
            ['although / even though', 'Özne + Fiil', 'Even though the exam was tough, she passed.'],
            ['despite / in spite of', 'İsim / V-ing / the fact that', 'Despite the tough exam, she passed.'],
            ['whereas / while', 'Özne + Fiil (karşılaştırma)', 'German puts verbs at the end, whereas English keeps SVO.'],
            ['however / nevertheless', 'Yeni cümle başı + virgül', 'The plan was risky. However, it succeeded.'],
            ['therefore / consequently', 'Yeni cümle başı + virgül', 'Traffic was heavy; therefore, we took the metro.'],
          ],
        },
      },
      {
        id: 'baglac-ornek-en',
        no: '02',
        title: 'Aynı Fikri 3 Farklı Seviyede Yazmak',
        paragraphs: ['Tek bir yağmur cümlesinin bağlaçla nasıl şekillendiğini karşılaştır:'],
        examples: [
          { en: 'Although he had little experience, he learned the system rapidly.', tr: 'Az deneyimi olmasına rağmen sistemi hızla öğrendi.' },
          { en: 'Despite having little experience, he learned the system rapidly.', tr: 'Az deneyime sahip olmasına rağmen sistemi hızla öğrendi.' },
          { en: 'He had little experience; nevertheless, he mastered the system.', tr: 'Az deneyimi vardı; yine de sistemde ustalaştı.' },
        ],
      },
    ],
    quiz: [
      {
        prompt: '"___ the delay, all passengers remained calm." Boşluğa hangisi doğrudur?',
        options: ['Although', 'Despite', 'Despite of'],
        correct: 1,
        explanation: '"the delay" bir isim öbeğidir (fiil yok); bu yüzden "Despite" kullanılır ("despite of" hatalıdır).',
      },
      {
        prompt: '"___ it was late, we kept discussing the idea." (Tam cümle var)',
        options: ['In spite of', 'Despite', 'Although'],
        correct: 2,
        explanation: '"it was late" özne + fiil içerdiği için "Although" (veya Even though) gerekir.',
      },
    ],
  },

  // B1.2 (+1 -> num 3)
  {
    slug: 'mixed-conditionals-ve-unless',
    num: 3,
    level: 'B1.2',
    title: 'Karma Koşul Cümleleri (Mixed Conditionals) ve unless / provided that / in case',
    shortDesc:
      'Geçmişteki bir kararın BUGÜNKÜ sonucunu anlatmak ("O işi kabul etseydim şimdi Berlin’de yaşıyor olurdum") ve gelişmiş koşul bağlaçları.',
    readMinutes: 7,
    searchKeywords: 'mixed conditionals unless provided that in case as long as if clauses b1.2',
    summaryPoints: [
      'Mixed Conditional (Geçmiş Koşul → Bugünkü Sonuç): If + Past Perfect (`had + V3`), `would + V1` (now/today).',
      'unless = "if … not" (-medikçe / olmazsa): "We won’t start unless everyone is ready." (yanına tekrar "not" konmaz!).',
      'in case = "olur da / ihtimaline karşı" (önlem): "Take an umbrella in case it rains" ("if"ten farklı: yağmur yağmasa da şemsiyeyi ŞİMDİ alırsın!).',
    ],
    sections: [
      {
        id: 'mixed-tablo',
        no: '01',
        title: 'Mixed Conditional ve Alternatif "If" Bağlaçları',
        paragraphs: [
          'Standart 2. ve 3. Conditional’ı birleştirince gerçek hayatın en doğal pişmanlık cümleleri çıkar:',
        ],
        table: {
          headers: ['Yapı', 'Formül / Anlam', 'Örnek'],
          rows: [
            ['Mixed (Geçmiş → Şimdi)', 'If + had V3, would + V1 (now)', 'If I had taken that job, I would live in Berlin now.'],
            ['unless', 'if … not (-medikçe)', 'You can’t enter unless you have a badge.'],
            ['provided (that) / as long as', '… şartıyla / sürece', 'You can borrow my notes as long as you return them.'],
            ['in case', 'ihtimaline karşı (önlem)', 'Write the address down in case your phone dies.'],
          ],
        },
      },
      {
        id: 'mixed-ornekler',
        no: '02',
        title: 'Örnek Cümleler',
        paragraphs: ['"in case" ile "if" arasındaki önlem farkına özellikle dikkat et:'],
        examples: [
          { en: 'If we hadn’t missed the ferry, we would be at the hotel right now.', tr: 'Feribotu kaçırmasaydık tam şu an otelde olurduk.' },
          { en: 'Bring a light jacket in case it gets chilly after sunset.', tr: 'Gün batımından sonra serinlerse diye ince bir ceket getir.' },
        ],
      },
    ],
    quiz: [
      {
        prompt: '"If I had learned to drive ten years ago, I ___ a car today." (Geçmiş koşul → bugünkü sonuç)',
        options: ['would have had', 'would own', 'will own'],
        correct: 1,
        explanation: 'Sonuç BUGÜN ("today") olduğu için ana cümlede 2. Conditional (`would + V1`: would own) kullanılır.',
      },
      {
        prompt: '"Take some cash ___ the card machine doesn’t work." (Önlem: ihtimaline karşı)',
        options: ['unless', 'in case', 'despite'],
        correct: 1,
        explanation: 'Önceden alınan bir tedbir için "in case" kullanılır.',
      },
    ],
  },

  // B2.1 (+1 -> num 3)
  {
    slug: 'participle-clauses-en',
    num: 3,
    level: 'B2.1',
    title: 'Ortaç Cümlecikleri (Participle Clauses): Walking…, Built in…, Having finished…',
    shortDesc:
      'Uzun yan cümleleri tek bir zarif ortaçla kısaltmak: aktif (V-ing), pasif (V3) ve öncelik bildiren (Having + V3) yapılar.',
    readMinutes: 7,
    searchKeywords: 'participle clauses ing v3 having finished dangling participle b2.1',
    summaryPoints: [
      'Present Participle (V-ing): Aktif ve eş zamanlı eylem veya sebep ("Knowing the city well, she guided us").',
      'Past Participle (V3): Pasif anlam ("Built in 1890, the bridge still carries heavy traffic").',
      'Perfect Participle (Having + V3): Ana eylemden ÖNCE bitmiş olay ("Having finished the draft, he sent it for review").',
      'Altın Kural: Ortaç cümleciğinin gizli öznesi, ana cümlenin öznesiyle AYNI olmalıdır!',
    ],
    sections: [
      {
        id: 'participle-tablo',
        no: '01',
        title: '3 Ortaç Cümleciği Tipi',
        paragraphs: [
          'Resmî raporlarda, romanlarda ve B2/C1 makalelerinde cümle akıcılığını ikiye katlar:',
        ],
        table: {
          headers: ['Tip', 'Biçim', 'Örnek'],
          rows: [
            ['Aktif / Eş zamanlı', 'V-ing', 'Walking along the river, we spotted an old bookshop.'],
            ['Pasif', 'V3', 'Written in plain Turkish, the guide is easy to follow.'],
            ['Öncelik (Bitmiş)', 'Having + V3', 'Having lived in Seoul for years, he speaks natural Korean.'],
            ['Olumsuz', 'Not + V-ing / Not having V3', 'Not knowing the route, I checked the map.'],
          ],
        },
      },
      {
        id: 'dangling-uyari',
        no: '02',
        title: 'Sık Yapılan Hata: Özne Uyumsuzluğu (Dangling Participle)',
        paragraphs: ['Virgülden sonraki ilk özne, ortaçtaki işi yapan kişi olmalıdır:'],
        examples: [
          { en: 'Exhausted from the long hike, we fell asleep immediately.', tr: 'Uzun yürüyüşten bitkin düşerek hemen uyuyakaldık. (Doğru: yorulan = we)' },
          { en: 'Having checked all 144 lessons, the team published the release.', tr: '144 dersin tamamını kontrol ettikten sonra ekip sürümü yayınladı.' },
        ],
        callout: {
          title: 'Dangling Participle Tuzağı',
          body: '"Walking down the street, the café appeared" yanlış (kafe yürümüyor!); doğrusu "Walking down the street, we saw the café"dir.',
        },
      },
    ],
    quiz: [
      {
        prompt: '"___ in 1923, the building now serves as a public library." (Construct — edilgen)',
        options: ['Constructing', 'Constructed', 'Having constructing'],
        correct: 1,
        explanation: 'Bina inşa edildiği (edilgen) için Past Participle (V3: Constructed) kullanılır.',
      },
      {
        prompt: '"___ the email twice, she finally clicked send." (Önce kontrol etti, sonra gönderdi)',
        options: ['Having checked', 'Checked', 'Check'],
        correct: 0,
        explanation: 'Ana eylemden önce tamamlanan aktif eylem için "Having + V3" (Having checked) kullanılır.',
      },
    ],
  },

  // B2.2 (+1 -> num 2)
  {
    slug: 'collocations-ve-is-ingilizcesi',
    num: 2,
    level: 'B2.2',
    title: 'Doğal Eşdizimler (make vs. do, take/catch) ve Profesyonel İş İngilizcesi',
    shortDesc:
      'Kelimeleri tek tek değil doğal ikilileriyle öğrenmek ("make a decision", "do research") ve modern e-posta / toplantı kalıpları.',
    readMinutes: 7,
    searchKeywords: 'collocations make do business english is ingilizcesi email meeting b2.2',
    summaryPoints: [
      'MAKE genellikle yeni bir şey üretme, karar veya planla eşleşir: make a decision, make progress, make an effort, make a mistake.',
      'DO genellikle görev, iş, analiz ve rutin eylemlerle eşleşir: do research, do business, do your best, do someone a favor.',
      'Modern iş e-postasında "Dear Sir/Madam" kadar "Hi [Name]," + net eylem çağrısı ("Please let me know by Thursday") standarttır.',
    ],
    sections: [
      {
        id: 'colloc-tablo',
        no: '01',
        title: 'make vs. do ve İş Dünyası Eşdizimleri',
        paragraphs: [
          'Doğal İngilizce ile "çeviri kokan İngilizce" arasındaki en büyük fark eşdizimlerdir (collocations):',
        ],
        table: {
          headers: ['Fiil', 'Doğru Eşdizimler (Collocations)'],
          rows: [
            ['make', 'make a decision, make progress, make sense, make an appointment, make a point'],
            ['do', 'do research, do a favor, do damage, do business, do an analysis'],
            ['take', 'take responsibility, take notes, take advantage of, take a look'],
            ['meet / miss', 'meet a deadline (son teslimi yakalamak), miss an opportunity'],
          ],
        },
      },
      {
        id: 'business-ornekler',
        no: '02',
        title: 'Toplantı ve E-posta Örnekleri',
        paragraphs: ['Profesyonel ortamlarda net, kısa ve nazik kalıplar kullan:'],
        examples: [
          { en: 'We need to do some thorough research before we make a final decision.', tr: 'Nihai bir karar vermeden önce kapsamlı bir araştırma yapmamız gerekiyor.' },
          { en: 'Thank you for your prompt reply. I’ve attached the updated proposal.', tr: 'Hızlı yanıtınız için teşekkür ederim. Güncel teklifi ekte paylaşıyorum.' },
          { en: 'Could we touch base briefly on Thursday to make sure we meet the deadline?', tr: 'Son teslim tarihine yetiştiğimizden emin olmak için Perşembe kısaca görüşebilir miyiz?' },
        ],
      },
    ],
    quiz: [
      {
        prompt: '"Araştırma yapmak" ve "karar vermek" için doğru eşdizim çifti hangisidir?',
        options: ['make research / do a decision', 'do research / make a decision', 'take research / do a decision'],
        correct: 1,
        explanation: 'Standart eşdizimler "do research" ve "make a decision" şeklindedir.',
      },
      {
        prompt: '"Son teslim tarihine yetişmek" anlamındaki doğru eşdizim hangisidir?',
        options: ['meet a deadline', 'do a deadline', 'win a deadline'],
        correct: 0,
        explanation: 'İngilizcede deadline (son teslim) "meet" (yetişmek) veya "miss" (kaçırmak) ile eşleşir.',
      },
    ],
  },

  // C1.1 (+2 -> nums 1, 2)
  {
    slug: 'c1-subjunctive-ve-hedging',
    num: 1,
    level: 'C1.1',
    title: 'C1 Akademik Dil: Subjunctive (It is essential that he be…) ve Hedging',
    shortDesc:
      'Öneri/zorunluluk bildiren resmî Subjunctive kipi ve akademik yazıda aşırı kesin iddialardan kaçınma sanatı (Hedging).',
    readMinutes: 7,
    searchKeywords: 'c1 subjunctive hedging akademik ingilizce essential recommend suggest arguably tend to c1.1',
    summaryPoints: [
      'Mandative Subjunctive: suggest, recommend, insist, demand, essential, vital sonrasında "that + özne + YALIN FİİL (V1 — "-s" yok, "be" çekimsiz!)" gelir.',
      'Örnek: "It is vital that every applicant be notified" / "They insisted that he attend the hearing."',
      'Hedging (yumuşatma): Akademik İngilizcede "This proves X" yerine "The data suggests that… / X tends to… / arguably" kullanılır.',
    ],
    sections: [
      {
        id: 'subjunctive-hedging-tablo',
        no: '01',
        title: 'Subjunctive Yapısı ve Akademik Hedging Araçları',
        paragraphs: [
          'C1 makale, tez ve hukuki/kurumsal metinlerde bu iki yapı yazarın olgunluğunu anında belli eder:',
        ],
        table: {
          headers: ['Kategori', 'Doğrudan / Düz', 'C1 Akademik / Resmî Biçim'],
          rows: [
            ['Subjunctive (be)', 'It is vital that he is here.', 'It is vital that he be here.'],
            ['Subjunctive (fiil)', 'I suggest she submits it today.', 'I suggest that she submit it today.'],
            ['Subjunctive (olumsuz)', 'We asked that he doesn’t leave.', 'We asked that he not leave. ("don’t" yok!)'],
            ['Hedging (İddia)', 'Remote work increases burnout.', 'Remote work appears to / tends to increase burnout.'],
          ],
        },
      },
      {
        id: 'c1-en-ornekler',
        no: '02',
        title: 'C1 Örnek Cümleleri',
        paragraphs: ['Olumsuz Subjunctive’de "not" kelimesinin "do/does" olmadan doğrudan yalın fiilin önüne geldiğine dikkat et:'],
        examples: [
          { en: 'The committee recommended that the policy be revised before autumn.', tr: 'Komite, politikanın sonbahardan önce gözden geçirilmesini tavsiye etti.' },
          { en: 'The findings suggest that spaced repetition may significantly improve retention.', tr: 'Bulgular, aralıklı tekrarın kalıcılığı belirgin biçimde artırabileceğine işaret ediyor.' },
          { en: 'It is arguably one of the clearest introductions to comparative grammar.', tr: 'Tartışmasız biçimde karşılaştırmalı gramere en net girişlerden biridir.' },
        ],
      },
    ],
    quiz: [
      {
        prompt: '"The doctor insisted that she ___ at home for three days." (Subjunctive — stay)',
        options: ['stays', 'stay', 'staying'],
        correct: 1,
        explanation: 'Subjunctive kipinde 3. tekil şahısta bile fiil "-s" almadan yalın kalır: that she stay.',
      },
      {
        prompt: 'Akademik yazıda aşırı kesin bir genellemeyi ölçülü hâle getiren "hedging" ifadesi hangisidir?',
        options: ['This obviously proves without a doubt…', 'The evidence suggests that … tends to…', 'Everyone always knows…'],
        correct: 1,
        explanation: '"suggests that" ve "tends to" bilimsel/akademik dilde ölçülü ihtiyat (hedging) sağlar.',
      },
    ],
  },
  {
    slug: 'c1-discourse-markers-ve-ellipsis',
    num: 2,
    level: 'C1.1',
    title: 'C1 Söylem İşaretçileri (nonetheless, albeit, inasmuch as) ve İleri Eksilti',
    shortDesc:
      'Metin akışını üst düzeyde yöneten C1 söylem bağlaçları ve tekrarı ortadan kaldıran zarif eksilti (Ellipsis & Substitution).',
    readMinutes: 7,
    searchKeywords: 'c1 discourse markers nonetheless albeit inasmuch as ellipsis substitution c1.1',
    summaryPoints: [
      'albeit ("her ne kadar … olsa da"): Arkasından tam cümle değil sıfat/zarf/edat öbeği alır ("a brief, albeit thorough, review").',
      'nonetheless / notwithstanding: "buna rağmen / yine de" anlamında zarif karşıtlık kurar.',
      'Ellipsis & Substitution ("do so", "one/ones", "if so / if not"): Aynı fiili veya cümleyi tekrar etmeden akıcı devam etmeyi sağlar.',
    ],
    sections: [
      {
        id: 'discourse-tablo',
        no: '01',
        title: 'Yüksek Düzey Söylem Bağlaçları ve Kısaltmalar',
        paragraphs: [
          'C1 okuma parçalarında (The Economist, Nature, akademik denemeler) sıkça karşına çıkacak 5 yapı:',
        ],
        table: {
          headers: ['İfade', 'Anlam', 'Örnek'],
          rows: [
            ['albeit', 'her ne kadar … olsa da', 'He made steady, albeit slow, progress.'],
            ['nonetheless', 'buna karşın / yine de', 'The task was complex; nonetheless, they delivered on time.'],
            ['inasmuch as', '-dığı ölçüde / bakımından', 'The model works well, inasmuch as the input stays clean.'],
            ['do so', 'bunu yapmak (fiil tekrarı önler)', 'Anyone wishing to apply may do so online.'],
            ['if so / if not', 'öyleyse / değilse', 'Are the dates confirmed? If so, let’s book the hall.'],
          ],
        },
      },
      {
        id: 'c1-discourse-ornek',
        no: '02',
        title: 'C1 Örnekleri',
        paragraphs: ['Tekrarların nasıl eksiltilip yoğun, temiz cümlelere dönüştüğünü incele:'],
        examples: [
          { en: 'The new interface is minimalist, albeit packed with practical tools.', tr: 'Yeni arayüz minimalist, her ne kadar pratik araçlarla dolu olsa da.' },
          { en: 'She asked me to review the chapter, and I gladly did so.', tr: 'Bölümü gözden geçirmemi istedi, ben de memnuniyetle yaptım.' },
          { en: 'I wanted to stay longer, but I wasn’t able to.', tr: 'Daha uzun kalmak istedim ama kalamadım. ("stay longer" eksiltildi!)' },
        ],
      },
    ],
    quiz: [
      {
        prompt: '"They reached an agreement, ___ a temporary one." (her ne kadar geçici olsa da — fiilsiz öbek)',
        options: ['although', 'albeit', 'whereas'],
        correct: 1,
        explanation: '"albeit" fiil almayan sıfat/isim öbekleriyle ("albeit a temporary one") kullanılır.',
      },
      {
        prompt: '"Students who wish to retake the quiz may ___ before Friday." (tekrarı önleyen fiil vekili)',
        options: ['do so', 'make so', 'be so'],
        correct: 0,
        explanation: '"do so" önceki fiil öbeğinin (retake the quiz) yerini tutan resmî vekil yapıdır.',
      },
    ],
  },
];
