import { useState, FormEvent } from 'react';
import { X, Mail, Lock, User, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { signInWithPopup } from 'firebase/auth';
import { auth, googleAuthProvider } from '../lib/firebase';

export default function AuthModal({ isOpen, onClose }: { isOpen: boolean, onClose: () => void }) {
  const [isLogin, setIsLogin] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleGoogleLogin = async () => {
    try {
      setError('');
      const result = await signInWithPopup(auth, googleAuthProvider);
      if (result.user) {
        setSuccess('Google sign-in successful!');
        setTimeout(() => onClose(), 1500);
      }
    } catch (err: any) {
      setError(err.message || 'Google sign-in failed');
    }
  };

  const handleSubmit = async (e: FormEvent) => {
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
              
              <button
                type="button"
                onClick={handleGoogleLogin}
                className="w-full bg-white text-black py-2.5 font-semibold hover:bg-gray-200 transition-colors flex items-center justify-center space-x-2 mb-4"
              >
                <svg className="w-5 h-5" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                  <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                  <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                  <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
                </svg>
                <span>Continue with Google</span>
              </button>

              <div className="relative flex items-center py-2">
                <div className="flex-grow border-t border-base-border"></div>
                <span className="flex-shrink-0 mx-4 text-gray-500 text-xs uppercase">or</span>
                <div className="flex-grow border-t border-base-border"></div>
              </div>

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

              <button type="submit" className="w-full bg-vidyut-blue text-white py-3 font-semibold mt-6 hover:bg-blue-600 transition-colors flex items-center justify-center space-x-2">
                <span>{isLogin ? 'Sign In with Email' : 'Submit Application'}</span>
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
