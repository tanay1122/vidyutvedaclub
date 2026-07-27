import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Menu, X, User, LayoutDashboard, LogOut } from 'lucide-react';
import { signOut, User as FirebaseUser } from 'firebase/auth';
import Logo from './Logo';
import { auth } from '../lib/firebase';

interface Props {
  onOpenAuth: () => void;
  isAdminView: boolean;
  onToggleAdminView: () => void;
  user: FirebaseUser | null;
}

export default function Navbar({
  onOpenAuth,
  isAdminView,
  onToggleAdminView,
  user,
}: Props) {
  const [isOpen, setIsOpen] = useState(false);

  const handleLogout = async () => {
    try {
      await signOut(auth);
      setIsOpen(false);
    } catch (error) {
      console.error('Logout failed:', error);
    }
  };

  const navLinks = [
    { name: 'Home', href: '#hero' },
    { name: 'About', href: '#about' },
    { name: 'Office Bearers', href: '#office-bearers' },
    { name: 'Members', href: '#members' },
    { name: 'Events', href: '#events' },
    { name: 'Projects', href: '#projects' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-40 bg-base-dark/90 backdrop-blur-md border-b border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        
        {/* Logo */}
        <a href="#hero" className="flex items-center space-x-2 pt-1">
          <Logo className="scale-75 origin-left" />
        </a>

        {/* Desktop Navigation Links */}
        <div className="hidden lg:flex items-center space-x-6 text-sm font-medium text-gray-300">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="hover:text-vidyut-purple transition-colors py-1"
            >
              {link.name}
            </a>
          ))}
        </div>

        {/* Desktop Action Controls */}
        <div className="hidden md:flex items-center space-x-3">
          <button
            onClick={onToggleAdminView}
            className={`px-3.5 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 border transition ${
              isAdminView
                ? 'bg-vidyut-pink text-white border-vidyut-pink'
                : 'bg-gray-900 text-gray-300 border-gray-800 hover:text-white hover:border-vidyut-purple'
            }`}
          >
            <LayoutDashboard className="w-4 h-4 text-vidyut-pink" />
            {isAdminView ? 'Exit Admin' : 'Admin Portal'}
          </button>

          {user ? (
            <div className="flex items-center gap-3 bg-gray-900/80 border border-gray-800 p-1.5 pl-3 rounded-xl">
              {user.photoURL && (
                <img
                  src={user.photoURL}
                  alt="Profile"
                  className="w-7 h-7 rounded-full border border-gray-600 object-cover"
                />
              )}
              <span className="text-xs font-semibold text-white max-w-[100px] truncate">
                {user.displayName || 'Member'}
              </span>
              <button
                onClick={handleLogout}
                className="p-1.5 rounded-lg bg-red-600/80 hover:bg-red-600 text-white transition-colors"
                title="Logout"
              >
                <LogOut className="w-3.5 h-3.5" />
              </button>
            </div>
          ) : (
            <button
              onClick={onOpenAuth}
              className="px-4 py-2 rounded-xl bg-gradient-to-r from-vidyut-purple to-vidyut-pink text-white text-xs font-bold flex items-center gap-1.5 hover:opacity-90 transition shadow-md shadow-vidyut-purple/20"
            >
              <User className="w-4 h-4" />
              <span>Login / Join</span>
            </button>
          )}
        </div>

        {/* Mobile Menu Toggle Button */}
        <button
          className="lg:hidden text-gray-300 hover:text-white focus:outline-none"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle Menu"
        >
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Nav Menu */}
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          className="lg:hidden bg-gray-950 border-b border-gray-800 p-6 flex flex-col space-y-3"
        >
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className="text-gray-300 hover:text-vidyut-purple text-base font-medium py-1 transition-colors"
            >
              {link.name}
            </a>
          ))}

          <div className="pt-4 border-t border-gray-800 flex flex-col gap-3">
            <button
              onClick={() => {
                setIsOpen(false);
                onToggleAdminView();
              }}
              className="w-full py-2.5 px-4 rounded-xl bg-gray-900 text-gray-200 text-sm font-bold flex items-center justify-center gap-2 border border-gray-800 hover:border-gray-700"
            >
              <LayoutDashboard className="w-4 h-4 text-vidyut-pink" />
              {isAdminView ? 'Exit Admin' : 'Admin Portal'}
            </button>

            {user ? (
              <div className="flex items-center justify-between p-3 rounded-xl bg-gray-900 border border-gray-800">
                <div className="flex items-center gap-3 overflow-hidden">
                  {user.photoURL && (
                    <img
                      src={user.photoURL}
                      alt="Profile"
                      className="w-9 h-9 rounded-full border border-gray-600 object-cover flex-shrink-0"
                    />
                  )}
                  <div className="flex flex-col min-w-0">
                    <span className="text-sm font-semibold text-white truncate">
                      {user.displayName || 'Member'}
                    </span>
                    <span className="text-xs text-gray-400 truncate">
                      {user.email}
                    </span>
                  </div>
                </div>

                <button
                  onClick={handleLogout}
                  className="px-3 py-2 rounded-lg bg-red-600 hover:bg-red-700 text-white text-xs font-medium flex items-center gap-1.5 transition-colors flex-shrink-0"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  Logout
                </button>
              </div>
            ) : (
              <button
                onClick={() => {
                  setIsOpen(false);
                  onOpenAuth();
                }}
                className="w-full py-2.5 px-4 rounded-xl bg-gradient-to-r from-vidyut-purple to-vidyut-pink text-white text-sm font-bold flex items-center justify-center gap-2 shadow-md shadow-vidyut-purple/20"
              >
                <User className="w-4 h-4" />
                <span>Login / Join</span>
              </button>
            )}
          </div>
        </motion.div>
      )}
    </nav>
  );
}
