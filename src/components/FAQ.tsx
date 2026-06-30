import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Plus, Minus } from 'lucide-react';

export default function FAQ() {
  const [openIdx, setOpenIdx] = useState<number | null>(null);

  const faqs = [
    {
      question: "What services do you offer?",
      answer: "We offer personalized individual therapy, couples counseling, family therapy, and mindfulness coaching. All services are tailored to support your emotional well-being and personal goals.",
    },
    {
      question: "How do I book a session?",
      answer: "You can book a session easily by clicking any of our 'Book a Session' buttons. Select your preferred therapist, select a time that fits your schedule, and complete the quick intake details.",
    },
    {
      question: "Is online therapy effective?",
      answer: "Yes, extensive clinical research shows that online therapy is just as effective as in-person therapy. It offers the added benefits of convenience, privacy, and the comfort of your own space.",
    },
    {
      question: "Do you accept insurance?",
      answer: "We operate as an out-of-network provider. Upon request, we can provide you with a monthly superbill that you can submit to your insurance provider for potential out-of-network reimbursement.",
    },
    {
      question: "What is your cancellation policy?",
      answer: "We maintain a 24-hour cancellation and rescheduling policy. If you need to change your session, please notify us at least 24 hours in advance to avoid a late-cancellation fee.",
    },
    {
      question: "How long is each session?",
      answer: "A standard individual or couple therapy session is 50 minutes long. Special intake sessions or intensive therapy structures can be scheduled for longer durations upon consultation.",
    },
  ];

  const toggleFAQ = (idx: number) => {
    setOpenIdx(openIdx === idx ? null : idx);
  };

  return (
    <section className="py-24 lg:py-32 bg-[#faf9f6] overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Header Block */}
        <div className="max-w-3xl mx-auto text-center mb-20">
          <div className="flex items-center justify-center gap-2 mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-600" />
            <span className="font-sans text-xs font-semibold tracking-widest text-emerald-800 uppercase">
              FAQ
            </span>
          </div>
          
          <h2 className="font-display text-4xl md:text-5xl font-semibold tracking-tight text-gray-900 mb-6 leading-[1.15]">
            Your Questions, Answered Clearly
          </h2>
          
          <p className="font-sans text-base text-gray-600 max-w-2xl mx-auto leading-relaxed font-light">
            Find answers to common questions about our wellness programs, sessions, and how we support your healing journey.
          </p>
        </div>

        {/* 2-Column Grid of FAQ accordions */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-6xl mx-auto">
          {faqs.map((faq, idx) => {
            const isOpen = openIdx === idx;
            
            return (
              <div 
                key={idx}
                className="bg-white border border-gray-100 rounded-[28px] overflow-hidden shadow-sm transition-all duration-300 hover:shadow-md h-fit"
              >
                <button
                  onClick={() => toggleFAQ(idx)}
                  className="w-full px-8 py-6 text-left flex items-center justify-between gap-4 font-display font-semibold text-lg text-gray-900 focus:outline-none"
                >
                  <span>{faq.question}</span>
                  <div className={`w-8 h-8 rounded-full border border-gray-200 flex items-center justify-center shrink-0 transition-all duration-300 ${
                    isOpen ? 'bg-[#1a1a1a] text-white border-transparent rotate-90' : 'bg-white text-gray-700'
                  }`}>
                    {isOpen ? <Minus size={13} className="stroke-[2.5]" /> : <Plus size={13} className="stroke-[2.5]" />}
                  </div>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.35, ease: "easeInOut" }}
                    >
                      <div className="px-8 pb-8 text-left border-t border-gray-50 pt-4">
                        <p className="font-sans text-sm text-gray-600 leading-relaxed font-light">
                          {faq.answer}
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
