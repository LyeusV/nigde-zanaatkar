# Niğde Zanaatkarlar Rehberi - Implementation Plan

Niğde özelindeki zanaatkarları tanıtan, öğrencilerin içerik ekleyip düzenleyebildiği, tamamen dinamik bir web platformu. React + Node.js + PostgreSQL + Docker mimarisi ile inşa edilecek.

## User Review Required

> [!IMPORTANT]
> **Tamamen Dinamik Yapı**: Site adı, logo, renkler, footer bilgileri vb. tüm ayarlar veritabanında `site_settings` tablosunda tutulacak ve admin panelinden değiştirilebilecek. Kod içinde hiçbir statik metin veya renk olmayacak.

> [!IMPORTANT]
> **Rich Text Editor**: Zanaatkar detay sayfaları için **TipTap** editörü kullanılacak (ProseMirror tabanlı, React-uyumlu, resim/video embed destekli). Alternatif olarak **Quill.js** veya **TinyMCE** tercih ederseniz belirtin.

> [!WARNING]
> **Medya Yükleme**: Video dosyaları büyük olabilir. Varsayılan upload limiti **50MB** olacak. Daha büyük dosyalar gerekiyorsa belirtin. Medya dosyaları Docker volume'unda saklanacak.

---

## Proposed Changes

### 1. Root Project Structure

Proje kök dizini Docker, ortam değişkenleri ve genel yapılandırma dosyalarını içerecek.

```
nigde-zanaatkar/
├── docker-compose.yml          # Tüm servisleri orkestre eder
├── .env.example                # Ortam değişkenleri şablonu
├── .gitignore
├── README.md
├── frontend/                   # React (Vite) uygulaması
├── backend/                    # Node.js (Express) API
├── nginx/                      # Nginx reverse proxy config
└── docs/                       # Proje dökümanları
```

---

#### [NEW] [docker-compose.yml](file:///c:/Users/MSI/VSCode/nigde-zanaatkar/docker-compose.yml)

4 servis tanımlanacak:
- **db**: PostgreSQL 16 Alpine
- **backend**: Node.js Express API (port 5000)
- **frontend**: React Vite dev server (port 5173) / production'da nginx serve
- **nginx**: Reverse proxy (port 80/443)

Volumes: `pgdata` (veritabanı), `uploads` (medya dosyaları)

#### [NEW] [.env.example](file:///c:/Users/MSI/VSCode/nigde-zanaatkar/.env.example)

Tüm ortam değişkenleri şablonu (DB credentials, JWT secret, upload limits, API URL, vb.)

#### [NEW] [.gitignore](file:///c:/Users/MSI/VSCode/nigde-zanaatkar/.gitignore)

Node modules, uploads, .env, build çıktıları vb.

---

### 2. Nginx Configuration

#### [NEW] [nginx/nginx.conf](file:///c:/Users/MSI/VSCode/nigde-zanaatkar/nginx/nginx.conf)

- Frontend'i `/` path'inde serve eder
- Backend API'yi `/api` path'inde proxy eder
- Uploads klasörünü `/uploads` path'inde statik olarak serve eder
- SSL/gzip sıkıştırma yapılandırması
- `nzr.lyeusv.com` server name

#### [NEW] [nginx/Dockerfile](file:///c:/Users/MSI/VSCode/nigde-zanaatkar/nginx/Dockerfile)

---

### 3. Backend (Node.js + Express)

```
backend/
├── Dockerfile
├── package.json
├── .env.example
├── src/
│   ├── index.js                    # Express app giriş noktası
│   ├── config/
│   │   ├── db.js                   # PostgreSQL bağlantı (pg pool)
│   │   └── multer.js               # Dosya yükleme yapılandırması
│   ├── middleware/
│   │   ├── auth.js                 # JWT authentication
│   │   ├── upload.js               # Multer middleware
│   │   └── errorHandler.js         # Global hata yakalayıcı
│   ├── routes/
│   │   ├── auth.routes.js          # Login/register
│   │   ├── settings.routes.js      # Site ayarları CRUD
│   │   ├── categories.routes.js    # Kategori CRUD
│   │   ├── craftsmen.routes.js     # Zanaatkar CRUD
│   │   ├── content.routes.js       # Zanaatkar detay içerikleri CRUD
│   │   ├── media.routes.js         # Medya yükleme/silme
│   │   └── pages.routes.js         # Statik sayfa içerikleri (Home, About)
│   ├── controllers/
│   │   ├── auth.controller.js
│   │   ├── settings.controller.js
│   │   ├── categories.controller.js
│   │   ├── craftsmen.controller.js
│   │   ├── content.controller.js
│   │   ├── media.controller.js
│   │   └── pages.controller.js
│   ├── models/                     # SQL sorguları (raw SQL with pg)
│   │   ├── user.model.js
│   │   ├── setting.model.js
│   │   ├── category.model.js
│   │   ├── craftsman.model.js
│   │   ├── content.model.js
│   │   ├── media.model.js
│   │   └── page.model.js
│   └── db/
│       ├── migrate.js              # Migration runner
│       ├── seed.js                 # Seed data
│       └── migrations/
│           └── 001_initial.sql     # İlk schema
```

