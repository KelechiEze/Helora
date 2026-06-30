import React from 'react';
import { motion } from 'motion/react';
import { Sparkles, Leaf } from 'lucide-react';

export default function BenefitsMarquee() {
  const benefits = [
    { text: "Deep Healing", italic: false },
    { text: "Quiet Minds", italic: true },
    { text: "Emotional Freedom", italic: false },
    { text: "Restorative Sleep", italic: true },
    { text: "Personal Growth", italic: false },
    { text: "True Alignment", italic: true },
    { text: "Inner Strength", italic: false },
    { text: "Nervous System Regulation", italic: true },
    { text: "Safe Connection", italic: false },
    { text: "Habit Transformation", italic: true },
  ];

  return (
    <section className="relative py-7 bg-[#f4f6f0] text-emerald-950 overflow-hidden border-y border-emerald-900/10 select-none z-20">
      {/* Soft gradient fade on edges */}
      <div className="absolute inset-y-0 left-0 w-16 md:w-32 bg-gradient-to-r from-[#f4f6f0] to-transparent z-10 pointer-events-none" />
      <div className="absolute inset-y-0 right-0 w-16 md:w-32 bg-gradient-to-l from-[#f4f6f0] to-transparent z-10 pointer-events-none" />

      <div className="flex whitespace-nowrap overflow-hidden">
        {/* Track 1: Moving from -100% to 0% (Left to Right) */}
        <motion.div 
          className="flex items-center gap-14 text-sm md:text-base font-display uppercase tracking-widest font-semibold"
          animate={{ x: ["-100%", 0] }}
          transition={{
            repeat: Infinity,
            ease: "linear",
            duration: 38,
          }}
        >
          {benefits.map((item, idx) => (
            <div key={`track1-${idx}`} className="flex items-center gap-14">
              <span className={`transition-colors duration-300 hover:text-emerald-700 ${item.italic ? 'italic font-light normal-case' : ''}`}>
                {item.text}
              </span>
              {idx % 2 === 0 ? (
                <Sparkles size={16} className="text-emerald-700/60 stroke-[2]" />
              ) : (
                <Leaf size={16} className="text-emerald-700/60 stroke-[2]" />
              )}
            </div>
          ))}
        </motion.div>

        {/* Track 2: Duplicate for seamless scroll */}
        <motion.div 
          className="flex items-center gap-14 text-sm md:text-base font-display uppercase tracking-widest font-semibold pl-14"
          animate={{ x: ["-100%", 0] }}
          transition={{
            repeat: Infinity,
            ease: "linear",
            duration: 38,
          }}
          aria-hidden="true"
        >
          {benefits.map((item, idx) => (
            <div key={`track2-${idx}`} className="flex items-center gap-14">
              <span className={`transition-colors duration-300 hover:text-emerald-700 ${item.italic ? 'italic font-light normal-case' : ''}`}>
                {item.text}
              </span>
              {idx % 2 === 0 ? (
                <Sparkles size={16} className="text-emerald-700/60 stroke-[2]" />
              ) : (
                <Leaf size={16} className="text-emerald-700/60 stroke-[2]" />
              )}
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
