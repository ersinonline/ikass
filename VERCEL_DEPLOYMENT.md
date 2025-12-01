# 🚀 Vercel'de Deployment - Tek Platform!

Backend artık Next.js API Routes olarak frontend içinde! Tek bir Vercel projesi yeterli.

## 📋 Ön Hazırlık

### 1. Ücretsiz PostgreSQL Database

Vercel Postgres kullanabilirsiniz (ücretli) veya ücretsiz alternatifleri:

#### Seçenek A: Neon.tech (Önerilen - Ücretsiz)
1. [neon.tech](https://neon.tech)'e gidin ve kayıt olun
2. "Create Project" tıklayın
3. Database oluşturun
4. Connection string'i kopyalayın

#### Seçenek B: Supabase (Ücretsiz)
1. [supabase.com](https://supabase.com)'a gidin ve kayıt olun
2. "New Project" oluşturun
3. Settings > Database > Connection String > URI kopyalayın

#### Seçenek C: ElephantSQL (Ücretsiz)
1. [elephantsql.com](https://elephantsql.com)'a gidin
2. "Create New Instance" (Tiny Turtle - Free plan)
3. Connection URL'i kopyalayın

---

## 🚀 Vercel'de Deployment

### Adım 1: GitHub Repository'nizi Vercel'e Bağlayın

1. [vercel.com](https://vercel.com)'a gidin ve GitHub ile giriş yapın
2. "Add New Project" tıklayın
3. GitHub repository'nizi seçin (Ikas)
4. **Root Directory:** `frontend` seçin (ÖNEMLİ!)
5. **Framework Preset:** Next.js (otomatik algılar)

### Adım 2: Environment Variables Ekleyin

Deployment ayarlarında "Environment Variables" bölümüne gidin ve şunları ekleyin:

```bash
# Database URL (Neon/Supabase/ElephantSQL'den aldığınız URL)
DATABASE_URL=postgresql://user:password@host/database?sslmode=require

# JWT Secrets (güçlü rastgele stringler oluşturun!)
JWT_SECRET=super-guclu-secret-key-buraya-12345-abcde
JWT_REFRESH_SECRET=super-guclu-refresh-secret-buraya-67890-fghij

# API URL (Vercel'de /api kullanıyoruz)
NEXT_PUBLIC_API_URL=/api
```

**⚠️ ÖNEMLİ:**
- JWT_SECRET ve JWT_REFRESH_SECRET için **güçlü rastgele** stringler kullanın!
- DATABASE_URL sonunda `?sslmode=require` olduğundan emin olun

### Adım 3: Build Settings

Vercel otomatik algılıyor ama kontrol edin:
- **Build Command:** `npm run build` (package.json'da prisma generate dahil)
- **Output Directory:** `.next`
- **Install Command:** `npm install`

### Adım 4: Deploy!

"Deploy" butonuna tıklayın. İlk deployment 3-5 dakika sürebilir.

---

## 🗄️ Database Migration

İlk deployment'tan sonra database migration yapmalısınız:

### Seçenek 1: Vercel CLI (Önerilen)

```bash
# Vercel CLI yükleyin
npm i -g vercel

# Vercel'e login
vercel login

# Frontend klasörüne gidin
cd frontend

# Environment variables'ı local'e çekin
vercel env pull

# Migration çalıştırın
npx prisma migrate deploy
```

### Seçenek 2: Vercel Dashboard'dan

1. Vercel project settings > Environment Variables
2. Database URL'i kopyalayın
3. Local'de `.env` dosyası oluşturun ve DATABASE_URL ekleyin
4. Terminal'de:
```bash
cd frontend
npx prisma migrate deploy
```

---

## ✅ Deployment Kontrolü

### 1. Deployment Tamamlandı mı?
Vercel dashboard'da "Deployment Status: Ready" görmelisiniz.

### 2. API Çalışıyor mu?
Tarayıcıda test edin:
```
https://your-app.vercel.app/api/auth/login
```

Yanıt gelirse (400 hatası bile olsa) API çalışıyor demektir.

### 3. Database Bağlantısı var mı?
Uygulamanızda kayıt olmayı deneyin:
```
https://your-app.vercel.app/auth/register
```

---

## 🐛 Yaygın Hatalar ve Çözümler

### Hata: "Prisma Client not found"
**Çözüm:**
```bash
# Build command'ı güncelleyin (package.json zaten doğru)
"build": "prisma generate && next build"
```

### Hata: "Database connection failed"
**Nedenleri:**
1. DATABASE_URL yanlış
2. SSL mode eksik (`?sslmode=require` ekleyin)
3. Database servisi down

**Çözüm:**
- Vercel > Settings > Environment Variables > DATABASE_URL kontrol edin
- Connection string sonunda `?sslmode=require` olduğundan emin olun
- Redeploy yapın

### Hata: "401 Unauthorized"
**Neden:** JWT_SECRET environment variable eksik

**Çözüm:**
1. Vercel > Settings > Environment Variables
2. JWT_SECRET ve JWT_REFRESH_SECRET ekleyin
3. Redeploy

### Hata: Build Failed - Module not found
**Çözüm:**
1. `package.json` dependencies kontrol edin
2. `@prisma/client`, `bcrypt`, `jsonwebtoken` var mı?
3. `postinstall: "prisma generate"` var mı?
4. Redeploy

### Hata: API routes çalışmıyor
**Çözüm:**
- Root Directory'nin `frontend` olduğundan emin olun
- NEXT_PUBLIC_API_URL environment variable `/api` olmalı
- Redeploy

---

## 📱 Test Senaryosu

Deployment sonrası şunları test edin:

1. ✅ **Ana Sayfa:** `https://your-app.vercel.app` açılıyor mu?
2. ✅ **Kayıt:** Yeni kullanıcı oluşturabiliyor musunuz?
3. ✅ **Giriş:** Login yapabiliyor musunuz?
4. ✅ **Mağaza Oluşturma:** Dashboard'da yeni mağaza açabiliyor musunuz?
5. ✅ **Vitrin:** `https://your-app.vercel.app/store/magazaniz-slug` açılıyor mu?

---

## 🔐 Güvenlik Önerileri

1. ✅ JWT secrets güçlü rastgele stringler olmalı
2. ✅ Database şifresi güçlü olmalı
3. ✅ Production'da `.env` dosyalarını asla commit etmeyin
4. ✅ CORS ayarlarını production URL'inize göre ayarlayın
5. ✅ Rate limiting ekleyin (gelecek güncellemeler için)

---

## 📊 Monitoring

### Vercel Analytics
- Vercel > Analytics tab'inden traffic görün
- Error tracking için Vercel > Logs

### Database Monitoring
- Neon: Dashboard > Monitoring
- Supabase: Dashboard > Database > Usage

---

## 🎉 Tamamlandı!

Artık tamamen Vercel'de çalışan bir multi-tenant e-ticaret platformunuz var!

**Domain Bağlama:**
Vercel > Settings > Domains > Add Domain

**Sorun mu yaşıyorsunuz?**
- Vercel Logs'u kontrol edin
- Browser console'u kontrol edin (F12)
- Database bağlantısını test edin

---

## 💰 Maliyet

- ✅ Vercel: Ücretsiz (hobby plan)
- ✅ Neon/Supabase: Ücretsiz (limited)
- ✅ **TOPLAM: 0 TL/ay** 🎉

Hobby projeler için tamamen ücretsiz!
