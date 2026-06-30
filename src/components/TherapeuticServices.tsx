import React, { useState } from 'react';
import { motion } from 'motion/react';

function ServiceFlipCard({ service }: { service: { title: string; description: string; image: string } }) {
  const [isHovered, setIsHovered] = useState(false);

  const backDetails = {
    "Online Therapy": [
      "Access from the comfort of your home",
      "Secure, fully encrypted video sessions",
      "Flexible evening & weekend time slots",
      "No travel or commute required"
    ],
    "Couple Therapy": [
      "Rebuild emotional intimacy",
      "Learn positive communication tools",
      "Resolve recurring conflicts safely",
      "Strengthen your bond and understanding"
    ],
    "Family Therapy": [
      "Address systemic relational issues",
      "Create a supportive home environment",
      "De-escalate tension and distress",
      "Cultivate mutual respect & listening"
    ]
  }[service.title] || [
    "Personalized professional support",
    "Evidence-based clinical methods",
    "Confidential and safe environment"
  ];

  return (
    <div
      className="relative h-[480px] lg:h-[540px] w-full rounded-[32px] cursor-pointer select-none"
      style={{ perspective: '1500px' }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <motion.div
        className="relative w-full h-full rounded-[32px]"
        style={{
          transformStyle: 'preserve-3d',
        }}
        animate={{
          rotateY: isHovered ? 180 : 0,
        }}
        transition={{
          duration: 0.7,
          ease: [0.16, 1, 0.3, 1], // Smooth custom ease curve
        }}
      >
        {/* FRONT FACE */}
        <div
          className="absolute inset-0 w-full h-full rounded-[32px] overflow-hidden shadow-md"
          style={{
            backfaceVisibility: 'hidden',
            WebkitBackfaceVisibility: 'hidden',
          }}
        >
          {/* Image */}
          <img
            src={service.image}
            alt={service.title}
            className="absolute inset-0 w-full h-full object-cover"
          />

          {/* Gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/35 to-transparent transition-opacity duration-350" />

          {/* Text overlays */}
          <div className="absolute bottom-0 left-0 right-0 p-8 text-left flex flex-col justify-end h-1/2 text-white">
            <h3 className="font-display text-2xl font-semibold tracking-wide mb-2.5">
              {service.title}
            </h3>
            <p className="font-sans text-sm text-white/80 font-light leading-relaxed max-w-[280px]">
              {service.description}
            </p>
          </div>

          {/* Subtle light border/glow inside */}
          <div className="absolute inset-0 rounded-[32px] border border-white/10 pointer-events-none" />
        </div>

        {/* BACK FACE */}
        <div
          className="absolute inset-0 w-full h-full rounded-[32px] bg-[#12241c] p-8 flex flex-col justify-between text-left shadow-lg overflow-hidden"
          style={{
            backfaceVisibility: 'hidden',
            WebkitBackfaceVisibility: 'hidden',
            transform: 'rotateY(180deg)',
          }}
        >
          {/* Decorative background element */}
          <div className="absolute top-0 right-0 w-48 h-48 bg-emerald-800/10 rounded-full blur-3xl pointer-events-none" />
          
          <div className="relative z-10">
            {/* Header of back card */}
            <div className="flex items-center gap-2 mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-[#bf9d60]" />
              <span className="font-sans text-xs font-semibold tracking-widest text-[#e3ceaa] uppercase">
                {service.title}
              </span>
            </div>

            <h4 className="font-display text-xl md:text-2xl font-semibold text-white mb-6 tracking-wide">
              What to Expect
            </h4>

            {/* List items */}
            <ul className="space-y-4">
              {backDetails.map((detail, dIdx) => (
                <li key={dIdx} className="flex items-start gap-3">
                  <span className="text-[#bf9d60] mt-1 font-sans text-sm font-bold shrink-0">✓</span>
                  <p className="font-sans text-sm text-gray-300 font-light leading-relaxed">
                    {detail}
                  </p>
                </li>
              ))}
            </ul>
          </div>

          <div className="relative z-10 mt-6">
            <button className="w-full py-4 rounded-full bg-[#bf9d60] hover:bg-[#d6b579] active:scale-[0.98] text-emerald-950 font-sans font-semibold text-xs transition-all duration-300 tracking-wider uppercase">
              Schedule a Call
            </button>
          </div>

          {/* Inner subtle frame border */}
          <div className="absolute inset-0 rounded-[32px] border border-white/10 pointer-events-none" />
        </div>
      </motion.div>
    </div>
  );
}

export default function TherapeuticServices() {
  const services = [
    {
      title: "Online Therapy",
      description: "Flexible online sessions tailored to your needs",
      image: "https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&q=80&w=800",
    },
    {
      title: "Couple Therapy",
      description: "Improve communication and strengthen your relationship together",
      image: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&q=80&w=800",
    },
    {
      title: "Family Therapy",
      description: "Support healthier family relationships through guided conversations",
      image: "https://images.unsplash.com/photo-1476480862126-209bfaa8edc8?auto=format&fit=crop&q=80&w=800",
    },
  ];

  return (
    <section id="services" className="py-24 lg:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Section Header with grid for descriptive text on right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-16 items-end">
          
          <div className="lg:col-span-7 text-left">
            {/* Section Tag */}
            <div className="flex items-center gap-2 mb-4">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-600" />
              <span className="font-sans text-xs font-semibold tracking-widest text-emerald-800 uppercase">
                Therapeutic Services
              </span>
            </div>
            
            {/* Heading */}
            <h2 className="font-display text-4xl md:text-5xl font-semibold tracking-tight text-gray-900 leading-[1.15]">
              Personalized Therapy for Mental Well-being
            </h2>
          </div>

          <div className="lg:col-span-5 lg:pl-8 text-left">
            <p className="font-sans text-base text-gray-600 leading-relaxed font-light">
              Support your emotional well-being with therapy designed to reduce stress and bring balance to your life. We offer a variety of services designed for individuals, couples, and families.
            </p>
          </div>

        </div>

        {/* Services Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {services.map((service, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, delay: idx * 0.15, ease: [0.16, 1, 0.3, 1] }}
              className="w-full"
            >
              <ServiceFlipCard service={service} />
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
