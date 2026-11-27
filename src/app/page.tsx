import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import Link from 'next/link'
import { ArrowLeft, Heart, Truck, ShieldCheck, Sparkles } from 'lucide-react'
import { PRODUCTS } from '@/data/products'
import ProductCard from '@/components/ProductCard'

export default function Home() {
  const featuredProducts = PRODUCTS.slice(0, 4)

  return (
    <main className="min-h-screen">
      <Navbar />

      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-[#FFF5F7]">
          <div className="absolute inset-0 opacity-60">
            <img
              src="https://images.unsplash.com/photo-1519702777450-42f16213effe?auto=format&fit=crop&q=80&w=1600"
              alt="عائلة سعيدة"
              className="h-full w-full object-cover object-top"
            />
          </div>
          <div className="absolute inset-0 bg-gradient-to-l from-[#FFF5F7] via-[#FFF5F7]/80 to-transparent" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 lg:py-40">
          <div className="max-w-xl text-right">
            <span className="inline-block bg-pink-100 text-pink-500 text-sm font-medium px-4 py-1.5 rounded-full mb-6">
              موسم الربيع ٢٠٢٦
            </span>
            <h1 className="text-5xl lg:text-6xl font-bold text-[#4A4A4A] mb-6 leading-tight">
              أناقة طفلك تبدأ من{' '}
              <span className="text-pink-400">BEBROUNA</span>
            </h1>
            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              تشكيلة مختارة بعناية من أرقى ملابس وأكسسوارات الأطفال من أقمشة طبيعية
              لطيفة على البشرة، لتصاميم تناسب كل مرحلة من مراحل نموهم.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href="/products"
                className="bg-pink-400 hover:bg-pink-500 text-white px-10 py-4 rounded-full text-lg font-medium transition-all shadow-lg shadow-pink-200/50 flex items-center justify-center gap-2"
              >
                تسوق الآن
                <ArrowLeft className="h-5 w-5" />
              </Link>
              <Link
                href="/products?category=بنات"
                className="bg-white/80 backdrop-blur border border-[#F0E9DE] text-gray-700 hover:bg-white px-10 py-4 rounded-full text-lg font-medium transition-all flex items-center justify-center"
              >
                قسم البنات
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="bg-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
            <div className="flex items-center gap-4 p-6 rounded-2xl bg-[#FAF9F6]">
              <div className="bg-pink-100 rounded-full p-3 text-pink-500">
                <Truck className="h-6 w-6" />
              </div>
              <div>
                <h3 className="font-bold text-gray-800">شحن مجاني</h3>
                <p className="text-sm text-gray-500">للطلبات فوق 300 ر.س</p>
              </div>
            </div>
            <div className="flex items-center gap-4 p-6 rounded-2xl bg-[#FAF9F6]">
              <div className="bg-pink-100 rounded-full p-3 text-pink-500">
                <ShieldCheck className="h-6 w-6" />
              </div>
              <div>
                <h3 className="font-bold text-gray-800">قطن طبيعي 100%</h3>
                <p className="text-sm text-gray-500">لطيف على بشرة الأطفال</p>
              </div>
            </div>
            <div className="flex items-center gap-4 p-6 rounded-2xl bg-[#FAF9F6]">
              <div className="bg-pink-100 rounded-full p-3 text-pink-500">
                <Heart className="h-6 w-6" />
              </div>
              <div>
                <h3 className="font-bold text-gray-800">استبدال سهل</h3>
                <p className="text-sm text-gray-500">خلال ١٤ يوماً من الاستلام</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-20 bg-[#FAF9F6]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between mb-10">
            <div>
              <span className="text-pink-400 font-medium text-sm">تسوق حسب القسم</span>
              <h2 className="text-3xl lg:text-4xl font-bold mt-2">أقسام BEBROUNA</h2>
            </div>
            <Link
              href="/products"
              className="hidden sm:flex text-pink-400 font-medium items-center gap-1 hover:gap-2 transition-all"
            >
              عرض الكل
              <ArrowLeft className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 lg:gap-6">
            {[
              { name: 'بنات', count: 48, img: 'https://images.unsplash.com/photo-1518831959646-742c3a14ebf7?auto=format&fit=crop&q=80&w=600' },
              { name: 'أولاد', count: 36, img: 'https://images.unsplash.com/photo-1519702777450-42f16213effe?auto=format&fit=crop&q=80&w=600' },
              { name: 'حديثي الولادة', count: 24, img: 'https://images.unsplash.com/photo-1555041469-a586198615ba?auto=format&fit=crop&q=80&w=600' },
              { name: 'إكسسوارات', count: 52, img: 'https://images.unsplash.com/photo-1560506840-ec148e82a604?auto=format&fit=crop&q=80&w=600' },
            ].map((cat) => (
              <Link
                key={cat.name}
                href={`/products?category=${encodeURIComponent(cat.name)}`}
                className="group relative aspect-[4/5] rounded-3xl overflow-hidden"
              >
                <img
                  src={cat.img}
                  alt={cat.name}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/10 to-transparent" />
                <div className="absolute bottom-0 inset-x-0 p-5">
                  <h3 className="text-white text-xl font-bold">{cat.name}</h3>
                  <p className="text-white/80 text-sm">{cat.count} منتج</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* New Arrivals */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-10">
            <div>
              <span className="text-pink-400 font-medium text-sm">وصل حديثاً</span>
              <h2 className="text-3xl lg:text-4xl font-bold mt-2">منتجاتنا المميزة</h2>
            </div>
            <Link
              href="/products"
              className="flex text-pink-400 font-medium items-center gap-1 hover:gap-2 transition-all"
            >
              عرض الكل
              <ArrowLeft className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Promo Banner */}
      <section className="bg-[#FDF3F5] py-20">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <Sparkles className="h-10 w-10 text-pink-400 mx-auto mb-6" />
          <h2 className="text-3xl lg:text-4xl font-bold mb-4">
            خصم 20% على تشكيلة الربيع
          </h2>
          <p className="text-gray-600 text-lg mb-8">
            استخدم كود <span className="font-bold text-pink-500 bg-pink-100 px-2 py-1 rounded">BEBROUNA20</span> عند إتمام الطلب
          </p>
          <Link
            href="/products"
            className="inline-block bg-[#4A4A4A] hover:bg-black text-white px-10 py-4 rounded-full font-medium transition-colors"
          >
            اكتشف العروض
          </Link>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-[#FAF9F6]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <span className="text-pink-400 font-medium text-sm">آراء عملائنا</span>
            <h2 className="text-3xl lg:text-4xl font-bold mt-2">ماذا يقولون عنا</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { name: 'أم عبدالله', text: 'الجودة ممتازة والقماش ناعم جداً على بشرة طفلي. الطلب وصلني بسرعة والتغليف كان رائعاً.' },
              { name: 'سارة', text: 'تصاميم جميلة جداً وألوان هادئة تناسب ذوقنا. أتمنى المزيد من مقاسات الأطفال الأكبر.' },
              { name: 'أم ليان', text: 'خدمتهم ممتازة ومتابعة سريعة لأي استفسار. الفستان الذي طلبته لطفلتى كان أجمل من الصورة!' },
            ].map((t, i) => (
              <div key={i} className="bg-white rounded-3xl p-8 shadow-soft">
                <div className="text-4xl text-pink-200 font-serif leading-none mb-4">"</div>
                <p className="text-gray-600 leading-relaxed mb-6">{t.text}</p>
                <div className="flex items-center gap-3">
                  <div className="bg-pink-100 rounded-full h-10 w-10 flex items-center justify-center text-pink-500 font-bold">
                    {t.name[0]}
                  </div>
                  <div>
                    <p className="font-bold text-sm">{t.name}</p>
                    <p className="text-xs text-gray-400">عميلة موثوقة</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
