export const categories = [
  { name: 'Cleansers', note: 'Gentle & Effective', image: '/lume-cleanser.png' },
  { name: 'Serums', note: 'Targeted Care', image: '/lume-serum.png' },
  { name: 'Moisturizers', note: 'Deep Hydration', image: '/lume-cream.png' },
  { name: 'Sunscreens', note: 'Daily Protection', image: '/lume-sunscreen.png' },
]

export const products = [
  { id: 'cleanser', name: 'Gentle Foaming Cleanser', category: 'Cleansers', description: 'Aloe vera · Green tea · 150ml', price: 12400, rating: 4.8, reviews: 258, badge: 'Best Seller', image: '/lume-cleanser.png' },
  { id: 'vitamin-c', name: 'Vitamin C Serum', category: 'Serums', description: 'Brightening · 30ml', price: 19900, rating: 4.9, reviews: 184, badge: 'New', image: '/lume-serum.png' },
  { id: 'cream', name: 'Hydrating Face Cream', category: 'Moisturizers', description: 'Ceramides · 50ml', price: 17900, rating: 4.8, reviews: 126, badge: '20% off', image: '/lume-cream.png' },
  { id: 'sunscreen', name: 'Mineral Sunscreen SPF 50+', category: 'Sunscreens', description: 'Broad spectrum · 50ml', price: 14900, rating: 4.9, reviews: 153, badge: 'Trending', image: '/lume-sunscreen.png' },
  { id: 'balm', name: 'Cleansing Balm', category: 'Cleansers', description: 'Melts away makeup · 80g', price: 13800, rating: 4.7, reviews: 92, image: '/lume-cleanser.png' },
  { id: 'night-oil', name: 'Radiance Night Oil', category: 'Serums', description: 'Rosehip · Squalane · 30ml', price: 22500, rating: 4.9, reviews: 111, image: '/lume-serum.png' },
  { id: 'body-butter', name: 'Shea Cloud Body Butter', category: 'Moisturizers', description: 'Whipped shea · 200ml', price: 16400, rating: 4.8, reviews: 78, image: '/lume-cream.png' },
  { id: 'sun-fluid', name: 'Daily Sun Fluid SPF 30', category: 'Sunscreens', description: 'Weightless finish · 50ml', price: 13200, rating: 4.7, reviews: 64, image: '/lume-sunscreen.png' },
]

export const formatNaira = (amount) => `₦${amount.toLocaleString('en-NG')}`
