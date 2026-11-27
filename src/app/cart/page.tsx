'use client'

import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import { useCart } from '@/context/CartContext'
import Link from 'next/link'
import {
  ShoppingBag,
  Minus,
  Plus,
  Trash2,
  ArrowLeft,
  Check,
} from 'lucide-react'
import { useState } from 'react'

export default function CartPage() {
  const { items, removeFromCart, updateQuantity, clearCart, totalPrice } =
    useCart()
  const [promo, setPromo] = useState('')
  const [promoApplied, setPromoApplied] = useState(false)
  const [checkedOut, setCheckedOut] = useState(false)

  const discount = promoApplied ? Math.round(totalPrice * 0.2) : 0
  const total = totalPrice - discount

  const handleApplyPromo = (e: React.FormEvent) => {
    e.preventDefault()
    if (promo.trim().toUpperCase() === 'BEBROUNA20') {
      setPromoApplied(true)
    }
  }

  const handleCheckout = () => {
    clearCart()
    setCheckedOut(true)
  }

  return (
    <main className="min-h-screen">
      <Navbar />

      {checkedOut ? (
        <CheckoutSuccess onContinue={() => setCheckedOut(false)} />
      ) : (
        <>
          <section className="bg-[#FDF3F5] py-12">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <h1 className="text-4xl font-bold mb-2">سلة التسوق</h1>
              <p className="text-gray-500">
                {items.length === 0
                  ? 'سلتك فارغة حالياً'
                  : `لديك ${items.length} منتج في سلتك`}
              </p>
            </div>
          </section>

          {items.length === 0 ? (
            <EmptyCart />
          ) : (
            <section className="py-14">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid lg:grid-cols-3 gap-8">
                  {/* Items */}
                  <div className="lg:col-span-2">
                    <div className="bg-white rounded-3xl shadow-soft p-6 lg:p-8">
                      <div className="flex items-center justify-between mb-6 pb-6 border-b border-[#F0E9DE]">
                        <h2 className="text-xl font-bold">
                          منتجات السلة ({items.length})
                        </h2>
                        <button
                          onClick={clearCart}
                          className="text-sm text-gray-400 hover:text-pink-500 transition-colors"
                        >
                          تفريغ السلة
                        </button>
                      </div>

                      <div className="space-y-6">
                        {items.map((item, index) => (
                          <div
                            key={index}
                            className="flex flex-col sm:flex-row gap-4 sm:gap-6"
                          >
                            {/* Image */}
                            <Link
                              href={`/products/${item.product.id}`}
                              className="shrink-0"
                            >
                              <div className="w-24 sm:w-28 h-24 sm:h-28 rounded-2xl overflow-hidden bg-gray-100">
                                <img
                                  src={item.product.image}
                                  alt={item.product.name}
                                  className="w-full h-full object-cover"
                                />
                              </div>
                            </Link>

                            {/* Details */}
                            <div className="flex-1">
                              <h3 className="font-bold text-gray-800 mb-1">
                                {item.product.name}
                              </h3>
                              <div className="flex flex-wrap gap-2 text-xs text-gray-400 mb-3">
                                <span>المقاس: {item.selectedSize}</span>
                                <span>•</span>
                                <span>اللون: {item.selectedColor}</span>
                              </div>
                              <p className="font-bold text-pink-500">
                                {item.product.price.toLocaleString('ar-SA')} ر.س
                              </p>
                            </div>

                            {/* Quantity + Remove */}
                            <div className="flex sm:flex-col items-center sm:items-end justify-between gap-3 sm:gap-4 sm:pt-4">
                              <div className="flex items-center border border-[#F0E9DE] rounded-full">
                                <button
                                  onClick={() =>
                                    updateQuantity(index, item.quantity - 1)
                                  }
                                  className="p-2.5 text-gray-500 hover:text-pink-400"
                                  aria-label="إنقاص"
                                >
                                  <Minus className="h-4 w-4" />
                                </button>
                                <span className="w-8 text-center font-bold">
                                  {item.quantity}
                                </span>
                                <button
                                  onClick={() =>
                                    updateQuantity(index, item.quantity + 1)
                                  }
                                  className="p-2.5 text-gray-500 hover:text-pink-400"
                                  aria-label="زيادة"
                                >
                                  <Plus className="h-4 w-4" />
                                </button>
                              </div>
                              <button
                                onClick={() => removeFromCart(index)}
                                className="text-gray-300 hover:text-pink-500 transition-colors p-2"
                                aria-label="إزالة من السلة"
                              >
                                <Trash2 className="h-5 w-5" />
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Summary */}
                  <div>
                    <div className="bg-white rounded-3xl shadow-soft p-6 lg:p-8 sticky top-28">
                      <h2 className="text-xl font-bold mb-6">ملخص الطلب</h2>

                      <form onSubmit={handleApplyPromo} className="mb-6">
                        <label className="text-sm text-gray-500 mb-2 block">
                          كود الخصم
                        </label>
                        <div className="flex gap-2">
                          <input
                            type="text"
                            value={promo}
                            onChange={(e) => setPromo(e.target.value)}
                            placeholder="مثال: BEBROUNA20"
                            className="flex-1 bg-[#FAF9F6] border border-[#F0E9DE] rounded-full px-4 py-2.5 text-sm outline-none focus:border-pink-300"
                            disabled={promoApplied}
                          />
                          <button
                            type="submit"
                            disabled={promoApplied}
                            className="px-5 py-2.5 rounded-full bg-pink-400 text-white text-sm font-medium disabled:bg-gray-300 transition-colors"
                          >
                            {promoApplied ? <Check className="h-4 w-4" /> : 'تطبيق'}
                          </button>
                        </div>
                        {promoApplied && (
                          <p className="text-emerald-500 text-xs mt-2">
                            تم تطبيق خصم 20% بنجاح
                          </p>
                        )}
                      </form>

                      <div className="space-y-3 text-gray-600 mb-6">
                        <div className="flex justify-between">
                          <span>المجموع الفرعي</span>
                          <span className="font-medium">
                            {totalPrice.toLocaleString('ar-SA')} ر.س
                          </span>
                        </div>
                        {promoApplied && (
                          <div className="flex justify-between text-emerald-500">
                            <span>الخصم (20%)</span>
                            <span>- {discount.toLocaleString('ar-SA')} ر.س</span>
                          </div>
                        )}
                        <div className="flex justify-between">
                          <span>الشحن</span>
                          <span>
                            {total >= 300 ? (
                              <span className="text-emerald-500">مجاني</span>
                            ) : (
                              '25 ر.س'
                            )}
                          </span>
                        </div>
                      </div>

                      <div className="border-t border-[#F0E9DE] pt-6 mb-6 flex justify-between items-baseline">
                        <span className="text-lg font-bold">الإجمالي</span>
                        <div className="text-left">
                          <span className="text-2xl font-bold text-pink-500">
                            {(total + (total >= 300 ? 0 : 25)).toLocaleString(
                              'ar-SA'
                            )}
                          </span>{' '}
                          <span className="text-gray-400 text-sm">ر.س</span>
                        </div>
                      </div>

                      <button
                        onClick={handleCheckout}
                        className="w-full bg-pink-400 hover:bg-pink-500 text-white py-4 rounded-full font-bold text-lg transition-colors shadow-lg shadow-pink-200 flex items-center justify-center gap-2"
                      >
                        إتمام الطلب
                        <ArrowLeft className="h-5 w-5" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </section>
          )}

          <Footer />
        </>
      )}
    </main>
  )
}

function EmptyCart() {
  return (
    <section className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-3xl shadow-soft p-12 text-center">
          <div className="mx-auto w-20 h-20 bg-pink-100 rounded-full flex items-center justify-center mb-6">
            <ShoppingBag className="h-10 w-10 text-pink-400" />
          </div>
          <h2 className="text-2xl font-bold mb-3">سلتك فارغة</h2>
          <p className="text-gray-500 mb-8">
            لم تقم بإضافة أي منتجات بعد. ابدأ التسوق واكتشف تشكيلة BEBROUNA.
          </p>
          <Link
            href="/products"
            className="inline-block bg-pink-400 hover:bg-pink-500 text-white px-10 py-4 rounded-full font-medium transition-all shadow-lg shadow-pink-200"
          >
            تصفح المنتجات
          </Link>
        </div>
      </div>
    </section>
  )
}

function CheckoutSuccess({ onContinue }: { onContinue: () => void }) {
  return (
    <section className="py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-3xl shadow-soft p-12 text-center">
          <div className="mx-auto w-20 h-20 bg-emerald-100 rounded-full flex items-center justify-center mb-6">
            <Check className="h-10 w-10 text-emerald-500" />
          </div>
          <h1 className="text-3xl font-bold mb-4">
            تم استلام طلبك بنجاح!
          </h1>
          <p className="text-gray-500 text-lg mb-2">
            شكرنا لك لثقتك في BEBROUNA.
          </p>
          <p className="text-gray-400 mb-8">
            رقم الطلب: <span className="font-bold text-gray-600">BE-20261127</span>
          </p>
          <button
            onClick={onContinue}
            className="bg-pink-400 hover:bg-pink-500 text-white px-10 py-4 rounded-full font-medium transition-all shadow-lg shadow-pink-200"
          >
            المتابعة للتسوق
          </button>
        </div>
      </div>
    </section>
  )
}
