import React, { useState, useEffect } from 'react';
import { Menu, X, Dumbbell } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../lib/utils';

const navLinks = [
  { name: 'Home', href: '#home' },
  { name: 'About', href: '#about' },
  { name: 'Classes', href: '#classes' },
  { name: 'Membership', href: '#membership' },
  { name: 'Trainers', href: '#trainers' },
  { name: 'Contact', href: '#contact' },
];

interface NavbarProps {
  onLoginClick: () => void;
}

export default function Navbar({ onLoginClick }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav
      className={cn(
        'fixed top-0 left-0 w-full z-50 transition-all duration-300 px-6 py-4',
        scrolled ? 'bg-white shadow-xl py-3' : 'bg-transparent'
      )}
    >
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <a href="#home" className="flex items-center gap-2 group">
          <div className="bg-black p-1.5 rounded-sm transform group-hover:rotate-12 transition-transform">
            <Dumbbell className="w-6 h-6 text-white" />
          </div>
          <span className={cn(
            "text-2xl font-display font-black tracking-tighter transition-colors",
            scrolled ? "text-black" : "text-white"
          )}>
            IRON<span className="text-primary">PULSE</span>
          </span>
        </a>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className={cn(
                "text-sm font-bold uppercase tracking-widest transition-colors hover:text-primary",
                scrolled ? "text-black" : "text-white"
              )}
            >
              {link.name}
            </a>
          ))}
          <button 
            onClick={onLoginClick} 
            className={cn(
              "text-sm font-bold uppercase tracking-widest transition-colors hover:text-primary",
              scrolled ? "text-black" : "text-white"
            )}
          >
            Login
          </button>
          <button 
            onClick={onLoginClick} 
            className={cn(
              "py-2 px-6 text-sm font-bold uppercase tracking-wider transition-all duration-300 transform hover:scale-105 active:scale-95 cursor-pointer",
              scrolled ? "bg-black text-white hover:bg-gray-800" : "bg-primary text-white hover:bg-accent"
            )}
          >
            Join Now
          </button>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          className={cn(
            "md:hidden transition-colors",
            scrolled ? "text-black" : "text-white"
          )}
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X className="w-8 h-8" /> : <Menu className="w-8 h-8" />}
        </button>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 w-full bg-white border-b border-black/10 md:hidden shadow-2xl"
          >
            <div className="flex flex-col p-6 gap-4">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="text-lg font-display uppercase tracking-wider text-black hover:text-primary transition-colors"
                >
                  {link.name}
                </a>
              ))}
              <button
                onClick={() => {
                  setIsOpen(false);
                  onLoginClick();
                }}
                className="text-left text-lg font-display uppercase tracking-wider text-black hover:text-primary transition-colors"
              >
                Login
              </button>
              <button
                onClick={() => {
                  setIsOpen(false);
                  onLoginClick();
                }}
                className="bg-black text-white py-4 font-bold uppercase tracking-widest text-center"
              >
                Join Now
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
