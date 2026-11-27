import Link from 'next/link'
import { Instagram, Twitter, Mail, MapPin, Phone } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="bg-[#FAF9F6] border-t border-[#F0E9DE] pt-16 pb-8 text-[#4A4A4A]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div>
            <Link href="/" className="text-2xl font-bold tracking-tight inline-block mb-4">
              <span className="text-pink-400">BE</span>BROUNA
            </Link>
            <p className="text-gray-500 leading-relaxed text-sm mb-6">
              وجهتكم الأولى لأناقة وراحة أطفالكم. نختار أجود الأقمشة الطبيعية لنقدم قطعاً مميزة تليق بأميرك وأميرتك الصغيرة.
            </p>
            <div className="flex space-x-4 space-x-reverse text-gray-400">
              <a href="#" className="hover:text-pink-400 transition-colors">
                <Instagram className="h-5 w-5" />
              </a>
              <a href="#" className="hover:text-pink-400 transition-colors">
                <Twitter className="h-5 w-5" />
              </a>
              <a href="mailto:info@bebrouna.com" className="hover:text-pink-400 transition-colors">
                <Mail className="h-5 w-5" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-bold text-lg mb-6">روابط سريعة</h4>
            <ul className="space-y-3 text-gray-500 text-sm">
              <li><Link href="/" className="hover:text-pink-400 transition-colors">الرئيسية</Link></li>
              <li><Link href="/products" className="hover:text-pink-400 transition-colors">جميع المنتجات</Link></li>
              <li><Link href="/cart" className="hover:text-pink-400 transition-colors">سلة التسوق</Link></li>
              <li><Link href="/contact" className="hover:text-pink-400 transition-colors">تواصل معنا</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-lg mb-6">خدمة العملاء</h4>
            <ul className="space-y-3 text-gray-500 text-sm">
              <li><Link href="/contact" className="hover:text-pink-400 transition-colors">سياسة الاستبدال والاسترجاع</Link></li>
              <li><Link href="/contact" className="hover:text-pink-400 transition-colors">الشحن والتوصيل</Link></li>
              <li><Link href="/contact" className="hover:text-pink-400 transition-colors">دليل المقاسات</Link></li>
              <li><Link href="/contact" className="hover:text-pink-400 transition-colors">الأسئلة الشائعة</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-lg mb-6">تواصل معنا</h4>
            <ul className="space-y-4 text-gray-500 text-sm">
              <li className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-pink-400 shrink-0" />
                <span>الرياض، المملكة العربية السعودية</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-5 w-5 text-pink-400 shrink-0" />
                <span dir="ltr">+966 50 123 4567</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-5 w-5 text-pink-400 shrink-0" />
                <span>care@bebrouna.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-[#F0E9DE] pt-8 text-center text-gray-400 text-sm">
          <p>© {new Date().getFullYear()} BEBROUNA بيبرونا. جميع الحقوق محفوظة.</p>
        </div>
      </div>
    </footer>
  )
}
