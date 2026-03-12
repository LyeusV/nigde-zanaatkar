# Niğde Zanaatkarlar Rehberi - AI Coding Guide

Bu döküman, AI asistanın proje üzerinde çalışırken takip etmesi gereken kuralları tanımlar.

## 1. Proje Yapısı Kuralları

### Backend (Node.js + Express)
- **ORM kullanılmaz**: Raw SQL sorguları `pg` kütüphanesi ile yazılır
- **Model-Controller-Route** yapısı: Her kaynak için ayrı dosyalar
- **Dosya isimlendirme**: `kategori.routes.js`, `kategori.controller.js`, `kategori.model.js`
- **Hata yakalama**: Tüm controller fonksiyonlarında `try/catch` ve `next(err)` kullanılır
- **Validasyon**: Controller seviyesinde yapılır

### Frontend (React + Vite)
- **CSS**: Vanilla CSS + CSS Custom Properties. **TailwindCSS KULLANILMAZ**
- **State yönetimi**: React Context API (Redux/Zustand yok)
- **HTTP istekleri**: Axios instance (`src/api/axios.js`)
- **Routing**: React Router v6
- **Editör**: TipTap (ProseMirror tabanlı)

## 2. Dinamiklik Kuralları (ÖNEMLİ!)

### KESİNLİKLE yapma:
- ❌ Kod içinde sabit renk yazmak (`color: #2563eb`)
- ❌ Kod içinde sabit site adı yazmak (`"Niğde Zanaatkarlar Rehberi"`)
- ❌ Hardcoded API URL'leri (`http://localhost:5000`)
- ❌ Sabit metin içerikleri (sayfa başlıkları, açıklamalar)

### YAPILMASI gereken:
- ✅ Renkleri CSS custom properties ile kullan: `var(--primary-color)`
- ✅ Site adını `useTheme().siteName` ile al
- ✅ Logo'yu `useTheme().siteLogo` ile al
- ✅ API URL'lerini `.env` dosyasından al (`import.meta.env.VITE_API_URL`)
- ✅ İçerikleri API'den çek (`/api/pages/home`, `/api/settings`)

### Yeni Renk/Ayar Eklerken:
1. `backend/src/db/seed.js` dosyasına `site_settings` tablosuna ekle
2. `ThemeContext.jsx`'te `applyTheme` fonksiyonuna ekle
3. `index.css`'te CSS custom property olarak tanımla
4. Admin panelde `SettingsPage.jsx`'te otomatik görünecektir

## 3. API Endpoint Yazma Kuralları

```javascript
// Route: HTTP method + path + middleware + controller
router.get('/', ControllerName.getAll);                          // Public
router.post('/', auth, authorize('admin'), ControllerName.create); // Admin only

// Controller: async fonksiyon + try/catch + next(err)
async functionName(req, res, next) {
  try {
    // iş mantığı
    res.json(result);
  } catch (err) {
    next(err);
  }
}

// Model: parametreli SQL + pool.query
const { rows } = await pool.query('SELECT * FROM table WHERE id = $1', [id]);
```

## 4. Yeni Özellik Eklerken

1. Migration dosyası oluştur: `backend/src/db/migrations/002_yeni_ozellik.sql`
2. Model oluştur: `backend/src/models/yeni.model.js`
3. Controller oluştur: `backend/src/controllers/yeni.controller.js`
4. Route oluştur: `backend/src/routes/yeni.routes.js`
5. `backend/src/index.js`'e route'u mount et
6. Frontend'de sayfa/component oluştur
7. `App.jsx`'e route ekle

## 5. Dosya Yükleme

- Multer ile `backend/uploads/` klasörüne
- Dosya adları: `timestamp-randomhex.ext` formatında
- Desteklenen türler: image/*, video/*, application/pdf
- Max boyut: 50MB (`.env` ile değiştirilebilir)
- Resimler sharp ile optimize edilebilir

## 6. İçerik Yapısı (TipTap)

- İçerikler **JSON** olarak `content` alanında saklanır (TipTap native)
- **HTML** versiyonu `content_html` alanında cache'lenir (public sayfalarda render için)
- Editör kaydettiğinde hem JSON hem HTML backend'e gönderilir
- Public sayfalarda `dangerouslySetInnerHTML` ile HTML render edilir

## 7. Docker Kuralları

- Development: `docker-compose up -d`
- Volume mount'lar sayesinde hot-reload çalışır
- Nginx sadece production profile'ında: `docker-compose --profile production up -d`
- Uploads klasörü volume ile paylaşılır (backend ↔ nginx)
