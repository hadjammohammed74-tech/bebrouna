'use client'

import Link from 'next/link'
import { useState } from 'react'
import { ShoppingBag, Search, Menu, X, Heart } from 'lucide-react'
import { useCart } from '@/context/CartContext'

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const { totalItems } = useCart()

  return (
    <nav className="bg-white/90 backdrop-blur-md sticky top-0 z-50 border-b border-[#F0E9DE]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">
          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="text-gray-700 p-2 focus:outline-none"
              aria-label="القائمة"
            >
              {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>

          {/* Navigation Links - Desktop */}
          <div className="hidden md:flex space-x-8 space-x-reverse font-medium text-gray-700">
            <Link href="/" className="hover:text-pink-400 transition-colors py-2">
              الرئيسية
            </Link>
            <Link href="/products" className="hover:text-pink-400 transition-colors py-2">
              المنتجات
            </Link>
            <Link href="/contact" className="hover:text-pink-400 transition-colors py-2">
              تواصل معنا
            </Link>
          </div>

          {/* Logo */}
          <div className="flex-shrink-0 flex flex-col items-center">
            <Link href="/" className="text-3xl font-bold tracking-tight text-[#4A4A4A] flex items-center gap-1">
              <span className="text-pink-400">BE</span>BROUNA
            </Link>
            <span className="text-[10px] tracking-[0.3em] text-pink-400 font-semibold uppercase -mt-1">
              بيبرونا للأطفال
            </span>
          </div>

          {/* Icons */}
          <div className="flex items-center space-x-5 space-x-reverse">
            <Link href="/products" className="text-gray-700 hover:text-pink-400 transition-colors p-1">
              <Search className="h-5 w-5" />
            </Link>

            <Link href="/cart" className="text-gray-700 hover:text-pink-400 transition-colors p-1 relative">
              <ShoppingBag className="h-5 w-5" />
              {totalItems > 0 && (
                <span className="absolute -top-1 -right-1 bg-pink-400 text-white text-[10px] font-bold rounded-full h-4 w-4 flex items-center justify-center">
                  {totalItems}
                </span>
              )}
            </Link>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-b border-[#F0E9DE] px-4 pt-2 pb-6 space-y-3 font-medium">
          <Link
            href="/"
            onClick={() => setMobileMenuOpen(false)}
            className="block text-gray-700 hover:text-pink-400 py-2"
          >
            الرئيسية
          </Link>
          <Link
            href="/products"
            onClick={() => setMobileMenuOpen(false)}
            className="block text-gray-700 hover:text-pink-400 py-2"
          >
            المنتجات
          </Link>
          <Link
            href="/contact"
            onClick={() => setMobileMenuOpen(false)}
            className="block text-gray-700 hover:text-pink-400 py-2"
          >
            تواصل معنا
          </Link>
        </div>
      )}
    </nav>
  )
}
