# Aerie — 4 Dilde Açık Dil Stüdyosu

**Aerie**, Almanca, İngilizce, Arapça ve Korece dilleri için CEFR uyumlu, Türkçe mantığıyla hazırlanmış açık dil öğrenme platformudur. Astro 7 + Vanilla ESM mimarisi ve yerel SHA-256 Content-Security-Policy ile çalışır.

## Özellikler
- **Canlı 4 Dilli Cümle Karşılaştırıcı (`/`):** Aynı Türkçe cümlenin Almanca, İngilizce, Arapça (RTL) ve Korece karşılıklarını yan yana gramer notu ve sesli telaffuzla gösterir.
- **Sesli Kelime Stüdyosu (`/`):** 4 dilde filtreleme, klavye kısayolları (`Space`, `1-2-3`, `S`), oturum istatistikleri ve her karta özel dilbilgisi ipucu.
- **İngilizce Modülü (`/ingilizce`):** Temel zamanlar, Present Perfect mantığı, `in/on/at` edat piramidi ve phrasal verb’ler + sesli örnekler + quiz.
- **Arapça Modülü (`/arapca`):** Tam RTL destekli harf birleşme tablosu, Harekeli ↔ Harekesiz geçiş anahtarı ve 3’lü kök sistemi.
- **Korece Modülü (`/korece`):** İnteraktif Hangul Blok Çözücü, Türkçeyle paralel SOV cümle yapısı ve saygı tonları (`반말` / `존댓말`).
- **Almanca Modülü (`/almanca`, `/almanca/120-gun`):** A1–B2 konu anlatımları, dilbilgisi işaret balonları, anlık testler ve 120 günlük yerel takip planı.
- **Temiz PDF / Yazdırma (`@media print`):** Tüm derslerde tek tıkla reklamsız/menüsüz baskı ve PDF çıktısı.

## Yerel Geliştirme

```bash
npm install
npm run dev
npm run build
```
