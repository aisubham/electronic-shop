import React from 'react';
import { Cpu, Facebook, Twitter, Instagram, Youtube, Mail, Phone, MapPin, ArrowRight } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-slate-950 border-t border-white/5 pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand */}
          <div className="flex flex-col gap-6">
            <div className="flex items-center gap-2">
              <div className="p-2 bg-gradient rounded-lg">
                <Cpu className="w-6 h-6 text-white" />
              </div>
              <span className="text-2xl font-display font-bold tracking-tighter">
                AI<span className="text-brand-blue">tronics</span>
              </span>
            </div>
            <p className="text-slate-400 text-sm leading-relaxed">
              Leading the revolution in AI-integrated electronics. Experience the future of smart living with our premium collection of gadgets and appliances.
            </p>
            <div className="flex items-center gap-4">
              <a href="#" className="p-2 glass rounded-full hover:bg-brand-blue hover:text-white transition-all"><Facebook className="w-4 h-4" /></a>
              <a href="#" className="p-2 glass rounded-full hover:bg-brand-blue hover:text-white transition-all"><Twitter className="w-4 h-4" /></a>
              <a href="#" className="p-2 glass rounded-full hover:bg-brand-blue hover:text-white transition-all"><Instagram className="w-4 h-4" /></a>
              <a href="#" className="p-2 glass rounded-full hover:bg-brand-blue hover:text-white transition-all"><Youtube className="w-4 h-4" /></a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-bold mb-6">Quick Links</h4>
            <ul className="flex flex-col gap-4">
              <li><a href="#" className="text-slate-400 text-sm hover:text-brand-blue transition-colors">Home</a></li>
              <li><a href="#products" className="text-slate-400 text-sm hover:text-brand-blue transition-colors">New Arrivals</a></li>
              <li><a href="#categories" className="text-slate-400 text-sm hover:text-brand-blue transition-colors">Categories</a></li>
              <li><a href="#deals" className="text-slate-400 text-sm hover:text-brand-blue transition-colors">Exclusive Deals</a></li>
              <li><a href="#about" className="text-slate-400 text-sm hover:text-brand-blue transition-colors">About Us</a></li>
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h4 className="text-white font-bold mb-6">Categories</h4>
            <ul className="flex flex-col gap-4">
              <li><a href="#" className="text-slate-400 text-sm hover:text-brand-blue transition-colors">Mobile Phones</a></li>
              <li><a href="#" className="text-slate-400 text-sm hover:text-brand-blue transition-colors">Smart TVs</a></li>
              <li><a href="#" className="text-slate-400 text-sm hover:text-brand-blue transition-colors">Laptops & PCs</a></li>
              <li><a href="#" className="text-slate-400 text-sm hover:text-brand-blue transition-colors">Home Appliances</a></li>
              <li><a href="#" className="text-slate-400 text-sm hover:text-brand-blue transition-colors">Smart Gadgets</a></li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="text-white font-bold mb-6">Newsletter</h4>
            <p className="text-slate-400 text-sm mb-6">
              Subscribe to get special offers, free giveaways, and once-in-a-lifetime deals.
            </p>
            <div className="flex flex-col gap-3">
              <div className="flex items-center bg-white/5 border border-white/10 rounded-xl px-4 py-2 focus-within:border-brand-blue/50 transition-colors">
                <Mail className="w-4 h-4 text-slate-500" />
                <input 
                  type="email" 
                  placeholder="Your email address" 
                  className="bg-transparent border-none outline-none text-xs px-3 w-full text-white"
                />
              </div>
              <button className="w-full py-3 bg-gradient rounded-xl font-bold text-sm flex items-center justify-center gap-2 hover:opacity-90 transition-opacity">
                Subscribe <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        <div className="border-t border-white/5 pt-10 flex flex-col md:flex-row items-center justify-between gap-6">
          <p className="text-slate-500 text-xs">
            © 2026 AItronics Showroom. All rights reserved.
          </p>
          <div className="flex items-center gap-8">
            <a href="#" className="text-slate-500 text-xs hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="text-slate-500 text-xs hover:text-white transition-colors">Terms of Service</a>
            <a href="#" className="text-slate-500 text-xs hover:text-white transition-colors">Cookie Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
