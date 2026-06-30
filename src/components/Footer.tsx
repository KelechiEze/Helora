import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowRight, Twitter, Facebook, Linkedin, Instagram, X, Check } from 'lucide-react';

export default function Footer() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [hoveredSide, setHoveredSide] = useState<'left' | 'right' | null>(null);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.name && formData.email) {
      setIsSubmitted(true);
      setTimeout(() => {
        setIsSubmitted(false);
        setIsModalOpen(false);
        setFormData({ name: '', email: '', message: '' });
      }, 2500);
    }
  };

  return (
    <footer id="contact" className="relative bg-[#faf9f6] pt-24 md:pt-32 overflow-hidden">
      
      {/* 1. CTA Banner Card */}
      <div className="max-w-7xl mx-auto px-6 mb-20">
        <div className="bg-white border border-gray-100 rounded-[40px] shadow-sm overflow-hidden p-8 md:p-12 lg:p-16 relative">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            
            {/* Left Content */}
            <div 
              onMouseEnter={() => setHoveredSide('left')}
              onMouseLeave={() => setHoveredSide(null)}
              className={`lg:col-span-7 text-left transition-all duration-500 ease-out will-change-[filter,opacity,transform] ${
                hoveredSide === 'left' 
                  ? 'blur-[3px] opacity-60 scale-[0.98]' 
                  : hoveredSide === 'right'
                  ? 'blur-0 opacity-100 scale-[1.03] z-10'
                  : 'blur-0 opacity-100 scale-100'
              }`}
            >
              <h2 className="font-display text-4xl md:text-5xl font-semibold tracking-tight text-gray-900 leading-[1.12] mb-6">
                Start Your Wellness Journey Today
              </h2>
              <p className="font-sans text-base text-gray-600 leading-relaxed font-light mb-8 max-w-lg">
                Begin your journey to a healthier and more balanced life with personalized support designed around your unique emotional and mental wellness needs.
              </p>
              
              <button
                onClick={() => setIsModalOpen(true)}
                className="pl-6 pr-2 py-2 rounded-full bg-[#1a1a1a] hover:bg-black text-white flex items-center gap-4 font-medium transition-all duration-300 shadow-md group active:scale-95"
              >
                <span>Request A Proposal</span>
                <div className="w-10 h-10 rounded-full bg-white text-gray-900 flex items-center justify-center transition-transform duration-300 group-hover:translate-x-1 shrink-0">
                  <ArrowRight size={16} className="stroke-[2.5]" />
                </div>
              </button>
            </div>

            {/* Right Image */}
            <div 
              onMouseEnter={() => setHoveredSide('right')}
              onMouseLeave={() => setHoveredSide(null)}
              className={`lg:col-span-5 h-[320px] lg:h-[400px] rounded-[32px] overflow-hidden relative shadow-sm transition-all duration-500 ease-out will-change-[filter,opacity,transform] ${
                hoveredSide === 'right'
                  ? 'blur-[3.5px] opacity-60 scale-[0.97]'
                  : hoveredSide === 'left'
                  ? 'blur-0 opacity-100 scale-[1.05] z-10 shadow-lg'
                  : 'blur-0 opacity-100 scale-100'
              }`}
            >
              <img 
                src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=1000" 
                alt="Smiling relaxed woman" 
                className="absolute inset-0 w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-[#9fbdd4]/10 mix-blend-multiply pointer-events-none" />
            </div>

          </div>
        </div>
      </div>

      {/* 2. Main Footer Body with Giant Background Text */}
      <div className="relative bg-[#9fbdd4] text-white pt-32 pb-24 md:pb-32 overflow-hidden">
        
        {/* Giant Translucent Helora Watermark Text */}
        <div className="absolute inset-x-0 bottom-0 text-center select-none pointer-events-none z-0 opacity-15 overflow-hidden leading-none">
          <span className="font-display text-[15vw] font-bold tracking-wider uppercase inline-block translate-y-8">
            Helora
          </span>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6">
          
          {/* Footer Navigation Links */}
          <div className="flex flex-col items-center gap-8 mb-16">
            <nav className="flex flex-wrap justify-center gap-x-8 gap-y-4">
              <a href="#home" className="font-display font-medium text-white/95 hover:text-white transition-colors">Home</a>
              <a href="#about" className="font-display font-medium text-white/95 hover:text-white transition-colors">About</a>
              <a href="#services" className="font-display font-medium text-white/95 hover:text-white transition-colors">Services</a>
              <a href="#blog" className="font-display font-medium text-white/95 hover:text-white transition-colors">Blog</a>
              <a href="#contact" className="font-display font-medium text-white/95 hover:text-white transition-colors">Contact</a>
            </nav>
            
            <div className="w-full h-[1px] bg-white/20" />
          </div>

          {/* Copyright & Social Icons Row */}
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            
            {/* Copyright */}
            <span className="font-sans text-sm text-white/80 font-light">
              © {new Date().getFullYear()} Helora. All rights reserved.
            </span>

            {/* Social Icons */}
            <div className="flex items-center gap-5">
              <a href="#" className="w-10 h-10 rounded-full border border-white/20 hover:border-white/50 flex items-center justify-center text-white/90 hover:text-white transition-all duration-300 bg-white/5 hover:bg-white/10" aria-label="Twitter">
                <Twitter size={15} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-white/20 hover:border-white/50 flex items-center justify-center text-white/90 hover:text-white transition-all duration-300 bg-white/5 hover:bg-white/10" aria-label="Facebook">
                <Facebook size={15} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-white/20 hover:border-white/50 flex items-center justify-center text-white/90 hover:text-white transition-all duration-300 bg-white/5 hover:bg-white/10" aria-label="LinkedIn">
                <Linkedin size={15} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-white/20 hover:border-white/50 flex items-center justify-center text-white/90 hover:text-white transition-all duration-300 bg-white/5 hover:bg-white/10" aria-label="Instagram">
                <Instagram size={15} />
              </a>
            </div>

          </div>

        </div>
      </div>

      {/* 3. Interactive Proposal Request Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop */}
            <motion.div 
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsModalOpen(false)}
            />

            {/* Dialog Panel */}
            <motion.div 
              className="bg-white rounded-[32px] p-8 max-w-md w-full relative z-10 shadow-2xl border border-gray-100 text-left"
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              transition={{ type: "spring", stiffness: 300, damping: 28 }}
            >
              {/* Close Button */}
              <button 
                onClick={() => setIsModalOpen(false)}
                className="absolute top-6 right-6 p-1.5 rounded-full hover:bg-gray-100 transition-colors text-gray-500 hover:text-black"
                aria-label="Close dialog"
              >
                <X size={18} />
              </button>

              <h3 className="font-display text-2xl font-bold text-gray-900 mb-2">
                Request A Proposal
              </h3>
              <p className="font-sans text-sm text-gray-500 font-light mb-6">
                Tell us a little bit about your needs and we'll custom-design a therapy program for you.
              </p>

              {isSubmitted ? (
                <motion.div 
                  className="py-12 flex flex-col items-center justify-center text-center"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                >
                  <div className="w-16 h-16 rounded-full bg-emerald-50 border border-emerald-100 text-emerald-600 flex items-center justify-center mb-4">
                    <Check size={28} className="stroke-[2.5]" />
                  </div>
                  <h4 className="font-display text-lg font-bold text-gray-900 mb-1">
                    Proposal Requested!
                  </h4>
                  <p className="font-sans text-sm text-gray-500 font-light">
                    Our intake experts will review and reach out within 24 hours.
                  </p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-2">Your Name</label>
                    <input 
                      type="text" 
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleInputChange}
                      placeholder="Jane Doe"
                      className="w-full px-5 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-700/20 focus:border-emerald-700 font-sans"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-2">Email Address</label>
                    <input 
                      type="email" 
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleInputChange}
                      placeholder="jane@example.com"
                      className="w-full px-5 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-700/20 focus:border-emerald-700 font-sans"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-2">Briefly describe your goals (Optional)</label>
                    <textarea 
                      name="message"
                      rows={3}
                      value={formData.message}
                      onChange={handleInputChange}
                      placeholder="I'm looking to build stress resilience..."
                      className="w-full px-5 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-700/20 focus:border-emerald-700 font-sans resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3.5 bg-[#1a1a1a] hover:bg-black text-white font-display font-medium rounded-xl text-sm transition-colors duration-300 shadow-md mt-2 flex items-center justify-center gap-2"
                  >
                    <span>Submit Request</span>
                    <ArrowRight size={14} />
                  </button>
                </form>
              )}

            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </footer>
  );
}
