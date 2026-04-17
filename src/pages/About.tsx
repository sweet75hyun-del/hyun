import React from 'react';
import { motion } from 'motion/react';
import ImageWithSkeleton from '../components/ImageWithSkeleton';
import { Calendar, User, Quote } from 'lucide-react';

export default function About() {
  return (
    <div className="pt-32">
      {/* Intro section */}
      <section className="section-padding">
        <div className="max-w-4xl mx-auto">
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-[10px] font-bold tracking-[0.3em] text-sage uppercase mb-8"
          >
            Our Philosophy
          </motion.p>
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="text-4xl md:text-7xl font-serif mb-12 leading-tight"
          >
            고요함 속에서 <br />
            당신의 본질을 마주하다
          </motion.h1>
          <motion.div 
             initial={{ scaleX: 0 }}
             animate={{ scaleX: 1 }}
             transition={{ duration: 1.5, delay: 0.5 }}
             className="w-full h-[1px] bg-ink/10 origin-left mb-16" 
          />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
            <motion.p 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.8 }}
              className="text-lg text-ink/70 font-light leading-relaxed"
            >
              'soom(숨)'은 번잡한 세상의 소음에서 벗어나 잠시 멈춰 서서 자신의 진심을 들여다볼 수 있는 '숨터'를 지향합니다. 
              우리는 모든 창작물이 작가의 깊은 호흡과 성찰 끝에 탄생한다는 것을 믿습니다.
            </motion.p>
            <motion.p 
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 1 }}
              className="text-lg text-ink/70 font-light leading-relaxed"
            >
              출판과 디자인은 단순한 생산 활동이 아닌, 마음의 결을 맞추는 치유의 과정입니다. 
              우리는 당신의 기록이 세상에 하나뿐인 작품으로 거듭나도록 정성을 다합니다.
            </motion.p>
          </div>
        </div>
      </section>

      {/* Team/Spirit Section */}
      <section className="section-padding bg-sand/10">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
            <div className="grid grid-cols-2 gap-4">
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="pt-12"
              >
                <ImageWithSkeleton 
                  src="https://images.unsplash.com/photo-1542332213-31f87348057f?auto=format&fit=crop&q=80&w=800" 
                  alt="Nature aesthetic" 
                  aspectRatio="aspect-[3/4]"
                  className="rounded-[4px] shadow-xl"
                />
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: -20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
              >
                <ImageWithSkeleton 
                  src="https://images.unsplash.com/photo-1518133910546-b6c2fb7d79e3?auto=format&fit=crop&q=80&w=800" 
                  alt="Minimal workspace" 
                  aspectRatio="aspect-[3/4]"
                  className="rounded-[4px] shadow-xl"
                />
              </motion.div>
            </div>
            
            <div>
              <Quote className="text-sage mb-8 opacity-40" size={48} />
              <h2 className="text-3xl font-serif mb-8 italic">"진실된 기록은 가장 강력한 치유의 힘을 가집니다."</h2>
              <p className="text-ink/70 mb-12 font-light leading-relaxed">
                우리는 매년 수작업으로 한정된 수량의 출판물만을 제작합니다. <br />
                대량 생산보다는 한 권의 책에 담길 작가의 진심을 더 소중히 여기기 때문입니다.
              </p>
              
              <div className="space-y-8">
                <AboutFeature title="Authenticity" desc="거짓 없는 당신의 목소리를 담습니다." />
                <AboutFeature title="Craftsmanship" desc="0.1mm의 여백도 놓치지 않는 장인정신." />
                <AboutFeature title="Empathy" desc="작가의 마음과 독자의 마음을 잇습니다." />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="section-padding">
        <div className="max-w-5xl mx-auto text-center">
          <div className="aspect-video relative rounded-lg overflow-hidden mb-20 shadow-2xl">
             <ImageWithSkeleton 
               src="https://images.unsplash.com/photo-1490730141103-6cac27aaab94?auto=format&fit=crop&q=80&w=2070" 
               alt="Nature sunset" 
               aspectRatio="pb-[56.25%]"
             />
             <div className="absolute inset-0 flex items-center justify-center">
                <div className="p-10 glass-card rounded-full">
                   <div className="w-0 h-0 border-t-[10px] border-t-transparent border-l-[18px] border-l-deep-charcoal border-b-[10px] border-b-transparent ml-1" />
                </div>
             </div>
          </div>
          <h2 className="text-3xl md:text-5xl font-serif mb-8 italic">The Essence of soom</h2>
          <p className="text-lg text-deep-charcoal/60 font-light max-w-2xl mx-auto leading-relaxed">
            한 장의 종이가 전하는 따스한 온기, <br />
            무심코 넘긴 페이지 사이에서 발견하는 삶의 지혜들. <br />
            그것이 우리가 추구하는 진정한 디자인의 가치입니다.
          </p>
        </div>
      </section>
    </div>
  );
}

function AboutFeature({ title, desc }: { title: string; desc: string }) {
  return (
    <div className="flex flex-col md:flex-row md:items-center space-y-2 md:space-y-0 md:space-x-8">
      <span className="text-xs font-bold uppercase tracking-[0.3em] text-terracotta w-32">{title}</span>
      <span className="text-sm font-light text-ink/50">{desc}</span>
    </div>
  );
}
