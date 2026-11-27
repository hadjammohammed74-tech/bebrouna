'use client'

import Link from 'next/link'
import { Heart, ShoppingBag } from 'lucide-react'
import { Product } from '@/data/products'

export default function ProductCard({ product }: { product: Product }) {
  return (
    <div className="group">
      <Link
        href={`/products/${product.id}`}
        className="block relative aspect-[4/5] rounded-3xl overflow-hidden bg-white shadow-soft"
      >
        <img
          src={product.image}
          alt={product.name}
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        {product.badge && (
          <span className="absolute top-4 right-4 bg-white/90 text-pink-500 text-xs font-bold px-3 py-1.5 rounded-full backdrop-blur-sm">
            {product.badge}
          </span>
        )}
        <span className="absolute bottom-4 left-4 right-4">
          <button
            type="button"
            aria-label="أضف إلى السلة"
            className="w-full bg-white/90 backdrop-blur-sm text-gray-800 py-3 rounded-xl translate-y-12 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300 font-medium flex items-center justify-center gap-2 hover:bg-pink-400 hover:text-white"
            onClick={(e) => e.preventDefault()}
          >
            <ShoppingBag className="h-4 w-4" />
            أضف إلى السلة
          </button>
        </span>
        <button
          type="button"
          aria-label="أضف إلى المفضلة"
          className="absolute top-4 left-4 bg-white/80 backdrop-blur-sm rounded-full p-2.5 text-gray-400 hover:text-pink-500 transition-colors"
        >
          <Heart className="h-4 w-4" />
        </button>
      </Link>
      <div className="pt-4 text-right">
        <p className="text-xs text-gray-400 mb-1">{product.category}</p>
        <h3 className="font-semibold text-gray-800 mb-1 hover:text-pink-500 transition-colors">
          {product.name}
        </h3>
        <div className="flex items-center gap-2">
          <span className="text-lg font-bold text-pink-500">
            {product.price.toLocaleString('ar-SA')}
          </span>
          <span className="text-sm text-gray-400">ر.س</span>
          <span className="mr-auto text-xs text-amber-500">★ {product.rating}</span>
        </div>
      </div>
    </div>
  )
}
