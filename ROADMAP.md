# ROADMAP — 101tabela.app (site)

Ana ROADMAP uygulama reposunda: `u-demiroz/okey_tabela` → `ROADMAP.md` (ürün tanımı, teslim paketi, öneriler, karar bekleyen sorular). Bu dosya sadece sitenin maddelerini tutar.

## Mevcut durum (analiz, 10 Ara 2026)
- Yayın: GitHub Pages (`CNAME` = 101tabela.app, `.nojekyll`). Yayınlanan dosya kökteki statik `index.html`; Next.js kaynağı (`app/`) derlenmiyor ve yayınlanmıyor.
- `app-ads.txt` kökte (AdMob doğrulaması, yayıncı `pub-7981275600812373`).
- Sorunlar:
  - S1 `/privacy` bağlantısı: statik yayında `privacy.html` veya `privacy/index.html` yok → büyük ihtimalle 404 (canlı kontrol bu turda yapılamadı). App Store gizlilik URL'si bu sayfaysa mağaza riski.
  - S2 Gizlilik metni yanlış: "kişisel veri toplanmaz, tamamen çevrimdışı, veriler cihazda" diyor; uygulama Firebase Auth (e-posta), Firestore (profil, oyun geçmişi), Firebase Analytics, Facebook App Events, AdMob ve ATT kullanıyor.
  - S3 Ana sayfa "2-8 oyuncu" diyor; uygulama en fazla 4 oyuncu (p1-p4) destekliyor.
  - S4 İki Next yapılandırması (`next.config.mjs` + `next.config.ts`); Next 14.2 `.ts` yapılandırmayı desteklemiyor. Next kaynağı kullanılmıyorsa sadeleştirilmeli.
  - S5 SEO: tek sayfa, `og:` etiketleri, favicon, sitemap, yapılandırılmış veri yok. "101 okey puan hesaplama", "101 tabela", "okey puan tablosu" aramaları için içerik yok.
  - S6 Destek/iletişim sayfası yok (App Store "Support URL" için gerekli).

## Ayağa kaldırma (P0)
- [x] Analiz (10 Ara)
- [ ] P0-1 Statik `privacy/index.html`: uygulamanın gerçek veri kullanımını anlatan TR + EN gizlilik politikası (S1, S2). Hesap silme yolu ve iletişim adresi dahil.
- [ ] P0-2 Ana sayfadaki "2-8 oyuncu" düzeltmesi (S3); destek bölümü/`support/index.html` (S6)
- [ ] P0-3 Yayın yolunu netleştir: statik HTML'i tek kaynak yap, kullanılmayan Next kaynağını `legacy/`'ye taşı veya Next `output: export` + Pages Actions ile derle (karar gerektirmez; daha az parçalı olan seçilir) (S4)

## P1
- [ ] P1-1 SEO paketi: başlık/açıklama, `og:` görseli, favicon, `sitemap.xml`, `robots.txt`, SoftwareApplication JSON-LD (S5)
- [ ] P1-2 "101 Okey kuralları ve puan hesaplama" rehber sayfası (özgün metin) — arama trafiğini uygulamaya yönlendirmek için
- [ ] P1-3 Android yayınlanırsa Google Play rozeti

## Değişiklik günlüğü
- 2026-12-10: Analiz turu. ROADMAP.md ve CLAUDE.md eklendi. Kod değişikliği yok.
