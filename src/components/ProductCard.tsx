import React from 'react';
import { motion } from 'motion/react';
import { Star, ShoppingCart, Heart, Eye } from 'lucide-react';
import { Product } from '../types';
import { cn } from '../lib/utils';

interface ProductCardProps {
  product: Product;
  index: number;
  onAddToCart: (product: Product) => void;
  onAddToWishlist: (product: Product) => void;
  onViewDetails: (product: Product) => void;
  key?: React.Key;
}

export default function ProductCard({ 
  product, 
  index, 
  onAddToCart, 
  onAddToWishlist, 
  onViewDetails 
}: ProductCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.05 }}
      className="group relative glass rounded-3xl overflow-hidden hover:border-brand-blue/30 transition-all duration-300"
    >
      {/* Badge */}
      {product.badge && (
        <div className="absolute top-4 left-4 z-10 px-3 py-1 rounded-full bg-brand-purple/20 text-brand-purple text-[10px] font-bold uppercase tracking-wider border border-brand-purple/30 backdrop-blur-md">
          {product.badge}
        </div>
      )}

      {/* Wishlist Button */}
      <button 
        onClick={() => onAddToWishlist(product)}
        className="absolute top-4 right-4 z-10 p-2 glass rounded-full hover:bg-brand-purple/20 hover:text-brand-purple transition-all duration-300 opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0"
      >
        <Heart className="w-4 h-4" />
      </button>

      {/* Image */}
      <div className="relative h-64 overflow-hidden bg-slate-900">
        <img 
          src={product.image} 
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          referrerPolicy="no-referrer"
        />
        {/* Hover Actions */}
        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-4">
          <button 
            onClick={() => onViewDetails(product)}
            className="p-3 bg-white text-slate-950 rounded-full hover:scale-110 transition-transform"
          >
            <Eye className="w-5 h-5" />
          </button>
          <button 
            onClick={() => onAddToCart(product)}
            className="p-3 bg-brand-blue text-white rounded-full hover:scale-110 transition-transform"
          >
            <ShoppingCart className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        <div className="flex items-center gap-1 mb-2">
          <Star className="w-3 h-3 text-yellow-400 fill-yellow-400" />
          <span className="text-xs text-slate-400 font-medium">{product.rating}</span>
        </div>
        <h3 className="text-lg font-display font-bold text-white mb-2 line-clamp-1 group-hover:text-brand-blue transition-colors">
          {product.name}
        </h3>
        <p className="text-xs text-slate-400 mb-4 line-clamp-2">
          {product.description}
        </p>
        
        <div className="flex items-center justify-between">
          <div className="flex flex-col">
            <span className="text-xl font-bold text-white">${product.price}</span>
            {product.originalPrice && (
              <span className="text-xs text-slate-500 line-through">${product.originalPrice}</span>
            )}
          </div>
          <button 
            onClick={() => onAddToCart(product)}
            className="px-4 py-2 bg-white/5 hover:bg-brand-blue hover:text-white border border-white/10 rounded-xl text-xs font-bold transition-all active:scale-95"
          >
            Buy Now
          </button>
        </div>
      </div>
    </motion.div>
  );
}
