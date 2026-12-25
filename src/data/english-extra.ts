import type { EnglishLesson } from './english';

export const ENGLISH_EXTRA_LESSONS: EnglishLesson[] = [
  // A1.1 (+2 -> nums 4, 5)
  {
    slug: 'there-is-are-ve-isaretler',
    num: 4,
    level: 'A1.1',
    title: 'There is / There are, İşaret Sözcükleri (this/that) ve İyelik (’s)',
    shortDesc:
      'Türkçedeki "var / yok" ifadesi, yakın-uzak işaret zamirleri ve isimlere eklenen iyelik takısı (Ali’s book).',
    readMinutes: 6,
    searchKeywords: 'there is there are this that these those possessive iyelik a1.1',
    summaryPoints: [
      'Tekil ve sayılamayan isimlerle "There is", çoğul isimlerle "There are" kullanılır.',
      'Yakın: this (bu) / these (bunlar); Uzak: that (şu/o) / those (şunlar/onlar).',
      'Canlı sahiplik için isim + ’s (my sister’s car); çoğul "-s" ile bitenlerde sadece kesme işareti (my parents’ house).',
    ],
    sections: [
      {
        id: 'var-yok-isaret',
        no: '01',
        title: 'There is/are ve İşaret Tablosu',
        paragraphs: [
          'Türkçede "Masada bir kitap var" derken "var" sona gelir; İngilizcede cümle "There is / There are" ile BAŞLAR:',
        ],
        table: {
          headers: ['Yapı', 'Tekil', 'Çoğul'],
          rows: [
            ['Var (Olumlu)', 'There is a café nearby.', 'There are three cafés nearby.'],
            ['Yok (Olumsuz)', 'There isn’t any milk.', 'There aren’t any chairs.'],
            ['Yakın İşaret', 'this book (bu kitap)', 'these books (bu kitaplar)'],
            ['Uzak İşaret', 'that house (şu ev)', 'those houses (şu evler)'],
          ],
        },
        examples: [
          { en: 'Is there a pharmacy near the station?', tr: 'İstasyonun yakınında eczane var mı?' },
          { en: 'Those notebooks on the desk are Leyla’s.', tr: 'Masadaki şu defterler Leyla’nın.' },
        ],
      },
    ],
    quiz: [
      {
        prompt: '"___ two libraries in our district." Boşluğa hangisi gelmelidir?',
        options: ['There is', 'There are', 'It is'],
        correct: 1,
        explanation: '"two libraries" çoğul olduğu için "There are" kullanılır.',
      },
    ],
  },
  {
    slug: 'wh-sorulari-ve-siklik-zarflari',
    num: 5,
    level: 'A1.1',
    title: 'WH-Soruları (What, Where, How often) ve Sıklık Zarfları',
    shortDesc:
      'İngilizcede soru kurma formülü (WH + yardımcı fiil + özne + fiil) ve always / usually / often / never yerleşimi.',
    readMinutes: 6,
    searchKeywords: 'wh questions what where when why how often frequency adverbs always never a1.1',
    summaryPoints: [
      'Altın soru sırası: Soru Kelimesi + Yardımcı Fiil (do/does/did/is/can) + Özne + Ana Fiil ("Where do you live?").',
      'Sıklık zarfları (always, usually, often, sometimes, rarely, never) normal fiilden ÖNCE, ama "am/is/are" fiilinden SONRA gelir.',
      '"never" zaten olumsuz anlam taşır; bu yüzden yanında "don’t" kullanılmaz ("I never smoke", "I don’t never" yanlış!).',
    ],
    sections: [
      {
        id: 'soru-siklik',
        no: '01',
        title: 'Soru Kelimeleri ve Sıklık Zarfları Konumu',
        paragraphs: [
          'Konuşurken en sık yapılan hata "Where you live?" şeklinde yardımcı fiili unutmaktır; "do/does" köprüsünü unutma:',
        ],
        table: {
          headers: ['Soru / Zarf', 'Anlam', 'Örnek'],
          rows: [
            ['What / Which', 'Ne / Hangisi', 'Which language do you prefer?'],
            ['Where / When / Why', 'Nerede / Ne zaman / Neden', 'Why does she wake up so early?'],
            ['How often / How long', 'Ne sıklıkla / Ne kadar süre', 'How often do you practice?'],
            ['Normal fiilden ÖNCE', 'always / usually / never', 'I usually drink tea in the morning.'],
            ['"to be"den SONRA', 'am / is / are + zarf', 'He is always punctual.'],
          ],
        },
        examples: [
          { en: 'How often do you read in English?', tr: 'Ne sıklıkla İngilizce okursun?' },
          { en: 'She is rarely late for work.', tr: 'İşe nadiren geç kalır.' },
        ],
      },
    ],
    quiz: [
      {
        prompt: 'Sıklık zarfının doğru yerleştiği cümle hangisidir?',
        options: ['She always is happy.', 'She is always happy.', 'Always she is happy.'],
        correct: 1,
        explanation: 'Sıklık zarfları "to be" (am/is/are) fiilinden SONRA gelir: She is always happy.',
      },
    ],
  },

  // A1.2 (+1 -> num 4)
  {
    slug: 'past-simple-duzensiz-fiiller',
    num: 4,
    level: 'A1.2',
    title: 'Past Simple Düzensiz Fiiller (V1–V2–V3) ve Zaman Zarfları',
    shortDesc:
      'İngilizcede konuşmanın büyük bölümünü oluşturan en temel düzensiz fiil grupları ve telaffuz örüntüleri.',
    readMinutes: 7,
    searchKeywords: 'irregular verbs duzensiz fiiller v1 v2 v3 past simple went saw took a1.2',
    summaryPoints: [
      'Düzensiz fiiller "-ed" almaz; 2. hâl (V2) yalnızca OLUMLU Past Simple cümlelerinde kullanılır.',
      'Soru ve olumsuzlukta "did / didn’t" geldiği an fiil tekrar V1 hâline döner.',
      'Düzensiz fiilleri tek tek değil ses gruplarına göre (drink-drank-drunk; buy-bought-bought) öğrenmek hafızayı iki kat hızlandırır.',
    ],
    sections: [
      {
        id: 'duzensiz-gruplar',
        no: '01',
        title: 'Ses Örüntüsüne Göre En Sık Düzensiz Fiiller',
        paragraphs: [
          'Aşağıdaki 4 örüntü, günlük İngilizcedeki düzensiz fiillerin belkemiğini oluşturur:',
        ],
        table: {
          headers: ['Grup', 'V1 (Yalın)', 'V2 (Past Simple)', 'V3 (Past Participle)'],
          rows: [
            ['Temel 3’lü', 'be / go / do', 'was-were / went / did', 'been / gone / done'],
            ['i → a → u', 'begin / drink / sing', 'began / drank / sang', 'begun / drunk / sung'],
            ['-ought / -aught', 'buy / bring / think / teach', 'bought / brought / thought / taught', 'bought / brought / thought / taught'],
            ['V2 = V3', 'make / have / find / tell', 'made / had / found / told', 'made / had / found / told'],
            ['Değişmeyenler', 'cut / put / cost / read*', 'cut / put / cost / read (/red/)', 'cut / put / cost / read (/red/)'],
          ],
        },
        examples: [
          { en: 'We went to Izmir last summer and took hundreds of photos.', tr: 'Geçen yaz İzmir’e gittik ve yüzlerce fotoğraf çektik.' },
          { en: 'I bought a new notebook, but I didn’t buy a pen.', tr: 'Yeni bir defter aldım ama kalem almadım.' },
        ],
      },
    ],
    quiz: [
      {
        prompt: '"think" (düşünmek) fiilinin V2 (Past Simple) ve V3 biçimi hangisidir?',
        options: ['thinked / thinked', 'thought / thought', 'thank / thunk'],
        correct: 1,
        explanation: '"think" düzensizdir: think – thought – thought.',
      },
    ],
  },

  // A2.1 (+2 -> nums 3, 4)
  {
    slug: 'present-perfect-continuous',
    num: 3,
    level: 'A2.1',
    title: 'Present Perfect Continuous (have/has been + V-ing): Süreç Vurgusu',
    shortDesc:
      'Geçmişte başlayıp tam şu ana kadar KESİNTİSİZ süren eylemler ve "Present Perfect Simple vs. Continuous" farkı.',
    readMinutes: 6,
    searchKeywords: 'present perfect continuous have been ing surec for since how long a2.1',
    summaryPoints: [
      'Yapı: have / has + been + V-ing ("I have been studying for two hours").',
      'Present Perfect Simple SONUCA ve SAYIYA bakar ("I have read 3 chapters"); Continuous ise SÜRECE ve SÜREYE bakar ("I have been reading all morning").',
      'Durum fiilleri (know, believe, like, own) Continuous yapılmaz: "I have known him for 5 years" (NOT "have been knowing").',
    ],
    sections: [
      {
        id: 'sonuc-vs-surec',
        no: '01',
        title: 'Sonuç (Simple) vs. Süreç (Continuous)',
        paragraphs: [
          'Aynı fiille iki cümleyi yan yana görünce fark anında oturur:',
        ],
        table: {
          headers: ['Present Perfect Simple (Sonuç/Miktar)', 'Present Perfect Continuous (Süreç/Süre)'],
          rows: [
            ['She has written four emails today.', 'She has been writing emails since 9 a.m.'],
            ['I have painted the kitchen. (Bitti!)', 'I have been painting the kitchen. (Ellerim boyalı, hâlâ sürüyor)'],
            ['How many pages have you read?', 'How long have you been reading?'],
          ],
        },
        examples: [
          { en: 'It has been raining since morning, so the streets are wet.', tr: 'Sabahtan beri yağmur yağıyor, bu yüzden sokaklar ıslak.' },
          { en: 'How long have you been learning German?', tr: 'Ne zamandır Almanca öğreniyorsun?' },
        ],
      },
    ],
    quiz: [
      {
        prompt: '"I ___ (wait) for the bus for forty minutes!" (Süreç vurgusu) Hangisi en doğrudur?',
        options: ['waited', 'have been waiting', 'am waiting'],
        correct: 1,
        explanation: 'Geçmişte başlayıp şu ana kadar süren zaman aralığı ("for forty minutes") için Present Perfect Continuous gerekir.',
      },
    ],
  },
  {
    slug: 'too-enough-so-such',
    num: 4,
    level: 'A2.1',
    title: 'Derece Kalıpları: too, enough, so … that ve such … that',
    shortDesc:
      '"Aşırı / gereğinden fazla" (too), "yeterince" (enough) ile "o kadar … ki" (so / such) yapılarının sözcük sırası.',
    readMinutes: 6,
    searchKeywords: 'too enough so such that derece kaliplari sifat zarf a2.1',
    summaryPoints: [
      '"too" her zaman sıfat/zarftan ÖNCE gelir ve olumsuz/aşırı anlam taşır ("too hot to drink" = içilemeyecek kadar sıcak).',
      '"enough" SIFATTAN SONRA ("warm enough"), ama İSİMDEN ÖNCE ("enough time") gelir — en kritik sıralama kuralı!',
      '"so + sıfat/zarf" ("so fast"), ama "such + (a/an) + sıfat + İSİM" ("such a fast car").',
    ],
    sections: [
      {
        id: 'derece-tablo',
        no: '01',
        title: 'Dört Derece Kalıbı Tek Tabloda',
        paragraphs: [
          'Türkçede "yeterince büyük" derken "yeterince" başa gelir; İngilizcede ise sıfatın arkasına gider ("big enough"):',
        ],
        table: {
          headers: ['Kalıp', 'Sıralama', 'Örnek'],
          rows: [
            ['too', 'too + sıfat/zarf (+ to V1)', 'This box is too heavy to lift.'],
            ['enough (sıfat)', 'sıfat + enough (+ to V1)', 'She is old enough to drive.'],
            ['enough (isim)', 'enough + isim', 'We don’t have enough time.'],
            ['so … that', 'so + sıfat/zarf + that', 'The coffee was so hot that I couldn’t drink it.'],
            ['such … that', 'such + (a/an) + sıfat + isim + that', 'It was such a great book that I read it twice.'],
          ],
        },
        examples: [
          { en: 'Is the room bright enough for studying?', tr: 'Oda ders çalışmak için yeterince aydınlık mı?' },
          { en: 'They are such kind people that everyone likes them.', tr: 'O kadar nazik insanlar ki herkes onları seviyor.' },
        ],
      },
    ],
    quiz: [
      {
        prompt: '"It was ___ an interesting lecture that nobody checked their phone." Boşluğa hangisi gelir?',
        options: ['so', 'such', 'too'],
        correct: 1,
        explanation: 'Arkada "an interesting lecture" (sıfat + isim öbeği) olduğu için "such" kullanılır.',
      },
    ],
  },

  // A2.2 (+1 -> num 3)
  {
    slug: 'past-perfect-en',
    num: 3,
    level: 'A2.2',
    title: 'Past Perfect (had + V3): Geçmişin Geçmişi ve Zaman Sırası',
    shortDesc:
      'Geçmişteki iki olaydan hangisinin daha önce gerçekleştiğini netleştiren "had + V3" yapısı ve "by the time / before / after".',
    readMinutes: 6,
    searchKeywords: 'past perfect had v3 before after by the time gecmisin gecmisi a2.2',
    summaryPoints: [
      'Yapı tüm öznelerde aynıdır: had + V3 (had left, hadn’t seen, Had you finished?).',
      'Geçmişteki 1. (daha eski) olay Past Perfect, 2. (daha yakın) olay Past Simple ile anlatılır.',
      'Tek başına geçmiş bir olay anlatılırken Past Perfect kullanılmaz; mutlaka ikinci bir geçmiş referans noktası gerekir.',
    ],
    sections: [
      {
        id: 'zaman-cizgisi',
        no: '01',
        title: 'İki Geçmiş Olay Arasındaki Fark',
        paragraphs: [
          'Aşağıdaki iki cümle arasındaki anlam farkına dikkat et:',
        ],
        table: {
          headers: ['Cümle', 'Olay Sırası'],
          rows: [
            ['When I arrived, the train left.', 'Ben vardım, hemen ardından tren kalktı (yetiştim).'],
            ['When I arrived, the train had already left.', 'Ben varmadan önce tren çoktan kalkmıştı (kaçırdım!).'],
          ],
        },
        examples: [
          { en: 'By the time we reached the cinema, the film had started.', tr: 'Sinemaya ulaştığımızda film başlamıştı.' },
          { en: 'She realized she had forgotten her passport at home.', tr: 'Pasaportunu evde unuttuğunu fark etti.' },
        ],
      },
    ],
    quiz: [
      {
        prompt: '"When we got to the café, our friends ___ already ___." (order) Doğru seçenek hangisidir?',
        options: ['have / ordered', 'had / ordered', 'were / ordering'],
        correct: 1,
        explanation: '"got" (Past Simple) anından daha önce tamamlanmış olay için Past Perfect (had ordered) gerekir.',
      },
    ],
  },

  // B1.1 (+1 -> num 3)
  {
    slug: 'modal-perfect-deduction',
    num: 3,
    level: 'B1.1',
    title: 'Geçmişe Yönelik Tahmin & Pişmanlık (must have / should have + V3)',
    shortDesc:
      'Geçmiş olaylar hakkında çıkarım yapmak (must have / can’t have / might have) ve eleştiri/pişmanlık belirtmek (should have).',
    readMinutes: 7,
    searchKeywords: 'modal perfect must have cant have might have should have v3 tahmin pismanlik b1.1',
    summaryPoints: [
      'Formül: Modal + have + V3 (geçmişe dönük anlam verir).',
      'must have + V3 = "kesin öyle olmuştur" (güçlü çıkarım); bunun olumsuz karşılığı "mustn’t have" DEĞİL, "can’t have + V3"tür ("imkânsız, öyle olmuş olamaz").',
      'should have + V3 = "yapmalıydın / keşke yapsaydım" (yapılmamış bir şey için pişmanlık veya eleştiri).',
    ],
    sections: [
      {
        id: 'modal-perf-tablo',
        no: '01',
        title: '4 Temel Modal Perfect Kalıbı',
        paragraphs: [
          'B1–B2 okuma ve konuşma bölümlerinde olayları yorumlamak için en doğal kalıplardır:',
        ],
        table: {
          headers: ['Kalıp', 'Anlam', 'Örnek'],
          rows: [
            ['must have + V3', 'Kesin olmuştur (~%95)', 'The ground is wet; it must have rained last night.'],
            ['can’t have + V3', 'Olmuş olamaz (~%0)', 'He can’t have finished a 600-page novel in one hour!'],
            ['might / could have + V3', 'Olmuş olabilir (~%50)', 'She might have left her phone in the car.'],
            ['should(n’t) have + V3', 'Yapmalıydım / yapmamalıydın', 'I should have backed up my files earlier.'],
          ],
        },
        examples: [
          { en: 'You should have told me about the schedule change.', tr: 'Program değişikliğini bana söylemeliydin.' },
          { en: 'They must have missed the early train.', tr: 'Erken treni kaçırmış olmalılar.' },
        ],
      },
    ],
    quiz: [
      {
        prompt: '"You look exhausted — you ___ slept enough last night." (İmkânsız / kesin uyumamışsın çıkarımı)',
        options: ['mustn’t have', 'can’t have', 'should have'],
        correct: 1,
        explanation: 'Geçmişe yönelik güçlü olumsuz çıkarımda "mustn’t have" kullanılmaz; doğrusu "can’t have + V3"tür.',
      },
    ],
  },

  // B1.2 (+1 -> num 2)
  {
    slug: 'wish-if-only',
    num: 2,
    level: 'B1.2',
    title: 'Dilek ve Pişmanlık Kalıpları: I wish / If only + Past Simple & Past Perfect',
    shortDesc:
      'Şimdiki zamana dair "Keşke olsa…" (Past Simple), geçmişe dair "Keşke yapsaydım…" (Past Perfect) ve rahatsızlık (would).',
    readMinutes: 6,
    searchKeywords: 'wish if only keske pismanlik past simple past perfect would b1.2',
    summaryPoints: [
      'Şu anki bir durumun farklı olmasını dilemek: I wish / If only + Past Simple ("I wish I spoke Korean fluently").',
      'Geçmişteki bir olaydan pişmanlık duymak: I wish / If only + Past Perfect ("I wish I had started earlier").',
      'Başkasının/havanın sinir bozucu bir alışkanlığının değişmesini istemek: I wish + would + V1 ("I wish it would stop raining").',
    ],
    sections: [
      {
        id: 'wish-tablo',
        no: '01',
        title: '3 Zaman Ekseninde "I wish / If only"',
        paragraphs: [
          'Kural çok tanıdık: Gerçek dışı her dilekte zaman bir adım geriye kayar (Present → Past Simple; Past → Past Perfect):',
        ],
        table: {
          headers: ['Dilek Türü', 'Yapı', 'Örnek'],
          rows: [
            ['Şimdiki durum', 'wish + Past Simple / could', 'I wish I lived closer to the sea.'],
            ['Geçmiş pişmanlık', 'wish + had + V3', 'If only we had booked the tickets yesterday!'],
            ['Değişim / şikâyet', 'wish + subject + would + V1', 'I wish you wouldn’t interrupt me.'],
          ],
        },
        examples: [
          { en: 'I wish I knew the answer to that question.', tr: 'Keşke o sorunun cevabını bilseydim (şimdi).' },
          { en: 'She wishes she hadn’t spent all her savings.', tr: 'Keşke tüm birikimini harcamasaydı (geçmiş).' },
        ],
      },
    ],
    quiz: [
      {
        prompt: '"I failed the test. I wish I ___ harder last week." (Geçmiş pişmanlık) Hangisi doğrudur?',
        options: ['study', 'studied', 'had studied'],
        correct: 2,
        explanation: 'Geçmişteki bir olayla ilgili pişmanlıkta "wish + Past Perfect (had studied)" kullanılır.',
      },
    ],
  },

  // B2.1 (+1 -> num 2)
  {
    slug: 'causative-have-get',
    num: 2,
    level: 'B2.1',
    title: 'Ettirgen Çatı (Causative): have / get something done & make / let',
    shortDesc:
      'İşi kendin yapmayıp bir uzmana yaptırdığını anlatmak ("I had my hair cut") ve zorlama/izin fiilleri (make / let / get someone to).',
    readMinutes: 6,
    searchKeywords: 'causative ettirgen have something done get make let b2.1',
    summaryPoints: [
      'have / get + NESNE + V3: Bir işi başkasına (genellikle hizmet/profesyonel olarak) yaptırmak ("We had the roof repaired").',
      'make + kişi + V1 ("to" YOK): Birini bir şey yapmaya zorlamak veya sebep olmak ("That film made me cry").',
      'let + kişi + V1 ("to" YOK): İzin vermek ("My boss let me leave early").',
    ],
    sections: [
      {
        id: 'causative-tablo',
        no: '01',
        title: 'Ettirgen Yapılar Karşılaştırması',
        paragraphs: [
          '"I cut my hair" (saçımı kendim kestim) ile "I had my hair cut" (saçımı berbere kestirdim) arasındaki farka dikkat et:',
        ],
        table: {
          headers: ['Yapı', 'Anlam', 'Örnek'],
          rows: [
            ['have + nesne + V3', 'Profesyonel olarak yaptırmak', 'I’m having my laptop repaired today.'],
            ['get + nesne + V3', 'Yaptırmak (daha günlük)', 'She got her passport renewed.'],
            ['make + kişi + V1', 'Zorlamak / sebep olmak', 'The coach made us run five kilometers.'],
            ['let + kişi + V1', 'İzin vermek', 'Let me check the document first.'],
          ],
        },
        examples: [
          { en: 'We need to have the air conditioner serviced before summer.', tr: 'Yazdan önce klimanın bakımını yaptırmamız gerekiyor.' },
          { en: 'Her explanation made everything much clearer.', tr: 'Onun açıklaması her şeyi çok daha net hâle getirdi.' },
        ],
      },
    ],
    quiz: [
      {
        prompt: '"Arabasını tamir ettirdi" (başkasına) cümlesinin doğru İngilizcesi hangisidir?',
        options: ['He fixed his car himself.', 'He had his car fixed.', 'He had fixed his car.'],
        correct: 1,
        explanation: 'Causative formülü "have + nesne + V3" sırasındadır: He had his car fixed.',
      },
    ],
  },

  // B2.2 (+1 -> num 1)
  {
    slug: 'inversion-ve-cleft-sentences',
    num: 1,
    level: 'B2.2',
    title: 'İleri Vurgu Yapıları: Devrik Cümle (Inversion) ve Cleft Sentences',
    shortDesc:
      'B2/C1 makale ve sunumlarının imza yapıları: "Never have I seen…", "Not only did she…" ve "It was … that / What I need is…".',
    readMinutes: 7,
    searchKeywords: 'inversion devrik cumle never have i not only cleft sentences what is it was that b2.2',
    summaryPoints: [
      'Olumsuz veya kısıtlayıcı bir zarf cümle başına gelirse (Never, Rarely, Seldom, Not only, Little, Only then) hemen ardından SORU GİBİ devrik yapı gelir: Yardımcı Fiil + Özne + Ana Fiil.',
      'It-cleft ("It was Hakan who solved the bug") belirli bir ögeyi spot ışığına çıkarır.',
      'What-cleft ("What matters most is consistency") odaklanılan fikri cümle sonuna taşır.',
    ],
    sections: [
      {
        id: 'vurgu-tablo',
        no: '01',
        title: 'Inversion ve Cleft Dönüşümleri',
        paragraphs: [
          'Bu yapıları ölçülü kullanmak B2.2 ve IELTS/TOEFL yazma puanını belirgin biçimde yükseltir:',
        ],
        table: {
          headers: ['Normal Cümle', 'Vurgulu (Inversion / Cleft) Hâli'],
          rows: [
            ['I have never seen such a clear sky.', 'Never have I seen such a clear sky.'],
            ['She not only wrote the code, she also designed the UI.', 'Not only did she write the code, but she also designed the UI.'],
            ['We rarely get snow in April.', 'Rarely do we get snow in April.'],
            ['I really need a quiet weekend.', 'What I really need is a quiet weekend.'],
          ],
        },
        examples: [
          { en: 'Little did they know how fast the project would grow.', tr: 'Projenin ne kadar hızlı büyüyeceğini hiç bilmiyorlardı.' },
          { en: 'It was her persistence that made the difference.', tr: 'Farkı yaratan şey onun ısrarlı çalışmasıydı.' },
        ],
      },
    ],
    quiz: [
      {
        prompt: '"Not only ___ the exam, but he also got the highest score." (pass — Past Simple Inversion)',
        options: ['he passed', 'did he pass', 'passed he'],
        correct: 1,
        explanation: '"Not only" cümle başında olunca Past Simple devrik (soru sırası) kurulur: did he pass.',
      },
    ],
  },
];
