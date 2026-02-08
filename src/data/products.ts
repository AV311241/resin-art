import type { Product, Category, Testimonial } from '@/types';

export const products: Product[] = [
  {
    id: 'coastal-drift-wall',
    name: 'Coastal Drift Wall Piece',
    description: 'A serene resin wall art piece inspired by ocean waves meeting sandy shores. Layers of translucent blue and white resin create a calming coastal atmosphere. Each piece is hand-poured and unique.',
    price: 180,
    category: 'wall-art',
    image: '/images/collection_coastal_drift.jpg',
    images: ['/images/collection_coastal_drift.jpg', '/images/category_wall_art.jpg', '/images/spotlight_ocean_veil.jpg'],
    sizes: ['Small (12"x16")', 'Medium (18"x24")', 'Large (24"x36")'],
    inStock: true,
    featured: true,
  },
  {
    id: 'moss-mist-coasters',
    name: 'Moss & Mist Coaster Set',
    description: 'A set of four handcrafted resin coasters featuring organic moss green and misty white layers with delicate gold accents. Each coaster is unique, with its own flow of colors and patterns.',
    price: 65,
    category: 'coasters',
    image: '/images/collection_moss_coasters.jpg',
    images: ['/images/collection_moss_coasters.jpg', '/images/category_coasters.jpg'],
    inStock: true,
    featured: true,
  },
  {
    id: 'aurora-tabletop',
    name: 'Aurora Tabletop',
    description: 'A stunning resin tabletop that captures the ethereal beauty of the northern lights. Deep blues, teals, and gold create a mesmerizing surface that changes with the light.',
    price: 520,
    category: 'tables',
    image: '/images/collection_aurora_table.jpg',
    images: ['/images/collection_aurora_table.jpg', '/images/category_tables.jpg'],
    sizes: ['Coffee Table', 'Side Table', 'Console Table'],
    inStock: true,
    featured: true,
  },
  {
    id: 'ocean-veil-wall',
    name: 'Ocean Veil Wall Art',
    description: 'A deep blue resin surface with silvered currents and a soft matte edge. Designed to catch morning light without overwhelming the room. This signature piece brings the tranquility of the ocean into your space.',
    price: 240,
    category: 'wall-art',
    image: '/images/spotlight_ocean_veil.jpg',
    images: ['/images/spotlight_ocean_veil.jpg', '/images/collection_coastal_drift.jpg'],
    sizes: ['Medium (20" diameter)', 'Large (30" diameter)'],
    inStock: true,
    featured: true,
  },
  {
    id: 'golden-forest-wall',
    name: 'Golden Forest Wall Art',
    description: 'An elegant circular wall piece featuring a tree of life design in forest green and gold. The intricate branch patterns are hand-crafted, creating a stunning focal point for any room.',
    price: 195,
    category: 'wall-art',
    image: '/images/product_wall_1.jpg',
    images: ['/images/product_wall_1.jpg', '/images/category_wall_art.jpg'],
    sizes: ['Small (16" diameter)', 'Large (24" diameter)'],
    inStock: true,
  },
  {
    id: 'ocean-wave-tray',
    name: 'Ocean Wave Serving Tray',
    description: 'A beautiful round serving tray with ocean-inspired waves in deep blue and turquoise, accented with gold leaf. Perfect for entertaining or as a decorative piece.',
    price: 85,
    category: 'decor',
    image: '/images/product_tray.jpg',
    images: ['/images/product_tray.jpg'],
    inStock: true,
  },
  {
    id: 'marble-time-clock',
    name: 'Marble Time Clock',
    description: 'A sophisticated desk clock with a marble-patterned resin face in warm taupe and cream tones. Gold hands and markers add a touch of elegance to this functional art piece.',
    price: 120,
    category: 'decor',
    image: '/images/product_clock.jpg',
    images: ['/images/product_clock.jpg'],
    inStock: true,
  },
  {
    id: 'amethyst-bookends',
    name: 'Amethyst Geode Bookends',
    description: 'Stunning bookends that mimic the natural beauty of amethyst geodes. Deep purple resin with gold leaf edges create a luxurious addition to any bookshelf.',
    price: 145,
    category: 'decor',
    image: '/images/product_bookends.jpg',
    images: ['/images/product_bookends.jpg'],
    inStock: true,
  },
  {
    id: 'coral-jewelry-stand',
    name: 'Coral Jewelry Stand',
    description: 'An organic, coral-inspired jewelry stand in cream and gold. The branching design provides multiple levels for displaying and organizing your favorite pieces.',
    price: 95,
    category: 'jewelry-stands',
    image: '/images/category_jewelry.jpg',
    images: ['/images/category_jewelry.jpg'],
    inStock: true,
  },
];

export const categories: Category[] = [
  {
    id: 'wall-art',
    name: 'Wall Art',
    description: 'Statement pieces for your walls',
    image: '/images/category_wall_art.jpg',
    slug: 'wall-art',
  },
  {
    id: 'coasters',
    name: 'Coasters',
    description: 'Functional art for your table',
    image: '/images/category_coasters.jpg',
    slug: 'coasters',
  },
  {
    id: 'tables',
    name: 'Tables',
    description: 'Stunning resin surfaces',
    image: '/images/category_tables.jpg',
    slug: 'tables',
  },
  {
    id: 'jewelry-stands',
    name: 'Jewelry Stands',
    description: 'Elegant organizers',
    image: '/images/category_jewelry.jpg',
    slug: 'jewelry-stands',
  },
  {
    id: 'decor',
    name: 'Decor',
    description: 'Accent pieces for your home',
    image: '/images/product_tray.jpg',
    slug: 'decor',
  },
];

export const testimonials: Testimonial[] = [
  {
    id: '1',
    quote: 'The coasters are little paintings. Guests always ask about them.',
    author: 'Priya S.',
    location: 'Mumbai',
  },
  {
    id: '2',
    quote: 'Mira captured the exact tone I wanted for the bedroom.',
    author: 'Daniel R.',
    location: 'Bangalore',
  },
  {
    id: '3',
    quote: 'It arrived carefully packed—and it glows in the afternoon light.',
    author: 'Aiko T.',
    location: 'Delhi',
  },
];

export const getProductById = (id: string): Product | undefined => {
  return products.find(p => p.id === id);
};

export const getProductsByCategory = (category: string): Product[] => {
  return products.filter(p => p.category === category);
};

export const getFeaturedProducts = (): Product[] => {
  return products.filter(p => p.featured);
};
