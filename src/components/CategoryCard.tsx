import React from 'react';
import { motion } from 'motion/react';
import * as Icons from 'lucide-react';
import { Category } from '../types';
import { cn } from '../lib/utils';

interface CategoryCardProps {
  category: Category;
  index: number;
  key?: React.Key;
}

export default function CategoryCard({ category, index }: CategoryCardProps) {
  // @ts-ignore
  const Icon = Icons[category.icon] || Icons.HelpCircle;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
      className="group relative h-64 rounded-3xl overflow-hidden cursor-pointer"
    >
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
        style={{ backgroundImage: `url(${category.image})` }}
      />
      {/* Overlay */}
      <div className="absolute inset-0 bg-linear-to-t from-slate-950 via-slate-950/40 to-transparent opacity-80 group-hover:opacity-90 transition-opacity" />
      
      {/* Content */}
      <div className="absolute inset-0 p-6 flex flex-col justify-end">
        <div className="mb-4 p-3 bg-white/10 backdrop-blur-md rounded-2xl w-fit group-hover:bg-brand-blue transition-colors duration-300">
          <Icon className="w-6 h-6 text-white" />
        </div>
        <h3 className="text-xl font-display font-bold text-white mb-1 group-hover:translate-x-2 transition-transform duration-300">
          {category.name}
        </h3>
        <p className="text-xs text-slate-300 opacity-0 group-hover:opacity-100 group-hover:translate-x-2 transition-all duration-300">
          Explore Collection →
        </p>
      </div>

      {/* Hover Border */}
      <div className="absolute inset-0 border-2 border-transparent group-hover:border-brand-blue/50 rounded-3xl transition-colors duration-300" />
    </motion.div>
  );
}
