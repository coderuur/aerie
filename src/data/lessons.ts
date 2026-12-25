import { GERMAN_A1_LESSONS } from './german-a1';
import { GERMAN_A2_LESSONS } from './german-a2';
import { GERMAN_B_LESSONS } from './german-b';
import { GERMAN_EXTRA_LESSONS } from './german-extra';
import { GERMAN_C1_LESSONS } from './german-c1';

export interface GrammarMarker {
  label: string;
  kind: 'akk' | 'dat' | 'gen';
  name: string;
  tip: string;
}

export interface QuizQuestion {
  prompt: string;
  options: string[];
  correct: number;
  explanation: string;
}

export interface LessonSection {
  id: string;
  no: string;
  title: string;
  paragraphs: string[];
  callout?: { title: string; body: string };
  table?: { headers: string[]; rows: string[][] };
  examples?: { de: string; tr: string; marker?: GrammarMarker }[];
}

export interface LessonItem {
  slug: string;
  level: string;
  num: number;
  title: string;
  shortDesc: string;
  readMinutes: number;
  searchKeywords: string;
  published: boolean;
  summaryPoints?: string[];
  sections?: LessonSection[];
  quiz?: QuizQuestion[];
}

export const LEVEL_ORDER = ['A1.1', 'A1.2', 'A2.1', 'A2.2', 'B1.1', 'B1.2', 'B2.1', 'B2.2', 'C1.1'] as const;

export const LESSONS: LessonItem[] = [
  ...GERMAN_A1_LESSONS,
  ...GERMAN_A2_LESSONS,
  ...GERMAN_B_LESSONS,
  ...GERMAN_EXTRA_LESSONS,
  ...GERMAN_C1_LESSONS,
].sort((a, b) => {
  const lvlDiff = LEVEL_ORDER.indexOf(a.level as (typeof LEVEL_ORDER)[number]) - LEVEL_ORDER.indexOf(b.level as (typeof LEVEL_ORDER)[number]);
  return lvlDiff !== 0 ? lvlDiff : a.num - b.num;
});

export interface StudyPhase {
  id: string;
  title: string;
  range: string;
  summary: string;
  days: { day: number; title: string; task: string; lessonSlug?: string }[];
}

