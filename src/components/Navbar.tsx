import { motion } from 'framer-motion';
import { Menu, X, Terminal, User } from 'lucide-react';
import { useState } from 'react';
import { cn } from '../utils';
import Logo from './Logo';
import AuthModal from './AuthModal';

export default function Navbar({ onOpenAuth }: { onOpenAuth: () => void }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <nav className="fixed top-0 left-0 right-0 z-40 bg-base-dark/80 backdrop-blur-md border-b border-base-border">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          
          {/* Logo matching the provided image style */}
          <div className="flex items-center space-x-2 pt-2">
            <Logo className="scale-75 origin-left" />
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-8 text-sm font-medium text-gray-400">
            <a href="#projects" className="hover:text-white transition-colors">Projects</a>
            <a href="#progress" className="hover:text-white transition-colors">Dashboard</a>
            <a href="#quizzes" className="hover:text-white transition-colors">Quizzes</a>
            <a href="#team" className="hover:text-white transition-colors">Team</a>
            <a href="#investors" className="hover:text-white transition-colors">Investors</a>
            <a href="#bounties" className="hover:text-white transition-colors">Club Bounties</a>
            <a href="#achievements" className="hover:text-white transition-colors">Achievements</a>
            <a href="#events" className="hover:text-white transition-colors">Events</a>
            
            <div className="flex items-center space-x-4">
              <button onClick={onOpenAuth} className="text-gray-300 hover:text-white transition-colors font-medium flex items-center space-x-2">
                <User size={16} />
                <span>Login</span>
              </button>
              <a href="#bounties" className="bg-vidyut-pink text-white px-5 py-2.5 rounded-sm font-semibold hover:bg-vidyut-pink/90 transition-all flex items-center space-x-2">
                <Terminal size={16} />
                <span>Contribute</span>
              </a>
            </div>
          </div>

          {/* Mobile Menu Toggle */}
          <button className="md:hidden text-gray-400 hover:text-white" onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <X /> : <Menu />}
          </button>
        </div>

        {/* Mobile Nav */}
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="md:hidden bg-base-card border-b border-base-border p-6 flex flex-col space-y-4"
          >
            <a href="#projects" className="text-gray-300" onClick={() => setIsOpen(false)}>Projects</a>
            <a href="#progress" className="text-gray-300" onClick={() => setIsOpen(false)}>Dashboard</a>
            <a href="#quizzes" className="text-gray-300" onClick={() => setIsOpen(false)}>Quizzes</a>
            <a href="#team" className="text-gray-300" onClick={() => setIsOpen(false)}>Team</a>
            <a href="#investors" className="text-gray-300" onClick={() => setIsOpen(false)}>Investors</a>
            <a href="#bounties" className="text-gray-300" onClick={() => setIsOpen(false)}>Club Bounties</a>
            <a href="#achievements" className="text-gray-300" onClick={() => setIsOpen(false)}>Achievements</a>
            <a href="#events" className="text-gray-300" onClick={() => setIsOpen(false)}>Events</a>
            <button onClick={() => { setIsOpen(false); onOpenAuth(); }} className="border border-base-border text-white px-5 py-2.5 rounded-sm font-semibold text-left">
              Member Login
            </button>
            <a href="#bounties" onClick={() => setIsOpen(false)} className="bg-vidyut-pink text-white px-5 py-2.5 rounded-sm font-semibold text-left inline-block">
              Contribute
            </a>
          </motion.div>
        )}
      </nav>
    </>
  );
}
