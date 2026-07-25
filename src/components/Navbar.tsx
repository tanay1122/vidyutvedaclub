import { motion } from 'framer-motion';
import { Menu, X, User, ShieldAlert, LayoutDashboard } from 'lucide-react';
import { useState } from 'react';
import Logo from './Logo';

interface Props {
  onOpenAuth: () => void;
  isAdminView: boolean;
  onToggleAdminView: () => void;
}

export default function Navbar({ onOpenAuth, isAdminView, onToggleAdminView }: Props) {
  const [isOpen, setIsOpen] = useState(false);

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

        {/* Action Controls (Admin Toggle & Login) */}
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

          <button
            onClick={onOpenAuth}
            className="px-4 py-2 rounded-xl bg-gradient-to-r from-vidyut-purple to-vidyut-pink text-white text-xs font-bold flex items-center gap-1.5 hover:opacity-90 transition shadow-md shadow-vidyut-purple/20"
          >
            <User className="w-4 h-4" />
            <span>Login / Join</span>
          </button>
        </div>

        {/* Mobile Menu Toggle */}
        <button className="lg:hidden text-gray-300 hover:text-white" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Nav Menu */}
      {isOpen && (
        <motion.div 
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="lg:hidden bg-gray-950 border-b border-gray-800 p-6 flex flex-col space-y-3"
        >
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href} 
              onClick={() => setIsOpen(false)}
              className="text-gray-300 hover:text-vidyut-purple text-base font-medium py-1"
            >
              {link.name}
            </a>
          ))}

          <div className="pt-4 border-t border-gray-800 flex flex-col gap-2">
            <button
              onClick={() => { setIsOpen(false); onToggleAdminView(); }}
              className="w-full py-2.5 px-4 rounded-xl bg-gray-900 text-gray-200 text-sm font-bold flex items-center justify-center gap-2 border border-gray-800"
            >
              <LayoutDashboard className="w-4 h-4 text-vidyut-pink" />
              {isAdminView ? 'Exit Admin' : 'Admin Portal'}
            </button>

            <button 
              onClick={() => { setIsOpen(false); onOpenAuth(); }} 
              className="w-full py-2.5 px-4 rounded-xl bg-gradient-to-r from-vidyut-purple to-vidyut-pink text-white text-sm font-bold flex items-center justify-center gap-2"
            >
              <User className="w-4 h-4" />
              <span>Login / Member Sign In</span>
            </button>
          </div>
        </motion.div>
      )}
    </nav>
  );
}
