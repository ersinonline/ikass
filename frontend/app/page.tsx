import Link from 'next/link'
import { Store, ShoppingCart, Package, Users } from 'lucide-react'

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white">
      {/* Header */}
      <header className="border-b bg-white">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <Store className="h-8 w-8 text-blue-600" />
            <span className="text-2xl font-bold">Ikas</span>
          </div>
          <div className="flex gap-4">
            <Link
              href="/auth/login"
              className="px-4 py-2 text-gray-700 hover:text-gray-900"
            >
              Giriş Yap
            </Link>
            <Link
              href="/auth/register"
              className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
            >
              Ücretsiz Başla
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="container mx-auto px-4 py-20 text-center">
        <h1 className="text-5xl font-bold mb-6">
          Kendi E-Ticaret Mağazanızı{' '}
          <span className="text-blue-600">Dakikalar</span> İçinde Açın
        </h1>
        <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
          Ticimax, Ikas ve Ideasoft gibi profesyonel bir platformda
          mağazanızı oluşturun, ürünlerinizi yönetin ve online satışa başlayın.
        </p>
        <div className="flex gap-4 justify-center">
          <Link
            href="/auth/register"
            className="px-8 py-4 bg-blue-600 text-white rounded-lg hover:bg-blue-700 text-lg font-semibold"
          >
            Ücretsiz Deneyin
          </Link>
          <Link
            href="#features"
            className="px-8 py-4 border-2 border-blue-600 text-blue-600 rounded-lg hover:bg-blue-50 text-lg font-semibold"
          >
            Özellikleri Keşfet
          </Link>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="container mx-auto px-4 py-20">
        <h2 className="text-3xl font-bold text-center mb-12">
          Neden Bizi Seçmelisiniz?
        </h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="bg-white p-6 rounded-lg shadow-sm border">
            <div className="h-12 w-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
              <Store className="h-6 w-6 text-blue-600" />
            </div>
            <h3 className="text-xl font-semibold mb-2">Kolay Mağaza Kurulumu</h3>
            <p className="text-gray-600">
              Birkaç tıklama ile kendi alt alan adınızda mağazanızı oluşturun
            </p>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-sm border">
            <div className="h-12 w-12 bg-green-100 rounded-lg flex items-center justify-center mb-4">
              <Package className="h-6 w-6 text-green-600" />
            </div>
            <h3 className="text-xl font-semibold mb-2">Ürün Yönetimi</h3>
            <p className="text-gray-600">
              Sınırsız ürün ekleyin, kategorilere ayırın, stok takibi yapın
            </p>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-sm border">
            <div className="h-12 w-12 bg-purple-100 rounded-lg flex items-center justify-center mb-4">
              <ShoppingCart className="h-6 w-6 text-purple-600" />
            </div>
            <h3 className="text-xl font-semibold mb-2">Sipariş Takibi</h3>
            <p className="text-gray-600">
              Tüm siparişlerinizi tek yerden yönetin ve takip edin
            </p>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-sm border">
            <div className="h-12 w-12 bg-orange-100 rounded-lg flex items-center justify-center mb-4">
              <Users className="h-6 w-6 text-orange-600" />
            </div>
            <h3 className="text-xl font-semibold mb-2">Müşteri Yönetimi</h3>
            <p className="text-gray-600">
              Müşteri bilgilerini saklayın ve sipariş geçmişlerini görün
            </p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-blue-600 text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-6">
            Hemen Başlayın, Ücretsiz!
          </h2>
          <p className="text-xl mb-8">
            Kredi kartı gerektirmez. 2 dakikada mağazanızı kurun.
          </p>
          <Link
            href="/auth/register"
            className="inline-block px-8 py-4 bg-white text-blue-600 rounded-lg hover:bg-gray-100 text-lg font-semibold"
          >
            Mağazamı Oluştur
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t bg-white py-8">
        <div className="container mx-auto px-4 text-center text-gray-600">
          <p>&copy; 2024 Multi-Tenant E-Commerce Platform. Tüm hakları saklıdır.</p>
        </div>
      </footer>
    </div>
  )
}
