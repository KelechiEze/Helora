import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Heart, Sparkles, Shield, Clock } from 'lucide-react';

export default function WhyChooseUs() {
  const [hoveredSide, setHoveredSide] = useState<'left' | 'right' | null>(null);

  const cards = [
    {
      title: "Personalized Care",
      description: "Every program and single session is custom-tailored to your distinct emotional needs and long-term personal growth goals.",
      icon: Heart,
      iconColor: "text-rose-500 bg-rose-50 border-rose-100",
    },
    {
      title: "Experienced Experts",
      description: "Work with licensed professionals who are deeply passionate about guidance, empathy, and positive outcomes.",
      icon: Sparkles,
      iconColor: "text-amber-500 bg-amber-50 border-amber-100",
    },
    {
      title: "Safe & Confidential",
      description: "A private, judgment-free virtual and physical harbor built on robust security and extreme professional ethics.",
      icon: Shield,
      iconColor: "text-emerald-500 bg-emerald-50 border-emerald-100",
    },
    {
      title: "Flexible Scheduling",
      description: "Easily design your therapy calendar around your dynamic lifestyle with simple digital scheduling controls.",
      icon: Clock,
      iconColor: "text-indigo-500 bg-indigo-50 border-indigo-100",
    },
  ];

  return (
    <section id="services" className="py-24 lg:py-32 bg-[#faf9f6] overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-center">
          
          {/* Left Column: Rich Context and Beautiful Graphic */}
          <div 
            onMouseEnter={() => setHoveredSide('left')}
            onMouseLeave={() => setHoveredSide(null)}
            className={`lg:col-span-5 text-left flex flex-col justify-center transition-all duration-500 ease-out will-change-[filter,opacity,transform] ${
              hoveredSide === 'left' 
                ? 'blur-[3px] opacity-60 scale-[0.98]' 
                : hoveredSide === 'right'
                ? 'blur-0 opacity-100 scale-[1.03] z-10'
                : 'blur-0 opacity-100 scale-100'
            }`}
          >
            {/* Section Tag */}
            <div className="flex items-center gap-2 mb-4">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-600" />
              <span className="font-sans text-xs font-semibold tracking-widest text-emerald-800 uppercase">
                Why Choose Us
              </span>
            </div>
            
            <h2 className="font-display text-4xl md:text-5xl font-semibold tracking-tight text-gray-900 mb-6 leading-[1.12]">
              Care Designed to Help You Thrive
            </h2>
            
            <p className="font-sans text-base text-gray-600 leading-relaxed font-light mb-8">
              We understand that true wellness begins with trust. Our practice brings together certified knowledge, comfortable spaces, and modern convenience to provide exceptional guidance.
            </p>

            {/* Embedded Landscape Photo with soft shadow */}
            <div className="h-[240px] md:h-[280px] w-full rounded-[32px] overflow-hidden shadow-sm relative group">
              <img 
                referrerPolicy="no-referrer"
                src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=1000" 
                alt="Serene therapy consulting room" 
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-102 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-emerald-800/5 mix-blend-multiply pointer-events-none" />
            </div>
          </div>

          {/* Right Column: Beautiful Bento-style 2x2 Grid */}
          <div 
            onMouseEnter={() => setHoveredSide('right')}
            onMouseLeave={() => setHoveredSide(null)}
            className={`lg:col-span-7 grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 transition-all duration-500 ease-out will-change-[filter,opacity,transform] ${
              hoveredSide === 'right'
                ? 'blur-[3.5px] opacity-60 scale-[0.97]'
                : hoveredSide === 'left'
                ? 'blur-0 opacity-100 scale-[1.05] z-10'
                : 'blur-0 opacity-100 scale-100'
            }`}
          >
            {cards.map((card, idx) => {
              const IconComp = card.icon;
              return (
                <motion.div
                  key={idx}
                  className="bg-white border border-gray-100 rounded-[32px] p-8 shadow-sm flex flex-col items-start justify-between min-h-[220px] relative overflow-hidden group hover:shadow-md transition-all duration-300 hover:border-emerald-800/10"
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: idx * 0.15, ease: "easeOut" }}
                >
                  {/* Subtle Background Mark */}
                  <div className="absolute right-0 bottom-0 opacity-[0.03] text-black translate-x-4 translate-y-4 pointer-events-none group-hover:scale-105 group-hover:opacity-[0.05] transition-all duration-500">
                    <svg width="140" height="140" viewBox="0 0 100 100" fill="currentColor">
                      <circle cx="50" cy="50" r="40" stroke="currentColor" strokeWidth="2" fill="none" />
                    </svg>
                  </div>

                  {/* Icon & Index Row */}
                  <div className="flex justify-between items-center w-full mb-6">
                    <div className={`p-4 rounded-2xl border flex items-center justify-center ${card.iconColor}`}>
                      <IconComp size={20} className="stroke-[2.5]" />
                    </div>
                    <span className="font-display font-bold text-xl text-gray-200 group-hover:text-emerald-800/10 transition-colors duration-300">
                      0{idx + 1}
                    </span>
                  </div>

                  {/* Title & Description */}
                  <div className="text-left">
                    <h3 className="font-display text-lg font-semibold text-gray-900 mb-2 group-hover:text-emerald-800 transition-colors duration-300">
                      {card.title}
                    </h3>
                    <p className="font-sans text-xs md:text-sm text-gray-500 leading-relaxed font-light">
                      {card.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>

        </div>

      </div>
    </section>
  );
}