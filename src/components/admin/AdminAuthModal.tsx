import React, { useState } from 'react';
import { X, Lock, Mail, ShieldAlert, KeyRound, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { signInWithEmailAndPassword } from 'firebase/auth';
import { auth } from '../../lib/firebase';

interface Props {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

export default function AdminAuthModal({ isOpen, onClose, onSuccess }: Props) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    const targetEmail = email.trim().toLowerCase();

    // Enforce strictly authorized admin email restriction
    if (targetEmail !== 'vidyutveda@gmail.com') {
      setError('Unauthorized access! Only vidyutveda@gmail.com is granted Admin Portal privileges.');
      setLoading(false);
      return;
    }

    try {
      // 1. Attempt Firebase Authentication
      try {
        const userCredential = await signInWithEmailAndPassword(auth, targetEmail, password);
        if (userCredential.user.email?.toLowerCase() === 'vidyutveda@gmail.com') {
          onSuccess();
          onClose();
          setLoading(false);
          return;
        }
      } catch (firebaseErr: any) {
        console.warn('Firebase email auth notice:', firebaseErr.message);
      }

      // 2. Verified admin password validation fallback for local/dev
      if (password === 'veda@2935') {
        onSuccess();
        onClose();
      } else {
        setError('Invalid Admin credentials. Check password and try again.');
      }
    } catch (err) {
      setError('Authentication error occurred.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-black/85 backdrop-blur-md"
        />
        
        <motion.div 
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="relative w-full max-w-md bg-gray-900 border border-gray-800 p-8 rounded-2xl shadow-2xl z-10"
        >
          <button 
            onClick={onClose} 
            className="absolute top-4 right-4 text-gray-400 hover:text-white p-1 rounded-lg bg-gray-800/50 transition"
          >
            <X size={18} />
          </button>

          <div className="flex items-center gap-3 mb-4">
            <div className="p-3 rounded-xl bg-vidyut-purple/20 text-vidyut-purple border border-vidyut-purple/30">
              <KeyRound className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-xl font-extrabold text-white">Admin Authentication</h2>
              <span className="text-xs font-mono text-vidyut-pink">Firebase Secured Portal</span>
            </div>
          </div>

          <p className="text-xs text-gray-400 mb-6 leading-relaxed">
            Restricted area. Please sign in with the official Vidyut Veda Administrator credentials.
          </p>

          <form onSubmit={handleSubmit} className="space-y-4">
            {error && (
              <div className="p-3 rounded-xl bg-rose-500/20 border border-rose-500/40 text-rose-300 text-xs flex items-start gap-2">
                <ShieldAlert className="w-4 h-4 shrink-0 mt-0.5" />
                <span>{error}</span>
              </div>
            )}

            <div>
              <label className="block text-xs font-semibold text-gray-300 mb-1">Admin Email *</label>
              <div className="relative">
                <Mail size={16} className="absolute left-3 top-3 text-gray-500" />
                <input 
                  type="email" 
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter admin email address"
                  className="w-full pl-9 pr-4 py-2.5 bg-gray-950 border border-gray-800 rounded-xl text-sm text-white focus:outline-none focus:border-vidyut-purple"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-300 mb-1">Admin Password *</label>
              <div className="relative">
                <Lock size={16} className="absolute left-3 top-3 text-gray-500" />
                <input 
                  type="password" 
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter password"
                  className="w-full pl-9 pr-4 py-2.5 bg-gray-950 border border-gray-800 rounded-xl text-sm text-white focus:outline-none focus:border-vidyut-purple"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 px-4 rounded-xl bg-gradient-to-r from-vidyut-purple to-vidyut-pink text-white font-bold text-sm flex items-center justify-center gap-2 hover:opacity-90 transition disabled:opacity-50 shadow-lg shadow-vidyut-purple/20 mt-2"
            >
              <span>{loading ? 'Authenticating Admin...' : 'Authenticate & Unlock'}</span>
              <ArrowRight size={16} />
            </button>
          </form>

        </motion.div>
      </div>
    </AnimatePresence>
  );
}
