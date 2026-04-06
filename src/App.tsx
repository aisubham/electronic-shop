import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ArrowUp, 
  MessageSquare, 
  Cpu, 
  Zap, 
  ShieldCheck, 
  Clock,
  Filter,
  ChevronDown
} from 'lucide-react';

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import CategoryCard from './components/CategoryCard';
import ProductCard from './components/ProductCard';
import AIRecommendation from './components/AIRecommendation';
import Testimonials from './components/Testimonials';
import Footer from './components/Footer';
import CartDrawer from './components/CartDrawer';
import ProductModal from './components/ProductModal';
import LoginModal from './components/LoginModal';

import { CATEGORIES, PRODUCTS } from './constants';
import { Product } from './types';
import { cn } from './lib/utils';

export default function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [cart, setCart] = useState<{ product: Product; quantity: number }[]>([]);
  const [wishlist, setWishlist] = useState<Product[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [activeCategory, setActiveCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    // Simulate loading
    const timer = setTimeout(() => setIsLoading(false), 2000);
    
    const handleScroll = () => setShowScrollTop(window.scrollY > 500);
    window.addEventListener('scroll', handleScroll);
    
    return () => {
      clearTimeout(timer);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const addToCart = (product: Product) => {
    setCart(prev => {
      const existing = prev.find(item => item.product.id === product.id);
      if (existing) {
        return prev.map(item => 
          item.product.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { product, quantity: 1 }];
    });
    setIsCartOpen(true);
  };

  const updateQuantity = (productId: string, delta: number) => {
    setCart(prev => prev.map(item => 
      item.product.id === productId ? { ...item, quantity: Math.max(1, item.quantity + delta) } : item
    ));
  };

  const removeFromCart = (productId: string) => {
    setCart(prev => prev.filter(item => item.product.id !== productId));
  };

  const addToWishlist = (product: Product) => {
    if (!wishlist.find(p => p.id === product.id)) {
      setWishlist([...wishlist, product]);
    }
  };

  const filteredProducts = PRODUCTS.filter(p => {
    const matchesCategory = activeCategory === 'all' || p.category === activeCategory;
    const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  if (isLoading) {
    return (
      <div className="fixed inset-0 bg-slate-950 flex flex-col items-center justify-center z-[200]">
        <motion.div 
          animate={{ 
            scale: [1, 1.2, 1],
            rotate: [0, 180, 360],
            borderRadius: ["20%", "50%", "20%"]
          }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="w-16 h-16 bg-gradient mb-8 shadow-lg shadow-brand-blue/50"
        />
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="flex flex-col items-center"
        >
          <h2 className="text-2xl font-display font-bold text-white mb-2 tracking-tighter">
            AI<span className="text-brand-blue">tronics</span>
          </h2>
          <div className="flex gap-1">
            {[0, 1, 2].map(i => (
              <motion.div
                key={i}
                animate={{ opacity: [0.3, 1, 0.3] }}
                transition={{ duration: 1, repeat: Infinity, delay: i * 0.2 }}
                className="w-1.5 h-1.5 bg-brand-blue rounded-full"
              />
            ))}
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen selection:bg-brand-purple/30">
      <Navbar 
        cartCount={cart.reduce((s, i) => s + i.quantity, 0)}
        wishlistCount={wishlist.length}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenWishlist={() => {}}
        onOpenLogin={() => setIsLoginOpen(true)}
      />

      <main>
        <Hero />

        {/* Categories Section */}
        <section id="categories" className="py-24 max-w-7xl mx-auto px-4 md:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <h2 className="text-4xl md:text-5xl font-display font-bold text-white mb-4">
                Shop by <span className="text-gradient">Category</span>
              </h2>
              <p className="text-slate-400 max-w-xl">
                Explore our wide range of premium electronics, from the latest smartphones to smart home appliances.
              </p>
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
            {CATEGORIES.map((cat, i) => (
              <CategoryCard key={cat.id} category={cat} index={i} />
            ))}
          </div>
        </section>

        {/* Product Showcase */}
        <section id="products" className="py-24 bg-slate-900/30">
          <div className="max-w-7xl mx-auto px-4 md:px-8">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-display font-bold text-white mb-4">
                Featured <span className="text-gradient">Products</span>
              </h2>
              <p className="text-slate-400 max-w-xl mx-auto mb-10">
                Handpicked selection of our most popular and advanced gadgets.
              </p>

              {/* Filters */}
              <div className="flex flex-wrap items-center justify-center gap-4 mb-12">
                <button 
                  onClick={() => setActiveCategory('all')}
                  className={cn(
                    "px-6 py-2 rounded-full text-sm font-bold transition-all",
                    activeCategory === 'all' ? "bg-brand-blue text-white" : "glass text-slate-400 hover:text-white"
                  )}
                >
                  All Products
                </button>
                {CATEGORIES.map(cat => (
                  <button 
                    key={cat.id}
                    onClick={() => setActiveCategory(cat.id)}
                    className={cn(
                      "px-6 py-2 rounded-full text-sm font-bold transition-all",
                      activeCategory === cat.id ? "bg-brand-blue text-white" : "glass text-slate-400 hover:text-white"
                    )}
                  >
                    {cat.name}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {filteredProducts.map((product, i) => (
                <ProductCard 
                  key={product.id} 
                  product={product} 
                  index={i}
                  onAddToCart={addToCart}
                  onAddToWishlist={addToWishlist}
                  onViewDetails={(p) => setSelectedProduct(p)}
                />
              ))}
            </div>
          </div>
        </section>

        <AIRecommendation 
          onAddToCart={addToCart}
          onAddToWishlist={addToWishlist}
          onViewDetails={(p) => setSelectedProduct(p)}
        />

        {/* Trust Section */}
        <section id="about" className="py-24 max-w-7xl mx-auto px-4 md:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="absolute -top-10 -left-10 w-40 h-40 bg-brand-blue/20 rounded-full blur-3xl" />
              <div className="relative glass rounded-[40px] p-2 overflow-hidden">
                <img 
                  src="https://images.unsplash.com/photo-1491933382434-500287f9b54b?auto=format&fit=crop&q=80&w=1000" 
                  alt="Showroom" 
                  className="rounded-[36px] w-full h-[500px] object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute bottom-8 left-8 right-8 glass p-6 rounded-3xl border border-white/10">
                  <div className="flex items-center gap-4 mb-2">
                    <div className="p-2 bg-brand-blue rounded-lg"><ShieldCheck className="w-5 h-5 text-white" /></div>
                    <h4 className="text-white font-bold">Official Warranty</h4>
                  </div>
                  <p className="text-xs text-slate-400">All our products come with a minimum 2-year official manufacturer warranty.</p>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <span className="text-brand-blue font-bold text-sm uppercase tracking-widest mb-4 block">About AItronics</span>
              <h2 className="text-4xl md:text-5xl font-display font-bold text-white mb-8 leading-tight">
                The Future of <span className="text-gradient">Electronics</span> is Here
              </h2>
              <p className="text-slate-400 mb-10 leading-relaxed">
                At AItronics, we don't just sell gadgets; we provide gateways to a smarter lifestyle. Our showroom features the most advanced AI-integrated electronics that learn, adapt, and enhance your daily routine.
              </p>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-12 h-12 glass rounded-2xl flex items-center justify-center text-brand-blue">
                    <Zap className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="text-white font-bold mb-1">Fast Delivery</h4>
                    <p className="text-xs text-slate-500">Express shipping within 24 hours for all local orders.</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-12 h-12 glass rounded-2xl flex items-center justify-center text-brand-purple">
                    <Clock className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="text-white font-bold mb-1">24/7 Support</h4>
                    <p className="text-xs text-slate-500">Our AI assistant and human experts are always here to help.</p>
                  </div>
                </div>
              </div>

              <button className="mt-12 px-8 py-4 bg-white/5 hover:bg-white/10 border border-white/10 rounded-full font-bold transition-all">
                Learn More About Us
              </button>
            </motion.div>
          </div>
        </section>

        <Testimonials />

        {/* Contact Section */}
        <section className="py-24 bg-linear-to-b from-slate-900/50 to-slate-950">
          <div className="max-w-7xl mx-auto px-4 md:px-8">
            <div className="glass p-12 md:p-20 rounded-[60px] relative overflow-hidden">
              <div className="absolute top-0 right-0 w-96 h-96 bg-brand-blue/10 rounded-full blur-[100px] -mr-48 -mt-48" />
              
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 relative z-10">
                <div>
                  <h2 className="text-4xl md:text-6xl font-display font-bold text-white mb-8 leading-tight">
                    Visit Our <span className="text-gradient">Showroom</span>
                  </h2>
                  <p className="text-slate-400 mb-12 text-lg">
                    Experience the gadgets in person. Our experts are ready to guide you through the latest technology.
                  </p>
                  
                  <div className="flex flex-col gap-6">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 glass rounded-2xl flex items-center justify-center text-brand-blue">
                        <MessageSquare className="w-6 h-6" />
                      </div>
                      <div>
                        <p className="text-xs text-slate-500 uppercase font-bold tracking-widest">Chat with us</p>
                        <p className="text-white font-bold">+1 (555) 000-1234</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 glass rounded-2xl flex items-center justify-center text-brand-purple">
                        <Cpu className="w-6 h-6" />
                      </div>
                      <div>
                        <p className="text-xs text-slate-500 uppercase font-bold tracking-widest">Email Support</p>
                        <p className="text-white font-bold">hello@aitronics.ai</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="glass rounded-[40px] overflow-hidden h-[400px] border border-white/10">
                  <iframe 
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3153.01923456789!2d-122.4194155!3d37.7749295!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8085809c6c8f4459%3A0xb10ed6d9b5050fa5!2sTwitter%20HQ!5e0!3m2!1sen!2sus!4v1625123456789!5m2!1sen!2sus" 
                    width="100%" 
                    height="100%" 
                    style={{ border: 0, filter: 'invert(90%) hue-rotate(180deg)' }} 
                    allowFullScreen 
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />

      {/* Floating Actions */}
      <div className="fixed bottom-8 right-8 flex flex-col gap-4 z-40">
        <AnimatePresence>
          {showScrollTop && (
            <motion.button
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="p-4 glass rounded-full hover:bg-brand-blue hover:text-white transition-all shadow-xl"
            >
              <ArrowUp className="w-6 h-6" />
            </motion.button>
          )}
        </AnimatePresence>
        <button className="p-4 bg-gradient rounded-full text-white shadow-xl hover:scale-110 transition-transform relative group">
          <MessageSquare className="w-6 h-6" />
          <span className="absolute right-full mr-4 top-1/2 -translate-y-1/2 px-4 py-2 glass rounded-xl text-xs font-bold whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
            AI Assistant Online
          </span>
        </button>
      </div>

      {/* Modals & Drawers */}
      <CartDrawer 
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cart}
        onUpdateQuantity={updateQuantity}
        onRemoveItem={removeFromCart}
        onCheckout={() => {
          alert('Checkout integrated! Redirecting to payment gateway...');
          setIsCartOpen(false);
        }}
      />

      <ProductModal 
        product={selectedProduct}
        isOpen={!!selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onAddToCart={addToCart}
        onAddToWishlist={addToWishlist}
      />

      <LoginModal 
        isOpen={isLoginOpen}
        onClose={() => setIsLoginOpen(false)}
      />
    </div>
  );
}
