# Aerie — Yüksekten Gör, Kalıcı Öğren

**Aerie**, Almanca, İngilizce, **Arapça** ve **Korece** dilleri için Türkçe mantığıyla hazırlanmış etkileşimli dil öğrenme platformudur. Sıfır ağır istemci framework'lü **Astro 7 + Vanilla ESM** mimarisi ve katı SHA-256 Content-Security-Policy ile çalışır.

## Öne Çıkan Farklar
- **4 Dilli Canlı Kelime Stüdyosu (`/`):** Almanca, Arapça (RTL), Korece (Hangul) ve İngilizce arasında filtreleme, Web Speech API sesli telaffuz (`de-DE`, `ar-SA`, `ko-KR`, `en-US`) ve 4 pozlu tepkisel Altın Kartal maskotu.
- **İrtifa (Metre) İlerleme Sistemi:** `1.200 m Ana Kamp (A1)` → `2.400 m Sırt Hattı (A2)` → `3.600 m Bulut Üstü (B1)` → `4.800 m Zirve (B2)`.
- **Arapça RTL + Canlı Hareke Anahtarı (`/arapca`):** Sağdan sola (RTL) harf birleşme tablosu, tek tıkla Harekeli ↔ Harekesiz geçişi ve Türkçedeki ortak Arapça kökler.
- **Korece İnteraktif Hangul Blok Çözücü (`/korece`):** Hece bloklarını ilk ünsüz + ünlü + alt ünsüz (Batchim) parçalarına ayıran sesli çözücü, Türkçeyle ortak SOV cümle yapısı ve saygı düzeyleri (`반말` / `존댓말`).
- **Almanca Gramer & 120 Günlük Zirve Rotası (`/almanca`, `/almanca/120-gun`):** E-posta duvarı olmadan interaktif dilbilgisi ipuçları, ders içi mini testler ve yerel depolamalı (`aerie:*`) ilerleme takibi.
- **Sıfır Takip, Katı Güvenlik:** Astro 7 yerel SHA-256 CSP (`connect-src 'none'`, `script-src 'self' 'sha256-...'`), sıfır `innerHTML`/`set:html`, sıfır dış analitik veya çerez.

## Yerel Geliştirme

```bash
npm install
npm run dev
npm run build
```
