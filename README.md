# Multi-Tenant E-Commerce Platform

Modern, ölçeklenebilir bir SaaS e-ticaret platformu. Ticimax, Ikas ve Ideasoft gibi - kullanıcılar kayıt olup kendi online mağazalarını açabilirler.

## 🚀 Özellikler

- **Multi-Tenant Mimari**: Her kullanıcı kendi izole mağazasını oluşturabilir
- **Mağaza Yönetimi**: Ürün, kategori, stok ve sipariş yönetimi
- **Modern UI/UX**: Next.js 14 ve Tailwind CSS ile responsive tasarım
- **Güvenli API**: NestJS + JWT authentication
- **Ölçeklenebilir**: PostgreSQL + Prisma ORM

## 🛠 Teknoloji Stack

### Backend
- NestJS (Node.js framework)
- TypeScript
- Prisma ORM
- PostgreSQL
- JWT Authentication

### Frontend
- Next.js 14 (App Router)
- TypeScript
- Tailwind CSS
- Shadcn/UI

## 📦 Kurulum

### Gereksinimler
- Node.js 18+
- PostgreSQL 14+
- npm veya yarn

### Backend Kurulum
```bash
cd backend
npm install
cp .env.example .env
# .env dosyasını düzenleyin
npx prisma migrate dev
npm run start:dev
```

### Frontend Kurulum
```bash
cd frontend
npm install
cp .env.example .env.local
# .env.local dosyasını düzenleyin
npm run dev
```

### Docker ile Kurulum
```bash
docker-compose up -d
```

## 🏗 Proje Yapısı

```
.
├── backend/           # NestJS API
│   ├── src/
│   │   ├── auth/      # Authentication modülü
│   │   ├── tenants/   # Mağaza yönetimi
│   │   ├── products/  # Ürün yönetimi
│   │   ├── orders/    # Sipariş yönetimi
│   │   └── ...
│   └── prisma/        # Database schema
│
├── frontend/          # Next.js App
│   ├── app/          # App router
│   ├── components/   # React components
│   └── lib/          # Utilities
│
└── docker-compose.yml
```

## 🎯 Kullanım

1. Ana platformda kayıt olun
2. Yeni bir mağaza oluşturun
3. Mağaza ayarlarınızı yapın (domain, tema, vb.)
4. Ürünlerinizi ekleyin
5. Siparişlerinizi yönetin

## 📝 Lisans

MIT
