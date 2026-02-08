export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  category: 'wall-art' | 'coasters' | 'tables' | 'jewelry-stands' | 'decor';
  image: string;
  images: string[];
  sizes?: string[];
  colors?: string[];
  inStock: boolean;
  featured?: boolean;
}

export interface CartItem {
  product: Product;
  quantity: number;
  size?: string;
  color?: string;
}

export interface Category {
  id: string;
  name: string;
  description: string;
  image: string;
  slug: string;
}

export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  location: string;
}
