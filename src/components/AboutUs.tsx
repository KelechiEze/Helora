import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'motion/react';

interface CounterProps {
  value: string;
}

function Counter({ value }: CounterProps) {
  const [currentVal, setCurrentVal] = useState('');
  const ref = useRef<HTMLSpanElement>(null);
  const [hasStarted, setHasStarted] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setHasStarted(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!hasStarted) {
      const match = value.match(/^([^0-9]*)([0-9]+)([^0-9]*)$/);
      if (match) {
        setCurrentVal(`${match[1]}0${match[3]}`);
      } else {
        setCurrentVal(value);
      }
      return;
    }

    const match = value.match(/^([^0-9]*)([0-9]+)([^0-9]*)$/);
    if (!match) {
      setCurrentVal(value);
      return;
    }

    const prefix = match[1];
    const target = parseInt(match[2], 10);
    const suffix = match[3];

    let startTimestamp: number | null = null;
    const duration = 1800; // ms

    const step = (timestamp: number) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / duration, 1);
      
      // easeOutExpo
      const easeProgress = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
      const current = Math.floor(easeProgress * target);

      setCurrentVal(`${prefix}${current}${suffix}`);

      if (progress < 1) {
        window.requestAnimationFrame(step);
      } else {
        setCurrentVal(value);
      }
    };

    window.requestAnimationFrame(step);
  }, [hasStarted, value]);

  return <span ref={ref}>{currentVal || value}</span>;
}

export default function AboutUs() {
  const floatingTags = [
    { 
      name: 'Compassion', 
      color: 'bg-[#7a5c4e] text-[#f7efe9]', 
      left: '-18%',
      top: '5%',
      rotate: -12,
      delay: 0.1 
    },
    { 
      name: 'Connection', 
      color: 'bg-[#7d8c6b] text-[#f0f4eb]', 
      right: '-16%',
      top: '0%',
      rotate: 15,
      delay: 0.3 
    },
    { 
      name: 'Balance', 
      color: 'bg-[#8ca1d4] text-[#f0f4fa]', 
      left: '-15%',
      top: '82%',
      rotate: -10,
      delay: 0.2 
    },
    { 
      name: 'Empowerment', 
      color: 'bg-[#cf8e78] text-[#fcf3f0]', 
      right: '-18%',
      top: '72%',
      rotate: 14,
      delay: 0.4 
    },
  ];

  const stats = [
    {
      label: "Improved mental well-being reported by clients",
      value: "85%",
    },
    {
      label: "Years of combined therapy experience",
      value: "10+",
    },
    {
      label: "Invested in research and wellness care",
      value: "$10M+",
    },
  ];

  return (
    <section id="about" className="relative py-24 lg:py-32 bg-[#faf9f6] overflow-hidden">
      
      {/* Central Content */}
      <div className="max-w-4xl mx-auto px-6 text-center relative mb-24">
        
        {/* Floating Decorative Tags - Absolute Positioned */}
        <div className="absolute inset-0 z-0 pointer-events-none hidden md:block">
          {floatingTags.map((tag, idx) => (
            <motion.div
              key={idx}
              className={`absolute px-6 py-2.5 rounded-full text-base font-medium font-display tracking-wide shadow-md ${tag.color}`}
              style={{
                left: tag.left || 'auto',
                right: tag.right || 'auto',
                top: tag.top,
                transformOrigin: 'center center',
              }}
              initial={{ opacity: 0, scale: 0.7, rotate: 0 }}
              whileInView={{ 
                opacity: 1, 
                scale: 1, 
                rotate: tag.rotate,
                y: [0, -10, 0] 
              }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{
                scale: { duration: 0.5, delay: tag.delay },
                opacity: { duration: 0.5, delay: tag.delay },
                rotate: { duration: 0.5, delay: tag.delay },
                y: {
                  repeat: Infinity,
                  duration: 4 + idx,
                  ease: "easeInOut",
                }
              }}
              whileHover={{ scale: 1.1, rotate: tag.rotate * 1.2, transition: { duration: 0.2 } }}
            >
              {tag.name}
            </motion.div>
          ))}
        </div>

        {/* Section Tag */}
        <div className="flex items-center justify-center gap-2 mb-6">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-600" />
          <span className="font-sans text-xs font-semibold tracking-widest text-emerald-800 uppercase">
            About Us
          </span>
        </div>

        {/* Main Headline */}
        <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-semibold tracking-tight text-gray-900 leading-[1.15] relative z-10 max-w-3xl mx-auto">
          Find calm, clarity, and balance through personalized wellness care
        </h2>
      </div>

      {/* Statistics Section */}
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {stats.map((stat, idx) => (
            <motion.div
              key={idx}
              className="bg-[#f3f4f1] p-8 md:p-10 rounded-3xl text-left flex flex-col justify-between min-h-[220px] transition-all duration-300 hover:bg-white hover:shadow-lg border border-transparent hover:border-gray-200"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: idx * 0.1, ease: [0.25, 1, 0.5, 1] }}
            >
              <p className="font-sans text-sm text-gray-600 max-w-[200px] leading-relaxed">
                {stat.label}
              </p>
              <h3 className="font-display text-5xl md:text-6xl font-bold tracking-tight text-gray-900 mt-6">
                <Counter value={stat.value} />
              </h3>
            </motion.div>
          ))}
        </div>
      </div>

    </section>
  );
}
