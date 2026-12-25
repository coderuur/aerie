export interface EnglishLesson {
  slug: string;
  num: number;
  level: string;
  title: string;
  shortDesc: string;
  readMinutes: number;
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

export const ENGLISH_LESSONS: EnglishLesson[] = [
  {
    slug: 'zamanlar-haritasi',
    num: 1,
    level: 'A1.1',
    title: 'Temel Zamanlar: Present Simple, Continuous ve Past Simple',
    shortDesc:
      'İngilizcede alışkanlık, şu an olan eylem ve bitmiş geçmiş arasındaki net sınır — Türkçe karşılaştırmalı özet.',
    readMinutes: 6,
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
    slug: 'present-perfect-mantigi',
    num: 2,
    level: 'A2.1',
    title: 'Present Perfect (have/has + V3): Geçmişle Bugünün Köprüsü',
    shortDesc:
      'Türkçe konuşanların en çok zorlandığı zamanı tek mantıkla çöz: geçmişte olup etkisi bugüne uzanan eylemler.',
    readMinutes: 7,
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
    slug: 'phrasal-verbs-ve-edatlar',
    num: 3,
    level: 'A2.2',
    title: 'Edat Piramidi (in / on / at) ve Sık Phrasal Verb’ler',
    shortDesc:
      'Zaman ve yer anlatımında in–on–at karmaşasını tek piramitle bitir; günlük konuşmanın temel phrasal verb’lerini kavra.',
    readMinutes: 6,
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
];
