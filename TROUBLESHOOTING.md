# 🔥 VERCEL DEPLOYMENT HATA GİDERME

Vercel'de hata alıyorsanız bu adımları takip edin:

## 🔍 1. Hatayı Tespit Edin

### Vercel Logs Kontrolü:
1. Vercel Dashboard → Projeniz
2. **Deployments** tab → En son deployment
3. **"View Function Logs"** veya **"Build Logs"** tıklayın
4. Kırmızı hatalar varsa ekran görüntüsü alın

### Hata Tipleri:

#### A) Build Hatası (Deployment Failed)
- Kod hatası var
- Dependencies eksik
- TypeScript hatası

**Çözüm:**
```bash
# Local'de test edin
cd frontend
npm install
npm run build
```

#### B) Runtime Hatası (500 Error)
- Environment variables eksik
- Database bağlanamıyor
- API route hatası

**Çözüm:**
- Environment variables kontrol edin
- Database URL doğru mu?

#### C) 404 Not Found
- Root directory yanlış
- Routes düzgün oluşmamış

**Çözüm:**
- Vercel Settings → Root Directory = `frontend`

## 🔧 2. Common Fixes

### Problem: "Prisma Client could not be located"

**Çözüm:**
```json
// package.json kontrol edin
{
  "scripts": {
    "postinstall": "prisma generate",  // ✅ Bu olmalı
    "build": "prisma generate && next build"  // ✅ Bu olmalı
  }
}
```

Varsa Vercel'de **Redeploy** yapın.

### Problem: "Database connection failed"

**Nedeni:**
- DATABASE_URL yanlış
- SSL mode eksik

**Çözüm:**
1. Vercel → Settings → Environment Variables
2. DATABASE_URL sonunda `?sslmode=require` var mı kontrol edin:
```
postgresql://postgres:PASSWORD@db.savldydshkkccloulakm.supabase.co:5432/postgres?sslmode=require
```
3. **Save**
4. **Redeploy**

### Problem: "Module not found: bcrypt"

**Çözüm:**
```bash
cd frontend
npm install bcrypt @types/bcrypt
git add package.json package-lock.json
git commit -m "Add bcrypt dependency"
git push
```

### Problem: Import hatası (useEffect from 'use')

**Çözüm:** Bu zaten düzeltildi ama double-check:
```typescript
// ❌ YANLIŞ
import { useEffect } from 'use'

// ✅ DOĞRU
import { useEffect } from 'react'
```

## 🎯 3. Vercel Project Settings Double-Check

### Build & Development Settings:
```
Framework Preset: Next.js
Root Directory: frontend       ← ÇOK ÖNEMLİ!
Build Command: npm run build
Output Directory: .next
Install Command: npm install
Node.js Version: 18.x
```

### Environment Variables (Hepsi olmalı):
```
✅ DATABASE_URL
✅ JWT_SECRET
✅ JWT_REFRESH_SECRET
✅ NEXT_PUBLIC_API_URL
```

Her biri için **All** (Production + Preview + Development) seçili olmalı.

## 🚀 4. Fresh Deployment Adımları

Hala çalışmıyorsa sıfırdan:

1. **Vercel'de projeyi silin** (Settings → Delete Project)
2. **Yeni proje oluşturun:**
   - Import Git Repository
   - Repository: Ikas
   - **Root Directory:** `frontend` ⚠️
   - Framework: Next.js
3. **Environment Variables ekleyin** (yukarıdaki 4 değişken)
4. **Deploy**
5. **Deployment bittikten sonra:**
```bash
cd frontend
npx vercel env pull
npx prisma migrate deploy
```

## 📞 5. Hala Çalışmıyor mu?

Bana şunları gönderin:
1. **Vercel Build Logs** (screenshot)
2. **Vercel Function Logs** (screenshot)
3. **Browser Console Errors** (F12 > Console, screenshot)
4. **Environment Variables listesi** (değerler değil, sadece isimler)

## ✅ Success Checklist

Deployment başarılı olduysa:
- [ ] Ana sayfa açılıyor (`https://your-app.vercel.app`)
- [ ] Login sayfası açılıyor (`/auth/login`)
- [ ] API çalışıyor (Browser Console'da error yok)
- [ ] Database bağlanıyor (kayıt olma çalışıyor)

---

## 💡 Pro Tips

### Local Test:
```bash
cd frontend
npm install
npm run build
npm start

# Tarayıcıda: http://localhost:3000
```

### Vercel CLI ile Deploy:
```bash
npm i -g vercel
cd frontend
vercel --prod
```

### Database Reset (son çare):
```bash
cd frontend
npx prisma migrate reset
npx prisma migrate deploy
```

---

Hata mesajlarını bana gönderin, beraber çözelim! 🔧
