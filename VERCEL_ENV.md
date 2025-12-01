# 🔐 VERCEL ENVIRONMENT VARIABLES

Vercel Dashboard → Your Project → Settings → Environment Variables

**ÖNEMLİ:** Her bir variable'ı ekledikten sonra "Redeploy" yapmanız gerekiyor!

---

## 📋 Eklenecek Environment Variables

### 1. DATABASE_URL
```
postgresql://postgres:123456qwE!!@@db.savldydshkkccloulakm.supabase.co:5432/postgres?sslmode=require
```
- **Environment:** Production, Preview, Development (hepsini seçin)

---

### 2. JWT_SECRET
```
your-super-secret-jwt-key-change-this-in-production-min-32-chars
```
- **Environment:** Production, Preview, Development (hepsini seçin)
- **Not:** Bu değeri değiştirebilirsiniz, minimum 32 karakter olmalı

---

### 3. JWT_REFRESH_SECRET
```
your-super-secret-refresh-key-change-this-in-production-min-32-chars
```
- **Environment:** Production, Preview, Development (hepsini seçin)
- **Not:** Bu değeri değiştirebilirsiniz, minimum 32 karakter olmalı ve JWT_SECRET'ten farklı olmalı

---

## ✅ ADIM ADIM EKLEME

### Vercel Dashboard'da:

1. **Projenizi açın**
2. **Settings** tab'ına gidin
3. Sol menüden **Environment Variables** seçin
4. **Add New** butonuna tıklayın

Her bir variable için:
- **Key:** Yukarıdaki ismi yazın (örn: DATABASE_URL)
- **Value:** Yukarıdaki değeri kopyalayıp yapıştırın
- **Environment:** Production, Preview, Development (3'ünü de seçin)
- **Add** butonuna tıklayın

### 5. Tüm 3 variable'ı ekledikten sonra:

1. **Deployments** tab'ına gidin
2. En son deployment'ın yanındaki **3 nokta** menüsüne tıklayın
3. **Redeploy** seçin
4. **Redeploy** butonuna tıklayın

---

## 🧪 TEST

Redeploy tamamlandıktan sonra (2-3 dakika):

```
https://your-vercel-url.vercel.app/api/setup
```

**Başarılı yanıt:**
```json
{
  "success": true,
  "message": "Database setup completed successfully!"
}
```

---

## ❗ SORUN GİDERME

### "Can't reach database server" hatası

**Çözüm:** DATABASE_URL değerini kontrol edin, tam olarak yukarıdaki gibi olmalı.

### "Table does not exist" hatası

**Çözüm:** `/api/setup` endpoint'ini ziyaret edin.

### Environment variable'lar görünmüyor

**Çözüm:** Sayfayı yenileyin, bazen birkaç saniye gecikmeli görünür.

---

**ÖNEMLİ:** Environment variable'ları ekledikten sonra mutlaka Redeploy yapın! Aksi halde değişiklikler uygulanmaz.
