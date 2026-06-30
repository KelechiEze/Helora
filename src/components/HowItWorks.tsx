import React from 'react';
import { motion } from 'motion/react';

export default function HowItWorks() {
  const steps = [
    {
      num: "01",
      title: "Connect",
      description: "Take a moment to pause and reconnect with your mind and body.",
      image: "https://images.unsplash.com/photo-1518241353330-0f7941c2d9b5?auto=format&fit=crop&q=80&w=800",
      align: "left",
    },
    {
      num: "02",
      title: "Balance",
      description: "Create healthy routines that bring stability and inner peace.",
      image: "https://images.unsplash.com/photo-1502082553048-f009c37129b9?auto=format&fit=crop&q=80&w=800",
      align: "right",
    },
    {
      num: "03",
      title: "Relax",
      description: "Let go of stress through calming and mindful wellness practices.",
      image: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&q=80&w=800",
      align: "left",
    },
    {
      num: "04",
      title: "Thrive",
      description: "Feel more energized, focused, and in control of your daily life.",
      image: "https://images.unsplash.com/photo-1490645935967-10de6ba17061?auto=format&fit=crop&q=80&w=800",
      align: "right",
    },
  ];

  return (
    <section className="py-24 lg:py-32 bg-[#faf9f6] overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Header Section */}
        <div className="max-w-3xl mx-auto text-center mb-24">
          <div className="flex items-center justify-center gap-2 mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-600" />
            <span className="font-sans text-xs font-semibold tracking-widest text-emerald-800 uppercase">
              How It Works
            </span>
          </div>
          
          <h2 className="font-display text-4xl md:text-5xl font-semibold tracking-tight text-gray-900 mb-6 leading-[1.15]">
            Simple Steps to Start Your Healing Journey
          </h2>
          
          <p className="font-sans text-base text-gray-600 max-w-2xl mx-auto leading-relaxed font-light">
            Our therapy process is designed to guide you step by step, helping you understand yourself, build resilience, and achieve lasting emotional well-being.
          </p>
        </div>

        {/* Staggered Vertical Cards Grid */}
        <div className="relative max-w-5xl mx-auto">
          {/* Central spine line for desktop */}
          <div className="absolute left-1/2 top-0 bottom-0 w-[1px] bg-emerald-100 hidden lg:block -translate-x-1/2" />

          <div className="flex flex-col gap-16 lg:gap-0">
            {steps.map((step, idx) => {
              const isLeft = step.align === "left";
              
              return (
                <div 
                  key={idx}
                  className={`flex flex-col lg:flex-row items-center justify-between relative w-full ${
                    idx !== 0 ? 'lg:-mt-12' : ''
                  }`}
                >
                  {/* Left Column container */}
                  <div className={`w-full lg:w-[45%] flex ${isLeft ? 'justify-start' : 'justify-end lg:order-2'}`}>
                    <motion.div 
                      className="bg-white p-6 rounded-[36px] border border-gray-100 shadow-sm w-full max-w-[420px] hover:shadow-md transition-shadow duration-300"
                      initial={{ opacity: 0, x: isLeft ? -50 : 50 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, margin: "-100px" }}
                      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                    >
                      {/* Image */}
                      <div className="h-[280px] rounded-[26px] overflow-hidden mb-6 relative">
                        <img 
                          src={step.image} 
                          alt={step.title} 
                          className="w-full h-full object-cover"
                        />
                        {/* Step number badge */}
                        <div className="absolute top-4 left-4 px-3.5 py-1.5 rounded-full bg-white/85 backdrop-blur-sm text-sm font-bold font-display text-emerald-800 tracking-wider">
                          {step.num}
                        </div>
                      </div>

                      {/* Content */}
                      <div className="text-left px-2">
                        <h3 className="font-display text-2xl font-semibold text-gray-900 mb-3">
                          {step.title}
                        </h3>
                        <p className="font-sans text-sm text-gray-600 leading-relaxed font-light">
                          {step.description}
                        </p>
                      </div>
                    </motion.div>
                  </div>

                  {/* Spacer Column with connector dot for desktop */}
                  <div className="absolute left-1/2 -translate-x-1/2 w-10 h-10 items-center justify-center hidden lg:flex z-10">
                    <motion.div 
                      className="w-4.5 h-4.5 rounded-full bg-emerald-600 border-[3px] border-[#faf9f6] ring-4 ring-emerald-100"
                      initial={{ scale: 0.5, opacity: 0 }}
                      whileInView={{ scale: 1, opacity: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.2, duration: 0.5 }}
                    />
                  </div>

                  {/* Right Column empty spacer on desktop to maintain staggered layout */}
                  <div className="w-full lg:w-[45%] hidden lg:block lg:order-1" />

                </div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
}
