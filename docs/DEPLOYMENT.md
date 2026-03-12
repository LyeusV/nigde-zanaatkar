# Niğde Zanaatkarlar Rehberi - Deployment Rehberi

## Development (Yerel)

### Docker ile
```bash
# 1. Ortam değişkenlerini ayarla
cp .env.example .env

# 2. Servisleri başlat (DB + Backend + Frontend)
docker-compose up -d

# 3. Migration çalıştır
docker exec nzr-backend node src/db/migrate.js

# 4. Seed data yükle
docker exec nzr-backend node src/db/seed.js

# 5. Admin giriş
# URL: http://localhost:5173/admin/login
# Kullanıcı: admin / admin123
```

### Docker olmadan
```bash
# PostgreSQL'i local olarak kur ve çalıştır

# Backend
cd backend
cp ../.env.example .env  # .env'i düzenle (DB_HOST=localhost)
npm install
npm run migrate
npm run seed
npm run dev

# Frontend (yeni terminal)
cd frontend
npm install
npm run dev
```

## Production Deployment (nzr.lyeusv.com)

### 1. Sunucuya Aktar
```bash
# Repo'yu sunucuya klonla
git clone <repo> /opt/nzr
cd /opt/nzr
```

### 2. Production .env
```bash
cp .env.example .env
# Değiştirilmesi gereken değerler:
# NODE_ENV=production
# DB_PASSWORD=güçlü_şifre
# JWT_SECRET=uzun_rastgele_string
# CLIENT_URL=https://nzr.lyeusv.com
# VITE_API_URL=https://nzr.lyeusv.com/api
# VITE_ASSET_URL=https://nzr.lyeusv.com
# SERVER_NAME=nzr.lyeusv.com
```

### 3. Production Docker Compose
```bash
docker-compose --profile production up -d --build
docker exec nzr-backend node src/db/migrate.js
docker exec nzr-backend node src/db/seed.js
```

### 4. Cloudflare DNS
- `nzr.lyeusv.com` → A kaydı → sunucu IP (proxied)
- SSL: Full (Strict)

### 5. Nginx (Host üzerinde, opsiyonel)
Eğer ana sunucuda zaten nginx çalışıyorsa, Docker nginx yerine host nginx'e proxy pass ekle:

```nginx
server {
    listen 80;
    server_name nzr.lyeusv.com;

    location / {
        proxy_pass http://localhost:5173;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
    }

    location /api {
        proxy_pass http://localhost:5000;
        proxy_set_header Host $host;
    }

    location /uploads {
        alias /opt/nzr/uploads;
        expires 30d;
    }
}
```

### 6. Yedekleme
```bash
# PostgreSQL dump
docker exec nzr-db pg_dump -U nzr_user nzr_db > backup_$(date +%Y%m%d).sql

# Geri yükleme
cat backup.sql | docker exec -i nzr-db psql -U nzr_user nzr_db

# Uploads yedekleme
tar -czf uploads_backup.tar.gz uploads/
```
