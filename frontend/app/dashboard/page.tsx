'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { Store, Plus, Settings, LogOut } from 'lucide-react'
import api from '@/lib/api'
import { useAuthStore, useTenantStore } from '@/lib/store'

interface Tenant {
  id: string
  name: string
  slug: string
  description?: string
  logo?: string
  isActive: boolean
  _count?: {
    products: number
    orders: number
    customers: number
  }
}

export default function DashboardPage() {
  const router = useRouter()
  const { user, logout } = useAuthStore()
  const { setTenants, setCurrentTenant } = useTenantStore()
  const [tenants, setLocalTenants] = useState<Tenant[]>([])
  const [loading, setLoading] = useState(true)
  const [showCreateModal, setShowCreateModal] = useState(false)
  const [createForm, setCreateForm] = useState({
    name: '',
    slug: '',
    description: '',
  })

  useEffect(() => {
    if (!user) {
      router.push('/auth/login')
      return
    }
    fetchTenants()
  }, [user])

  const fetchTenants = async () => {
    try {
      const response = await api.get('/tenants')
      setLocalTenants(response.data)
      setTenants(response.data)
    } catch (error) {
      console.error('Mağazalar yüklenemedi:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleCreateStore = async (e: React.FormEvent) => {
    e.preventDefault()
    try {
      await api.post('/tenants', createForm)
      setShowCreateModal(false)
      setCreateForm({ name: '', slug: '', description: '' })
      fetchTenants()
    } catch (error: any) {
      alert(error.response?.data?.message || 'Mağaza oluşturulamadı')
    }
  }

  const handleLogout = () => {
    logout()
    router.push('/')
  }

  const handleSlugChange = (name: string) => {
    const slug = name
      .toLowerCase()
      .replace(/[çÇ]/g, 'c')
      .replace(/[ğĞ]/g, 'g')
      .replace(/[ıİ]/g, 'i')
      .replace(/[öÖ]/g, 'o')
      .replace(/[şŞ]/g, 's')
      .replace(/[üÜ]/g, 'u')
      .replace(/[^a-z0-9\s-]/g, '')
      .replace(/\s+/g, '-')
    return slug
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Yükleniyor...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <Store className="h-8 w-8 text-blue-600" />
            <span className="text-2xl font-bold">Ikas Panel</span>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-gray-700">
              Merhaba, {user?.firstName || user?.email}
            </span>
            <button
              onClick={handleLogout}
              className="flex items-center gap-2 px-4 py-2 text-red-600 hover:bg-red-50 rounded-lg"
            >
              <LogOut className="h-4 w-4" />
              Çıkış
            </button>
          </div>
        </div>
      </header>

      {/* Content */}
      <div className="container mx-auto px-4 py-8">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold">Mağazalarım</h1>
          <button
            onClick={() => setShowCreateModal(true)}
            className="flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
          >
            <Plus className="h-5 w-5" />
            Yeni Mağaza Oluştur
          </button>
        </div>

        {/* Stores Grid */}
        {tenants.length === 0 ? (
          <div className="text-center py-12">
            <Store className="h-16 w-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-700 mb-2">
              Henüz mağazanız yok
            </h3>
            <p className="text-gray-500 mb-6">
              İlk mağazanızı oluşturun ve satışa başlayın!
            </p>
            <button
              onClick={() => setShowCreateModal(true)}
              className="inline-flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
            >
              <Plus className="h-5 w-5" />
              Mağaza Oluştur
            </button>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {tenants.map((tenant) => (
              <div
                key={tenant.id}
                className="bg-white rounded-lg shadow-sm border p-6 hover:shadow-md transition"
              >
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="text-xl font-semibold mb-1">{tenant.name}</h3>
                    <p className="text-sm text-gray-500">{tenant.slug}.ikas.com</p>
                  </div>
                  <span
                    className={`px-2 py-1 rounded text-xs ${
                      tenant.isActive
                        ? 'bg-green-100 text-green-700'
                        : 'bg-gray-100 text-gray-700'
                    }`}
                  >
                    {tenant.isActive ? 'Aktif' : 'Pasif'}
                  </span>
                </div>

                {tenant.description && (
                  <p className="text-gray-600 text-sm mb-4">{tenant.description}</p>
                )}

                <div className="grid grid-cols-3 gap-4 mb-4 text-center">
                  <div>
                    <div className="text-2xl font-bold text-blue-600">
                      {tenant._count?.products || 0}
                    </div>
                    <div className="text-xs text-gray-500">Ürün</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-green-600">
                      {tenant._count?.orders || 0}
                    </div>
                    <div className="text-xs text-gray-500">Sipariş</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-purple-600">
                      {tenant._count?.customers || 0}
                    </div>
                    <div className="text-xs text-gray-500">Müşteri</div>
                  </div>
                </div>

                <div className="flex gap-2">
                  <Link
                    href={`/dashboard/${tenant.id}`}
                    className="flex-1 text-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                  >
                    Yönet
                  </Link>
                  <Link
                    href={`/store/${tenant.slug}`}
                    target="_blank"
                    className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50"
                  >
                    Görüntüle
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Create Store Modal */}
      {showCreateModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg max-w-md w-full p-6">
            <h2 className="text-2xl font-bold mb-4">Yeni Mağaza Oluştur</h2>
            <form onSubmit={handleCreateStore} className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2">
                  Mağaza Adı *
                </label>
                <input
                  type="text"
                  required
                  value={createForm.name}
                  onChange={(e) => {
                    setCreateForm({
                      ...createForm,
                      name: e.target.value,
                      slug: handleSlugChange(e.target.value),
                    })
                  }}
                  className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Örn: Benim Mağazam"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">
                  Mağaza URL'i *
                </label>
                <div className="flex">
                  <input
                    type="text"
                    required
                    value={createForm.slug}
                    onChange={(e) =>
                      setCreateForm({ ...createForm, slug: e.target.value })
                    }
                    className="flex-1 px-4 py-2 border rounded-l-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="magazam"
                  />
                  <span className="px-4 py-2 bg-gray-100 border border-l-0 rounded-r-lg text-gray-600">
                    .ikas.com
                  </span>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">
                  Açıklama
                </label>
                <textarea
                  value={createForm.description}
                  onChange={(e) =>
                    setCreateForm({ ...createForm, description: e.target.value })
                  }
                  className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  rows={3}
                  placeholder="Mağazanız hakkında kısa bir açıklama"
                />
              </div>

              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setShowCreateModal(false)}
                  className="flex-1 px-4 py-2 border rounded-lg hover:bg-gray-50"
                >
                  İptal
                </button>
                <button
                  type="submit"
                  className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                >
                  Oluştur
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}
