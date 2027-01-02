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
- [x] P0-1 Statik `privacy/index.html`: uygulamanın gerçek veri kullanımını anlatan TR + EN gizlilik politikası (S1, S2). Hesap silme yolu ve iletişim adresi dahil. (11 Ara)
- [x] P0-2 Ana sayfadaki "2-8 oyuncu" düzeltmesi (S3); destek bölümü/`support/index.html` (S6) (11 Ara)
- [x] P0-3 Yayın yolunu netleştir: statik HTML'i tek kaynak yap, kullanılmayan Next kaynağını `legacy/`'ye taşı veya Next `output: export` + Pages Actions ile derle (karar gerektirmez; daha az parçalı olan seçilir) (S4). Seçilen: statik HTML tek kaynak, Next kaynağı `legacy/`'de; CI `tools/check-site.mjs` ile sayfaları ve dahili bağlantıları denetler (11 Ara)

## P1
- [x] P1-1 SEO paketi (S5, 14 Ara): ana sayfa başlık/açıklama ("101 Okey puan tablosu, yazboz"), içerik yeni tabelaya göre ("kart oyunu" yanlışı düzeltildi) + "Nasıl çalışır?", `og:` etiketleri ve 1200x630 `assets/og.png` (ana sayfa ve `/indir/`: WhatsApp önizlemesi), `favicon.svg` + `apple-touch-icon.png`, iOS Safari akıllı uygulama bandı, `sitemap.xml`, `robots.txt`, MobileApplication JSON-LD (puan/yorum uydurulmadı). `tools/check-site.mjs` artık açıklama, canonical, favicon, kendi alan adındaki mutlak URL'ler, JSON-LD geçerliliği, sitemap ve robots'u denetliyor. Search Console kaydı Uğur'da (uygulama ROADMAP'i Karar bekleyen #8).
- [x] P1-2 "101 Okey puan hesaplama" rehber sayfası (16 Ara): `/101-okey-puan-hesaplama/`, özgün metin. Biten/açan/açamayan oyuncunun puanı, cezalar, eşli toplam, 4 kişilik örnek tabela (uydurma isimler), berabere parti, parti ve maç kazananı; kuralların masadan masaya değiştiği açıkça yazıyor. Article JSON-LD, sitemap, ana sayfadan ve alt bilgiden bağlantı; indirme düğmesi `/indir/?k=rehber` (App Analytics'te ayrı kampanya). Site denetimi 5 sayfa.
- [ ] P1-3 Android yayınlanırsa Google Play rozeti (`indir/index.html`'de `PLAY` değişkenini doldurmak yeterli)
- [x] P1-4 `indir/` sayfası (14 Ara, uygulama ROADMAP'i öneri 7): uygulamadaki "Sonucu Paylaş" metninin hedefi. iPhone'u App Store'a yönlendirir (`ct=paylasim` kampanyası; `?k=<kampanya>` ile değiştirilebilir), Android için Play çıkınca aynı sayfa. App Analytics'te kampanyanın görünmesi için Uğur'un sağlayıcı kodu (`pt`, App Store Connect → App Analytics → Campaign Generator; gizli değil) sayfadaki `PT` değişkenine yazılmalı.
- [x] P1-6 `grup/` davet sayfası (19 Ara, uygulama ROADMAP'i P2-1c / öneri 13): `101tabela.app/grup/?kod=ABC234` kodu büyük gösterir (uygulamadaki alfabeyle doğrulanır: 0/O/1/I yok), "Kodu kopyala", 3 adımlık katılma tarifi, App Store düğmesi `ct=grup` kampanyasıyla; kodu görmeden yönlendirme yok. Kodsuz açılırsa arkadaşından kodu istemesini söyler. Sitemap ve site denetimi (6 sayfa). 390 px'te yatay kaydırma yok.
- [x] P1-7 Yasal uyum (21 Ara, uygulama ROADMAP'i P0-YU-b2 + P0-YU-c): yeni `/terms/` Kullanım Şartları (TR + EN; uygunsuz ad/grup adına sıfır tolerans, şikâyet/engelle, 24 saatte inceleme, tekrarlayan hesap kapatılır, para/bahis amaçlı kullanım yasak, Apple Standard EULA atfı, Türk hukuku). `/privacy/` tam KVKK aydınlatma metnine çevrildi: veri sorumlusu, toplama yöntemi, amaç + hukuki sebep (m.5) eşleşmesi, alıcılar ve yurt dışına aktarım (m.9), m.11 haklarının tam listesi, başvuru (m.13, 30 gün) ve Kurul'a şikâyet (m.14); EN bölüm aynı yapıda. Sitemap, alt bilgiler, site denetimi 7 sayfa; 390 px'te yatay kaydırma yok.
- [x] P1-8 `masa/` online masa davet sayfası (23 Ara, uygulama ROADMAP'i P2-2a): `101tabela.app/masa/?kod=AB3K` 4 haneli kodu gösterir (uygulamanın alfabesiyle doğrulanır), "Uygulamada aç" (`tabela101://masa/<kod>`), "Kodu kopyala", App Store `ct=masa`. Uygulamanın bekleme odası QR'ı ve davet metni bu sayfaya gidiyor (eski QR açılmıyordu). Sitemap ve site denetimi 8 sayfa; 390 px'te yatay kaydırma yok.
- [x] P1-5 Gizlilik politikası: AppMetrica (Yandex), çökme kayıtları, reklam geliri, profil sayfasındaki istatistik kapatma anahtarı (14 Ara)

## Değişiklik günlüğü
- 2027-01-02: `/privacy/` (TR + EN): grup maç kaydı (adlar, bağlı hesaplar, parti skoru; yalnız grup üyeleri görür, grupla birlikte silinir). Uygulamanın 1.2.9'dan sonraki sürümünden önce birleşmeli.
- 2027-01-01: `/privacy/` (TR + EN): maç kaydına, maçtan sonraki 24 saat içinde kendini ekleyen hesap ve sonuç ekranından açılan QR eklendi. Uygulamanın 1.2.9 sürümünden önce birleşmeli.
- 2026-12-23: P1-8 `/masa/?kod=` online masa davet sayfası; uygulamanın bir sonraki sürümündeki bekleme odası QR'ı buraya gidiyor, sürümden önce birleşmeli.
- 2026-12-21: P1-7 `/terms/` Kullanım Şartları ve `/privacy/` tam KVKK aydınlatma metni (TR + EN). Uygulama 1.3 sonrası sürümde kayıt ekranı ve Ayarlar bu sayfaya bağlanıyor; site uygulamadan önce canlıya çıkmalı.
- 2026-12-19: P1-6 `/grup/?kod=` davet sayfası; uygulamanın grup paylaşım metni bu bağlantıya geçiyor (okey_tabela 1.3). Bu PR 1.3 gönderilmeden birleşmeli.
- 2026-12-16: P1-2 puan hesaplama rehberi sayfası eklendi (PR #3'e). 390 px genişlikte yatay kaydırma yok.
- 2026-12-10: Analiz turu. ROADMAP.md ve CLAUDE.md eklendi. Kod değişikliği yok.
- 2026-12-11: `privacy/index.html` (TR + EN, uygulamanın gerçek veri kullanımı: yerel tabela, Firebase Auth/Firestore, AdMob, Firebase Analytics, Meta App Events, ATT, hesap silme, KVKK/GDPR hakları), `support/index.html` (SSS + iletişim, App Store "Support URL" için), ortak `assets/site.css`. Ana sayfada "2-8 oyuncu" → "Eşli veya tekli, 3-4 oyuncu", destek bağlantısı, canonical. Kullanılmayan Next.js kaynağı `legacy/`'ye taşındı. CI: statik sayfa ve bağlantı kontrolü. Not: gizlilik metni, uygulamada e-postanın Firestore'dan çıkarılmasını varsayar (uygulama reposu P0-10); merge sırası TEST.md'de.
- 2026-12-14: Gizlilik politikasına AppMetrica (Yandex) eklendi (uygulamada 13 Ara'da devreye girdi): toplanan olaylar, çökme kayıtları, reklam geliri, gönderilmeyenler (puan, isim, e-posta, masa kodu), kapatma anahtarı. Yeni `indir/` sayfası: paylaşılan sonuçlardan gelenleri kampanya etiketiyle mağazaya yönlendirir. Site denetimi 4 sayfayı kontrol ediyor.
- 2026-12-14 (3. tur): SEO paketi (P1-1). Ana sayfa metni yeni tabela sürümüne göre güncellendi; sayfa yeni iOS sürümüyle aynı anda canlıya çıkmalı (PR #3 birleştirme sırası uygulama TEST.md'de).
