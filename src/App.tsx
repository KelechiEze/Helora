/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';

// Import Modular Components
import Loader from './components/Loader';
import Header from './components/Header';
import Hero from './components/Hero';
import Marquee from './components/Marquee';
import AboutUs from './components/AboutUs';
import TherapeuticServices from './components/TherapeuticServices';
import WhyChooseUs from './components/WhyChooseUs';
import Benefits from './components/Benefits';
import BenefitsMarquee from './components/BenefitsMarquee';
import HowItWorks from './components/HowItWorks';
import Approach from './components/Approach';
import Pricing from './components/Pricing';
import Team from './components/Team';
import Testimonials from './components/Testimonials';
import TextMaskScroll from './components/TextMaskScroll';
import FAQ from './components/FAQ';
import Blog from './components/Blog';
import Footer from './components/Footer';

export default function App() {
  const [showLoader, setShowLoader] = useState(true);

  // Auto-terminate loading screen after 3.0 seconds
  useEffect(() => {
    const timer = setTimeout(() => {
      setShowLoader(false);
    }, 3000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="relative font-sans antialiased bg-[#faf9f6] text-gray-900 w-full overflow-x-hidden select-none">
      <AnimatePresence mode="wait">
        {showLoader ? (
          <Loader key="loader" onComplete={() => setShowLoader(false)} />
        ) : (
          <motion.div
            key="content"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            className="w-full flex flex-col"
          >
            {/* Nav Header */}
            <Header />

            {/* Main Landing Sections */}
            <main className="flex flex-col w-full">
              <Hero />
              <Marquee />
              <AboutUs />
              <TherapeuticServices />
              <WhyChooseUs />
              <Benefits />
              <BenefitsMarquee />
              <HowItWorks />
              {/* <Approach /> */}
              <Pricing />
              <Team />
              <Testimonials />
              <TextMaskScroll />
              <FAQ />
              <Blog />
            </main>

            {/* Footer containing Request Modal */}
            <Footer />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