export const SUMMIT_PHASES: StudyPhase[] = [
  {
    id: 'temel-tekrar',
    title: '1. Aşama · A1.1 – A1.2 Temel Kurulum',
    range: 'Gün 1–25',
    summary: 'Artikeller, cümle düzeni, modal ve ayrılabilen fiiller, Akkusativ/Dativ ve Perfekt ile sağlam temel kur.',
    days: [
      { day: 1, title: 'Selamlaşma ve Temel Kalıplar', task: 'İlk kalıpları sesli tekrar et ve 10 yeni kelime ekle.', lessonSlug: 'merhaba' },
      { day: 3, title: 'Artikeller ve Son Ek Kuralları', task: 'der/die/das son ek tablosunu ezberden yaz ve mini testi çöz.', lessonSlug: 'isimler-ve-artikeller' },
      { day: 6, title: 'Zamirler, Fiil Çekimi ve Pozisyon 2', task: 'sein/haben çekimlerini pekiştir, 5 zaman zarflı ters cümle kur.', lessonSlug: 'cumle-duzeni-ve-sorular' },
      { day: 10, title: 'Olumsuzluk (nicht/kein) ve Akkusativ', task: 'Eril isimlerle 10 özgün Akkusativ ve kein cümlesi kur.', lessonSlug: 'akkusativ' },
      { day: 15, title: 'Modal Fiiller ve Ayrılabilen Fiiller', task: 'Günlük rutinini aufstehen/einkaufen ve modal fiillerle anlat.', lessonSlug: 'modal-fiiller' },
      { day: 20, title: 'Dativ (-e Hâli) ve İyelik', task: 'helfen, danken ve gehören ile kendi hayatından cümleler yaz.', lessonSlug: 'dativ' },
      { day: 25, title: 'Perfekt: haben & sein Ayrımı', task: 'Dün yaptığın 8 eylemi Perfekt ile sesli anlat.', lessonSlug: 'perfekt' },
    ],
  },
  {
    id: 'a2-b1',
    title: '2. Aşama · A2.1 – B1.1 Akıcılık Köprüsü',
    range: 'Gün 26–65',
    summary: 'Çift yönlü edatlar, yan cümleler, sıfat çekimi, Konjunktiv II, Genitiv ve edilgen çatı ile uzun cümleler kur.',
    days: [
      { day: 28, title: 'Edatlar (Wohin? vs. Wo?) ve Präteritum', task: 'Odanı tarif eden 6 konum ve 4 yönelme cümlesi yaz.', lessonSlug: 'edatlar-akk-dat' },
      { day: 34, title: 'Yan Cümleler (weil, dass, ob, wenn)', task: 'Her bağlaçla 3 bileşik cümle kur ve fiilin yerini kontrol et.', lessonSlug: 'weil-dass-ob' },
      { day: 42, title: 'Sıfat Çekimi ve Karşılaştırma', task: 'Sinyal kuralıyla 8 sıfat öbeği ve Komparativ karşılaştırması yaz.', lessonSlug: 'sifat-cekimi' },
      { day: 48, title: 'Konjunktiv II ve Zaman Bağlaçları', task: 'hätte, wäre ve als/wenn farkıyla 6 senaryo yaz.', lessonSlug: 'konjunktiv-ii' },
      { day: 55, title: 'Genitiv ve Edilgen Çatı (Passiv)', task: 'Günlük haber başlıklarını aktiften pasife çevir.', lessonSlug: 'passiv' },
      { day: 65, title: 'İlgi Cümleleri (Relativsätze) ve B1 Provası', task: 'denen/dessen/deren ile 6 cümle kur; süre tutarak B1 okuma çöz.', lessonSlug: 'ilgi-cumleleri' },
    ],
  },
  {
    id: 'b1-b2',
    title: '3. Aşama · B1.2 – B2.2 Derinleşme',
    range: 'Gün 66–100',
    summary: 'zu + Infinitiv, modal partiküller, Konjunktiv I, çift bağlaçlar, isim üslubu ve sıfatlaşmış ortaçlarla B2 metinlerini çöz.',
    days: [
      { day: 70, title: 'zu + Infinitiv ve Modal Partiküller', task: 'um…zu / ohne…zu ile 6 cümle kur; doch/mal/ja tonlarını dene.', lessonSlug: 'partikuller' },
      { day: 80, title: 'Konjunktiv I ve Çift Bağlaçlar', task: 'Almanca bir haberi Konjunktiv I ile özetle; je…desto cümlesi ekle.', lessonSlug: 'konjunktiv-i' },
      { day: 90, title: 'İsim Üslubu (Nominalstil)', task: '5 yan cümleyi resmî isim öbeğine dönüştür.', lessonSlug: 'isim-uslubu' },
      { day: 100, title: 'Sıfatlaşmış Ortaçlar (Partizip I & II)', task: 'Gazete paragrafındaki uzun sıfat öbeklerini ilgi cümlesine aç.', lessonSlug: 'partizipialattribute' },
    ],
  },
  {
    id: 'sinav-hazirlik',
    title: '4. Aşama · B2 Sınav Provası',
    range: 'Gün 101–120',
    summary: 'Zamanlı okuma, tartışma kalıpları, yapılandırılmış sunum ve tam deneme sınavlarıyla sınava hazırlan.',
    days: [
      { day: 105, title: '1. Tam B2 Deneme Sınavı', task: 'Okuma + yazma + dinleme bölümlerini gerçek sınav süresinde tamamla.' },
      { day: 112, title: 'Zayıf Konu Kapatma Günü', task: 'Denemede hata yapılan gramer konularının özetlerini ve testlerini tekrar et.' },
      { day: 120, title: 'Son Tekrar ve Dinlenme Günü', task: 'Kısa bir kelime turu yap ve sınava zihnin dinlenmiş şekilde gir.' },
    ],
  },
];
