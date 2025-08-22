// app/(marketing)/header.tsx
'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Menu, X, Heart, LogIn, UserPlus } from 'lucide-react';

interface HeaderProps {
  onLoginClick: () => void;
  onSignupClick: () => void;
}

export default function Header({ onLoginClick, onSignupClick }: HeaderProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  // Sticky shrink effect
  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { label: 'Features', href: '#features' },
    { label: 'How it Works', href: '#how-it-works' },
    { label: 'Pricing', href: '#pricing' },
    { label: 'Community', href: '#community', badge: 'Beta' },
  ];

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 
        ${isScrolled ? 'bg-white/95 shadow-md backdrop-blur-md h-14' : 'bg-white/80 backdrop-blur-sm h-16'} 
        border-b border-violet-100`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full">
        <div className="flex justify-between items-center h-full">
          {/* Logo */}
          <motion.a
            href="/"
            whileHover={{ scale: 1.08, rotate: -2 }}
            className="flex items-center space-x-2 group"
          >
            <div className="w-9 h-9 bg-gradient-to-r from-violet-500 to-pink-500 rounded-full flex items-center justify-center shadow-md group-hover:shadow-lg transition">
              <Heart className="w-5 h-5 text-white" />
            </div>
            <span className="text-2xl font-extrabold bg-gradient-to-r from-violet-600 to-pink-600 bg-clip-text text-transparent tracking-tight">
              KLOSR
            </span>
          </motion.a>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-8">
            {navItems.map(({ label, href, badge }) => (
              <motion.a
                key={label}
                href={href}
                className="relative text-gray-700 hover:text-violet-600 transition-colors font-medium group"
                whileHover={{ y: -2 }}
              >
                {label}
                {/* Underline animation */}
                <span className="absolute left-0 -bottom-1 h-0.5 w-0 bg-violet-600 transition-all group-hover:w-full" />
                {badge && (
                  <span className="ml-1 text-xs bg-gradient-to-r from-violet-600 to-pink-600 text-white px-2 py-0.5 rounded-full">
                    {badge}
                  </span>
                )}
              </motion.a>
            ))}
          </nav>

          {/* Desktop Auth Buttons */}
          <div className="hidden md:flex space-x-3">
            <Button
              variant="ghost-gradient"
              onClick={onLoginClick}
              iconLeft={<LogIn size={16} />}
            >
              Log In
            </Button>
            <Button
              variant="gradient"
              onClick={onSignupClick}
              iconRight={<UserPlus size={16} />}
            >
              Sign Up
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            aria-label={isMenuOpen ? 'Close Menu' : 'Open Menu'}
            className="md:hidden p-2 rounded-md hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-violet-500"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="md:hidden bg-white border-t border-violet-100 shadow-lg"
          >
            <div className="px-4 py-6 space-y-5">
              {navItems.map(({ label, href, badge }) => (
                <a
                  key={label}
                  href={href}
                  className="flex items-center justify-between text-gray-700 hover:text-violet-600 font-medium"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {label}
                  {badge && (
                    <span className="text-xs bg-gradient-to-r from-violet-600 to-pink-600 text-white px-2 py-0.5 rounded-full">
                      {badge}
                    </span>
                  )}
                </a>
              ))}

              {/* Mobile Auth Buttons */}
              <div className="pt-4 space-y-3">
                <Button
                  variant="ghost-gradient"
                  className="w-full"
                  iconLeft={<LogIn size={16} />}
                  onClick={() => {
                    onLoginClick();
                    setIsMenuOpen(false);
                  }}
                >
                  Log In
                </Button>
                <Button
                  variant="gradient"
                  className="w-full"
                  iconRight={<UserPlus size={16} />}
                  onClick={() => {
                    onSignupClick();
                    setIsMenuOpen(false);
                  }}
                >
                  Sign Up
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
