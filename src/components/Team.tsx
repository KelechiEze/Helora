import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';

export default function Team() {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(0); // Default to first card expanded

  const team = [
    {
      name: "Ryan Peterson",
      role: "Licensed Wellness Therapist",
      image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=800",
    },
    {
      name: "Emma Lee",
      role: "Mindfulness Coach",
      image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=800",
    },
    {
      name: "Daniel Kim",
      role: "Mental Health Specialist",
      image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=800",
    },
    {
      name: "Sophia Chen",
      role: "Holistic Wellness Expert",
      image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=800",
    },
  ];

  return (
    <section className="py-24 lg:py-32 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Title & Slogan */}
        <div className="max-w-3xl mx-auto text-center mb-20">
          <div className="flex items-center justify-center gap-2 mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-600" />
            <span className="font-sans text-xs font-semibold tracking-widest text-emerald-800 uppercase">
              Our Team
            </span>
          </div>
          
          <h2 className="font-display text-4xl md:text-5xl font-semibold tracking-tight text-gray-900 mb-6 leading-[1.15]">
            Meet Our Wellness Experts
          </h2>
          
          <p className="font-sans text-base text-gray-600 max-w-2xl mx-auto leading-relaxed font-light">
            Our experienced professionals are here to support your journey with care, understanding, and personalized guidance.
          </p>
        </div>

        {/* Accordion Image Gallery */}
        <div className="flex flex-col lg:flex-row items-stretch gap-6 h-auto lg:h-[580px] w-full max-w-6xl mx-auto">
          {team.map((expert, idx) => {
            const isExpanded = hoveredIdx === idx;
            
            return (
              <motion.div
                key={idx}
                onMouseEnter={() => setHoveredIdx(idx)}
                className="relative rounded-[32px] overflow-hidden cursor-pointer shadow-md flex-shrink-0 origin-center select-none"
                animate={{
                  width: window.innerWidth >= 1024 
                    ? (isExpanded ? "40%" : "18%") 
                    : "100%",
                  height: window.innerWidth >= 1024 ? "100%" : "380px"
                }}
                transition={{
                  type: "spring",
                  stiffness: 280,
                  damping: 26,
                }}
              >
                {/* Expert Photo */}
                <img 
                  src={expert.image} 
                  alt={expert.name} 
                  className="absolute inset-0 w-full h-full object-cover select-none pointer-events-none"
                />

                {/* Dark Gradient Overlay for text legibility */}
                <div className={`absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent transition-opacity duration-300 ${
                  isExpanded ? 'opacity-100' : 'opacity-40 hover:opacity-60'
                }`} />

                {/* Name Card - Absolute positioning inside card */}
                <AnimatePresence mode="wait">
                  {isExpanded && (
                    <motion.div 
                      className="absolute bottom-6 left-6 right-6 bg-white p-6 rounded-2xl shadow-lg text-left"
                      initial={{ opacity: 0, y: 15, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 15, scale: 0.95 }}
                      transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                    >
                      <h3 className="font-display text-xl font-bold text-gray-900 leading-tight mb-1">
                        {expert.name}
                      </h3>
                      <p className="font-sans text-xs font-medium uppercase tracking-wider text-emerald-800 leading-none mt-1">
                        {expert.role}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Simplified Text for Contracted cards on desktop */}
                {!isExpanded && (
                  <div className="absolute inset-0 flex items-end justify-center pb-8 hidden lg:flex">
                    <p className="font-display text-base font-semibold text-white tracking-wide vertical-text origin-bottom rotate-180 mb-2 leading-none">
                      {expert.name}
                    </p>
                  </div>
                )}
                
              </motion.div>
            );
          })}
        </div>

      </div>

      {/* Styled inline rotation for vertical vertical-text */}
      <style>{`
        .vertical-text {
          writing-mode: vertical-rl;
          text-orientation: mixed;
        }
      `}</style>
    </section>
  );
}
