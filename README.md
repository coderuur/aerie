# FlashEagle — Kartal ile Zirveye

**FlashEagle**, Almanca ve İngilizce kelime öğrenimi ile Türkçe anlatımlı gramer rehberini birleştiren, sıfır ağır istemci framework'lü **Astro 5 + Vanilla ESM** statik web uygulamasıdır.

## Öne Çıkan Özellikler
- **Kaydırma Güdümlü Alpin Gökyüzü ve Zirve Sahnesi:** Sayfa kaydırıldıkça güneşin sinüs yayında hareketi, gün batımı → gece geçişi, parlayan yıldızlar, yükselen ay ve 3 seviyeli yüzen dağ zirvesi dönüşümü (`1-day` → `2-day` → `3-day` → `3-sunset` → `3-night`).
- **Tepkisel Kartal Maskotu & İnteraktif Kelime Kartı:** iPhone çerçevesi içinde canlı kart çevirme, **Web Speech API sesli telaffuz** (`de-DE` / `en-US`), 3 seviyeli aralıklı tekrar değerlendirmesi ve her seçime özel 4 pozlu kartal maskotu + konuşma balonu.
- **Ücretsiz Almanca Gramer Rehberi (`/almanca`):** Türkçe locale-duyarlı anlık arama, yapışkan seviye çubuğu, okuma ilerleme rozetleri, interaktif `.mk` dilbilgisi ipucu balonları ve ders sonu hızlı pekiştirme testleri.
- **Kartalın 120 Günlük Zirve Rotası (`/almanca/120-gun`):** Hesap gerektirmeden yerel tarayıcı depolaması (`fe:120`) ile gün gün ilerleme takibi.
- **Sıfır FOUC Tema & Erişilebilirlik:** Açık/Koyu/Sistem tema anahtarı (`fe:theme`), `S/M/L` yazı ölçeği (`fe:size`), çerezsiz gizlilik tercih paneli (`fe:consent`) ve kendi sunucusundan servis edilen `Baloo 2` + `DM Sans` yazı tipleri.

## Yerel Geliştirme

```bash
npm install
npm run dev
npm run build
```
