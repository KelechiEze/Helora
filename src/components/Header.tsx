import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowRight, Menu, X } from 'lucide-react';
import HeloraLogo from './HeloraLogo';

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Service', href: '#services' },
    { name: 'Blog', href: '#blog' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <>
      <motion.header
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 1.8, duration: 0.8, ease: "easeOut" }}
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          isScrolled 
            ? 'py-3 bg-[#faf9f6]/95 backdrop-blur-md border-b border-[#e2e8f0] shadow-sm text-gray-900' 
            : 'py-6 text-white'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          
          {/* Logo Brand */}
          <a href="#home" className="flex items-center gap-2.5 group">
            <div className={`transition-transform duration-300 group-hover:scale-105`}>
              <HeloraLogo size={36} color={isScrolled ? "#1a1a1a" : "#ffffff"} />
            </div>
            <span className={`font-display text-2xl font-semibold tracking-wide ${isScrolled ? 'text-gray-900' : 'text-white'}`}>
              Helora
            </span>
          </a>

          {/* Centered Navigation Pill */}
          <nav className="hidden md:block">
            <div className={`px-2 py-1.5 rounded-full flex items-center gap-1 transition-all duration-300 ${
              isScrolled 
                ? 'bg-gray-100/80 border border-gray-200' 
                : 'bg-white/10 backdrop-blur-md border border-white/10'
            }`}>
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className={`px-5 py-1.5 rounded-full text-sm font-medium transition-all duration-300 relative group overflow-hidden ${
                    isScrolled 
                      ? 'text-gray-700 hover:text-black' 
                      : 'text-white/90 hover:text-white'
                  }`}
                >
                  <span className="relative z-10">{link.name}</span>
                  {/* Hover background slide-up */}
                  <span className={`absolute inset-0 rounded-full scale-75 opacity-0 transition-all duration-300 group-hover:scale-100 group-hover:opacity-100 -z-0 ${
                    isScrolled ? 'bg-gray-200/60' : 'bg-white/15'
                  }`} />
                </a>
              ))}
            </div>
          </nav>

          {/* Action Button */}
          <div className="hidden md:flex items-center gap-4">
            <a
              href="#contact"
              className={`pl-5 pr-2 py-1.5 rounded-full flex items-center gap-3 font-medium text-sm border transition-all duration-300 shadow-sm ${
                isScrolled
                  ? 'bg-[#1a1a1a] text-white border-transparent hover:bg-black/90'
                  : 'bg-white text-gray-900 border-white hover:bg-white/90'
              }`}
            >
              <span>Book a Session</span>
              <div className={`w-8 h-8 rounded-full flex items-center justify-center transition-transform duration-300 hover:translate-x-0.5 ${
                isScrolled ? 'bg-white text-gray-900' : 'bg-gray-900 text-white'
              }`}>
                <ArrowRight size={14} className="stroke-[2.5]" />
              </div>
            </a>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden p-2 rounded-full hover:bg-black/5 transition-colors focus:outline-none"
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? (
              <X size={24} className={isScrolled ? "text-gray-900" : "text-white"} />
            ) : (
              <Menu size={24} className={isScrolled ? "text-gray-900" : "text-white"} />
            )}
          </button>
        </div>
      </motion.header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-x-0 top-[72px] z-30 md:hidden bg-white/95 backdrop-blur-lg border-b border-gray-200 shadow-lg py-6 px-6"
          >
            <div className="flex flex-col gap-4">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="font-display text-lg font-medium text-gray-800 hover:text-black py-2 border-b border-gray-100"
                >
                  {link.name}
                </a>
              ))}
              <a
                href="#contact"
                onClick={() => setIsMobileMenuOpen(false)}
                className="mt-4 w-full py-3 px-6 bg-black text-white rounded-full flex items-center justify-center gap-2 font-medium"
              >
                <span>Book a Session</span>
                <ArrowRight size={16} />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
