export const categories = [
  { name: 'Cleansers', note: 'Gentle & Effective', image: 'https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=500&q=85' },
  { name: 'Serums', note: 'Targeted Care', image: 'https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19?auto=format&fit=crop&w=500&q=85' },
  { name: 'Moisturizers', note: 'Deep Hydration', image: 'https://images.unsplash.com/photo-1556229010-6c3f2c9ca5f8?auto=format&fit=crop&w=500&q=85' },
  { name: 'Sunscreens', note: 'Daily Protection', image: 'https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=500&q=85' },
]

export const products = [
  { id: 'cleanser', name: 'Gentle Foaming Cleanser', category: 'Cleansers', description: 'Aloe vera · Green tea · 150ml', price: 12400, rating: 4.8, reviews: 258, badge: 'Best Seller', image: 'https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=800&q=85' },
  { id: 'vitamin-c', name: 'Vitamin C Serum', category: 'Serums', description: 'Brightening · 30ml', price: 19900, rating: 4.9, reviews: 184, badge: 'New', image: 'https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19?auto=format&fit=crop&w=800&q=85' },
  { id: 'cream', name: 'Hydrating Face Cream', category: 'Moisturizers', description: 'Ceramides · 50ml', price: 17900, rating: 4.8, reviews: 126, badge: '20% off', image: 'https://images.unsplash.com/photo-1556229010-6c3f2c9ca5f8?auto=format&fit=crop&w=800&q=85' },
  { id: 'sunscreen', name: 'Mineral Sunscreen SPF 50+', category: 'Sunscreens', description: 'Broad spectrum · 50ml', price: 14900, rating: 4.9, reviews: 153, badge: 'Trending', image: 'https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=800&q=85' },
  { id: 'balm', name: 'Cleansing Balm', category: 'Cleansers', description: 'Melts away makeup · 80g', price: 13800, rating: 4.7, reviews: 92, image: 'https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=800&q=85' },
  { id: 'night-oil', name: 'Radiance Night Oil', category: 'Serums', description: 'Rosehip · Squalane · 30ml', price: 22500, rating: 4.9, reviews: 111, image: 'https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19?auto=format&fit=crop&w=800&q=85' },
  { id: 'body-butter', name: 'Shea Cloud Body Butter', category: 'Moisturizers', description: 'Whipped shea · 200ml', price: 16400, rating: 4.8, reviews: 78, image: 'https://images.unsplash.com/photo-1556229010-6c3f2c9ca5f8?auto=format&fit=crop&w=800&q=85' },
  { id: 'sun-fluid', name: 'Daily Sun Fluid SPF 30', category: 'Sunscreens', description: 'Weightless finish · 50ml', price: 13200, rating: 4.7, reviews: 64, image: 'https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=800&q=85' },
]

export const formatNaira = (amount) => `₦${amount.toLocaleString('en-NG')}`