#### Database Schema (PostgreSQL)

```sql
-- Kullanıcılar (admin/editor)
CREATE TABLE users (
    id SERIAL PRIMARY KEY,
    username VARCHAR(100) UNIQUE NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    role VARCHAR(20) DEFAULT 'editor',  -- 'admin' | 'editor'
    created_at TIMESTAMP DEFAULT NOW()
);

-- Site ayarları (dinamik key-value)
CREATE TABLE site_settings (
    id SERIAL PRIMARY KEY,
    key VARCHAR(100) UNIQUE NOT NULL,     -- 'site_name', 'primary_color', 'logo_url', vb.
    value TEXT NOT NULL,
    type VARCHAR(20) DEFAULT 'text',      -- 'text', 'color', 'image', 'json'
    group_name VARCHAR(50),               -- 'general', 'theme', 'contact', 'seo'
    updated_at TIMESTAMP DEFAULT NOW()
);

-- Kategoriler
CREATE TABLE categories (
    id SERIAL PRIMARY KEY,
    name VARCHAR(200) NOT NULL,
    slug VARCHAR(200) UNIQUE NOT NULL,
    description TEXT,
    icon VARCHAR(100),                    -- Emoji veya icon class
    image_url VARCHAR(500),
    sort_order INT DEFAULT 0,
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMP DEFAULT NOW()
);

-- Zanaatkarlar
CREATE TABLE craftsmen (
    id SERIAL PRIMARY KEY,
    category_id INT REFERENCES categories(id) ON DELETE SET NULL,
    name VARCHAR(200) NOT NULL,
    slug VARCHAR(200) UNIQUE NOT NULL,
    title VARCHAR(300),                   -- Kısa açıklama
    profile_image VARCHAR(500),
    phone VARCHAR(30),
    whatsapp VARCHAR(30),
    address TEXT,
    city VARCHAR(100),
    website VARCHAR(500),
    map_url VARCHAR(1000),               -- Google Maps embed URL
    social_media JSONB,                  -- { instagram, facebook, twitter, ... }
    is_active BOOLEAN DEFAULT true,
    sort_order INT DEFAULT 0,
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW()
);

-- Zanaatkar detay içerikleri (blog benzeri, TipTap JSON)
CREATE TABLE craftsman_contents (
    id SERIAL PRIMARY KEY,
    craftsman_id INT REFERENCES craftsmen(id) ON DELETE CASCADE,
    title VARCHAR(500),
    content JSONB NOT NULL,              -- TipTap editor JSON formatı
    content_html TEXT,                   -- Render edilmiş HTML (cache)
    author_id INT REFERENCES users(id),
    is_published BOOLEAN DEFAULT false,
    sort_order INT DEFAULT 0,
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW()
);

-- Medya dosyaları
CREATE TABLE media (
    id SERIAL PRIMARY KEY,
    filename VARCHAR(500) NOT NULL,
    original_name VARCHAR(500),
    mime_type VARCHAR(100),
    size INT,
    url VARCHAR(1000) NOT NULL,
    craftsman_id INT REFERENCES craftsmen(id) ON DELETE SET NULL,
    uploaded_by INT REFERENCES users(id),
    created_at TIMESTAMP DEFAULT NOW()
);

-- Statik sayfalar (Home, About vb.)
CREATE TABLE pages (
    id SERIAL PRIMARY KEY,
    slug VARCHAR(100) UNIQUE NOT NULL,   -- 'home', 'about'
    title VARCHAR(300),
    content JSONB,                       -- TipTap JSON
    content_html TEXT,
    meta_description VARCHAR(500),
    is_active BOOLEAN DEFAULT true,
    updated_at TIMESTAMP DEFAULT NOW()
);
```

#### Key Backend Dependencies

| Paket | Amaç |
|-------|-------|
| express | Web framework |
| pg | PostgreSQL client |
| bcryptjs | Şifre hashleme |
| jsonwebtoken | JWT auth |
| multer | Dosya yükleme |
| cors | CORS ayarları |
| dotenv | .env okuma |
| sharp | Resim optimizasyonu |
| slugify | URL-safe slug oluşturma |

---

### 4. Frontend (React + Vite)

