# Niğde Zanaatkarlar Rehberi - Yapılacaklar

## Phase 1: Temel Altyapı ✅
- [x] Proje yapısını oluştur (frontend, backend, docs, nginx)
- [x] Docker Compose konfigürasyonu
- [x] PostgreSQL şema tasarımı (7 tablo)
- [x] Backend iskelet (Express, routes, controllers, models, middleware)
- [x] Frontend iskelet (React + Vite, routing, context, components)
- [x] TipTap editör entegrasyonu
- [x] Dinamik tema sistemi (CSS custom properties + ThemeContext)
- [x] JWT authentication sistemi

## Phase 2: Geliştirme
- [ ] `npm install` ile bağımlılıkları kur (frontend + backend)
- [ ] Docker ile veritabanını ayağa kaldır
- [ ] Migration ve seed çalıştır
- [ ] CORS ve proxy ayarlarını test et
- [ ] Tüm CRUD endpoint'lerini test et (Postman/curl)
- [ ] Frontend sayfalarının API bağlantılarını doğrula
- [ ] Admin panelini test et (login, CRUD, editör)

## Phase 3: İçerik ve Görsel
- [ ] Ana sayfa tasarımını güzelleştir (hero section, animasyonlar)
- [ ] Responsive tasarım finallensin
- [ ] Admin paneli UI iyileştirmeleri
- [ ] Fotoğraf optimizasyonu (sharp ile resize)
- [ ] Video player ve galeri testleri
- [ ] Hata sayfaları (404, 500)

## Phase 4: Production & Deploy
- [ ] Production Dockerfileları hazırla (multi-stage build)
- [ ] Nginx SSL konfigürasyonu (Cloudflare)
- [ ] nzr.lyeusv.com DNS ayarları
- [ ] .env.production ayarla
- [ ] `docker-compose -f docker-compose.prod.yml up -d`
- [ ] Güvenlik kontrolleri (rate limiting, input validation, XSS)
- [ ] Yedekleme stratejisi (PostgreSQL dump)


### #1e293b, #6d342d, #d4a373 