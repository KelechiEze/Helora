import React from 'react';
import { motion } from 'motion/react';
import HeloraLogo from './HeloraLogo';

interface LoaderProps {
  onComplete: () => void;
  key?: string;
}

export default function Loader({ onComplete }: LoaderProps) {
  return (
    <motion.div
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#faf9f6]"
      initial={{ opacity: 1 }}
      animate={{ opacity: 1 }}
      exit={{ 
        opacity: 0,
        transition: { duration: 0.8, ease: [0.76, 0, 0.24, 1] } 
      }}
      onAnimationComplete={onComplete}
    >
      <div className="flex flex-col items-center">
        {/* Breathing Logo Icon */}
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ 
            scale: [0.8, 1.1, 0.95, 1],
            opacity: 1,
          }}
          transition={{
            duration: 3.0,
            times: [0, 0.4, 0.8, 1],
            ease: "easeInOut",
          }}
          className="relative transform-gpu"
        >
          {/* Ripple rings */}
          <motion.div 
            className="absolute -inset-8 rounded-full border border-[#1a1a1a]/10"
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 1.5, opacity: [0, 0.5, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeOut" }}
          />
          <motion.div 
            className="absolute -inset-16 rounded-full border border-[#1a1a1a]/5"
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 1.5, opacity: [0, 0.3, 0] }}
            transition={{ duration: 2, delay: 0.5, repeat: Infinity, ease: "easeOut" }}
          />
          
          <HeloraLogo size={110} color="#1a1a1a" />
        </motion.div>

        {/* Brand Name */}
        <motion.h1
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.8, ease: "easeOut" }}
          className="mt-6 font-display text-4xl font-semibold tracking-wider text-[#1a1a1a]"
        >
          Helora
        </motion.h1>

        {/* Slogan */}
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 0.8, y: 0 }}
          transition={{ delay: 1.0, duration: 0.8, ease: "easeOut" }}
          className="mt-2 font-sans text-sm tracking-widest text-[#1a1a1a]/75 uppercase"
        >
          Guided by Expert Care
        </motion.p>
      </div>

      {/* Progress Line */}
      <div className="absolute bottom-12 left-1/2 h-[2px] w-48 -translate-x-1/2 overflow-hidden rounded-full bg-[#1a1a1a]/10">
        <motion.div 
          className="h-full bg-emerald-800"
          initial={{ width: 0 }}
          animate={{ width: "100%" }}
          transition={{ duration: 2.6, ease: "easeInOut" }}
        />
      </div>
    </motion.div>
  );
}
