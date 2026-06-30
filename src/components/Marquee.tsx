import React from 'react';
import { motion } from 'motion/react';
import HeloraLogo from './HeloraLogo';

export default function Marquee() {
  const words = [
    "Mindfulness",
    "Expert Therapy",
    "Holistic Healing",
    "Emotional Clarity",
    "Compassionate Care",
    "Couples Counseling",
    "Stress Resilience",
    "Inner Peace",
    "Self Growth",
  ];

  return (
    <section className="relative py-8 bg-[#1a1a1a] text-[#faf9f6] overflow-hidden border-y border-white/5 select-none z-20">
      {/* Soft gradient fade on edges */}
      <div className="absolute inset-y-0 left-0 w-16 md:w-32 bg-gradient-to-r from-[#1a1a1a] to-transparent z-10 pointer-events-none" />
      <div className="absolute inset-y-0 right-0 w-16 md:w-32 bg-gradient-to-l from-[#1a1a1a] to-transparent z-10 pointer-events-none" />

      <div className="flex whitespace-nowrap overflow-hidden">
        {/* Track 1 */}
        <motion.div 
          className="flex items-center gap-12 text-sm md:text-base font-display uppercase tracking-widest font-medium"
          animate={{ x: [0, "-100%"] }}
          transition={{
            repeat: Infinity,
            ease: "linear",
            duration: 35,
          }}
        >
          {words.map((word, idx) => (
            <div key={`track1-${idx}`} className="flex items-center gap-12">
              <span className="hover:text-emerald-400 transition-colors duration-300">{word}</span>
              <HeloraLogo size={18} color="#9fbdd4" className="opacity-80" />
            </div>
          ))}
        </motion.div>

        {/* Track 2 (Duplicate for seamless scroll) */}
        <motion.div 
          className="flex items-center gap-12 text-sm md:text-base font-display uppercase tracking-widest font-medium pl-12"
          animate={{ x: [0, "-100%"] }}
          transition={{
            repeat: Infinity,
            ease: "linear",
            duration: 35,
          }}
          aria-hidden="true"
        >
          {words.map((word, idx) => (
            <div key={`track2-${idx}`} className="flex items-center gap-12">
              <span className="hover:text-emerald-400 transition-colors duration-300">{word}</span>
              <HeloraLogo size={18} color="#9fbdd4" className="opacity-80" />
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
