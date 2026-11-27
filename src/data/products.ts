export type Product = {
  id: number
  name: string
  price: number
  category: string
  image: string
  description: string
  badge?: string
  rating: number
  reviewsCount: number
  sizes: string[]
  colors: { name: string; hex: string }[]
}

export const PRODUCTS: Product[] = [
  {
    id: 1,
    name: 'فستان صيفي مطرز بالزهور',
    price: 189,
    category: 'بنات',
    image: 'https://images.unsplash.com/photo-1518831959646-742c3a14ebf7?auto=format&fit=crop&q=80&w=800',
    description: 'فستان صيفي أنيق مصنوع من القطن الناعم 100%، مزين بتطريز رقيق بالزهور الوردية. مثالي للمناسبات والأجواء الصيفية.',
    badge: 'الأكثر مبيعاً',
    rating: 4.9,
    reviewsCount: 28,
    sizes: ['0-3 أشهر', '3-6 أشهر', '6-12 شهر', '12-18 شهر'],
    colors: [
      { name: 'وردي ناعم', hex: '#FFD1DC' },
      { name: 'أبيض عاجي', hex: '#FFFDD0' },
    ],
  },
  {
    id: 2,
    name: 'طقم ولادي كلاسيكي كتان (3 قطع)',
    price: 245,
    category: 'أولاد',
    image: 'https://images.unsplash.com/photo-1519702777450-42f16213effe?auto=format&fit=crop&q=80&w=800',
    description: 'طقم فاخر يتكون من قميص كتان طبيعي، بنطال بيج مريح، وحمالات كلاسيكية. خيار راقٍ للمناسبات والأعياد.',
    badge: 'جديد',
    rating: 5.0,
    reviewsCount: 14,
    sizes: ['6-12 شهر', '12-18 شهر', '2-3 سنوات', '3-4 سنوات'],
    colors: [
      { name: 'بيج فاتح', hex: '#F5F5DC' },
      { name: 'أزرق سماوي', hex: '#E0F7FA' },
    ],
  },
  {
    id: 3,
    name: 'حذاء بيبي جلد طبيعي ناعم',
    price: 110,
    category: 'أحذية',
    image: 'https://images.unsplash.com/photo-1560506840-ec148e82a604?auto=format&fit=crop&q=80&w=800',
    description: 'حذاء رضع مصنوع من جلد طبيعي ناعم جداً لحماية قدم الطفل وتوفير المرونة الكاملة أثناء الحركة الأولى.',
    rating: 4.8,
    reviewsCount: 42,
    sizes: ['16', '17', '18', '19'],
    colors: [
      { name: 'بيج كلاسيك', hex: '#E6D7C3' },
      { name: 'وردي', hex: '#F4C2C2' },
      { name: 'أبيض', hex: '#FFFFFF' },
    ],
  },
  {
    id: 4,
    name: 'قبعة وقفازات صوفية ناعمة',
    price: 65,
    category: 'إكسسوارات',
    image: 'https://images.unsplash.com/photo-1522771935876-2497116a524e?auto=format&fit=crop&q=80&w=800',
    description: 'مجموعة قبعة وقفازات حياكة يدوية ناعمة توفر الدفء والأناقة في الأيام الباردة.',
    rating: 4.7,
    reviewsCount: 19,
    sizes: ['مقاس موحد (0-12 شهر)'],
    colors: [
      { name: 'وردي بادور', hex: '#FFD1DC' },
      { name: 'سيمون', hex: '#FFDAD5' },
    ],
  },
  {
    id: 5,
    name: 'بيجامة حديثي الولادة قطن عضوية',
    price: 135,
    category: 'حديثي الولادة',
    image: 'https://images.unsplash.com/photo-1555041469-a586198615ba?auto=format&fit=crop&q=80&w=800',
    description: 'أوفرول شامل لحديثي الولادة من قطن عضوي خالٍ من المواد الكيميائية، لطيف على أرق البشرات.',
    badge: 'قطن عضوي',
    rating: 4.9,
    reviewsCount: 35,
    sizes: ['حديث الولادة', '0-3 أشهر', '3-6 أشهر'],
    colors: [
      { name: 'أبيض ناصع', hex: '#FFFFFF' },
      { name: 'بيج دافئ', hex: '#F3E5AB' },
    ],
  },
  {
    id: 6,
    name: 'جاكيت صوف بناتي كابوشون',
    price: 195,
    category: 'بنات',
    image: 'https://images.unsplash.com/photo-1543852786-1cf6624b9987?auto=format&fit=crop&q=80&w=800',
    description: 'جاكيت أنيق بأزرار خشبية وغطاء رأس لطيف، يمنح طفلتك دفئاً ومظهراً مميزاً.',
    rating: 4.8,
    reviewsCount: 22,
    sizes: ['1-2 سنة', '2-3 سنوات', '3-4 سنوات'],
    colors: [
      { name: 'وردي خشب الورد', hex: '#C08081' },
      { name: 'كرييم', hex: '#FFFDD0' },
    ],
  },
]
