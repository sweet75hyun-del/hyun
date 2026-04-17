import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import ImageWithSkeleton from '../components/ImageWithSkeleton';
import { ArrowUpRight } from 'lucide-react';

const categories = ['All', 'Book Design', 'Branding', 'Exhibition'];

const projects = [
  { id: 1, title: '고요의 기록', category: 'Book Design', image: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&q=80&w=1000' },
  { id: 2, title: '마음의 정원', category: 'Branding', image: 'https://images.unsplash.com/photo-1494438639946-1ebd1d20bf85?auto=format&fit=crop&q=80&w=1000' },
  { id: 3, title: '달빛 조각', category: 'Book Design', image: 'https://images.unsplash.com/photo-1502481851512-e9e2529bbbf9?auto=format&fit=crop&q=80&w=1000' },
  { id: 4, title: '숨의 숲', category: 'Exhibition', image: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&q=80&w=1000' },
  { id: 5, title: '사유의 시간', category: 'Branding', image: 'https://images.unsplash.com/photo-1519791883288-dc8bd696e667?auto=format&fit=crop&q=80&w=1000' },
  { id: 6, title: '바람의 노래', category: 'Book Design', image: 'https://images.unsplash.com/photo-1490730141103-6cac27aaab94?auto=format&fit=crop&q=80&w=1000' },
];

export default function Portfolio() {
  const [filter, setFilter] = useState('All');

  const filteredProjects = filter === 'All' 
    ? projects 
    : projects.filter(p => p.category === filter);

  return (
    <div className="pt-32 min-h-screen">
      <section className="section-padding">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-end gap-12 mb-20 border-b border-ink/5 pb-10">
            <div className="max-w-xl">
              <p className="text-[10px] font-bold tracking-[0.3em] text-terracotta uppercase mb-4">Portfolio</p>
              <h1 className="text-3xl md:text-5xl font-serif text-ink">시각적 영감의 갤러리</h1>
            </div>
            
            <div className="flex flex-wrap gap-6">
              {categories.map(cat => (
                <button
                  key={cat}
                  onClick={() => setFilter(cat)}
                  className={`text-xs font-bold uppercase tracking-widest transition-all relative ${
                    filter === cat ? 'text-ink' : 'text-ink/30 hover:text-ink/60'
                  }`}
                >
                  {cat}
                  {filter === cat && (
                    <motion.div 
                      layoutId="filterActive"
                      className="absolute -bottom-2 left-0 w-full h-[2px] bg-sage"
                    />
                  )}
                </button>
              ))}
            </div>
          </div>

          <motion.div 
            layout
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-16"
          >
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((project) => (
                <motion.div
                  key={project.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.5 }}
                  className="group relative cursor-pointer"
                >
                  <div className="overflow-hidden rounded-[4px] shadow-sm mb-6 aspect-[3/4]">
                    <ImageWithSkeleton src={project.image} alt={project.title} className="group-hover:scale-110 transition-transform duration-1000" />
                  </div>
                  
                  <div className="flex justify-between items-start pt-2">
                    <div>
                      <h3 className="text-2xl font-serif mb-1 text-ink">{project.title}</h3>
                      <p className="text-[10px] uppercase tracking-widest text-ink/40">{project.category}</p>
                    </div>
                    <div className="w-10 h-10 rounded-full border border-ink/10 flex items-center justify-center group-hover:bg-sage group-hover:text-bg group-hover:border-sage transition-all duration-500 text-ink">
                       <ArrowUpRight size={16} />
                    </div>
                  </div>
                  
                  {/* Subtle hover overlay info */}
                  <div className="absolute inset-0 bg-bg/0 group-hover:bg-bg/10 transition-colors pointer-events-none" />
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
          
          {/* Magazine-like bottom quote */}
          <div className="mt-40 pt-20 border-t border-ink/5 text-center">
             <h2 className="text-3xl font-serif italic text-ink/20">"Beauty is the purgation of superfluities." — Michelangelo</h2>
          </div>
        </div>
      </section>
    </div>
  );
}
