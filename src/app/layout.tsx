import type { Metadata } from 'next'
import './globals.css'
import { CartProvider } from '@/context/CartContext'

export const metadata: Metadata = {
  title: 'BEBROUNA بيبرونا | ملابس وأكسسوارات أطفال راقية',
  description:
    'متجر BEBROUNA بيبرونا لملابس وأكسسوارات الأطفال. قطن طبيعي، تصاميم عصرية، وتوصيل سريع لجميع أنحاء المملكة.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="ar" dir="rtl">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Tajawal:wght@300;400;500;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-[#FAF9F6] text-[#4A4A4A] font-tajawal antialiased">
        <CartProvider>{children}</CartProvider>
      </body>
    </html>
  )
}
