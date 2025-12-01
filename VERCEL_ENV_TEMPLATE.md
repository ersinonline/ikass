# ========================================
# VERCEL ENVIRONMENT VARIABLES
# ========================================
# Bu değişkenleri Vercel Dashboard'dan eklemelisiniz:
# Settings > Environment Variables
#
# NOTLAR:
# - Asla bu değerleri git'e commit etmeyin!
# - Production'da güçlü şifreler kullanın
# - DATABASE_URL sonuna ?sslmode=require ekleyin
# ========================================

# Database Connection (Supabase)
# Supabase Dashboard > Settings > Database > Connection String > URI
# Format: postgresql://postgres:PASSWORD@db.YOUR_PROJECT.supabase.co:5432/postgres?sslmode=require
DATABASE_URL=postgresql://postgres:YOUR_PASSWORD@db.savldydshkkccloulakm.supabase.co:5432/postgres?sslmode=require

# JWT Secrets (Production'da çok güçlü olmalı!)
JWT_SECRET=Ikas-Super-Secret-Key-2024-Production-12345-ABCDE-Change-This
JWT_REFRESH_SECRET=Ikas-Refresh-Secret-Key-2024-Production-67890-FGHIJ-Change-This

# API URL (Vercel'de Next.js API routes kullanıyoruz)
NEXT_PUBLIC_API_URL=/api

# ========================================
# OPSIYONEL - Supabase API Keys
# (Bu keys frontend'de kullanılabilir, ama şu an gerekli değil)
# ========================================
# NEXT_PUBLIC_SUPABASE_URL=https://savldydshkkccloulakm.supabase.co
# NEXT_PUBLIC_SUPABASE_ANON_KEY=sb_publishable_0TAxahF1I8uAe0l9hPeamA_qHbM8hRu
# SUPABASE_SERVICE_ROLE_KEY=sb_secret_quYs3acG9cVMCU2X34wqFw_DovlcuI5
