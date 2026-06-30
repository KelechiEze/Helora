import React from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';

export default function Blog() {
  const posts = [
    {
      id: 1,
      title: "Nutrition Tips for Mind-Body Balance",
      date: "18 Dec 2025",
      category: "Nutrition",
      image: "https://images.unsplash.com/photo-1490645935967-10de6ba17061?auto=format&fit=crop&q=80&w=600",
    },
    {
      id: 2,
      title: "5 Simple Habits for a Calmer Mind",
      date: "18 Sep 2025",
      category: "Mindfulness",
      image: "https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&q=80&w=600",
    },
    {
      id: 3,
      title: "How to Build a Mindful Daily Routine",
      date: "10 Dec 2025",
      category: "Wellness",
      image: "https://images.unsplash.com/photo-1512438248247-f0f2a5a8b7f0?auto=format&fit=crop&q=80&w=600",
    },
  ];

  return (
    <section id="blog" className="py-24 lg:py-32 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Header Block with Column Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-20 items-end">
          
          <div className="lg:col-span-7 text-left">
            {/* Section Tag */}
            <div className="flex items-center gap-2 mb-4">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-600" />
              <span className="font-sans text-xs font-semibold tracking-widest text-emerald-800 uppercase">
                Blog
              </span>
            </div>
            
            {/* Heading */}
            <h2 className="font-display text-4xl md:text-5xl font-semibold tracking-tight text-gray-900 leading-[1.15]">
              Wellness Insights & Tips
            </h2>
          </div>

          <div className="lg:col-span-5 lg:pl-8 text-left">
            <p className="font-sans text-base text-gray-600 leading-relaxed font-light">
              Explore simple tips, expert advice, and practical ideas to improve your mental well-being and build a more balanced, peaceful lifestyle.
            </p>
          </div>

        </div>

        {/* Blog Post Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {posts.map((post, idx) => (
            <motion.article
              key={post.id}
              className="group flex flex-col items-start text-left bg-[#fcfbf9] border border-gray-100 p-6 rounded-[36px] shadow-sm hover:shadow-md transition-shadow duration-300"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: idx * 0.15, ease: "easeOut" }}
            >
              {/* Image Container with Hover Overlay */}
              <div className="relative h-[260px] w-full rounded-[26px] overflow-hidden mb-6">
                <img 
                  src={post.image} 
                  alt={post.title} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                
                {/* Darken background filter on hover */}
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/25 transition-all duration-300" />

                {/* Hover button: "View Details" */}
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <motion.div 
                    className="px-6 py-2.5 rounded-full bg-white text-gray-900 font-display text-sm font-semibold shadow-md flex items-center gap-2"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <span>View Details</span>
                    <ArrowUpRight size={14} className="stroke-[2.5]" />
                  </motion.div>
                </div>
              </div>

              {/* Category & Date Info */}
              <div className="flex items-center gap-3 text-xs text-gray-500 mb-3 px-2">
                <span className="font-display font-bold uppercase tracking-wider text-emerald-800 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-100">
                  {post.category}
                </span>
                <span>•</span>
                <span className="font-sans font-medium">
                  {post.date}
                </span>
              </div>

              {/* Title Details */}
              <h3 className="font-display text-xl font-bold text-gray-900 leading-snug px-2 mb-2 group-hover:text-emerald-800 transition-colors duration-300">
                {post.title}
              </h3>
            </motion.article>
          ))}
        </div>

      </div>
    </section>
  );
}
