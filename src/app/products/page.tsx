'use client'

import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import ProductCard from '@/components/ProductCard'
import { PRODUCTS } from '@/data/products'
import { usePathname, useRouter } from 'next/navigation'
import { useState, useEffect } from 'react'
import { Search } from 'lucide-react'

const CATEGORIES = ['الكل', 'بنات', 'أولاد', 'حديثي الولادة', 'أحذية', 'إكسسوارات']

export default function ProductsPage() {
  const router = useRouter()
  const pathname = usePathname()
  const [category, setCategory] = useState('الكل')
  const [query, setQuery] = useState('')

  // Read initial category from URL
  useEffect(() => {
    if (pathname === '/products') {
      const params = new URLSearchParams(window.location.search)
      const cat = params.get('category')
      if (cat && CATEGORIES.includes(cat)) setCategory(cat)
    }
  }, [pathname])

  const filtered = PRODUCTS.filter((p) => {
    const matchesCategory = category === 'الكل' || p.category === category
    const matchesQuery = !query || p.name.includes(query)
    return matchesCategory && matchesQuery
  })

  const handleCategoryChange = (cat: string) => {
    setCategory(cat)
    if (cat === 'الكل') {
      router.push('/products')
    } else {
      router.push(`/products?category=${encodeURIComponent(cat)}`)
    }
  }

  return (
    <main className="min-h-screen">
      <Navbar />

      <section className="bg-[#FDF3F5] py-16">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-4xl lg:text-5xl font-bold mb-3">
            تشكيلة <span className="text-pink-400">BEBROUNA</span>
          </h1>
          <p className="text-gray-500">ملابس وأكسسوارات مختارة بعناية لأطفالك الصغار</p>
        </div>
      </section>

      <section className="py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Filters */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-10">
            <div className="flex flex-wrap gap-2">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  onClick={() => handleCategoryChange(cat)}
                  className={`px-5 py-2.5 rounded-full text-sm font-medium transition-colors ${
                    category === cat
                      ? 'bg-pink-400 text-white'
                      : 'bg-white text-gray-600 hover:bg-pink-50'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
            <div className="relative w-full lg:w-64">
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="ابحث عن منتج..."
                className="w-full bg-white border border-[#F0E9DE] rounded-full py-3 pr-11 pl-4 text-sm outline-none focus:border-pink-300 transition-colors"
              />
              <Search className="absolute right-4 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
            </div>
          </div>

          <p className="text-sm text-gray-400 mb-6">{filtered.length} منتج</p>

          {/* Grid */}
          {filtered.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 lg:gap-8">
              {filtered.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="text-center py-20 bg-white rounded-3xl">
              <p className="text-gray-400 text-lg">لا توجد نتائج مطابقة</p>
            </div>
          )}
        </div>
      </section>

      <Footer />
    </main>
  )
}
