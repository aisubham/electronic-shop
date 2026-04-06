import { Product, Category, Testimonial, Slide } from './types';

export const CATEGORIES: Category[] = [
  { id: 'phones', name: 'Mobile Phones', icon: 'Smartphone', image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&q=80&w=800' },
  { id: 'ac', name: 'Air Conditioners', icon: 'Wind', image: 'https://images.unsplash.com/photo-1631545729918-46c97afc3353?auto=format&fit=crop&q=80&w=800' },
  { id: 'fridge', name: 'Refrigerators', icon: 'Refrigerator', image: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&q=80&w=800' },
  { id: 'tv', name: 'Smart TVs', icon: 'Tv', image: 'https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?auto=format&fit=crop&q=80&w=800' },
  { id: 'appliances', name: 'Home Appliances', icon: 'Home', image: 'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&q=80&w=800' },
];

export const PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'iPhone 15 Pro Max',
    category: 'phones',
    price: 1199,
    originalPrice: 1299,
    image: 'https://images.unsplash.com/photo-1696446701796-da61225697cc?auto=format&fit=crop&q=80&w=800',
    badge: 'Best Seller',
    rating: 4.9,
    description: 'The ultimate iPhone with titanium design and A17 Pro chip.'
  },
  {
    id: '2',
    name: 'Samsung Galaxy S24 Ultra',
    category: 'phones',
    price: 1299,
    image: 'https://images.unsplash.com/photo-1707148564107-0b615967675f?auto=format&fit=crop&q=80&w=800',
    badge: 'AI Powered',
    rating: 4.8,
    description: 'Galaxy AI is here. Unleash your creativity and productivity.'
  },
  {
    id: '3',
    name: 'LG Dual Inverter AC',
    category: 'ac',
    price: 899,
    originalPrice: 1099,
    image: 'https://images.unsplash.com/photo-1631545729918-46c97afc3353?auto=format&fit=crop&q=80&w=800',
    badge: 'Energy Saver',
    rating: 4.7,
    description: 'Fast cooling with dual inverter technology and smart control.'
  },
  {
    id: '4',
    name: 'Sony Bravia XR OLED',
    category: 'tv',
    price: 2499,
    image: 'https://images.unsplash.com/photo-1558885544-2defc62e2e2b?auto=format&fit=crop&q=80&w=800',
    badge: 'Premium',
    rating: 4.9,
    description: 'Cognitive Processor XR brings pictures and sound to life.'
  },
  {
    id: '5',
    name: 'Samsung Bespoke Refrigerator',
    category: 'fridge',
    price: 3299,
    originalPrice: 3599,
    image: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&q=80&w=800',
    badge: 'Smart Home',
    rating: 4.8,
    description: 'Customizable design with AI-powered food management.'
  },
  {
    id: '6',
    name: 'MacBook Pro M3 Max',
    category: 'laptops',
    price: 3499,
    image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&q=80&w=800',
    badge: 'New Arrival',
    rating: 5.0,
    description: 'The most advanced chips ever built for a personal computer.'
  },
  {
    id: '7',
    name: 'Dyson V15 Detect',
    category: 'appliances',
    price: 749,
    image: 'https://images.unsplash.com/photo-1558317374-067fb5f30001?auto=format&fit=crop&q=80&w=800',
    badge: 'High Tech',
    rating: 4.7,
    description: 'The most powerful, intelligent cordless vacuum.'
  },
  {
    id: '8',
    name: 'Google Pixel 8 Pro',
    category: 'phones',
    price: 999,
    image: 'https://images.unsplash.com/photo-1696446702183-cbd13d78e1e7?auto=format&fit=crop&q=80&w=800',
    badge: 'AI Camera',
    rating: 4.6,
    description: 'The all-pro phone engineered by Google.'
  },
  {
    id: '9',
    name: 'Panasonic 4-Door Fridge',
    category: 'fridge',
    price: 1899,
    image: 'https://images.unsplash.com/photo-1571175432270-e8a1f626bc51?auto=format&fit=crop&q=80&w=800',
    rating: 4.5,
    description: 'Advanced cooling with prime fresh technology.'
  },
  {
    id: '10',
    name: 'Apple Watch Ultra 2',
    category: 'gadgets',
    price: 799,
    image: 'https://images.unsplash.com/photo-1696446701796-da61225697cc?auto=format&fit=crop&q=80&w=800',
    badge: 'Rugged',
    rating: 4.9,
    description: 'The most capable and rugged Apple Watch.'
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: '1',
    name: 'Alex Johnson',
    role: 'Tech Enthusiast',
    content: 'AItronics has the best collection of next-gen gadgets. Their AI recommendation engine actually suggested exactly what I needed!',
    avatar: 'https://i.pravatar.cc/150?u=alex',
    rating: 5
  },
  {
    id: '2',
    name: 'Sarah Williams',
    role: 'Home Maker',
    content: 'Bought a smart fridge and the experience was seamless. The delivery was fast and the product is top-notch.',
    avatar: 'https://i.pravatar.cc/150?u=sarah',
    rating: 5
  },
  {
    id: '3',
    name: 'Michael Chen',
    role: 'Software Engineer',
    content: 'Premium quality and futuristic design. The showroom feels like stepping into the future. Highly recommended!',
    avatar: 'https://i.pravatar.cc/150?u=michael',
    rating: 4
  }
];

export const HERO_SLIDES: Slide[] = [
  {
    id: '1',
    title: 'Experience the Future of Mobile',
    subtitle: 'Discover the latest AI-integrated smartphones with revolutionary cameras.',
    image: 'https://images.unsplash.com/photo-1616348436168-de43ad0db179?auto=format&fit=crop&q=80&w=1920',
    cta: 'Explore Phones'
  },
  {
    id: '2',
    title: 'Smart Living, Redefined',
    subtitle: 'Upgrade your home with AI-powered appliances that learn your habits.',
    image: 'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&q=80&w=1920',
    cta: 'Shop Appliances'
  },
  {
    id: '3',
    title: 'Cinematic Excellence',
    subtitle: 'Ultra-thin OLED displays with AI upscaling for the ultimate viewing experience.',
    image: 'https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?auto=format&fit=crop&q=80&w=1920',
    cta: 'View Smart TVs'
  }
];
