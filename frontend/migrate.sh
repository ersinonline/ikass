#!/bin/bash
# Database Migration Script
# Bu script'i Vercel deployment tamamlandıktan sonra çalıştırın

set -e

echo "🗄️  Database Migration Başlatılıyor..."
echo ""

# Database URL kontrolü
if [ ! -f .env ]; then
    echo "📝 .env dosyası oluşturuluyor..."
    cat > .env << 'EOF'
DATABASE_URL=postgresql://postgres:123456qwE!!@@db.savldydshkkccloulakm.supabase.co:5432/postgres?sslmode=require
EOF
    echo "✅ .env dosyası oluşturuldu"
else
    echo "✅ .env dosyası mevcut"
fi

echo ""
echo "🔄 Prisma Client generate ediliyor..."
npx prisma generate

echo ""
echo "🚀 Migration uygulanıyor..."
npx prisma migrate deploy

echo ""
echo "✅ Migration tamamlandı!"
echo ""
echo "🎉 Database hazır! Artık uygulamayı test edebilirsiniz."
echo ""
echo "Test için:"
echo "1. Vercel URL'nizi açın"
echo "2. /auth/register sayfasına gidin"
echo "3. Kayıt olun ve test edin"
echo ""
