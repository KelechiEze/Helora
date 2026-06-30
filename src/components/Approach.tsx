import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { TextCard } from './TextCard';
import { ImageCard } from './ImageCard';

const ITEMS = [
  {
    type: 'text' as const,
    title: "Personalized Wellness Plans",
    description: "We create personalized wellness plans tailored to your lifestyle, goals, and emotional needs. Our approach helps you build sustainable habits, improve your daily routine, and maintain long-term balance.",
    chips: ["Personalized Care", "Tailored Support"],
    activeChipIdx: 1,
  },
  {
    type: 'image' as const,
    image: "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&q=80&w=800",
    alt: "Therapist and patient on sofa"
  },
  {
    type: 'text' as const,
    title: "Safe & Supportive Space",
    description: "We provide a safe and supportive environment where you can feel comfortable expressing yourself without fear or pressure. This space allows you to relax, open up, and explore your thoughts freely.",
    chips: ["Personalized Care", "Tailored Support"],
    activeChipIdx: 0,
  },
  {
    type: 'image' as const,
    image: "https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&q=80&w=800",
    alt: "Therapist with notepad"
  },
  {
    type: 'text' as const,
    title: "Holistic Care Approach",
    description: "We look at you as a whole person, not just a set of symptoms. Our holistic approach integrates physical wellness, mental health, emotional resilience, and lifestyle factors.",
    chips: ["Personalized Care", "Tailored Support"],
    activeChipIdx: 1,
  },
  {
    type: 'image' as const,
    image: "https://images.unsplash.com/photo-1582213782179-e0d53f98f2ca?auto=format&fit=crop&q=80&w=800",
    alt: "Support group shaking hands"
  },
  {
    type: 'text' as const,
    title: "Sustainable Habits",
    description: "Every plan we build focuses on the intersection of emotional stability and practical habits. We help you slowly incorporate calming routines and digital boundaries.",
    chips: ["Personalized Care", "Tailored Support"],
    activeChipIdx: 0,
  },
  {
    type: 'image' as const,
    image: "https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&q=80&w=800",
    alt: "Discussing notes"
  },
  {
    type: 'text' as const,
    title: "Wellness Experts",
    description: "Our experienced wellness professionals are dedicated to supporting your journey with care, empathy, and professional integrity. We provide guidance, practical advice, and encouragement.",
    chips: ["Personalized Care", "Tailored Support"],
    activeChipIdx: 1,
  },
  {
    type: 'image' as const,
    image: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?auto=format&fit=crop&q=80&w=800",
    alt: "Mindfulness session online"
  }
];

export default function Approach() {
  const targetRef = useRef<HTMLDivElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: targetRef,
    // Start animation when the top of the section hits the top of the viewport
    offset: ["start start", "end end"] 
  });

  // Map 0-1 (vertical progress) to horizontal translation.
  // We use -85% to ensure we see the last card fully before the scroll unlocks.
  const x = useTransform(scrollYProgress, [0, 1], ["0%", "-85%"]);

  return (
    // Height 400vh: This gives the user "space" to scroll through. 
    // The larger this number, the slower the horizontal scroll feels.
    <section ref={targetRef} className="relative h-[400vh] w-full">
      
      {/* Sticky Container: Pins the view in place while the parent scrolls */}
      <div className="sticky top-0 h-screen w-full overflow-hidden flex flex-col justify-center bg-[#faf9f6]">
        
        {/* Title Section */}
        <div className="max-w-3xl mx-auto text-center mb-12 px-6 shrink-0">
          <div className="flex items-center justify-center gap-2 mb-3">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-600" />
            <span className="font-sans text-xs font-semibold tracking-widest text-emerald-800 uppercase">
              Our Approach
            </span>
          </div>
          <h2 className="font-display text-3xl md:text-5xl font-semibold tracking-tight text-gray-900 mb-4 leading-[1.15]">
            Wellness That Feels Truly Personal
          </h2>
          <p className="font-sans text-sm md:text-base text-gray-600 max-w-2xl mx-auto leading-relaxed font-light">
            Our approach creates a calm space where you can reconnect, build balance, and feel better every day.
          </p>
        </div>

        {/* Horizontal Track */}
        <div className="w-full">
          <motion.div style={{ x }} className="flex gap-10 px-12 md:px-24 items-center will-change-transform">
            {ITEMS.map((item, idx) => {
              if (item.type === 'text') {
                return <TextCard key={idx} {...item} />;
              }
              return <ImageCard key={idx} {...item} />;
            })}
          </motion.div>
        </div>

      </div>
    </section>
  );
}