```
frontend/
├── Dockerfile
├── package.json
├── vite.config.js
├── index.html
├── .env.example
├── public/
└── src/
    ├── main.jsx
    ├── App.jsx
    ├── index.css                        # Global stiller (CSS custom properties)
    ├── api/
    │   └── axios.js                     # Axios instance with base URL
    ├── context/
    │   ├── ThemeContext.jsx              # Dinamik tema (renkler, logo, site adı)
    │   └── AuthContext.jsx              # Admin auth state
    ├── hooks/
    │   ├── useSettings.js               # Site ayarlarını çek/cache'le
    │   └── useCraftsmen.js              # Zanaatkar verisi hook'u
    ├── components/
    │   ├── layout/
    │   │   ├── Navbar.jsx               # Dinamik logo, site adı, linkler
    │   │   ├── Footer.jsx               # Dinamik iletişim bilgileri
    │   │   └── Layout.jsx               # Ana layout wrapper
    │   ├── common/
    │   │   ├── LoadingSpinner.jsx
    │   │   ├── MediaPlayer.jsx          # Video/ses oynatıcı
    │   │   ├── ImageGallery.jsx
    │   │   ├── ContactInfo.jsx          # Telefon/WhatsApp/adres kartı
    │   │   └── SEOHead.jsx              # Dinamik meta tags
    │   └── editor/
    │       └── TipTapEditor.jsx         # Rich text editor bileşeni
    ├── pages/
    │   ├── public/
    │   │   ├── HomePage.jsx
    │   │   ├── AboutPage.jsx
    │   │   ├── CategoriesPage.jsx       # Tüm kategoriler
    │   │   ├── CraftsmenListPage.jsx    # Kategori altındaki zanaatkarlar
    │   │   └── CraftsmanDetailPage.jsx  # Zanaatkar detay sayfası
    │   └── admin/
    │       ├── LoginPage.jsx
    │       ├── DashboardPage.jsx
    │       ├── SettingsPage.jsx         # Site ayarları (renk, logo, ad)
    │       ├── CategoriesManagePage.jsx # Kategori CRUD
    │       ├── CraftsmenManagePage.jsx  # Zanaatkar CRUD
    │       ├── ContentEditPage.jsx      # TipTap ile içerik düzenleme
    │       ├── MediaManagePage.jsx      # Medya yönetimi
    │       └── PagesManagePage.jsx      # Home/About içerik düzenleme
    ├── routes/
    │   ├── PublicRoutes.jsx
    │   └── AdminRoutes.jsx              # Protected routes
    └── utils/
        ├── slugify.js
        └── formatters.js
```

#### Dinamik Tema Sistemi

```jsx
// ThemeContext: API'den gelen ayarları CSS custom properties olarak uygular
// --primary-color, --secondary-color, --accent-color, --bg-color, --text-color vb.
// Bu sayede tüm bileşenler var(--primary-color) kullanır, admin değiştirince anında güncellenir
```

#### Key Frontend Dependencies

| Paket | Amaç |
|-------|-------|
| react + react-dom | UI framework |
| react-router-dom | Routing |
| axios | API istekleri |
| @tiptap/react + extensions | Rich text editor |
| react-helmet-async | SEO meta tags |
| react-icons | İkon kütüphanesi |
| react-toastify | Bildirimler |
| react-player | Video oynatıcı |

---

### 5. Documentation (docs/)

```
docs/
├── ARCHITECTURE.md     # Proje mimarisi, katman açıklamaları, veri akışı
├── TODO.md             # Detaylı yapılacaklar listesi (sprint bazlı)
├── AI_GUIDE.md         # AI'ın kod yazarken takip edeceği kurallar
├── API.md              # Tüm API endpoint'leri dokümantasyonu
└── DEPLOYMENT.md       # Docker, nginx, cloudflare deployment rehberi
```

#### [NEW] [docs/ARCHITECTURE.md](file:///c:/Users/MSI/VSCode/nigde-zanaatkar/docs/ARCHITECTURE.md)
Katmanlı mimari, veri akışı diyagramları, bileşen ilişkileri

#### [NEW] [docs/TODO.md](file:///c:/Users/MSI/VSCode/nigde-zanaatkar/docs/TODO.md)
Sprint bazlı görev listesi (Phase 1: Temel yapı, Phase 2: CRUD, Phase 3: Editor, Phase 4: Polish)

#### [NEW] [docs/AI_GUIDE.md](file:///c:/Users/MSI/VSCode/nigde-zanaatkar/docs/AI_GUIDE.md)
AI coding conventions, dosya isimlendirme kuralları, dinamik yapı gereksinimleri

#### [NEW] [docs/API.md](file:///c:/Users/MSI/VSCode/nigde-zanaatkar/docs/API.md)
REST API endpoint tanımları, request/response örnekleri

#### [NEW] [docs/DEPLOYMENT.md](file:///c:/Users/MSI/VSCode/nigde-zanaatkar/docs/DEPLOYMENT.md)
Docker Compose ile development/production çalıştırma, nginx + cloudflare kurulumu

---

## Verification Plan

### Automated Tests
Bu aşamada (proje iskelet kurulumu) otomatik testler yazılmayacak, ilerleyen aşamalarda eklenecek. Şu anki doğrulama:

```bash
# Docker Compose yapısının doğrulanması
docker-compose config

# Backend bağımlılıkların yüklenmesi
cd backend && npm install

# Frontend bağımlılıkların yüklenmesi
cd frontend && npm install

# Backend'in ayağa kalkması
cd backend && npm run dev

# Frontend'in ayağa kalkması
cd frontend && npm run dev
```

### Manual Verification
1. **Dosya yapısının kontrolü**: Tüm klasör ve dosyaların doğru konumda oluşturulduğunu doğrulayın
2. **Docker Compose**: `docker-compose config` komutuyla yapılandırmanın geçerli olduğunu doğrulayın
3. **Docs içeriği**: Oluşturulan dökümanların eksiksiz ve anlaşılır olduğunu kontrol edin
