import { useState } from 'react';
import { X, Mail, Lock, User, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function AuthModal({ isOpen, onClose }: { isOpen: boolean, onClose: () => void }) {
  const [isLogin, setIsLogin] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    
    const formData = new FormData(e.target as HTMLFormElement);
    const data = Object.fromEntries(formData);
    
    const endpoint = isLogin ? '/api/auth/login' : '/api/auth/register';
    
    try {
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      });
      
      const result = await res.json();
      if (result.success) {
        setSuccess(isLogin ? 'Login successful!' : 'Registration successful!');
        setTimeout(() => onClose(), 1500);
      } else {
        setError(result.message || 'Authentication failed');
      }
    } catch (err) {
      setError('An error occurred');
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/80 backdrop-blur-sm"
          />
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="relative w-full max-w-md bg-base-card border border-base-border p-8 shadow-2xl"
          >
            <button onClick={onClose} className="absolute top-4 right-4 text-gray-500 hover:text-white transition-colors">
              <X size={20} />
            </button>
            
            <h2 className="text-2xl font-display font-bold mb-2">
              {isLogin ? 'Member Login' : 'Club Registration'}
            </h2>
            <p className="text-gray-400 text-sm mb-8">
              {isLogin ? 'Access the internal portal and bounty dashboard.' : 'Apply to join Vidyut Veda and access resources.'}
            </p>

            <form className="space-y-4" onSubmit={handleSubmit}>
              {error && <div className="text-red-500 text-sm font-medium">{error}</div>}
              {success && <div className="text-green-500 text-sm font-medium">{success}</div>}
              {!isLogin && (
                <div className="space-y-1">
                  <label className="text-xs text-gray-500 font-mono uppercase">Full Name</label>
                  <div className="relative">
                    <User size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
                    <input name="name" required type="text" className="w-full bg-base-dark border border-base-border pl-10 pr-4 py-2.5 text-sm focus:outline-none focus:border-vidyut-blue transition-colors" placeholder="John Doe" />
                  </div>
                </div>
              )}
              
              <div className="space-y-1">
                <label className="text-xs text-gray-500 font-mono uppercase">Email Address</label>
                <div className="relative">
                  <Mail size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
                  <input name="email" required type="email" className="w-full bg-base-dark border border-base-border pl-10 pr-4 py-2.5 text-sm focus:outline-none focus:border-vidyut-blue transition-colors" placeholder="student@mitadt.edu.in" />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-xs text-gray-500 font-mono uppercase">Password</label>
                <div className="relative">
                  <Lock size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
                  <input name="password" required type="password" className="w-full bg-base-dark border border-base-border pl-10 pr-4 py-2.5 text-sm focus:outline-none focus:border-vidyut-blue transition-colors" placeholder="••••••••" />
                </div>
              </div>
              
              {!isLogin && (
                <div className="space-y-1">
                  <label className="text-xs text-gray-500 font-mono uppercase">Role of Interest</label>
                  <select name="role" className="w-full bg-base-dark border border-base-border px-4 py-2.5 text-sm text-gray-300 focus:outline-none focus:border-vidyut-blue transition-colors appearance-none">
                    <option>Technical & Innovation</option>
                    <option>Creative & Design</option>
                    <option>Operations & Management</option>
                    <option>Community & PR</option>
                  </select>
                </div>
              )}

              <button type="submit" className="w-full bg-white text-black py-3 font-semibold mt-6 hover:bg-gray-200 transition-colors flex items-center justify-center space-x-2">
                <span>{isLogin ? 'Sign In' : 'Submit Application'}</span>
                <ArrowRight size={16} />
              </button>
            </form>

            <div className="mt-6 pt-6 border-t border-base-border text-center">
              <p className="text-sm text-gray-400">
                {isLogin ? "Don't have an account? " : "Already a member? "}
                <button onClick={() => setIsLogin(!isLogin)} className="text-vidyut-pink hover:text-white transition-colors font-medium">
                  {isLogin ? 'Register now' : 'Log in here'}
                </button>
              </p>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
