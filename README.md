# Aerie — 4 Dilde Açık Dil Stüdyosu

**Aerie**, Almanca, İngilizce, Arapça ve Korece dilleri için CEFR uyumlu, Türkçe mantığıyla hazırlanmış **66 tam derslik** açık dil öğrenme platformudur. Astro 7 + Vanilla ESM mimarisi ve yerel SHA-256 Content-Security-Policy ile çalışır.

## Müfredat ve Özellikler
- **Canlı 4 Dilli Cümle Karşılaştırıcı (`/`):** Aynı Türkçe cümlenin Almanca, İngilizce, Arapça (RTL) ve Korece karşılıklarını yan yana gramer notu ve sesli telaffuzla gösterir.
- **Sesli Kelime Stüdyosu (`/`):** 4 dilde filtreleme, klavye kısayolları (`Space`, `1-2-3`, `S`), oturum istatistikleri ve her karta özel dilbilgisi ipucu.
- **Almanca Modülü (`/almanca`, `/almanca/120-gun`) — 28 Tam Ders (A1.1 → B2.2):** Artikeller, fiil çekimi, Pozisyon 2, nicht/kein, Akkusativ/Dativ/Genitiv, modal ve ayrılabilen fiiller, Perfekt, Präteritum, Wechselpräpositionen, yan cümleler, sıfat çekimi, Komparativ, Konjunktiv I–II, Passiv, Relativsätze, zu+Infinitiv, modal partiküller, çift bağlaçlar, Nominalstil, Partizipialattribute, sesli örnekler (`de-DE`) ve 120 Günlük Çalışma Planı.
- **İngilizce Modülü (`/ingilizce`) — 14 Tam Ders (A1.1 → B2.1):** `to be`, zamanlar haritası, artikeller (`a/an/the`), Countable/Uncountable, gelecek zamanlar, modal fiiller, Present Perfect, karşılaştırma, `in/on/at` & phrasal verbs, Past Continuous / `used to`, Conditionals (0–3), Passive Voice, Gerund/Infinitive, Relative Clauses & Reported Speech (`en-US` sesli).
- **Arapça Modülü (`/arapca`) — 12 Tam Ders (A1.1 → B1.1):** RTL harf birleşme, harekeler & canlı Hareke Anahtarı, Şemsî/Kamerî, isim cümlesi, 3’lü kök sistemi, eril/dişil/ikil/çoğul, iyelik ekleri, mâzî/muzâri/gelecek fiiller, soru/olumsuzluk, izâfet ve harf-i cerler / i‘râb (`ar-SA` sesli).
- **Korece Modülü (`/korece`) — 12 Tam Ders (A1.1 → B1.1):** İnteraktif Hangul Blok Çözücü, Batchim ses değişimleri, SOV cümle yapısı, `이다`/`있다`, saygı tonları, şimdiki/geçmiş/gelecek zamanlar, `에/에서`, iki sayı sistemi, `안/못`, bağlaçlar ve düzensiz fiiller (`ko-KR` sesli).
- **Anlık Arama & Temiz PDF (`@media print`):** Tüm 4 dilin ana sayfasında Türkçe locale-duyarlı anlık konu araması, seviye menüsü ve tüm derslerde temiz PDF/yazdırma çıktısı.

## Yerel Geliştirme

```bash
npm install
npm run dev
npm run build
```
