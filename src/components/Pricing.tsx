import React from 'react';
import { motion } from 'motion/react';
import { Check, ArrowRight } from 'lucide-react';

export default function Pricing() {
  const plans = [
    {
      name: "Starter Plan",
      price: "$29",
      period: "/month",
      features: [
        "Access to guided wellness sessions",
        "Basic mindfulness practices",
        "Weekly group support sessions",
        "Progress tracking tools",
      ],
      isPopular: false,
      buttonText: "Start Your Journey",
      subText: "*Flexible monthly plan, cancel anytime.",
      cardBg: "bg-white border-gray-200 text-gray-900",
      btnBg: "bg-[#1a1a1a] hover:bg-black text-white",
      arrowBg: "bg-white text-gray-900",
      checkColor: "text-emerald-600 bg-emerald-50 border-emerald-100"
    },
    {
      name: "Growth Plan",
      price: "$59",
      period: "/month",
      features: [
        "Everything in Starter Plan",
        "Personalized wellness guidance",
        "One-on-one support sessions",
        "Advanced mindfulness programs",
      ],
      isPopular: true,
      buttonText: "Get Started",
      subText: "*Most popular plan for consistent growth.",
      cardBg: "bg-[#253e52] border-transparent text-white", // Premium matching blue-slate
      btnBg: "bg-white hover:bg-gray-100 text-gray-900",
      arrowBg: "bg-gray-900 text-white",
      checkColor: "text-white bg-white/10 border-white/10"
    },
    {
      name: "Premium Plan",
      price: "$92",
      period: "/month",
      features: [
        "Full access to all programs",
        "Dedicated wellness expert support",
        "Unlimited one-on-one sessions",
        "Priority scheduling",
      ],
      isPopular: false,
      buttonText: "Start Your Journey",
      subText: "*Complete support for lasting balance.",
      cardBg: "bg-white border-gray-200 text-gray-900",
      btnBg: "bg-[#1a1a1a] hover:bg-black text-white",
      arrowBg: "bg-white text-gray-900",
      checkColor: "text-emerald-600 bg-emerald-50 border-emerald-100"
    },
  ];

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
                Pricing Plans
              </span>
            </div>
            
            {/* Heading */}
            <h2 className="font-display text-4xl md:text-5xl font-semibold tracking-tight text-gray-900 leading-[1.15]">
              Choose Your Wellness Plan
            </h2>
          </div>

          <div className="lg:col-span-5 lg:pl-8 text-left">
            <p className="font-sans text-base text-gray-600 leading-relaxed font-light">
              Flexible plans designed to support your well-being and help you build a more balanced, peaceful daily lifestyle.
            </p>
          </div>

        </div>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
          {plans.map((plan, idx) => (
            <motion.div
              key={idx}
              className={`p-10 rounded-[36px] border flex flex-col justify-between relative shadow-sm hover:shadow-md transition-all duration-300 ${plan.cardBg}`}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, delay: idx * 0.15, ease: [0.16, 1, 0.3, 1] }}
            >
              {/* Popular Badge */}
              {plan.isPopular && (
                <div className="absolute top-6 right-8 px-4 py-1.5 rounded-full bg-[#3d6582] text-xs font-semibold tracking-wider text-white uppercase shadow-sm">
                  Most Popular
                </div>
              )}

              {/* Header Details */}
              <div className="text-left">
                <span className={`font-display text-sm font-semibold tracking-wider uppercase opacity-80`}>
                  {plan.name}
                </span>
                
                <div className="flex items-baseline gap-1 mt-6 mb-8">
                  <span className="font-display text-5xl md:text-6xl font-bold tracking-tight">
                    {plan.price}
                  </span>
                  <span className="font-sans text-lg opacity-80">
                    {plan.period}
                  </span>
                </div>

                <div className="h-[1px] w-full bg-current opacity-10 mb-8" />

                {/* Features List */}
                <div className="flex flex-col gap-4 mb-10">
                  {plan.features.map((feat, fIdx) => (
                    <div key={fIdx} className="flex items-center gap-3.5 text-left">
                      <div className={`w-5 h-5 rounded-full border flex items-center justify-center shrink-0 ${plan.checkColor}`}>
                        <Check size={11} className="stroke-[3]" />
                      </div>
                      <span className="font-sans text-sm font-light leading-relaxed">
                        {feat}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Action Button and Subtext */}
              <div className="text-left w-full">
                <a
                  href="#contact"
                  className={`pl-6 pr-2 py-2 rounded-full flex items-center justify-between font-medium text-sm transition-all duration-300 shadow-sm group ${plan.btnBg}`}
                >
                  <span>{plan.buttonText}</span>
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center transition-transform duration-300 group-hover:translate-x-0.5 ${plan.arrowBg}`}>
                    <ArrowRight size={14} className="stroke-[2.5]" />
                  </div>
                </a>
                
                <p className="font-sans text-[11px] text-center font-light opacity-60 mt-4 leading-none">
                  {plan.subText}
                </p>
              </div>

            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
