'use client'

import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import { Mail, MapPin, Phone, Clock, Send } from 'lucide-react'
import { useState } from 'react'

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false)

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <main className="min-h-screen">
      <Navbar />

      <section className="bg-[#FDF3F5] py-16">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-4xl lg:text-5xl font-bold mb-3">تواصل معنا</h1>
          <p className="text-gray-500 text-lg">
            نحب أن نسمع منك! فريق خدمة عملاء BEBROUNA جاهز للإجابة على جميع استفساراتك
          </p>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Info cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            {[
              {
                icon: Mail,
                title: 'البريد الإلكتروني',
                lines: ['care@bebrouna.com', 'orders@bebrouna.com'],
              },
              {
                icon: Phone,
                title: 'الهاتف',
                lines: ['+966 50 123 4567', 'أرقام وواتساب'],
                ltr: true,
              },
              {
                icon: MapPin,
                title: 'العنوان',
                lines: ['الرياض، السعودية', 'حي الملقا'],
              },
              {
                icon: Clock,
                title: 'ساعات العمل',
                lines: ['الأحد - الخميس', '9:00 صباحاً - 9:00 مساءً'],
              },
            ].map((item, i) => (
              <div
                key={i}
                className="bg-white rounded-3xl p-6 shadow-soft text-center hover:-translate-y-1 transition-transform"
              >
                <div className="mx-auto w-14 h-14 bg-pink-100 rounded-full flex items-center justify-center mb-4">
                  <item.icon className="h-6 w-6 text-pink-500" />
                </div>
                <h3 className="font-bold text-gray-800 mb-2">{item.title}</h3>
                {item.lines.map((line, j) => (
                  <p
                    key={j}
                    dir={item.ltr ? 'ltr' : 'rtl'}
                    className="text-sm text-gray-500 leading-relaxed"
                  >
                    {line}
                  </p>
                ))}
              </div>
            ))}
          </div>

          {/* Form */}
          <div className="bg-white rounded-3xl shadow-soft p-6 lg:p-12 max-w-3xl mx-auto">
            {submitted ? (
              <div className="text-center py-12">
                <div className="mx-auto w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mb-6">
                  <Send className="h-7 w-7 text-emerald-500" />
                </div>
                <h2 className="text-2xl font-bold mb-3">تم إرسال رسالتك!</h2>
                <p className="text-gray-500">
                  سنرد عليك خلال 24 ساعة على بريدك الإلكتروني. شكراً لتواصلك مع BEBROUNA.
                </p>
              </div>
            ) : (
              <>
                <h2 className="text-2xl font-bold mb-8 text-center">
                  أرسل لنا رسالة
                </h2>
                <form onSubmit={handleFormSubmit} className="space-y-5">
                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-sm font-medium text-gray-600 mb-2">
                        الاسم الكامل
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="أدخل اسمك"
                        className="w-full bg-[#FAF9F6] border border-[#F0E9DE] rounded-2xl px-5 py-3.5 text-sm outline-none focus:border-pink-300 transition-colors"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-600 mb-2">
                        البريد الإلكتروني
                      </label>
                      <input
                        type="email"
                        required
                        placeholder="example@email.com"
                        className="w-full bg-[#FAF9F6] border border-[#F0E9DE] rounded-2xl px-5 py-3.5 text-sm outline-none focus:border-pink-300 transition-colors"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-600 mb-2">
                      الموضوع
                    </label>
                    <select className="w-full bg-[#FAF9F6] border border-[#F0E9DE] rounded-2xl px-5 py-3.5 text-sm outline-none focus:border-pink-300 transition-colors">
                      <option>استفسار عن منتج</option>
                      <option>حالة طلب</option>
                      <option>الاستبدال والاسترجاع</option>
                      <option>تعاون تجاري</option>
                      <option>اقتراحات وتحسينات</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-600 mb-2">
                      الرسالة
                    </label>
                    <textarea
                      required
                      rows={5}
                      placeholder="اكتب رسالتك هنا..."
                      className="w-full bg-[#FAF9F6] border border-[#F0E9DE] rounded-2xl px-5 py-3.5 text-sm outline-none focus:border-pink-300 transition-colors resize-none"
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full bg-pink-400 hover:bg-pink-500 text-white py-4 rounded-full font-bold text-lg transition-colors shadow-lg shadow-pink-200 flex items-center justify-center gap-2"
                  >
                    إرسال الرسالة
                    <Send className="h-5 w-5" />
                  </button>
                </form>
              </>
            )}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
