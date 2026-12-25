import { ENGLISH_EXTRA_LESSONS } from './english-extra';
import { ENGLISH_C1_LESSONS } from './english-c1';

export interface EnglishLesson {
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
    examples?: { en: string; tr: string }[];
  }[];
  quiz: {
    prompt: string;
    options: string[];
    correct: number;
    explanation: string;
  }[];
}

export const ENGLISH_LEVELS = ['A1.1', 'A1.2', 'A2.1', 'A2.2', 'B1.1', 'B1.2', 'B2.1', 'B2.2', 'C1.1'] as const;

const ENGLISH_CORE_LESSONS: EnglishLesson[] = [
  {
    slug: 'to-be-ve-cumle-kurulumu',
    num: 1,
    level: 'A1.1',
    title: 'am / is / are, Kişi Zamirleri ve Temel Cümle Dizilimi (SVO)',
    shortDesc:
      'İngilizcede her cümlede özne zorunluluğu, "to be" fiili ve sabit Özne + Fiil + Nesne (SVO) sırası.',
    readMinutes: 5,
    searchKeywords: 'to be am is are zamirler svo cumle dizilimi a1.1',
    summaryPoints: [
      'Türkçede gizli özne vardır ("Öğrenciyim"), İngilizcede özne ASLA düşmez ("I am a student").',
      'İngilizce cümle sırası sabittir: Özne + Fiil + Nesne (SVO).',
      'Soru yaparken "am / is / are" doğrudan öznenin önüne geçer (Are you ready?).',
    ],
    sections: [
      {
        id: 'to-be-tablo',
        no: '01',
        title: 'to be Çekimi ve Kısa Biçimler',
        paragraphs: [
          'Konuşma dilinde kısa biçimler (I’m, you’re, isn’t, aren’t) standarttır:',
        ],
        table: {
          headers: ['Özne', 'Olumlu', 'Olumsuz', 'Soru'],
          rows: [
            ['I', 'I am (I’m)', 'I am not (I’m not)', 'Am I …?'],
            ['you / we / they', 'are (you’re)', 'are not (aren’t)', 'Are you / they …?'],
            ['he / she / it', 'is (he’s)', 'is not (isn’t)', 'Is she / it …?'],
          ],
        },
        examples: [
          { en: 'I am an engineer and she is an architect.', tr: 'Ben mühendisim ve o mimar.' },
          { en: 'Is the library open today?', tr: 'Kütüphane bugün açık mı?' },
          { en: 'They aren’t at home right now.', tr: 'Şu anda evde değiller.' },
        ],
      },
    ],
    quiz: [
      {
        prompt: '"___ your brother at university?" Boşluğa hangisi gelmelidir?',
        options: ['Am', 'Is', 'Are'],
        correct: 1,
        explanation: '"your brother" 3. tekil şahıs (he) olduğu için "Is" kullanılır.',
      },
    ],
  },
  {
    slug: 'zamanlar-haritasi',
    num: 2,
    level: 'A1.1',
    title: 'Temel Zamanlar: Present Simple, Continuous ve Past Simple',
    shortDesc:
      'İngilizcede alışkanlık, şu an olan eylem ve bitmiş geçmiş arasındaki net sınır — Türkçe karşılaştırmalı özet.',
    readMinutes: 6,
    searchKeywords: 'zamanlar present simple continuous past simple did v2 a1.1',
    summaryPoints: [
      'Present Simple (geniş zaman) alışkanlıklar ve genel gerçekler için kullanılır; he/she/it ile fiil "-s" alır.',
      'Present Continuous (am/is/are + V-ing) tam şu anda süren veya geçici eylemleri anlatır.',
      'Past Simple belirli bir geçmiş zamanda (yesterday, last week, in 2022) tamamlanmış olayları anlatır.',
    ],
    sections: [
      {
        id: 'uc-zaman',
        no: '01',
        title: 'Üç Temel Zaman Karşılaştırması',
        paragraphs: [
          'Türkçede "Her gün kahve içiyorum" derken şimdiki zaman eki kullanabiliriz; İngilizcede ise alışkanlık ile "tam şu an" keskin biçimde ayrılır:',
        ],
        table: {
          headers: ['Zaman', 'Yapı', 'Örnek', 'Ne zaman?'],
          rows: [
            ['Present Simple', 'V1 / V1+s', 'She drinks coffee every morning.', 'Alışkanlık, rutin, gerçek'],
            ['Present Continuous', 'am/is/are + V-ing', 'She is drinking coffee right now.', 'Tam şu an gerçekleşen'],
            ['Past Simple', 'V2 (did + V1)', 'She drank coffee yesterday.', 'Belli geçmişte bitti'],
          ],
        },
        examples: [
          { en: 'I study German every evening.', tr: 'Her akşam Almanca çalışırım (rutin).' },
          { en: 'I am studying English right now.', tr: 'Şu anda İngilizce çalışıyorum.' },
          { en: 'We watched a great film last night.', tr: 'Dün gece harika bir film izledik.' },
        ],
        callout: {
          title: 'Sık Yapılan Hata: "Did" Varsa Fiil Yalın Kalır!',
          body: 'Past Simple soru ve olumsuzlukta "did / didn’t" geldiği an fiil 1. hâline döner: "Did you went?" yanlış, "Did you go?" doğrudur.',
        },
      },
    ],
    quiz: [
      {
        prompt: '"She ___ to music right now." Boşluğa hangisi gelmelidir?',
        options: ['listens', 'is listening', 'listened'],
        correct: 1,
        explanation: '"right now" (tam şu an) ifadesi Present Continuous (is listening) gerektirir.',
      },
      {
        prompt: '"Did you ___ the email yesterday?" Doğru seçenek hangisidir?',
        options: ['sent', 'send', 'sending'],
        correct: 1,
        explanation: 'Past Simple soruda "Did" kullanıldığı için fiil yalın (V1: send) kalır.',
      },
    ],
  },
  {
    slug: 'articles-a-an-the',
    num: 3,
    level: 'A1.1',
    title: 'Artikeller: a, an, the ve Sıfır Artikel (Zero Article)',
    shortDesc:
      'Hangi kelimeye "a/an", hangisine "the", hangisine hiçbir artikel gelmez? Ses kuralı (an hour / a university) dâhil.',
    readMinutes: 6,
    searchKeywords: 'artikeller a an the zero article belirsiz belirli a1.1',
    summaryPoints: [
      'a / an yazıma değil OKUNUŞA (ilk sese) bakar: an hour (sessiz h), a university ("y" ünsüz sesiyle başlar).',
      '"the", hem konuşanın hem dinleyenin bildiği belirli tekil/çoğul varlıklarda kullanılır.',
      'Genel çoğullar (Cats like milk), sayılamayan genellemeler (Water is vital), diller ve çoğu ülke adı artikel almaz.',
    ],
    sections: [
      {
        id: 'artikel-kurallari',
        no: '01',
        title: 'Dört Artikel Durumu',
        paragraphs: [
          'Türkçede "the" karşılığı olmadığı için en sık unutulan yapıdır. Aşağıdaki 4 satır tüm temel kararları çözer:',
        ],
        table: {
          headers: ['Artikel', 'Kullanım', 'Örnek'],
          rows: [
            ['a', 'Ünsüz SES ile başlayan tekil, ilk kez geçen', 'a book, a university, a European city'],
            ['an', 'Ünlü SES ile başlayan tekil, ilk kez geçen', 'an apple, an hour, an honest person'],
            ['the', 'Bilinen, tek olan veya az önce bahsedilen', 'the sun, the book I bought, the UK'],
            ['Ø (Yok)', 'Genel çoğullar, diller, yemek öğünleri, şehirler', 'Coffee is popular. I speak Turkish.'],
          ],
        },
        examples: [
          { en: 'I bought a coat yesterday. The coat is very warm.', tr: 'Dün bir palto aldım (ilk kez: a). Palto çok sıcak tutuyor (artık biliniyor: the).' },
          { en: 'We waited for an hour at the station.', tr: 'İstasyonda bir saat bekledik. ("hour" ünlü sesle okunur → an)' },
        ],
      },
    ],
    quiz: [
      {
        prompt: '"She studies at ___ university in London." Boşluğa hangisi gelmelidir?',
        options: ['an', 'a', 'the (zorunlu)'],
        correct: 1,
        explanation: '"university" kelimesi /juː/ (y) ünsüz sesiyle okunduğu için "a university" doğrudur.',
      },
    ],
  },
  {
    slug: 'sayilabilen-sayilamayan',
    num: 1,
    level: 'A1.2',
    title: 'Countable / Uncountable: much, many, some, any, a few, a little',
    shortDesc:
      'İngilizcede "information, advice, luggage, furniture" neden çoğul (-s) almaz? Miktar belirleyicilerinin tek tablosu.',
    readMinutes: 6,
    searchKeywords: 'countable uncountable much many some any a few a little miktar a1.2',
    summaryPoints: [
      'many / a few yalnızca sayılabilen çoğullarla (many books, a few minutes); much / a little yalnızca sayılamayanlarla (much time, a little sugar) kullanılır.',
      'a lot of / lots of her iki grupla da rahatça kullanılır.',
      'information, advice, news, furniture, luggage, money İngilizcede sayılamayandır — sonuna "-s" gelmez!',
    ],
    sections: [
      {
        id: 'miktar-tablo',
        no: '01',
        title: 'Miktar Belirleyicileri Tablosu',
        paragraphs: [
          'Teklif ve kibar rica sorularında ("Would you like some tea?") "any" yerine "some" kullanılır:',
        ],
        table: {
          headers: ['Belirleyici', 'Sayılabilen (Çoğul)', 'Sayılamayan', 'Bağlam'],
          rows: [
            ['many / much', 'many friends', 'much water', 'Genelde soru & olumsuz'],
            ['a few / a little', 'a few questions (birkaç)', 'a little time (biraz)', 'Olumlu (yeterli)'],
            ['some', 'some apples', 'some coffee', 'Olumlu + kibar teklif'],
            ['any', 'any emails?', 'any sugar?', 'Soru & olumsuz'],
            ['a lot of', 'a lot of ideas', 'a lot of work', 'Hepsiyle uyumlu'],
          ],
        },
        examples: [
          { en: 'Can you give me some advice?', tr: 'Bana biraz tavsiye verebilir misin? ("an advice" yanlış!)' },
          { en: 'We don’t have much time left.', tr: 'Çok vaktimiz kalmadı.' },
          { en: 'I have a few close friends in Izmir.', tr: 'İzmir’de birkaç yakın arkadaşım var.' },
        ],
      },
    ],
    quiz: [
      {
        prompt: '"How ___ information do you need?" Boşluğa hangisi gelmelidir?',
        options: ['many', 'much', 'a few'],
        correct: 1,
        explanation: '"information" İngilizcede sayılamayan (uncountable) isimdir, bu yüzden "much" alır.',
      },
    ],
  },
  {
    slug: 'gelecek-zamanlar',
    num: 2,
    level: 'A1.2',
    title: 'Gelecek Anlatımı: will, be going to ve Planlı Present Continuous',
    shortDesc:
      'İngilizcede tek bir "gelecek zaman" yoktur: anlık karar (will), önceden niyet (going to) ve takvimli randevu (V-ing) farkı.',
    readMinutes: 6,
    searchKeywords: 'gelecek zaman future will going to present continuous a1.2',
    summaryPoints: [
      'will + V1: Konuşma anında verilen kararlar, sözler, teklifler ve kişisel tahminler ("I’ll help you").',
      'am/is/are going to + V1: Önceden verilmiş niyetler ve görsel kanıta dayalı tahminler ("Look at those clouds, it’s going to rain").',
      'Present Continuous (am/is/are + V-ing): Saat/yer/bilet gibi kesinleşmiş takvim planları ("We are flying to Rome on Friday").',
    ],
    sections: [
      {
        id: 'gelecek-tablo',
        no: '01',
        title: 'Hangi Gelecek Kalıbını Seçmelisin?',
        paragraphs: [
          'Aynı cümleyi üç farklı niyetle kuralım:',
        ],
        table: {
          headers: ['Kalıp', 'Kullanım Anı', 'Örnek'],
          rows: [
            ['will + V1', 'Anlık karar / söz / teklif', 'The phone is ringing — I’ll answer it.'],
            ['be going to + V1', 'Önceden niyet / kanıtlı tahmin', 'I’m going to learn Korean this year.'],
            ['Present Continuous', 'Kesinleşmiş randevu / bilet', 'I’m meeting the dentist at 3 p.m.'],
          ],
        },
        examples: [
          { en: 'Don’t worry, I will send you the notes tonight.', tr: 'Merak etme, notları bu akşam göndereceğim. (söz)' },
          { en: 'Watch out! That cup is going to fall!', tr: 'Dikkat et! O fincan düşecek! (görsel kanıt)' },
        ],
      },
    ],
    quiz: [
      {
        prompt: '"Oh, we’re out of milk! — Don’t worry, I ___ buy some right now." (Anlık karar) Hangisi en doğaldır?',
        options: ['will', 'am going to', 'bought'],
        correct: 0,
        explanation: 'Konuşma anında verilen ani kararlar ve tekliflerde "will" (I’ll) kullanılır.',
      },
    ],
  },
  {
    slug: 'modal-fiiller-en',
    num: 3,
    level: 'A1.2',
    title: 'Modal Fiiller: can, could, must, have to, should, might',
    shortDesc:
      'Yetenek, tavsiye, olasılık ve zorunluluk: modal fiilden sonra fiil daima yalın (V1) kalır ve "mustn’t vs. don’t have to" farkı.',
    readMinutes: 7,
    searchKeywords: 'modal verbs can could must have to should might may a1.2',
    summaryPoints: [
      'Modal fiiller özneye göre "-s" almaz (She can, He must) ve ardından daima "to" olmadan yalın fiil gelir (can swim).',
      '"mustn’t" = YASAK; "don’t have to" = GEREK YOK (zorunlu değil, istersen yap).',
      'should = tavsiye ("-melisin"); might / may = olasılık ("belki / -ebilir").',
    ],
    sections: [
      {
        id: 'modal-en-tablo',
        no: '01',
        title: 'Temel Modal Fiiller Haritası',
        paragraphs: [
          'İngilizcede modal fiillerle soru ve olumsuzluk yapmak çok kolaydır; "do/does" eklenmez (have to hariç):',
        ],
        table: {
          headers: ['Modal', 'İşlev', 'Örnek'],
          rows: [
            ['can / could', 'Yetenek / kibar rica', 'Could you open the window, please?'],
            ['must / have to', 'Zorunluluk', 'You must wear a seatbelt.'],
            ['mustn’t', 'Kesin yasak', 'You mustn’t park here.'],
            ['don’t have to', 'Zorunluluk yok', 'You don’t have to wear a tie today.'],
            ['should', 'Tavsiye', 'You should get more sleep.'],
            ['might / may', 'Olasılık (%30–50)', 'It might rain later this afternoon.'],
          ],
        },
        examples: [
          { en: 'You don’t have to pay now; you can pay on arrival.', tr: 'Şimdi ödemek zorunda değilsin; varışta ödeyebilirsin.' },
          { en: 'She must be tired after a ten-hour flight.', tr: 'On saatlik uçuştan sonra yorgun olmalı (güçlü çıkarım).' },
        ],
      },
    ],
    quiz: [
      {
        prompt: '"Tomorrow is Sunday, so I ___ wake up early." (Zorunluluk yok) Doğru seçenek hangisidir?',
        options: ['mustn’t', 'don’t have to', 'shouldn’t to'],
        correct: 1,
        explanation: 'Zorunluluğun olmadığını söylemek için "don’t have to" kullanılır; "mustn’t" yasak anlamına gelir.',
      },
    ],
  },
  {
    slug: 'present-perfect-mantigi',
    num: 1,
    level: 'A2.1',
    title: 'Present Perfect (have/has + V3): Geçmişle Bugünün Köprüsü',
    shortDesc:
      'Türkçe konuşanların en çok zorlandığı zamanı tek mantıkla çöz: geçmişte olup etkisi bugüne uzanan eylemler.',
    readMinutes: 7,
    searchKeywords: 'present perfect have has v3 since for yet already just a2.1',
    summaryPoints: [
      'Yapı: have / has + fiilin 3. hâli (Past Participle / V3).',
      'Zamanın ne zaman olduğu değil, sonucun BUGÜN hâlâ geçerli olması veya yaşam deneyimi önemlidir.',
      'Net bir geçmiş zaman zarfı (yesterday, in 2020, two days ago) varsa Present Perfect değil Past Simple kullanılır.',
    ],
    sections: [
      {
        id: 'kopru-mantigi',
        no: '01',
        title: 'Past Simple vs. Present Perfect',
        paragraphs: [
          'Aynı "anahtarı kaybetmek" olayına iki farklı pencereden bakalım:',
        ],
        table: {
          headers: ['Cümle', 'Zaman', 'Anlam Farkı'],
          rows: [
            ['I lost my keys yesterday.', 'Past Simple', 'Dün oldu (belirli zaman); bugün bulmuş olabilirsin.'],
            ['I have lost my keys!', 'Present Perfect', 'Ne zaman olduğu önemsiz; şu an kapıda kaldın (etki sürüyor).'],
          ],
        },
        examples: [
          { en: 'I have lived in Ankara for five years.', tr: 'Beş yıldır Ankara’da yaşıyorum (hâlâ yaşıyorum).' },
          { en: 'She has never been to Seoul.', tr: 'O hiç Seul’de bulunmadı (yaşam deneyimi).' },
          { en: 'We have just finished the lesson.', tr: 'Dersi az önce bitirdik.' },
        ],
        callout: {
          title: 'for vs. since',
          body: '"for" süre uzunluğuyla (for 3 years, for two hours), "since" ise başlangıç noktasıyla (since 2021, since Monday) kullanılır.',
        },
      },
    ],
    quiz: [
      {
        prompt: '"I have known him ___ 2019." Boşluğa hangisi gelmelidir?',
        options: ['for', 'since', 'ago'],
        correct: 1,
        explanation: '2019 bir başlangıç noktası olduğu için "since" kullanılır.',
      },
      {
        prompt: 'Aşağıdaki cümlelerden hangisi dilbilgisi açısından DOĞRUDUR?',
        options: ['I have seen him yesterday.', 'I saw him yesterday.', 'I seen him yesterday.'],
        correct: 1,
        explanation: '"yesterday" belirli bir geçmiş zaman olduğu için Past Simple (saw) gerekir.',
      },
    ],
  },
  {
    slug: 'karsilastirma-en',
    num: 2,
    level: 'A2.1',
    title: 'Karşılaştırma ve Üstünlük: -er / more, -est / the most, as … as',
    shortDesc:
      'Kısa ve uzun sıfatlarda derecelendirme, eşitlik karşılaştırması (as … as) ve düzensiz sıfatlar (good / bad / far).',
    readMinutes: 6,
    searchKeywords: 'comparative superlative more most than as as better best a2.1',
    summaryPoints: [
      '1 heceli sıfatlar ve "-y" ile biten 2 heceliler: -er / -est alır (fast → faster → the fastest; easy → easier → the easiest).',
      'Uzun sıfatlar (2+ hece): more + sıfat + than / the most + sıfat (more interesting, the most expensive).',
      'Üç temel düzensiz: good – better – the best; bad – worse – the worst; far – farther/further – the farthest/furthest.',
    ],
    sections: [
      {
        id: 'comp-tablo',
        no: '01',
        title: 'Derecelendirme Kuralları',
        paragraphs: [
          'Superlativ (en) öncesinde "the" kullanmayı asla unutma ("the best", "the most useful"):',
        ],
        table: {
          headers: ['Tür', 'Sıfat', 'Comparative (daha)', 'Superlative (en)'],
          rows: [
            ['Kısa', 'fast / big', 'faster / bigger', 'the fastest / the biggest'],
            ['-y ile biten', 'happy / busy', 'happier / busier', 'the happiest / the busiest'],
            ['Uzun', 'useful / modern', 'more useful / more modern', 'the most useful / the most modern'],
            ['Düzensiz', 'good / bad', 'better / worse', 'the best / the worst'],
          ],
        },
        examples: [
          { en: 'The train is much faster than the bus.', tr: 'Tren otobüsten çok daha hızlı.' },
          { en: 'This café is not as noisy as the one downtown.', tr: 'Bu kafe şehir merkezindeki kadar gürültülü değil.' },
        ],
      },
    ],
    quiz: [
      {
        prompt: '"Today’s weather is ___ than yesterday’s." (bad) Doğru seçenek hangisidir?',
        options: ['badder', 'worse', 'more bad'],
        correct: 1,
        explanation: '"bad" düzensizdir: bad → worse → the worst.',
      },
    ],
  },
  {
    slug: 'phrasal-verbs-ve-edatlar',
    num: 1,
    level: 'A2.2',
    title: 'Edat Piramidi (in / on / at) ve Sık Phrasal Verb’ler',
    shortDesc:
      'Zaman ve yer anlatımında in–on–at karmaşasını tek piramitle bitir; günlük konuşmanın temel phrasal verb’lerini kavra.',
    readMinutes: 6,
    searchKeywords: 'edatlar prepositions in on at phrasal verbs give up look up a2.2',
    summaryPoints: [
      'Zaman ve yer piramidi genelden özele gider: IN (geniş: yıl, ay, şehir) → ON (orta: gün, tarih, yüzey) → AT (nokta: saat, tam adres).',
      'Phrasal verb’ler (fiil + edat) birleşince bambaşka anlam kazanır: look for (aramak), give up (vazgeçmek), figure out (çözmek).',
    ],
    sections: [
      {
        id: 'edat-piramidi',
        no: '01',
        title: 'Genelden Özele: IN → ON → AT',
        paragraphs: [
          'Hangi edatı seçeceğini karıştırdığında kendine şu soruyu sor: Geniş bir alan/dönem mi, belirli bir gün/yüzey mi, yoksa nokta atışı bir saat/konum mu?',
        ],
        table: {
          headers: ['Edat', 'Zaman', 'Yer', 'Örnek'],
          rows: [
            ['IN', 'Yıllar, aylar, mevsimler', 'Ülkeler, şehirler, kapalı alanlar', 'in May, in 2026, in Istanbul'],
            ['ON', 'Günler, tam tarihler', 'Caddeler, yüzeyler', 'on Monday, on May 5th, on the table'],
            ['AT', 'Saatler, gece (at night)', 'Tam noktalar / adresler', 'at 08:30, at the station, at home'],
          ],
        },
      },
      {
        id: 'phrasal-ornekler',
        no: '02',
        title: 'Her Gün Karşına Çıkan 4 Phrasal Verb',
        paragraphs: ['Bu dört fiili örnek cümleleriyle sesli tekrar et:'],
        examples: [
          { en: 'Don’t give up — keep practicing!', tr: 'Vazgeçme — pratik yapmaya devam et!' },
          { en: 'Can you look up this word?', tr: 'Bu kelimeye (sözlükten) bakabilir misin?' },
          { en: 'We figured out the solution together.', tr: 'Çözümü birlikte bulduk.' },
          { en: 'I ran into an old friend at the café.', tr: 'Kafede eski bir arkadaşıma rastladım.' },
        ],
      },
    ],
    quiz: [
      {
        prompt: '"The meeting starts ___ 09:30 ___ Monday." Boşluklara sırasıyla hangileri gelir?',
        options: ['in / at', 'at / on', 'on / in'],
        correct: 1,
        explanation: 'Saatler "at" (at 09:30), haftanın günleri ise "on" (on Monday) alır.',
      },
    ],
  },
  {
    slug: 'past-continuous-ve-used-to',
    num: 2,
    level: 'A2.2',
    title: 'Past Continuous (was/were + V-ing) ve Eski Alışkanlıklar (used to)',
    shortDesc:
      'Geçmişte arka planda süren bir eylemi kısa bir olayın kesmesi (while / when) ve artık yapmadığın alışkanlıklar (used to).',
    readMinutes: 6,
    searchKeywords: 'past continuous was were while when used to eski aliskanliklar a2.2',
    summaryPoints: [
      'Past Continuous (was/were + V-ing), geçmişte belirli bir anda devam etmekte olan eylemi anlatır ("-yordum").',
      'Klasik hikâye kalıbı: Uzun arka plan eylemi (Past Continuous) + onu kesen kısa eylem (Past Simple).',
      '"used to + V1" eskiden düzenli yapılıp bugün artık yapılmayan alışkanlıkları ve durumları anlatır.',
    ],
    sections: [
      {
        id: 'kesen-olay',
        no: '01',
        title: 'while + Süren Eylem / when + Kesen Eylem',
        paragraphs: [
          'Bir hikâye anlatırken sahneyi Past Continuous ile kur, olayı Past Simple ile patlat:',
        ],
        examples: [
          { en: 'I was cooking dinner when the lights went out.', tr: 'Akşam yemeği pişiriyordum ki ışıklar kesildi.' },
          { en: 'While they were walking home, it started to snow.', tr: 'Eve yürürlerken kar yağmaya başladı.' },
          { en: 'I used to drink three coffees a day, but now I prefer tea.', tr: 'Eskiden günde üç kahve içerdim ama artık çayı tercih ediyorum.' },
          { en: 'Did you use to play chess at school?', tr: 'Okulda satranç oynar mıydın? (Did gelince "use to" yalın!)' },
        ],
      },
    ],
    quiz: [
      {
        prompt: '"She ___ to live in Izmir before moving to Berlin." (Eski durum) Hangisi doğrudur?',
        options: ['use', 'used', 'was using'],
        correct: 1,
        explanation: 'Olumlu cümlede geçmiş alışkanlık/durum için "used to + V1" kullanılır.',
      },
    ],
  },
  {
    slug: 'conditionals-en',
    num: 1,
    level: 'B1.1',
    title: 'Koşul Cümleleri: Zero, First, Second ve Third Conditional',
    shortDesc:
      'İngilizcedeki 4 "if" tipini tek tabloda gör: bilimsel gerçeklerden gerçekçi planlara, hayallerden geçmiş pişmanlıklara.',
    readMinutes: 8,
    searchKeywords: 'conditionals if clauses zero first second third would had b1.1',
    summaryPoints: [
      'Zero: If + Present Simple, Present Simple (her zaman doğru bilimsel/genel gerçek).',
      'First: If + Present Simple, will + V1 (gerçekçi gelecek olasılık).',
      'Second: If + Past Simple, would + V1 (şimdi/gelecekte gerçek dışı hayal).',
      'Third: If + Past Perfect (had + V3), would have + V3 (geçmişe dönük pişmanlık/varsayım).',
    ],
    sections: [
      {
        id: 'dort-if',
        no: '01',
        title: '4 Conditional Tipi Tek Bakışta',
        paragraphs: [
          'En kritik kural: "If" yan cümlesinin içine "will" veya "would" KOYMA ("If it will rain" yanlış, "If it rains" doğrudur):',
        ],
        table: {
          headers: ['Tip', 'If Yan Cümlesi', 'Ana Cümle', 'Örnek'],
          rows: [
            ['Zero (0)', 'Present Simple', 'Present Simple', 'If you heat ice, it melts.'],
            ['First (1)', 'Present Simple', 'will + V1', 'If it rains, we will stay inside.'],
            ['Second (2)', 'Past Simple', 'would + V1', 'If I had more time, I would learn Arabic.'],
            ['Third (3)', 'had + V3', 'would have + V3', 'If I had left earlier, I wouldn’t have missed the train.'],
          ],
        },
        examples: [
          { en: 'If I were you, I would accept the offer.', tr: 'Senin yerinde olsaydım teklifi kabul ederdim. (Second Conditional)' },
          { en: 'If she had studied harder, she would have passed.', tr: 'Daha sıkı çalışsaydı geçerdi. (Third Conditional)' },
        ],
      },
    ],
    quiz: [
      {
        prompt: '"If I ___ enough money, I would travel around Japan." (Second Conditional) Boşluğa hangisi gelir?',
        options: ['have', 'had', 'would have'],
        correct: 1,
        explanation: 'Second Conditional’da "if" tarafı Past Simple (had), ana cümle "would + V1" olur.',
      },
    ],
  },
  {
    slug: 'passive-voice-en',
    num: 2,
    level: 'B1.1',
    title: 'Edilgen Çatı (Passive Voice): Tüm Zamanlarda be + V3',
    shortDesc:
      'Önemli olanın işi yapan değil yapılan iş olduğu cümleler: tek formül (çekimli "be" + fiilin 3. hâli V3).',
    readMinutes: 7,
    searchKeywords: 'passive voice edilgen cati be v3 by is made was built b1.1',
    summaryPoints: [
      'Passive Voice’un tüm zamanlarda değişmeyen çekirdek formülü: "be (o zamana çekimli) + V3 (Past Participle)".',
      'İşi yapan kişi/kurum özellikle belirtilecekse cümlenin sonuna "by + …" ile eklenir.',
      'Akademik metinlerde, haberlerde ve teknik raporlarda Passive Voice çok sık kullanılır.',
    ],
    sections: [
      {
        id: 'passive-zamanlar',
        no: '01',
        title: 'Zamanlara Göre Passive Voice Dönüşümü',
        paragraphs: [
          'Zamanı yalnızca "be" fiili taşır; ana fiil her zaman 3. hâlde (V3) sabit kalır:',
        ],
        table: {
          headers: ['Zaman', 'Passive Formülü', 'Örnek'],
          rows: [
            ['Present Simple', 'am / is / are + V3', 'Coffee is grown in Brazil.'],
            ['Past Simple', 'was / were + V3', 'The bridge was built in 1973.'],
            ['Present Continuous', 'is / are being + V3', 'The road is being repaired right now.'],
            ['Present Perfect', 'has / have been + V3', 'The report has already been sent.'],
            ['Modal Passive', 'modal + be + V3', 'This form must be signed today.'],
          ],
        },
        examples: [
          { en: 'This book was translated into twelve languages.', tr: 'Bu kitap on iki dile çevrildi.' },
          { en: 'The emails are checked every morning.', tr: 'E-postalar her sabah kontrol edilir.' },
        ],
      },
    ],
    quiz: [
      {
        prompt: '"The new museum ___ last year." (open — Past Simple Passive) Hangisi doğrudur?',
        options: ['opened', 'was opened', 'is opened'],
        correct: 1,
        explanation: 'Müze kendi kendini açmadığı (edilgen) ve "last year" geçmiş olduğu için "was opened" doğrudur.',
      },
    ],
  },
  {
    slug: 'gerund-infinitive',
    num: 1,
    level: 'B1.2',
    title: 'Gerund (V-ing) vs. Infinitive (to + V1) ve Anlam Değiştiren Fiiller',
    shortDesc:
      'enjoy/avoid/finish sonrasında V-ing, decide/hope/plan sonrasında "to + V1" — ve "stop doing vs. stop to do" farkı!',
    readMinutes: 7,
    searchKeywords: 'gerund infinitive ing to fiiller stop remember forget try b1.2',
    summaryPoints: [
      'Edatlardan (in, on, at, about, without, before, after) sonra gelen her fiil daima Gerund (V-ing) olur: "good at speaking".',
      'enjoy, finish, avoid, mind, suggest, keep → V-ing; want, decide, hope, plan, promise, refuse → to + V1.',
      'stop, remember ve forget fiillerinde V-ing ile to + V1 arasında büyük anlam farkı vardır.',
    ],
    sections: [
      {
        id: 'anlam-farki',
        no: '01',
        title: 'Anlamı Tamamen Değiştiren 3 Kritik Fiil',
        paragraphs: [
          'B1.2 ve B2 sınavlarının en sevdiği ayrım: "stop smoking" ile "stop to smoke" birbirinin tam tersidir!',
        ],
        table: {
          headers: ['Fiil', 'Gerund (V-ing)', 'Infinitive (to + V1)'],
          rows: [
            ['stop', 'I stopped smoking. (Sigarayı bıraktım)', 'I stopped to buy coffee. (Kahve almak için durdum)'],
            ['remember', 'I remember locking the door. (Kilitlediğimi hatırlıyorum)', 'Remember to lock the door! (Kilitlemeyi unutma!)'],
            ['try', 'Try restarting the router. (Çözüm olarak bir dene)', 'I tried to lift the box. (Kaldırmaya çabaladım)'],
          ],
        },
        examples: [
          { en: 'She is interested in learning Japanese.', tr: 'Japonca öğrenmekle ilgileniyor. ("in" edatından sonra V-ing)' },
          { en: 'We decided to move to a quieter neighborhood.', tr: 'Daha sakin bir mahalleye taşınmaya karar verdik.' },
        ],
      },
    ],
    quiz: [
      {
        prompt: '"Thank you for ___ me today." (help) Edat ("for") sonrasında hangisi gelmelidir?',
        options: ['help', 'to help', 'helping'],
        correct: 2,
        explanation: 'İngilizcede tüm edatlardan (for, about, without, of…) sonra fiil Gerund (-ing) alır: helping.',
      },
    ],
  },
  {
    slug: 'relative-clauses-en',
    num: 1,
    level: 'B2.1',
    title: 'İlgi Cümleleri (who, which, that, whose) ve Dolaylı Aktarım',
    shortDesc:
      'Defining vs. Non-defining (virgüllü) ilgi cümleleri ve Reported Speech zaman kayması (backshift) kuralları.',
    readMinutes: 8,
    searchKeywords: 'relative clauses who which that whose reported speech dolayli aktarim b2.1',
    summaryPoints: [
      'İnsanlar için who/that, nesneler için which/that, sahiplik için whose, yerler için where kullanılır.',
      'Virgül arasına alınan ekstra bilgi cümlelerinde (Non-defining) "that" ASLA kullanılamaz — mutlaka who veya which gerekir.',
      'Dolaylı aktarımda (Reported Speech) "said/told" geçmişse içerideki zaman bir adım geriye kayar (is → was, will → would).',
    ],
    sections: [
      {
        id: 'relative-ve-reported',
        no: '01',
        title: 'Virgüllü vs. Virgülsüz İlgi Cümlesi + Zaman Kayması',
        paragraphs: [
          'Aşağıdaki iki kural B2 okuma ve yazma metinlerini kusursuz kurmanı sağlar:',
        ],
        table: {
          headers: ['Yapı', 'Kural', 'Örnek'],
          rows: [
            ['Defining (Virgülsüz)', 'who / which / that serbest', 'The book that you lent me is brilliant.'],
            ['Non-defining (Virgüllü)', 'Sadece who / which ("that" yasak!)', 'Istanbul, which spans two continents, is huge.'],
            ['Sahiplik (whose)', 'İnsan ve nesne için "ki onun"', 'The student whose project won is here.'],
            ['Reported Speech', 'am/is → was; will → would; V1 → V2', 'He said (that) he was working late.'],
          ],
        },
        examples: [
          { en: 'My sister, who lives in Vienna, is visiting us next week.', tr: 'Viyana’da yaşayan kız kardeşim gelecek hafta bizi ziyaret ediyor.' },
          { en: 'She told me that she had already finished the draft.', tr: 'Bana taslağı çoktan bitirdiğini söyledi.' },
        ],
      },
    ],
    quiz: [
      {
        prompt: '"Ankara, ___ is the capital of Turkey, has cold winters." (Virgüllü Non-defining) Hangisi doğrudur?',
        options: ['that', 'which', 'who'],
        correct: 1,
        explanation: 'Virgülle ayrılan Non-defining ilgi cümlesinde "that" kullanılamaz; şehir için "which" gerekir.',
      },
    ],
  },
];

export const ENGLISH_LESSONS: EnglishLesson[] = [
  ...ENGLISH_CORE_LESSONS,
  ...ENGLISH_EXTRA_LESSONS,
  ...ENGLISH_C1_LESSONS,
].sort((a, b) => {
  const lvlDiff =
    ENGLISH_LEVELS.indexOf(a.level as (typeof ENGLISH_LEVELS)[number]) -
    ENGLISH_LEVELS.indexOf(b.level as (typeof ENGLISH_LEVELS)[number]);
  return lvlDiff !== 0 ? lvlDiff : a.num - b.num;
});
