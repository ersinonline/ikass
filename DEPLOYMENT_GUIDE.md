# 🎯 DEPLOYMENT ve TEST REHBERİ

## ✅ DURUM: TÜM KOD HAZIR VE PUSH EDİLDİ!

Tüm düzeltmeler yapıldı ve GitHub'a push edildi. Vercel otomatik deployment başlatacak.

---

## 📊 VERCEL DEPLOYMENT DURUMU

**Kontrol için:** https://vercel.com/dashboard

1. **Deployments** tab'ına gidin
2. En üstteki (en yeni) deployment'ı açın
3. **Logs** butonuna tıklayın
4. Şu mesajları göreceksiniz:

```
✅ Installing dependencies...
✅ Detected Next.js version: 14.0.4
✅ Running "npm run build"
✅ Prisma Client generated
✅ Compiled successfully
✅ Build Completed
✅ Deployment Ready
```

**Süre:** 2-3 dakika

---

## 🗄️ DATABASE MIGRATION (Deployment Hazır Olduktan Sonra)

### 🚀 En Kolay Yol - Otomatik Setup Endpoint

Deployment tamamlandıktan sonra, tarayıcınızda şu URL'yi ziyaret edin:

```
https://your-app.vercel.app/api/setup
```

Bu endpoint:
- ✅ Otomatik olarak migration'ı çalıştırır
- ✅ Tüm database tablolarını oluşturur
- ✅ Zaten kuruluysa "already setup" mesajı verir

**Başarılı yanıt:**
```json
{
  "success": true,
  "message": "Database setup completed successfully!"
}
```

### Alternatif: Manuel Migration

Eğer otomatik endpoint çalışmazsa:

```bash
cd /home/user/Ikas/frontend

# .env oluştur
cat > .env << 'EOF'
DATABASE_URL=postgresql://postgres:123456qwE!!@@db.savldydshkkccloulakm.supabase.co:5432/postgres?sslmode=require
EOF

# Migration çalıştır
npx prisma migrate deploy
```

---

## 🧪 TEST ADIMLARI

### 1. Ana Sayfa Testi
```
URL: https://your-app.vercel.app
Beklenen: Landing page açılmalı
```

### 2. Kayıt Testi
```
URL: https://your-app.vercel.app/auth/register
Bilgiler:
  - Email: test@example.com
  - Şifre: test123456
  - Ad: Test
  - Soyad: User

Beklenen: Dashboard'a yönlendirilmeli
```

### 3. Mağaza Oluşturma Testi
```
Dashboard'da:
  - "Yeni Mağaza Oluştur" butonu
  - Mağaza Adı: Test Mağazam
  - Slug: test-magazam

Beklenen: Mağaza oluşturulmalı
```

### 4. Mağaza Yönetimi Testi
```
- Mağaza kartında "Yönet" butonu
- Ürünler sekmesi görünüyor
- Siparişler sekmesi görünüyor
- Ayarlar sekmesi görünüyor

Beklenen: Tüm sekmeler çalışıyor
```

### 5. Vitrin Testi (Public)
```
URL: https://your-app.vercel.app/store/test-magazam
Beklenen: Mağaza vitrin sayfası açılmalı
```

---

## 🐛 SORUN GİDERME

### Hata: "Internal Server Error"

**Çözüm:**
1. Vercel → Settings → Environment Variables
2. DATABASE_URL var mı kontrol edin
3. Redeploy yapın

### Hata: "Table does not exist"

**Çözüm:**
```bash
cd /home/user/Ikas/frontend
npx prisma migrate deploy
```

### Hata: "Authentication failed"

**Çözüm:**
1. Vercel → Settings → Environment Variables
2. JWT_SECRET ve JWT_REFRESH_SECRET var mı kontrol edin
3. Redeploy yapın

---

## 📋 CHECKLIST

**Deployment:**
- [ ] Vercel deployment "Ready" statusünde
- [ ] Build logs'da hata yok
- [ ] Production URL aktif

**Database:**
- [ ] .env dosyası oluşturuldu
- [ ] Migration çalıştırıldı
- [ ] Tablolar oluşturuldu

**Test:**
- [ ] Ana sayfa açılıyor
- [ ] Kayıt çalışıyor
- [ ] Login çalışıyor
- [ ] Dashboard açılıyor
- [ ] Mağaza oluşturuluyor
- [ ] Vitrin sayfası çalışıyor

---

## 🎉 BAŞARILI DEPLOYMENT

Tüm testler geçtiğinde:

✅ Multi-tenant e-ticaret platformu CANLI!
✅ Kullanıcılar kayıt olabilir
✅ Mağaza oluşturabilir
✅ Ürün ekleyebilir
✅ Sipariş alabilir

---

## 📞 DESTEK

Herhangi bir sorun yaşarsanız:

1. **Vercel Logs:** Deployment → View Function Logs
2. **Browser Console:** F12 → Console tab
3. **Database:** Supabase Dashboard → Database → Tables

---

**Deployment tamamlandığında migration script'ini çalıştırın ve test edin!** 🚀
