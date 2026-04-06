export interface Product {
  id: string;
  name: string;
  category: string;
  price: number;
  originalPrice?: number;
  image: string;
  badge?: string;
  rating: number;
  description: string;
}

export interface Category {
  id: string;
  name: string;
  icon: string;
  image: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  content: string;
  avatar: string;
  rating: number;
}

export interface Slide {
  id: string;
  title: string;
  subtitle: string;
  image: string;
  cta: string;
}
