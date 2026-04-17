import React from 'react';
import { motion } from 'motion/react';
import ImageWithSkeleton from '../components/ImageWithSkeleton';
import { ArrowRight } from 'lucide-react';

const journalEntries = [
  {
    id: 1,
    date: '2026. 04. 12',
    author: 'Design Team',
    title: '여백의 미학: <br /> 단순함이 주는 완전함',
    excerpt: '미니멀리즘 디자인이 단순히 비워내는 것이 아닌, 본질에 집중하게 만드는 과정임을 탐구합니다.',
    category: 'Design Philosophy',
    image: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&q=80&w=1000'
  },
  {
    id: 2,
    date: '2026. 03. 28',
    author: 'Chief Editor',
    title: '당신의 이야기가 <br /> 책이 되기까지',
    excerpt: '첫 원고를 마주하는 설렘부터 완성된 책의 향기를 맡는 순간까지, 전체 출판 과정을 되돌아봅니다.',
    category: 'Publishing Story',
    image: 'https://images.unsplash.com/photo-1457369804613-52c61a468e7d?auto=format&fit=crop&q=80&w=1000'
  },
  {
    id: 3,
    date: '2026. 03. 15',
    author: 'Marketing Lead',
    title: '진심은 <br /> 어떻게 전달되는가',
    excerpt: '화려한 수식어보다 솔직한 기록이 독자의 마음을 움직이는 힘에 대해 마케팅적 관점에서 논합니다.',
    category: 'Insight',
    image: 'https://images.unsplash.com/photo-1516321497487-e288fb19713f?auto=format&fit=crop&q=80&w=1000'
  }
];

export default function Journal() {
  return (
    <div className="pt-32 min-h-screen">
      <section className="section-padding">
        <div className="max-w-7xl mx-auto">
          <div className="mb-20">
            <p className="text-[10px] font-bold tracking-[0.3em] text-terracotta uppercase mb-4">soom Journal</p>
            <h1 className="text-4xl md:text-7xl font-serif max-w-2xl leading-tight">지혜와 영감을 <br /> 기록합니다</h1>
          </div>

          <div className="grid grid-cols-1 gap-32">
            {journalEntries.map((entry, idx) => (
              <motion.article 
                key={entry.id}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, delay: idx * 0.1 }}
                viewport={{ once: true }}
                className={`flex flex-col ${idx % 2 === 1 ? 'lg:flex-row-reverse' : 'lg:flex-row'} gap-12 lg:gap-24 items-center`}
              >
                <div className="flex-1 w-full relative">
                   <div className="absolute -top-12 -left-12 text-[120px] font-serif font-black text-ink/5 pointer-events-none select-none">
                      0{entry.id}
                   </div>
                   <div className="overflow-hidden rounded-[4px] shadow-2xl">
                      <ImageWithSkeleton src={entry.image} alt={entry.title} aspectRatio="aspect-video" className="hover:scale-105 transition-transform duration-1000" />
                   </div>
                </div>
                
                <div className="flex-1 max-w-xl">
                  <div className="flex items-center space-x-4 mb-6">
                    <span className="text-[10px] font-bold tracking-[0.2em] text-sage uppercase">{entry.category}</span>
                    <span className="w-8 h-[1px] bg-ink/10" />
                    <span className="text-[10px] text-ink/40 font-medium tracking-wide">{entry.date}</span>
                  </div>
                  
                  <h2 
                    className="text-3xl md:text-4xl font-serif mb-6 hover:text-terracotta transition-colors cursor-pointer leading-tight text-ink"
                    dangerouslySetInnerHTML={{ __html: entry.title }}
                  />
                  
                  <p className="text-ink/60 font-light leading-relaxed text-lg mb-10">
                    {entry.excerpt}
                  </p>
                  
                  <div className="flex items-center space-x-6 text-sm">
                    <span className="font-serif italic text-ink/40">By {entry.author}</span>
                    <button className="flex items-center space-x-2 text-xs font-bold uppercase tracking-widest text-ink group">
                       <span>Read Full Entry</span>
                       <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                    </button>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>

          <div className="mt-32 pt-20 border-t border-ink/5 flex justify-center">
             <button className="px-12 py-5 border border-ink/10 rounded-[4px] text-xs font-bold uppercase tracking-widest hover:bg-ink hover:text-bg transition-all duration-500 text-ink">
                Load More Articles
             </button>
          </div>
        </div>
      </section>
    </div>
  );
}
