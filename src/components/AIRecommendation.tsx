import React from 'react';
import { motion } from 'motion/react';
import { Sparkles, ArrowRight } from 'lucide-react';
import { PRODUCTS } from '../constants';
import ProductCard from './ProductCard';
import { Product } from '../types';

interface AIRecommendationProps {
  onAddToCart: (product: Product) => void;
  onAddToWishlist: (product: Product) => void;
  onViewDetails: (product: Product) => void;
}

export default function AIRecommendation({ onAddToCart, onAddToWishlist, onViewDetails }: AIRecommendationProps) {
  // Simulate AI recommendations by picking specific products
  const recommendedProducts = PRODUCTS.filter(p => p.badge === 'AI Powered' || p.badge === 'Smart Home' || p.badge === 'AI Camera');

  return (
    <section className="py-24 relative overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-brand-purple/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 md:px-8 relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="flex items-center gap-2 text-brand-purple font-bold text-sm uppercase tracking-widest mb-4"
            >
              <Sparkles className="w-4 h-4" />
              AI-Powered Suggestions
            </motion.div>
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-4xl md:text-5xl font-display font-bold text-white"
            >
              Recommended <span className="text-gradient">For You</span>
            </motion.h2>
          </div>
          <motion.button 
            whileHover={{ x: 5 }}
            className="flex items-center gap-2 text-brand-blue font-bold text-sm hover:text-brand-cyan transition-colors"
          >
            View All Recommendations <ArrowRight className="w-4 h-4" />
          </motion.button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {recommendedProducts.map((product, index) => (
            <div key={product.id} className="glow-border rounded-3xl">
              <ProductCard 
                product={product} 
                index={index}
                onAddToCart={onAddToCart}
                onAddToWishlist={onAddToWishlist}
                onViewDetails={onViewDetails}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
