# 🚀 Deployment Kılavuzu

## Vercel'de Frontend Deployment

### 1. Vercel Projesini Ayarlama

1. [Vercel Dashboard](https://vercel.com)'a gidin
2. "New Project" tıklayın
3. GitHub repository'nizi seçin
4. **Root Directory** olarak `frontend` seçin
5. **Framework Preset:** Next.js
6. **Build Command:** `npm run build`
7. **Output Directory:** `.next`

### 2. Environment Variables (Çok Önemli!)

Vercel dashboard'da **Settings > Environment Variables** bölümüne gidin ve ekleyin:

```
NEXT_PUBLIC_API_URL=https://your-backend-url.com/api
```

> ⚠️ Backend URL'inizi buraya yazmalısınız. Backend henüz deploy edilmemişse, önce backend'i deploy edin.

### 3. Deploy

"Deploy" butonuna tıklayın. İlk deployment 2-3 dakika sürebilir.

---

## Backend Deployment Seçenekleri

Backend'inizi deploy etmek için aşağıdaki seçeneklerden birini kullanabilirsiniz:

### Seçenek 1: Railway.app (Önerilen - Kolay ve Ücretsiz)

1. [Railway.app](https://railway.app)'e gidin
2. "New Project" > "Deploy from GitHub repo" seçin
3. Repository'nizi seçin ve **backend** klasörünü belirtin
4. PostgreSQL database ekleyin:
   - "New" > "Database" > "PostgreSQL"
5. Environment Variables ekleyin:

```
DATABASE_URL=${{Postgres.DATABASE_URL}}
JWT_SECRET=your-production-secret-key-change-this
JWT_EXPIRES_IN=1d
JWT_REFRESH_SECRET=your-production-refresh-secret-change-this
JWT_REFRESH_EXPIRES_IN=7d
PORT=3001
NODE_ENV=production
FRONTEND_URL=https://your-vercel-app.vercel.app
```

6. Deploy edin
7. Railway size bir URL verecek (örn: `https://your-app.up.railway.app`)
8. Bu URL'i Vercel'deki `NEXT_PUBLIC_API_URL` environment variable'ına ekleyin

### Seçenek 2: Render.com (Alternatif)

1. [Render.com](https://render.com)'a gidin
2. "New +" > "Web Service"
3. Repository'nizi bağlayın
4. **Root Directory:** `backend`
5. **Build Command:** `npm install && npx prisma generate && npm run build`
6. **Start Command:** `npx prisma migrate deploy && npm run start:prod`
7. PostgreSQL database ekleyin (ayrı bir service olarak)
8. Environment variables ekleyin (yukarıdaki gibi)

### Seçenek 3: DigitalOcean App Platform

1. DigitalOcean'a gidin > "Apps" > "Create App"
2. GitHub repository'nizi seçin
3. Component ayarları:
   - **Type:** Web Service
   - **Source Directory:** `backend`
   - **Build Command:** `npm install && npx prisma generate && npm run build`
   - **Run Command:** `npx prisma migrate deploy && npm run start:prod`
4. Database ekleyin (Managed PostgreSQL)
5. Environment variables ekleyin

---

## Docker ile Deployment (Kendi Sunucunuzda)

Eğer kendi sunucunuz varsa (VPS, dedicated server vb.):

```bash
# Sunucunuza bağlanın
ssh user@your-server

# Repository'yi clone edin
git clone https://github.com/your-username/Ikas.git
cd Ikas

# Environment variables'ı ayarlayın
cp backend/.env.example backend/.env
# .env dosyasını düzenleyin

# Docker Compose ile çalıştırın
docker-compose up -d

# Veya manuel olarak:
cd backend
npm install
npx prisma generate
npx prisma migrate deploy
npm run build
npm run start:prod
```

---

## 🔧 Deployment Sonrası Kontroller

### 1. Backend Kontrolü
```bash
curl https://your-backend-url.com/api/health
```

Yanıt: `{"status":"ok","timestamp":"...","uptime":...}`

### 2. Frontend Kontrolü
- Vercel URL'inizi tarayıcıda açın
- Ana sayfa yüklenmeli
- Login sayfasına gidin ve test edin

### 3. API Bağlantı Kontrolü
- Frontend'de browser console'u açın (F12)
- Network tab'ine bakın
- API istekleri doğru URL'e gitmeli

---

## ⚠️ Önemli Notlar

1. **Production Secret Keys**: JWT_SECRET ve JWT_REFRESH_SECRET'ı production'da mutlaka değiştirin!

2. **Database**: Production database'iniz için yedekleme planı yapın

3. **CORS**: Backend'deki `FRONTEND_URL` environment variable'ını Vercel URL'inize güncelleyin

4. **SSL**: Hem frontend hem backend HTTPS kullanmalı (Vercel ve Railway otomatik sağlar)

5. **Environment Variables**: Hassas bilgileri asla git'e commit etmeyin

---

## 🐛 Yaygın Sorunlar ve Çözümler

### Frontend build hatası
```
Error: Cannot find module 'react'
```
**Çözüm:** `frontend/package.json` dosyasındaki dependencies'lerin doğru olduğundan emin olun.

### API bağlantı hatası
```
Network Error / CORS Error
```
**Çözüm:**
1. Backend `FRONTEND_URL` environment variable'ını kontrol edin
2. Backend'in çalıştığından emin olun
3. Vercel'deki `NEXT_PUBLIC_API_URL` doğru mu kontrol edin

### Database bağlantı hatası
```
Can't reach database server
```
**Çözüm:**
1. `DATABASE_URL` doğru mu kontrol edin
2. Database servisi çalışıyor mu kontrol edin
3. Firewall kurallarını kontrol edin

### Prisma migration hatası
```
Migration failed
```
**Çözüm:**
```bash
npx prisma migrate deploy --skip-seed
```

---

## 📚 Daha Fazla Yardım

- [Vercel Docs](https://vercel.com/docs)
- [Railway Docs](https://docs.railway.app/)
- [NestJS Deployment](https://docs.nestjs.com/deployment)
- [Prisma Production Best Practices](https://www.prisma.io/docs/guides/performance-and-optimization/production-best-practices)
