# Niğde Zanaatkarlar Rehberi

Niğde'deki zanaatkarları tanıtan, öğrencilerin içerik ekleyip düzenleyebildiği dinamik bir web platformu.

## Tech Stack

- **Frontend**: React + Vite
- **Backend**: Node.js + Express
- **Database**: PostgreSQL 16
- **Containerization**: Docker + Docker Compose
- **Reverse Proxy**: Nginx
- **Deployment**: nzr.lyeusv.com (Cloudflare + Nginx)

## Quick Start

```bash
# 1. Ortam değişkenlerini ayarla
cp .env.example .env

# 2. Docker ile çalıştır
docker-compose up -d

# 3. Veritabanı migration'larını çalıştır
docker exec nzr-backend node src/db/migrate.js

# 4. Seed data yükle (opsiyonel)
docker exec nzr-backend node src/db/seed.js
```

**Frontend**: http://localhost:5173  
**Backend API**: http://localhost:5000/api  
**Admin Panel**: http://localhost:5173/admin

## Development (Docker olmadan)

```bash
# Backend
cd backend && npm install && npm run dev

# Frontend
cd frontend && npm install && npm run dev
```

## Documentation

- [Mimari](docs/ARCHITECTURE.md)
- [API Dökümanı](docs/API.md)
- [Yapılacaklar](docs/TODO.md)
- [AI Rehberi](docs/AI_GUIDE.md)
- [Deployment](docs/DEPLOYMENT.md)

docker compose -f docker-compose.prod.yml up -d --build

#
