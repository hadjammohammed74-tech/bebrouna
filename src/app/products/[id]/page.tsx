'use client'

import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import { useCart } from '@/context/CartContext'
import { PRODUCTS } from '@/data/products'
import { useParams } from 'next/navigation'
import Link from 'next/link'
import { useState } from 'react'
import {
  ShoppingBag,
  Heart,
  Star,
  Truck,
  ShieldCheck,
  RotateCcw,
  ChevronRight,
  Minus,
  Plus,
} from 'lucide-react'

export default function ProductDetails() {
  const params = useParams()
  const { addToCart, totalItems } = useCart()
  const product = PRODUCTS.find((p) => p.id === Number(params.id))

  const [size, setSize] = useState(product?.sizes[0] || '')
  const [color, setColor] = useState(product?.colors[0]?.name || '')
  const [qty, setQty] = useState(1)
  const [added, setAdded] = useState(false)

  if (!product) {
    return (
      <main className="min-h-screen">
        <Navbar />
        <div className="max-w-7xl mx-auto px-4 py-32 text-center">
          <h1 className="text-3xl font-bold mb-4">المنتج غير موجود</h1>
          <Link href="/products" className="text-pink-400 hover:underline">
            العودة إلى المنتجات
          </Link>
        </div>
        <Footer />
      </main>
    )
  }

  const handleAddToCart = () => {
    addToCart(product, size, color, qty)
    setAdded(true)
    setTimeout(() => setAdded(false), 2000)
  }

  const related = PRODUCTS.filter((p) => p.id !== product.id).slice(0, 4)

  return (
    <main className="min-h-screen">
      <Navbar />

      <section className="py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Breadcrumbs */}
          <nav className="text-sm text-gray-400 mb-8 flex items-center gap-2">
            <Link href="/" className="hover:text-pink-400">الرئيسية</Link>
            <ChevronRight className="h-4 w-4 rotate-180" />
            <Link href="/products" className="hover:text-pink-400">المنتجات</Link>
            <ChevronRight className="h-4 w-4 rotate-180" />
            <span className="text-gray-600">{product.name}</span>
          </nav>

          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
            {/* Image */}
            <div className="aspect-[4/5] rounded-3xl overflow-hidden bg-white shadow-soft lg:sticky lg:top-28">
              <img
                src={product.image}
                alt={product.name}
                className="h-full w-full object-cover"
              />
            </div>

            {/* Info */}
            <div>
              <span className="inline-block bg-pink-100 text-pink-500 text-xs font-bold px-3 py-1 rounded-full mb-4">
                {product.category}
              </span>
              <h1 className="text-3xl lg:text-4xl font-bold mb-4 leading-snug">
                {product.name}
              </h1>

              <div className="flex items-center gap-3 mb-6">
                <div className="flex items-center gap-1 text-amber-400">
                  <Star className="h-5 w-5 fill-current" />
                  <span className="font-bold text-gray-700">{product.rating}</span>
                </div>
                <span className="text-sm text-gray-400">
                  ({product.reviewsCount} تقييم)
                </span>
                <span className="text-sm text-gray-400">•</span>
                <span className="text-sm text-emerald-500">متوفر</span>
              </div>

              <p className="text-gray-600 leading-relaxed mb-8 text-lg">
                {product.description}
              </p>

              <div className="flex items-baseline gap-2 mb-8">
                <span className="text-4xl font-bold text-pink-500">
                  {product.price.toLocaleString('ar-SA')}
                </span>
                <span className="text-gray-400">ر.س</span>
                <span className="text-sm text-gray-400 line-through mr-4">
                  {Math.round(product.price * 1.2).toLocaleString('ar-SA')} ر.س
                </span>
                <span className="bg-pink-100 text-pink-500 text-xs font-bold px-2 py-1 rounded-full">
                  خصم 20%
                </span>
              </div>

              {/* Color */}
              <div className="mb-8">
                <h3 className="font-bold text-gray-700 mb-4">
                  اللون: <span className="text-gray-500">{color}</span>
                </h3>
                <div className="flex gap-3">
                  {product.colors.map((c) => (
                    <button
                      key={c.name}
                      onClick={() => setColor(c.name)}
                      title={c.name}
                      className={`h-10 w-10 rounded-full border-2 transition-all ${
                        color === c.name
                          ? 'border-pink-400 ring-2 ring-pink-200 ring-offset-2'
                          : 'border-white shadow'
                      }`}
                      style={{ backgroundColor: c.hex }}
                      aria-label={c.name}
                    />
                  ))}
                </div>
              </div>

              {/* Size */}
              <div className="mb-8">
                <h3 className="font-bold text-gray-700 mb-4">
                  المقاس: <span className="text-gray-500">{size}</span>
                </h3>
                <div className="flex flex-wrap gap-2">
                  {product.sizes.map((s) => (
                    <button
                      key={s}
                      onClick={() => setSize(s)}
                      className={`px-5 py-2.5 rounded-full border text-sm font-medium transition-colors ${
                        size === s
                          ? 'border-pink-400 bg-pink-50 text-pink-500'
                          : 'border-[#F0E9DE] bg-white text-gray-600 hover:border-pink-300'
                      }`}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>

              {/* Quantity + Add to Cart */}
              <div className="flex flex-wrap gap-4 mb-10">
                <div className="flex items-center border border-[#F0E9DE] rounded-full bg-white">
                  <button
                    onClick={() => setQty(Math.max(1, qty - 1))}
                    className="p-3 text-gray-500 hover:text-pink-400"
                    aria-label="إنقاص"
                  >
                    <Minus className="h-4 w-4" />
                  </button>
                  <span className="w-10 text-center font-bold">{qty}</span>
                  <button
                    onClick={() => setQty(qty + 1)}
                    className="p-3 text-gray-500 hover:text-pink-400"
                    aria-label="زيادة"
                  >
                    <Plus className="h-4 w-4" />
                  </button>
                </div>
                <button
                  onClick={handleAddToCart}
                  className={`flex-1 min-w-[200px] py-4 rounded-full font-bold text-lg transition-all flex items-center justify-center gap-2 ${
                    added
                      ? 'bg-emerald-500 text-white'
                      : 'bg-pink-400 hover:bg-pink-500 text-white shadow-lg shadow-pink-200'
                  }`}
                >
                  <ShoppingBag className="h-5 w-5" />
                  {added ? 'تمت الإضافة للسلة' : 'أضف إلى السلة'}
                </button>
                <button
                  className="p-4 rounded-full border border-[#F0E9DE] bg-white text-gray-400 hover:text-pink-500 hover:border-pink-300 transition-colors"
                  aria-label="المفضلة"
                >
                  <Heart className="h-6 w-6" />
                </button>
              </div>

              {/* Trust badges */}
              <div className="grid grid-cols-3 gap-3">
                {[
                  { icon: Truck, label: 'شحن مجاني فوق 300 ر.س' },
                  { icon: ShieldCheck, label: 'قطن طبيعي 100%' },
                  { icon: RotateCcw, label: 'استبدال خلال 14 يوم' },
                ].map((t, i) => (
                  <div
                    key={i}
                    className="bg-[#FAF9F6] rounded-2xl p-4 flex flex-col items-center gap-2 text-center"
                  >
                    <t.icon className="h-5 w-5 text-pink-400" />
                    <span className="text-xs text-gray-500">{t.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Related */}
      <section className="py-16 bg-[#FAF9F6]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between mb-10">
            <div>
              <span className="text-pink-400 font-medium text-sm">قد يعجبك أيضاً</span>
              <h2 className="text-2xl lg:text-3xl font-bold mt-2">منتجات مرتبطة</h2>
            </div>
          </div>
          <RelatedGrid related={related} />
        </div>
      </section>

      <Footer />

      {/* Floating cart indicator */}
      {totalItems > 0 && (
        <Link
          href="/cart"
          className="fixed bottom-6 left-6 z-50 bg-pink-400 text-white rounded-full px-5 py-3 shadow-soft flex items-center gap-2 hover:bg-pink-500 transition-colors"
        >
          <ShoppingBag className="h-5 w-5" />
          <span className="font-bold">{totalItems}</span>
          <span className="text-sm">عرض السلة</span>
        </Link>
      )}
    </main>
  )
}

function RelatedGrid({ related }: { related: typeof PRODUCTS }) {
  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
      {related.map((p) => (
        <Link
          key={p.id}
          href={`/products/${p.id}`}
          className="block group rounded-3xl overflow-hidden bg-white shadow-soft"
        >
          <div className="aspect-[4/5] overflow-hidden">
            <img
              src={p.image}
              alt={p.name}
              className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
          </div>
          <div className="p-4">
            <h3 className="font-semibold text-gray-800 text-sm mb-1 line-clamp-1">
              {p.name}
            </h3>
            <p className="font-bold text-pink-500">
              {p.price.toLocaleString('ar-SA')} ر.س
            </p>
          </div>
        </Link>
      ))}
    </div>
  )
}
