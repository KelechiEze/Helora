import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowLeft, ArrowRight } from 'lucide-react';

export default function Testimonials() {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [direction, setDirection] = useState(0); // -1 for left, 1 for right

  const testimonials = [
    {
      id: 1,
      name: "Emily Carter",
      role: "Wellness Client",
      quote: "Joining these sessions helped me slow down and reconnect with myself. I feel more calm and balanced every day.",
      image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=500",
    },
    {
      id: 2,
      name: "James Lee",
      role: "Wellness Client",
      quote: "The personalized approach made a huge difference. I now handle stress better and feel more in control of my life.",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=500",
    },
    {
      id: 3,
      name: "Sophia Brown",
      role: "Wellness Client",
      quote: "I've built healthier habits and improved my daily routine, and it's been a truly positive, refreshing, and life-changing experience for me.",
      image: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?auto=format&fit=crop&q=80&w=500",
    },
    {
      id: 4,
      name: "Daniel Kim",
      role: "Wellness Client",
      quote: "The support and guidance I received helped me feel more confident, focused, and emotionally balanced in my daily life and decisions.",
      image: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&q=80&w=500",
    },
  ];

  const slideVariants = {
    enter: (dir: number) => ({
      x: dir > 0 ? 100 : -100,
      opacity: 0
    }),
    center: {
      x: 0,
      opacity: 1
    },
    exit: (dir: number) => ({
      x: dir > 0 ? -100 : 100,
      opacity: 0
    })
  };

  const handleNext = () => {
    setDirection(1);
    setCurrentIdx((prev) => (prev + 1) % testimonials.length);
  };

  const handlePrev = () => {
    setDirection(-1);
    setCurrentIdx((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <section className="py-24 lg:py-32 bg-[#faf9f6] overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Header Block with Column Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-20 items-end">
          
          <div className="lg:col-span-7 text-left">
            {/* Section Tag */}
            <div className="flex items-center gap-2 mb-4">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-600" />
              <span className="font-sans text-xs font-semibold tracking-widest text-emerald-800 uppercase">
                Client Stories
              </span>
            </div>
            
            {/* Heading */}
            <h2 className="font-display text-4xl md:text-5xl font-semibold tracking-tight text-gray-900 leading-[1.15]">
              What Our Clients Are Saying About Us
            </h2>
          </div>

          <div className="lg:col-span-5 lg:pl-8 text-left">
            <p className="font-sans text-base text-gray-600 leading-relaxed font-light">
              Real experiences from people who have found balance, clarity, and better emotional well-being through our customized wellness programs.
            </p>
          </div>

        </div>

        {/* Testimonial card structure */}
        <div className="max-w-5xl mx-auto bg-white border border-gray-100 rounded-[40px] shadow-sm p-8 md:p-12">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-14 items-center">
            
            {/* Left side: Client Image */}
            <div className="md:col-span-5 h-[340px] md:h-[400px] rounded-[32px] overflow-hidden shadow-sm relative">
              <AnimatePresence mode="wait" custom={direction}>
                <motion.img
                  key={currentIdx}
                  src={testimonials[currentIdx].image}
                  alt={testimonials[currentIdx].name}
                  custom={direction}
                  variants={slideVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                  className="absolute inset-0 w-full h-full object-cover"
                />
              </AnimatePresence>
            </div>

            {/* Right side: Quote details */}
            <div className="md:col-span-7 text-left flex flex-col justify-between h-full py-2 min-h-[340px] md:min-h-[400px]">
              
              {/* Giant Quote Icon background */}
              <div className="text-emerald-800/10 font-serif text-[130px] leading-none absolute select-none pointer-events-none -translate-y-16 -translate-x-4">
                “
              </div>

              {/* Quote block */}
              <div className="relative z-10 pt-4">
                <AnimatePresence mode="wait" custom={direction}>
                  <motion.p
                    key={currentIdx}
                    custom={direction}
                    variants={slideVariants}
                    initial="enter"
                    animate="center"
                    exit="exit"
                    transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                    className="font-display text-xl md:text-2xl lg:text-3xl font-light text-gray-800 leading-relaxed"
                  >
                    "{testimonials[currentIdx].quote}"
                  </motion.p>
                </AnimatePresence>
              </div>

              {/* Client Info and Nav Arrows Row */}
              <div className="flex items-end justify-between mt-10">
                {/* Client Name & Role */}
                <div>
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={currentIdx}
                      initial={{ opacity: 0, y: 5 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -5 }}
                      transition={{ duration: 0.3 }}
                    >
                      <h4 className="font-display text-lg font-bold text-gray-900 leading-tight">
                        {testimonials[currentIdx].name}
                      </h4>
                      <p className="font-sans text-xs font-semibold tracking-wider text-emerald-800 uppercase mt-1 leading-none">
                        {testimonials[currentIdx].role}
                      </p>
                    </motion.div>
                  </AnimatePresence>
                </div>

                {/* Left/Right Round Navigation Buttons */}
                <div className="flex gap-3 shrink-0">
                  <button
                    onClick={handlePrev}
                    className="w-12 h-12 rounded-full border border-gray-200 bg-white hover:bg-gray-50 text-gray-800 flex items-center justify-center transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-emerald-700/20 active:scale-95"
                    aria-label="Previous testimonial"
                  >
                    <ArrowLeft size={16} className="stroke-[2.5]" />
                  </button>
                  <button
                    onClick={handleNext}
                    className="w-12 h-12 rounded-full bg-[#1a1a1a] hover:bg-black text-white flex items-center justify-center transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-emerald-700/20 active:scale-95 shadow-sm"
                    aria-label="Next testimonial"
                  >
                    <ArrowRight size={16} className="stroke-[2.5]" />
                  </button>
                </div>
              </div>

            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
