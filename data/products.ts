export interface Product {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  description: string;
  category: string;
  image: string;
  rating: number;
  reviewCount: number;
  inStock: boolean;
  tags: string[];
}

export const products: Product[] = [
  {
    id: '1',
    name: 'Wireless Noise-Cancelling Headphones',
    price: 2499,
    originalPrice: 3499,
    description:
      'Experience premium sound with these over-ear wireless headphones featuring active noise cancellation, 30-hour battery life, and ultra-comfortable cushioned ear cups. Perfect for music lovers and remote workers.',
    category: 'Electronics',
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&q=80',
    rating: 4.7,
    reviewCount: 1243,
    inStock: true,
    tags: ['wireless', 'audio', 'noise-cancelling'],
  },
  {
    id: '2',
    name: 'Minimalist Leather Watch',
    price: 4999,
    originalPrice: 6999,
    description:
      'A timeless piece crafted with genuine leather strap and a clean dial design. Water-resistant up to 50m, scratch-resistant sapphire glass, and Japanese quartz movement ensure lasting quality.',
    category: 'Accessories',
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&q=80',
    rating: 4.5,
    reviewCount: 876,
    inStock: true,
    tags: ['watch', 'leather', 'minimalist'],
  },
  {
    id: '3',
    name: 'Ultralight Running Shoes',
    price: 3799,
    originalPrice: 4999,
    description:
      'Engineered for speed and comfort, these shoes feature a breathable mesh upper, responsive foam midsole, and durable rubber outsole. Ideal for daily training and race day performance.',
    category: 'Footwear',
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&q=80',
    rating: 4.8,
    reviewCount: 2109,
    inStock: true,
    tags: ['running', 'sports', 'lightweight'],
  },
  {
    id: '4',
    name: 'Ceramic Pour-Over Coffee Set',
    price: 1299,
    description:
      'Brew barista-quality coffee at home with this elegant ceramic pour-over set. Includes a dripper, carafe with wooden collar, and a set of paper filters. Dishwasher safe.',
    category: 'Kitchen',
    image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=600&q=80',
    rating: 4.6,
    reviewCount: 543,
    inStock: true,
    tags: ['coffee', 'kitchen', 'ceramic'],
  },
  {
    id: '5',
    name: 'Slim Fit Linen Shirt',
    price: 1599,
    originalPrice: 2299,
    description:
      'Stay cool and stylish with this breathable 100% linen shirt. Features a modern slim fit, mother-of-pearl buttons, and a soft-washed finish for a relaxed feel straight out of the box.',
    category: 'Clothing',
    image: 'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=600&q=80',
    rating: 4.3,
    reviewCount: 387,
    inStock: true,
    tags: ['linen', 'shirt', 'summer'],
  },
  {
    id: '6',
    name: 'Portable Bluetooth Speaker',
    price: 1899,
    originalPrice: 2499,
    description:
      'Take your music anywhere with this IP67 waterproof speaker. Delivers 360° immersive sound, 20-hour playtime, and a rugged design that handles any adventure. Connects two phones simultaneously.',
    category: 'Electronics',
    image: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=600&q=80',
    rating: 4.6,
    reviewCount: 1567,
    inStock: true,
    tags: ['bluetooth', 'speaker', 'waterproof'],
  },
  {
    id: '7',
    name: 'Leather Tote Bag',
    price: 2999,
    description:
      'A spacious and sophisticated full-grain leather tote. Features a magnetic snap closure, interior pockets, solid brass hardware, and detachable zip pouch. Perfect for work or weekend.',
    category: 'Accessories',
    image: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=600&q=80',
    rating: 4.4,
    reviewCount: 692,
    inStock: true,
    tags: ['bag', 'leather', 'tote'],
  },
  {
    id: '8',
    name: 'Stainless Steel Water Bottle',
    price: 799,
    originalPrice: 999,
    description:
      'Keep drinks cold for 24 hours or hot for 12 with this double-wall vacuum insulated bottle. BPA-free, leak-proof lid, fits most cup holders. Available in 500ml.',
    category: 'Lifestyle',
    image: 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=600&q=80',
    rating: 4.8,
    reviewCount: 3241,
    inStock: true,
    tags: ['bottle', 'eco-friendly', 'insulated'],
  },
  {
    id: '9',
    name: 'Scented Soy Candle Set',
    price: 1099,
    description:
      'A curated set of 3 hand-poured soy wax candles in amber glass jars. Fragrances include Sandalwood, Coastal Breeze, and Vanilla Orchid. Burns cleanly for up to 45 hours each.',
    category: 'Lifestyle',
    image: 'https://images.unsplash.com/photo-1603006905003-be475563bc59?w=600&q=80',
    rating: 4.5,
    reviewCount: 428,
    inStock: true,
    tags: ['candle', 'home', 'fragrance'],
  },
  {
    id: '10',
    name: 'Mechanical Keyboard',
    price: 5499,
    originalPrice: 6999,
    description:
      'A tenkeyless mechanical keyboard with tactile brown switches, per-key RGB lighting, and a sleek aluminum frame. Includes a detachable USB-C cable and double-shot PBT keycaps.',
    category: 'Electronics',
    image: 'https://images.unsplash.com/photo-1618384887929-16ec33fab9ef?w=600&q=80',
    rating: 4.9,
    reviewCount: 2874,
    inStock: false,
    tags: ['keyboard', 'mechanical', 'rgb'],
  },
];

export const categories = ['All', ...Array.from(new Set(products.map((p) => p.category)))];
