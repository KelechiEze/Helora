import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';

export default function TextMaskScroll() {
  const containerRef = useRef<HTMLDivElement>(null);

  // Track scroll position of the container
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  // Create parallax scroll offsets for each text block background
  const bgY1 = useTransform(scrollYProgress, [0, 1], ["-15%", "15%"]);
  const bgY2 = useTransform(scrollYProgress, [0, 1], ["-20%", "20%"]);
  const bgY3 = useTransform(scrollYProgress, [0, 1], ["-10%", "10%"]);

  return (
    <section 
      ref={containerRef}
      className="py-24 lg:py-32 bg-white overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Intro Info */}
        <div className="max-w-3xl mx-auto text-center mb-24">
          <div className="flex items-center justify-center gap-2 mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-600" />
            <span className="font-sans text-xs font-semibold tracking-widest text-emerald-800 uppercase">
              Your Wellness Journey
            </span>
          </div>
          
          <h2 className="font-display text-4xl md:text-5xl font-semibold tracking-tight text-gray-900 mb-6 leading-[1.15]">
            One Step Closer to a Healthier You
          </h2>
          
          <p className="font-sans text-base text-gray-600 max-w-2xl mx-auto leading-relaxed font-light">
            Take a moment to focus on yourself. Discover simple ways to improve your well-being and create a more balanced and fulfilling life.
          </p>
        </div>

        {/* Huge Scrolling Text Mask Layout */}
        <div className="flex flex-col items-center justify-center gap-8 md:gap-12 w-full max-w-5xl mx-auto select-none">
          
          {/* Row 1: "START" */}
          <motion.div 
            className="w-full text-center relative overflow-hidden rounded-[40px] border border-gray-100 py-6 md:py-10 bg-gray-50/50 shadow-inner"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <motion.div 
              style={{ 
                backgroundImage: `url('https://images.unsplash.com/photo-1530541930197-ff16ac917b0e?auto=format&fit=crop&q=80&w=1200')`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                backgroundY: bgY1,
              }}
              className="text-mask-clip font-display text-[75px] sm:text-[110px] md:text-[150px] lg:text-[180px] font-black tracking-tighter uppercase leading-none py-2"
            >
              START
            </motion.div>
          </motion.div>

          {/* Row 2: "YOUR DAY!" */}
          <motion.div 
            className="w-full text-center relative overflow-hidden rounded-[40px] border border-gray-100 py-6 md:py-10 bg-gray-50/50 shadow-inner"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.15, ease: "easeOut" }}
          >
            <motion.div 
              style={{ 
                backgroundImage: `url('https://images.unsplash.com/photo-1476480862126-209bfaa8edc8?auto=format&fit=crop&q=80&w=1200')`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                backgroundY: bgY2,
              }}
              className="text-mask-clip font-display text-[60px] sm:text-[90px] md:text-[120px] lg:text-[150px] font-black tracking-tight uppercase leading-none py-2"
            >
              YOUR DAY!
            </motion.div>
          </motion.div>

          {/* Row 3: "WITH US" */}
          <motion.div 
            className="w-full text-center relative overflow-hidden rounded-[40px] border border-gray-100 py-6 md:py-10 bg-gray-50/50 shadow-inner"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
          >
            <motion.div 
              style={{ 
                backgroundImage: `url('https://images.unsplash.com/photo-1595435934249-5df7ed86e1c0?auto=format&fit=crop&q=80&w=1200')`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                backgroundY: bgY3,
              }}
              className="text-mask-clip font-display text-[65px] sm:text-[95px] md:text-[130px] lg:text-[160px] font-black tracking-tight uppercase leading-none py-2"
            >
              WITH US
            </motion.div>
          </motion.div>

        </div>

      </div>
    </section>
  );
}
