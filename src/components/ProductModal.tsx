import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Star, ShoppingCart, Heart, ShieldCheck, Truck, RotateCcw } from 'lucide-react';
import { Product } from '../types';
import { cn } from '../lib/utils';

interface ProductModalProps {
  product: Product | null;
  isOpen: boolean;
  onClose: () => void;
  onAddToCart: (product: Product) => void;
  onAddToWishlist: (product: Product) => void;
}

export default function ProductModal({ 
  product, 
  isOpen, 
  onClose, 
  onAddToCart, 
  onAddToWishlist 
}: ProductModalProps) {
  if (!product) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/80 backdrop-blur-md z-[80]"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-5xl glass-dark z-[90] border border-white/10 rounded-[40px] overflow-hidden shadow-2xl flex flex-col md:flex-row max-h-[90vh]"
          >
            <button 
              onClick={onClose}
              className="absolute top-6 right-6 z-10 p-2 glass rounded-full hover:bg-white/10 transition-colors text-white"
            >
              <X className="w-6 h-6" />
            </button>

            {/* Image Section */}
            <div className="w-full md:w-1/2 h-[40vh] md:h-auto bg-slate-900 relative">
              <img 
                src={product.image} 
                alt={product.name} 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              {product.badge && (
                <div className="absolute top-8 left-8 px-4 py-1.5 rounded-full bg-brand-blue text-white text-xs font-bold uppercase tracking-widest shadow-lg shadow-brand-blue/30">
                  {product.badge}
                </div>
              )}
            </div>

            {/* Content Section */}
            <div className="w-full md:w-1/2 p-8 md:p-12 overflow-y-auto">
              <div className="flex items-center gap-2 mb-4">
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star 
                      key={i} 
                      className={cn(
                        "w-4 h-4",
                        i < Math.floor(product.rating) ? "text-yellow-400 fill-yellow-400" : "text-slate-600"
                      )} 
                    />
                  ))}
                </div>
                <span className="text-sm text-slate-400 font-medium">{product.rating} (120+ reviews)</span>
              </div>

              <h2 className="text-3xl md:text-4xl font-display font-bold text-white mb-4 leading-tight">
                {product.name}
              </h2>
              
              <div className="flex items-center gap-4 mb-8">
                <span className="text-3xl font-bold text-brand-blue">${product.price}</span>
                {product.originalPrice && (
                  <span className="text-xl text-slate-500 line-through">${product.originalPrice}</span>
                )}
                <span className="bg-green-500/20 text-green-400 px-2 py-1 rounded-lg text-xs font-bold">
                  Save ${product.originalPrice ? product.originalPrice - product.price : 0}
                </span>
              </div>

              <p className="text-slate-300 mb-10 leading-relaxed">
                {product.description} Experience the next generation of technology with AI-driven features designed to make your life smarter and more efficient.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-10">
                <div className="flex flex-col items-center gap-2 p-4 glass rounded-2xl text-center">
                  <ShieldCheck className="w-6 h-6 text-brand-blue" />
                  <span className="text-[10px] text-slate-400 uppercase font-bold tracking-wider">2 Year Warranty</span>
                </div>
                <div className="flex flex-col items-center gap-2 p-4 glass rounded-2xl text-center">
                  <Truck className="w-6 h-6 text-brand-purple" />
                  <span className="text-[10px] text-slate-400 uppercase font-bold tracking-wider">Free Delivery</span>
                </div>
                <div className="flex flex-col items-center gap-2 p-4 glass rounded-2xl text-center">
                  <RotateCcw className="w-6 h-6 text-brand-cyan" />
                  <span className="text-[10px] text-slate-400 uppercase font-bold tracking-wider">30 Day Return</span>
                </div>
              </div>

              <div className="flex flex-wrap gap-4">
                <button 
                  onClick={() => onAddToCart(product)}
                  className="flex-1 min-w-[200px] py-4 bg-gradient rounded-2xl font-bold text-white flex items-center justify-center gap-3 hover:opacity-90 transition-opacity shadow-lg shadow-brand-blue/20"
                >
                  <ShoppingCart className="w-5 h-5" />
                  Add to Cart
                </button>
                <button 
                  onClick={() => onAddToWishlist(product)}
                  className="p-4 glass rounded-2xl hover:bg-white/10 transition-colors text-white"
                >
                  <Heart className="w-6 h-6" />
                </button>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
