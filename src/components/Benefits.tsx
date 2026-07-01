import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Check } from 'lucide-react';

export default function Benefits() {
  const [hoveredSide, setHoveredSide] = useState<'left' | 'right' | null>(null);

  const bulletPoints = [
    "Stay consistent with your therapy journey",
    "Reflect on your emotions and growth",
    "Build healthier habits over time",
  ];

  return (
    <section className="py-24 lg:py-32 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Text & Bullets */}
          <div 
            onMouseEnter={() => setHoveredSide('left')}
            onMouseLeave={() => setHoveredSide(null)}
            className={`lg:col-span-6 text-left transition-all duration-500 ease-out will-change-[filter,opacity,transform] ${
              hoveredSide === 'left' 
                ? 'blur-[3px] opacity-60 scale-[0.98]' 
                : hoveredSide === 'right'
                ? 'blur-0 opacity-100 scale-[1.03] z-10'
                : 'blur-0 opacity-100 scale-100'
            }`}
          >
            {/* Section Tag */}
            <div className="flex items-center gap-2 mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-600" />
              <span className="font-sans text-xs font-semibold tracking-widest text-emerald-800 uppercase">
                Therapy Benefits
              </span>
            </div>
            
            {/* Title */}
            <h2 className="font-display text-4xl md:text-5xl font-semibold tracking-tight text-gray-900 leading-[1.15] mb-8">
              Support Your Well-being, Anytime, Anywhere
            </h2>
            
            {/* Intro paragraph */}
            <p className="font-sans text-base text-gray-600 leading-relaxed font-light mb-10">
              Access therapy support whenever you need it. Stay connected with your progress, reflect on your journey, and build healthier habits at your own pace.
            </p>

            {/* Premium Bullet List */}
            <div className="flex flex-col gap-4">
              {bulletPoints.map((bullet, idx) => (
                <div 
                  key={idx}
                  className="flex items-center gap-4 py-1 opacity-0 translate-x-[-20px] animate-[fadeIn_0.5s_ease-out_forwards]"
                  style={{ animationDelay: `${idx * 0.15}s` }}
                >
                  {/* Custom Check Circle */}
                  <div className="w-6 h-6 rounded-full bg-emerald-50 border border-emerald-100 flex items-center justify-center text-emerald-600 shrink-0">
                    <Check size={13} className="stroke-[3]" />
                  </div>
                  <span className="font-display text-base font-medium text-gray-800">
                    {bullet}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Serene Image */}
          <div 
            onMouseEnter={() => setHoveredSide('right')}
            onMouseLeave={() => setHoveredSide(null)}
            className={`lg:col-span-6 h-[420px] lg:h-[500px] rounded-[36px] overflow-hidden shadow-md relative transition-all duration-500 ease-out will-change-[filter,opacity,transform] ${
              hoveredSide === 'right'
                ? 'blur-[3.5px] opacity-60 scale-[0.97]'
                : hoveredSide === 'left'
                ? 'blur-0 opacity-100 scale-[1.05] z-10 shadow-lg'
                : 'blur-0 opacity-100 scale-100'
            }`}
          >
            <img 
              src="https://images.unsplash.com/photo-1512438248247-f0f2a5a8b7f0?auto=format&fit=crop&q=80&w=1000" 
              alt="Woman breathing and stretching outdoors" 
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-blue-100/5 mix-blend-multiply pointer-events-none" />
          </div>

        </div>

      </div>

      {/* Add this CSS to your global styles or in a style tag */}
      <style>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateX(-20px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
      `}</style>
    </section>
  );
}