import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import HeloraLogo from './HeloraLogo';

export default function Hero() {
  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.15,
        delayChildren: 2.0, // Start after loader finishes (1.8s loader + 0.2s margin)
      }
    }
  };

  const itemVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.8, ease: [0.25, 1, 0.5, 1] }
    }
  };

  const titlePartVariants = {
    hidden: { y: "100%", opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.9, ease: [0.16, 1, 0.3, 1] }
    }
  };

  return (
    <section 
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#9fbdd4] py-20"
    >
      {/* Background Image of model against sky */}
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center md:bg-[center_right_35%] lg:bg-center"
        style={{
          backgroundImage: `url('https://kelechieze.wordpress.com/wp-content/uploads/2026/06/chatgpt-image-jun-30-2026-01_39_39-pm.png')`,
          filter: "brightness(0.95) contrast(1.02)",
        }}
      />

      {/* Subtle Sky Overlay to blend colors */}
      <div className="absolute inset-0 z-0 bg-gradient-to-t from-black/20 via-transparent to-transparent md:bg-gradient-to-r md:from-black/10 md:to-transparent" />

      <div className="relative z-10 max-w-7xl w-full mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 pt-16">
        
        {/* Left Column: Heading and Brand Details */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="lg:col-span-7 flex flex-col justify-center items-start text-white text-left"
        >
          {/* Tag Chip */}
          <motion.div 
            variants={itemVariants}
            className="mb-8 px-4 py-1.5 rounded-full bg-white/10 border border-white/10 backdrop-blur-md flex items-center gap-2 text-sm font-medium tracking-wide uppercase"
          >
            <span className="w-2 h-2 rounded-full bg-white animate-pulse" />
            <span>Therapy & Mindfulness</span>
          </motion.div>

          {/* Combined Header/Title */}
          <h1 className="font-display text-5xl md:text-6xl lg:text-7xl font-semibold tracking-tight leading-[1.08] mb-12">
            <div className="overflow-hidden block py-1">
              <motion.span variants={titlePartVariants} className="block">
                Smart Wellness
              </motion.span>
            </div>
            
            <div className="overflow-hidden block py-1">
              <motion.span variants={titlePartVariants} className="flex items-center gap-3 flex-wrap">
                <span className="inline-flex items-center justify-center p-1 bg-white/10 border border-white/10 backdrop-blur-sm rounded-2xl">
                  <HeloraLogo size={52} color="#ffffff" className="animate-[spin_20s_linear_infinite]" />
                </span>
                <span>Guided by</span>
              </motion.span>
            </div>
            
            <div className="overflow-hidden block py-1">
              <motion.span variants={titlePartVariants} className="block">
                Expert Care
              </motion.span>
            </div>
          </h1>

          {/* Trust Panel / Avatars */}
          <motion.div 
            variants={itemVariants}
            className="flex items-center gap-4 mt-auto pt-4"
          >
            {/* Overlapping User Avatars */}
            <div className="flex -space-x-3.5">
              <img 
                src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=120" 
                alt="Client 1" 
                className="w-11 h-11 rounded-full border-2 border-[#9fbdd4] object-cover"
              />
              <img 
                src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=120" 
                alt="Client 2" 
                className="w-11 h-11 rounded-full border-2 border-[#9fbdd4] object-cover"
              />
              <img 
                src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=120" 
                alt="Client 3" 
                className="w-11 h-11 rounded-full border-2 border-[#9fbdd4] object-cover"
              />
            </div>
            <div>
              <p className="font-display font-semibold text-lg leading-none">50K+</p>
              <p className="text-white/85 text-xs font-medium uppercase mt-1 tracking-wider">Satisfied Clients</p>
            </div>
          </motion.div>
        </motion.div>

        {/* Right Column: Description Card and Call to Action */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="lg:col-span-5 flex flex-col justify-end lg:items-end text-left lg:text-right"
        >
          <motion.div 
            variants={itemVariants}
            className="max-w-md bg-white/10 backdrop-blur-md border border-white/10 p-8 rounded-3xl text-white shadow-xl lg:mt-32"
          >
            <p className="font-sans text-base leading-relaxed text-white/90 font-light text-left">
              Support your mental well-being with expert-led therapy and personalized care, 
              helping you navigate life with clarity and confidence.
            </p>
            
            {/* CTA Button Inside */}
            <div className="mt-8 flex justify-start">
              <a
                href="#contact"
                className="pl-6 pr-2 py-2 rounded-full bg-white text-gray-900 flex items-center gap-4 font-medium transition-all duration-300 shadow-md group hover:bg-gray-100 hover:scale-[1.02]"
              >
                <span>Book a Session</span>
                <div className="w-10 h-10 rounded-full bg-gray-900 text-white flex items-center justify-center transition-transform duration-300 group-hover:translate-x-1">
                  <ArrowRight size={16} className="stroke-[2.5]" />
                </div>
              </a>
            </div>
          </motion.div>
        </motion.div>

      </div>
    </section>
  );
}
