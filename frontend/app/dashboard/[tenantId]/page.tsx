'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { ArrowLeft, Package, ShoppingCart, Users, Settings } from 'lucide-react'
import api from '@/lib/api'
import { useAuthStore } from '@/lib/store'
import { formatPrice, formatDate } from '@/lib/utils'

export default function TenantManagementPage({ params }: { params: { tenantId: string } }) {
  const router = useRouter()
  const { user } = useAuthStore()
  const [tenant, setTenant] = useState<any>(null)
  const [products, setProducts] = useState<any[]>([])
  const [orders, setOrders] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [activeTab, setActiveTab] = useState('products')

  useEffect(() => {
    if (!user) {
      router.push('/auth/login')
      return
    }
    fetchData()
  }, [user, params.tenantId])

  const fetchData = async () => {
    try {
      const [tenantRes, productsRes, ordersRes] = await Promise.all([
        api.get(`/tenants/${params.tenantId}`),
        api.get(`/tenants/${params.tenantId}/products`),
        api.get(`/tenants/${params.tenantId}/orders`),
      ])
      setTenant(tenantRes.data)
      setProducts(productsRes.data)
      setOrders(ordersRes.data)
    } catch (error) {
      console.error('Veri yüklenemedi:', error)
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    )
  }

  if (!tenant) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-700">Mağaza bulunamadı</h2>
          <Link href="/dashboard" className="text-blue-600 hover:underline mt-4 inline-block">
            Mağazalarıma Dön
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center gap-4 mb-4">
            <Link href="/dashboard" className="p-2 hover:bg-gray-100 rounded">
              <ArrowLeft className="h-5 w-5" />
            </Link>
            <div>
              <h1 className="text-2xl font-bold">{tenant.name}</h1>
              <p className="text-sm text-gray-500">{tenant.slug}.ikas.com</p>
            </div>
          </div>

          {/* Tabs */}
          <div className="flex gap-4 border-b">
            <button
              onClick={() => setActiveTab('products')}
              className={`px-4 py-2 border-b-2 ${
                activeTab === 'products'
                  ? 'border-blue-600 text-blue-600'
                  : 'border-transparent text-gray-600'
              }`}
            >
              <Package className="h-4 w-4 inline mr-2" />
              Ürünler ({products.length})
            </button>
            <button
              onClick={() => setActiveTab('orders')}
              className={`px-4 py-2 border-b-2 ${
                activeTab === 'orders'
                  ? 'border-blue-600 text-blue-600'
                  : 'border-transparent text-gray-600'
              }`}
            >
              <ShoppingCart className="h-4 w-4 inline mr-2" />
              Siparişler ({orders.length})
            </button>
            <button
              onClick={() => setActiveTab('settings')}
              className={`px-4 py-2 border-b-2 ${
                activeTab === 'settings'
                  ? 'border-blue-600 text-blue-600'
                  : 'border-transparent text-gray-600'
              }`}
            >
              <Settings className="h-4 w-4 inline mr-2" />
              Ayarlar
            </button>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {/* Products Tab */}
        {activeTab === 'products' && (
          <div>
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-semibold">Ürünler</h2>
              <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
                Yeni Ürün Ekle
              </button>
            </div>

            {products.length === 0 ? (
              <div className="text-center py-12 bg-white rounded-lg border">
                <Package className="h-16 w-16 text-gray-300 mx-auto mb-4" />
                <p className="text-gray-600">Henüz ürün eklenmemiş</p>
              </div>
            ) : (
              <div className="bg-white rounded-lg border">
                <table className="w-full">
                  <thead className="border-b">
                    <tr className="text-left">
                      <th className="px-4 py-3">Ürün</th>
                      <th className="px-4 py-3">Fiyat</th>
                      <th className="px-4 py-3">Stok</th>
                      <th className="px-4 py-3">Durum</th>
                      <th className="px-4 py-3">İşlemler</th>
                    </tr>
                  </thead>
                  <tbody>
                    {products.map((product) => (
                      <tr key={product.id} className="border-b last:border-0">
                        <td className="px-4 py-3">
                          <div className="font-medium">{product.name}</div>
                          <div className="text-sm text-gray-500">{product.sku}</div>
                        </td>
                        <td className="px-4 py-3">{formatPrice(product.price)}</td>
                        <td className="px-4 py-3">{product.stock}</td>
                        <td className="px-4 py-3">
                          <span
                            className={`px-2 py-1 rounded text-xs ${
                              product.isActive
                                ? 'bg-green-100 text-green-700'
                                : 'bg-gray-100 text-gray-700'
                            }`}
                          >
                            {product.isActive ? 'Aktif' : 'Pasif'}
                          </span>
                        </td>
                        <td className="px-4 py-3">
                          <button className="text-blue-600 hover:underline text-sm">
                            Düzenle
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}

        {/* Orders Tab */}
        {activeTab === 'orders' && (
          <div>
            <h2 className="text-xl font-semibold mb-6">Siparişler</h2>

            {orders.length === 0 ? (
              <div className="text-center py-12 bg-white rounded-lg border">
                <ShoppingCart className="h-16 w-16 text-gray-300 mx-auto mb-4" />
                <p className="text-gray-600">Henüz sipariş yok</p>
              </div>
            ) : (
              <div className="bg-white rounded-lg border">
                <table className="w-full">
                  <thead className="border-b">
                    <tr className="text-left">
                      <th className="px-4 py-3">Sipariş No</th>
                      <th className="px-4 py-3">Müşteri</th>
                      <th className="px-4 py-3">Tutar</th>
                      <th className="px-4 py-3">Durum</th>
                      <th className="px-4 py-3">Tarih</th>
                      <th className="px-4 py-3">İşlemler</th>
                    </tr>
                  </thead>
                  <tbody>
                    {orders.map((order) => (
                      <tr key={order.id} className="border-b last:border-0">
                        <td className="px-4 py-3 font-medium">{order.orderNumber}</td>
                        <td className="px-4 py-3">
                          {order.customer.firstName} {order.customer.lastName}
                        </td>
                        <td className="px-4 py-3">{formatPrice(order.total)}</td>
                        <td className="px-4 py-3">
                          <span className="px-2 py-1 rounded text-xs bg-yellow-100 text-yellow-700">
                            {order.status}
                          </span>
                        </td>
                        <td className="px-4 py-3">{formatDate(order.createdAt)}</td>
                        <td className="px-4 py-3">
                          <button className="text-blue-600 hover:underline text-sm">
                            Görüntüle
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}

        {/* Settings Tab */}
        {activeTab === 'settings' && (
          <div className="max-w-2xl">
            <h2 className="text-xl font-semibold mb-6">Mağaza Ayarları</h2>
            <div className="bg-white rounded-lg border p-6 space-y-6">
              <div>
                <label className="block text-sm font-medium mb-2">Mağaza Adı</label>
                <input
                  type="text"
                  defaultValue={tenant.name}
                  className="w-full px-4 py-2 border rounded-lg"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Açıklama</label>
                <textarea
                  defaultValue={tenant.description}
                  className="w-full px-4 py-2 border rounded-lg"
                  rows={3}
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Durum</label>
                <select
                  defaultValue={tenant.isActive ? 'active' : 'inactive'}
                  className="w-full px-4 py-2 border rounded-lg"
                >
                  <option value="active">Aktif</option>
                  <option value="inactive">Pasif</option>
                </select>
              </div>
              <button className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
                Değişiklikleri Kaydet
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
