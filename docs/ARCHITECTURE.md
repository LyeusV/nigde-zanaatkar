# Niğde Zanaatkarlar Rehberi - Mimari

## Genel Bakış

```
[Kullanıcı] → [Nginx :80] → [React Frontend :5173] → [Express API :5000] → [PostgreSQL :5432]
```

## Katmanlı Mimari

### 1. Veritabanı Katmanı (PostgreSQL)
- 7 tablo: `users`, `site_settings`, `categories`, `craftsmen`, `craftsman_contents`, `media`, `pages`
- JSONB alanlar: dinamik içerik (TipTap JSON), sosyal medya
- Migration tabanlı schema yönetimi (`backend/src/db/migrations/`)

### 2. Backend API (Node.js + Express)
```
src/
├── config/       → DB bağlantısı, Multer yapılandırması
├── middleware/    → JWT auth, dosya upload, hata yakalama
├── models/       → Raw SQL sorguları (pg kütüphanesi)
├── controllers/  → İş mantığı
├── routes/       → HTTP endpoint tanımları
└── db/           → Migrationlar ve seed verisi
```

**Veri akışı**: `Route → Controller → Model → PostgreSQL`

### 3. Frontend (React + Vite)
```
src/
├── api/          → Axios instance
├── context/      → ThemeContext (dinamik renkler), AuthContext (JWT)
├── hooks/        → useSettings, useCraftsmen
├── components/   → Layout, Common, Editor
├── pages/        → Public (5 sayfa), Admin (8 sayfa)
├── routes/       → AdminRoutes (protected)
└── utils/        → slugify, formatters
```

### 4. Nginx (Reverse Proxy)
- `/` → Frontend
- `/api` → Backend
- `/uploads` → Statik medya dosyaları

## Dinamik Sistem

**Tüm ayarlar DB'den gelir:**
- Renkler → CSS custom properties (`--primary-color`, vb.)
- Site adı, logo → `ThemeContext` ile tüm bileşenlere dağıtılır
- İçerikler → TipTap JSON olarak `JSONB` alanlarında saklanır

## Docker Servisleri

| Servis | Image | Port | Volume |
|--------|-------|------|--------|
| db | postgres:16-alpine | 5432 | pgdata |
| backend | node:20-alpine | 5000 | uploads |
| frontend | node:20-alpine | 5173 | - |
| nginx | nginx:alpine | 80 | uploads (read-only) |
