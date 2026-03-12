# Niğde Zanaatkarlar Rehberi - Walkthrough

## Summary

**79 dosya** oluşturuldu. Proje tamamen yapılandırılmış ve development'a hazır durumda.

## Proje Yapısı

```
nigde-zanaatkar/
├── docker-compose.yml          # 4 servis: DB, Backend, Frontend, Nginx
├── .env.example                # Tüm ortam değişkenleri
├── .gitignore
├── README.md
├── nginx/nginx.conf            # Reverse proxy
├── backend/                    # 33 dosya
│   ├── Dockerfile
│   ├── package.json
│   └── src/
│       ├── index.js            # Express entry point
│       ├── config/             # db.js, multer.js
│       ├── middleware/         # auth.js, upload.js, errorHandler.js
│       ├── models/             # 7 model (user, setting, category, craftsman, content, media, page)
│       ├── controllers/        # 7 controller
│       ├── routes/             # 7 route dosyası
│       └── db/                 # migrate.js, seed.js, migrations/001_initial.sql
├── frontend/                   # 38 dosya
│   ├── Dockerfile
│   ├── package.json
│   ├── vite.config.js
│   ├── index.html
│   └── src/
│       ├── App.jsx             # 13 route (5 public + 8 admin)
│       ├── index.css           # Dynamic CSS custom properties
│       ├── api/axios.js        # Axios instance + interceptors
│       ├── context/            # ThemeContext, AuthContext
│       ├── hooks/              # useSettings, useCraftsmen
│       ├── components/         # Layout (3), Common (5), Editor (1)
│       ├── pages/public/       # Home, About, Categories, CraftsmenList, CraftsmanDetail
│       ├── pages/admin/        # Login, Dashboard, Settings, Categories, Craftsmen, Content, Media, Pages
│       ├── routes/             # AdminRoutes (protected), PublicRoutes
│       └── utils/              # slugify, formatters
└── docs/                       # 5 döküman
    ├── ARCHITECTURE.md
    ├── TODO.md
    ├── AI_GUIDE.md
    ├── API.md
    └── DEPLOYMENT.md
```

## Temel Özellikler

| Özellik | Durum | Detay |
|---------|-------|-------|
| Dinamik Tema | ✅ | CSS custom properties + ThemeContext, admin panelden değiştirilebilir |
| TipTap Editor | ✅ | Bold, italic, headings, lists, resim upload, YouTube embed |
| Admin Panel | ✅ | Dashboard, CRUD (kategori/zanaatkar/içerik/medya/sayfa), ayarlar |
| Medya Yönetimi | ✅ | Çoklu dosya upload, galeri, video player (ReactPlayer) |
| JWT Auth | ✅ | Login, role-based (admin/editor), protected routes |
| İletişim Bilgileri | ✅ | Telefon, WhatsApp deep link, adres, web sitesi, sosyal medya |
| Docker | ✅ | 4 servis, volume'lar, health check |
| SEO | ✅ | Dynamic meta tags, Open Graph |

## Sonraki Adımlar

```bash
# 1. Bağımlılıkları kur
cd backend && npm install
cd ../frontend && npm install

# 2. Docker ile veritabanını başlat
docker-compose up db -d

# 3. Migration ve seed çalıştır
cd backend && npm run migrate && npm run seed

# 4. Backend ve frontend'i başlat
cd backend && npm run dev
cd ../frontend && npm run dev

# Admin: http://localhost:5173/admin/login (admin / admin123)
```
