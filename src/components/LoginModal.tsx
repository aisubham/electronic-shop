import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Mail, Lock, User, ArrowRight, Github, Chrome } from 'lucide-react';

interface LoginModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function LoginModal({ isOpen, onClose }: LoginModalProps) {
  const [isLogin, setIsLogin] = useState(true);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/80 backdrop-blur-md z-[100]"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-md glass-dark z-[110] border border-white/10 rounded-[40px] overflow-hidden shadow-2xl p-10"
          >
            <button 
              onClick={onClose}
              className="absolute top-6 right-6 p-2 glass rounded-full hover:bg-white/10 transition-colors text-white"
            >
              <X className="w-6 h-6" />
            </button>

            <div className="text-center mb-10">
              <h2 className="text-3xl font-display font-bold text-white mb-2">
                {isLogin ? 'Welcome Back' : 'Create Account'}
              </h2>
              <p className="text-slate-400 text-sm">
                {isLogin ? 'Enter your credentials to access your account' : 'Join AItronics and start your smart journey'}
              </p>
            </div>

            <form className="flex flex-col gap-4 mb-8">
              {!isLogin && (
                <div className="flex items-center bg-white/5 border border-white/10 rounded-2xl px-4 py-3 focus-within:border-brand-blue/50 transition-colors">
                  <User className="w-5 h-5 text-slate-500" />
                  <input 
                    type="text" 
                    placeholder="Full Name" 
                    className="bg-transparent border-none outline-none text-sm px-3 w-full text-white"
                  />
                </div>
              )}
              <div className="flex items-center bg-white/5 border border-white/10 rounded-2xl px-4 py-3 focus-within:border-brand-blue/50 transition-colors">
                <Mail className="w-5 h-5 text-slate-500" />
                <input 
                  type="email" 
                  placeholder="Email Address" 
                  className="bg-transparent border-none outline-none text-sm px-3 w-full text-white"
                />
              </div>
              <div className="flex items-center bg-white/5 border border-white/10 rounded-2xl px-4 py-3 focus-within:border-brand-blue/50 transition-colors">
                <Lock className="w-5 h-5 text-slate-500" />
                <input 
                  type="password" 
                  placeholder="Password" 
                  className="bg-transparent border-none outline-none text-sm px-3 w-full text-white"
                />
              </div>
              {isLogin && (
                <div className="text-right">
                  <a href="#" className="text-xs text-brand-blue hover:text-brand-cyan transition-colors">Forgot Password?</a>
                </div>
              )}
              <button className="w-full py-4 bg-gradient rounded-2xl font-bold text-white flex items-center justify-center gap-2 hover:opacity-90 transition-opacity mt-2">
                {isLogin ? 'Sign In' : 'Create Account'}
                <ArrowRight className="w-5 h-5" />
              </button>
            </form>

            <div className="relative mb-8">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-white/10"></div>
              </div>
              <div className="relative flex justify-center text-xs uppercase">
                <span className="bg-slate-950 px-2 text-slate-500">Or continue with</span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 mb-10">
              <button className="flex items-center justify-center gap-2 py-3 glass rounded-2xl hover:bg-white/10 transition-colors text-sm font-medium">
                <Chrome className="w-4 h-4" /> Google
              </button>
              <button className="flex items-center justify-center gap-2 py-3 glass rounded-2xl hover:bg-white/10 transition-colors text-sm font-medium">
                <Github className="w-4 h-4" /> GitHub
              </button>
            </div>

            <p className="text-center text-sm text-slate-400">
              {isLogin ? "Don't have an account?" : "Already have an account?"}{' '}
              <button 
                onClick={() => setIsLogin(!isLogin)}
                className="text-brand-blue font-bold hover:text-brand-cyan transition-colors"
              >
                {isLogin ? 'Sign Up' : 'Sign In'}
              </button>
            </p>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
