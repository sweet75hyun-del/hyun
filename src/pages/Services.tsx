import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Layout, Share2, Printer, CheckCircle2 } from 'lucide-react';
import ImageWithSkeleton from '../components/ImageWithSkeleton';

const serviceData = [
  {
    id: 'design',
    title: '편집 디자인',
    icon: <Layout className="w-5 h-5" />,
    description: '텍스트가 가장 아름답게 보일 수 있는 최적의 레이아웃과 서체를 제안합니다. 미니멀한 미학을 바탕으로 내용의 깊이를 더하는 디자인을 추구합니다.',
    items: ['북 커버 & 내지 디자인', '잡지 및 브로슈어 편집', '디지털 퍼블리싱', '독창적인 타이포그래피 시스템'],
    image: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&q=80&w=1000'
  },
  {
    id: 'marketing',
    title: '브랜드 마케팅',
    icon: <Share2 className="w-5 h-5" />,
    description: '작가의 철학이 독자에게 가장 따뜻하게 전달될 수 있는 채널을 찾습니다. 진심을 담은 이야기가 저절로 소문이 나는 마케팅 전략을 수립합니다.',
    items: ['저자 브랜딩 전략', 'SNS 콘텐츠 가이드라인', '온/오프라인 북토크 기획', '독자 커뮤니티 빌딩'],
    image: 'https://images.unsplash.com/photo-1516321497487-e288fb19713f?auto=format&fit=crop&q=80&w=1000'
  },
  {
    id: 'publishing',
    title: '출판 프로세스',
    icon: <Printer className="w-5 h-5" />,
    description: '원고 교정부터 인쇄, 유통까지 출판의 전 과정을 세심하게 케어합니다. 소량 인쇄부터 전국 유통망 확보까지 맞춤형 솔루션을 제공합니다.',
    items: ['전문 교정 교열 리포트', '최적의 종이 질감 및 인쇄 감리', 'ISBN 등록 및 납본 대행', '대형 서점 유통 지원'],
    image: 'https://images.unsplash.com/photo-1519791883288-dc8bd696e667?auto=format&fit=crop&q=80&w=1000'
  }
];

export default function Services() {
  const [activeTab, setActiveTab] = useState(serviceData[0].id);

  const activeService = serviceData.find(s => s.id === activeTab)!;

  return (
    <div className="pt-32 min-h-screen">
      <section className="section-padding">
        <div className="max-w-7xl mx-auto">
          <div className="mb-20 text-center">
            <p className="text-[10px] font-bold tracking-[0.3em] text-terracotta uppercase mb-4">Our Expertise</p>
            <h1 className="text-4xl md:text-6xl font-serif">당신의 마음이 책이 될 때까지</h1>
          </div>

          {/* Tabs */}
          <div className="flex flex-wrap justify-center gap-4 mb-20">
            {serviceData.map((service) => (
              <button
                key={service.id}
                onClick={() => setActiveTab(service.id)}
                className={`flex items-center space-x-3 px-8 py-4 rounded-[4px] text-xs font-bold uppercase tracking-widest transition-all duration-500 border ${
                  activeTab === service.id 
                  ? 'bg-ink text-bg border-ink' 
                  : 'bg-transparent text-ink/40 border-ink/10 hover:border-ink/30'
                }`}
              >
                {service.icon}
                <span>{service.title}</span>
              </button>
            ))}
          </div>

          {/* Content */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.5 }}
              className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center"
            >
              <div>
                <motion.h2 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-4xl md:text-5xl font-serif mb-8"
                >
                  {activeService.title}
                </motion.h2>
                <motion.p 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 }}
                  className="text-lg text-deep-charcoal/60 font-light leading-relaxed mb-12"
                >
                  {activeService.description}
                </motion.p>
                
                <ul className="space-y-6">
                  {activeService.items.map((item, idx) => (
                    <motion.li 
                      key={item}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.2 + (idx * 0.1) }}
                      className="flex items-center space-x-4 group"
                    >
                      <div className="w-6 h-6 rounded-full border border-sage/20 flex items-center justify-center text-sage group-hover:bg-sage group-hover:text-bg transition-all">
                        <CheckCircle2 size={12} />
                      </div>
                      <span className="text-sm font-medium text-ink/80 tracking-wide">{item}</span>
                    </motion.li>
                  ))}
                </ul>
              </div>
              
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 1 }}
              >
                <div className="relative">
                   <div className="absolute inset-0 bg-sand/10 -rotate-2 transform translate-x-4 translate-y-4 rounded-[4px] -z-10" />
                   <ImageWithSkeleton 
                     src={activeService.image} 
                     alt={activeService.title} 
                     aspectRatio="aspect-square"
                     className="rounded-[4px] shadow-2xl"
                   />
                </div>
              </motion.div>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* Mini CTA */}
      <section className="section-padding bg-warm-white text-center">
         <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-3xl mx-auto"
         >
            <h2 className="text-3xl font-serif mb-8 italic">원하시는 서비스가 있으신가요?</h2>
            <p className="text-deep-charcoal/60 mb-12">각 분야의 전문가들이 당신의 이야기를 가장 빛날 수 있는 방법으로 제안해 드립니다.</p>
            <div className="flex flex-col md:flex-row justify-center gap-6">
               <button className="px-8 py-4 bg-deep-charcoal text-warm-white rounded-full text-xs font-bold uppercase tracking-widest hover:bg-sage-green transition-all">
                  포트폴리오 더보기
               </button>
               <button className="px-8 py-4 border border-deep-charcoal/10 rounded-full text-xs font-bold uppercase tracking-widest hover:border-deep-charcoal transition-all">
                  컨설팅 신청하기
               </button>
            </div>
         </motion.div>
      </section>
    </div>
  );
}
