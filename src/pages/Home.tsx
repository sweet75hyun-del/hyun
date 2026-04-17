import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Book, Feather, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
import ImageWithSkeleton from '../components/ImageWithSkeleton';

export default function Home() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } }
  };

  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden paper-texture">
        <motion.div 
          initial={{ opacity: 0, scale: 1.1 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 2, ease: "easeOut" }}
          className="absolute inset-0 z-0"
        >
          <img 
            src="https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&q=80&w=2070" 
            alt="Minimal paper texture" 
            className="w-full h-full object-cover opacity-30 grayscale"
            referrerPolicy="no-referrer"
          />
        </motion.div>

        <div className="relative z-10 text-center px-6">
          <motion.p 
            initial={{ opacity: 0, letterSpacing: '0.2em' }}
            animate={{ opacity: 1, letterSpacing: '0.5em' }}
            transition={{ duration: 1.5, delay: 0.5 }}
            className="text-[10px] uppercase font-bold tracking-[0.5em] text-sage mb-8"
          >
            SOOM: A sanctuary for your soul
          </motion.p>
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, delay: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="text-5xl md:text-8xl font-serif text-ink leading-tight max-w-4xl mx-auto"
          >
            당신의 <span className="text-sage italic">숨</span>을 <br /> 
            고르다.
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1.5 }}
            className="mt-12 text-lg text-ink/60 font-light max-w-xl mx-auto leading-relaxed"
          >
            일상의 번잡함을 뒤로하고, soom에 머무르세요. <br />
            당신의 진심 어린 이야기가 한 권의 책이 되고, 당신의 브랜드가 온전한 쉼터가 되도록 디자인합니다.
          </motion.p>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 2 }}
            className="mt-16"
          >
            <Link 
              to="/about"
              className="inline-flex items-center space-x-3 text-xs font-bold uppercase tracking-widest text-ink border-b border-ink/20 pb-2 hover:text-sage hover:border-sage transition-all"
            >
              <span>Our Story</span>
              <ArrowRight size={14} />
            </Link>
          </motion.div>
        </div>

        {/* Floating element example */}
        <motion.div
          animate={{ y: [0, -15, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-12 right-12 hidden lg:block"
        >
          <div className="p-8 glass-card rounded-full flex items-center justify-center">
            <Sparkles className="text-terracotta/40" size={32} />
          </div>
        </motion.div>
      </section>

      {/* Philosophy Section */}
      <section className="section-padding bg-white">
        <motion.div 
          className="max-w-4xl mx-auto text-center"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={containerVariants}
        >
          <motion.div variants={itemVariants} className="inline-block p-4 bg-sand/10 rounded-full mb-8">
            <Feather className="text-sage" size={24} />
          </motion.div>
          <motion.h2 variants={itemVariants} className="text-3xl md:text-5xl font-serif mb-12">
            숨의 철학: 당신의 진심이 <br /> 세상에 닿을 수 있도록
          </motion.h2>
          <motion.div variants={itemVariants} className="h-20 w-[1px] bg-sage/20 mx-auto mb-12" />
          <motion.p variants={itemVariants} className="text-lg md:text-xl text-ink/70 font-light leading-relaxed">
            우리는 단순히 책을 만들지 않습니다. <br />
            작가가 마주한 고요한 시간, 그 사이사이에 스며든 감정의 결을 <br />
            정교한 가독성과 미니멀한 디자인으로 시각화합니다.
          </motion.p>
        </motion.div>
      </section>

      {/* Portfolio Highlight */}
      <section className="section-padding bg-bg">
        <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
          <div className="max-w-xl">
            <p className="text-[10px] font-bold tracking-[0.3em] text-terracotta mb-4 uppercase">Selected Work</p>
            <h2 className="text-2xl md:text-4xl font-serif">시각적 영감의 갤러리</h2>
          </div>
          <Link to="/portfolio" className="text-xs font-bold uppercase tracking-widest border-b border-ink/10 pb-2 hover:text-sage transition-colors">
            View All Projects
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12">
          <PortfolioPreview 
            title="고요의 기록" 
            category="Book Design" 
            image="https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&q=80&w=1000" 
          />
          <PortfolioPreview 
            title="마음의 정원" 
            category="Branding" 
            image="https://images.unsplash.com/photo-1494438639946-1ebd1d20bf85?auto=format&fit=crop&q=80&w=1000" 
          />
          <PortfolioPreview 
            title="달빛 조각" 
            category="Creative Direction" 
            image="https://images.unsplash.com/photo-1516962080544-eac6958937a1?auto=format&fit=crop&q=80&w=1000" 
          />
        </div>
      </section>

      {/* Workshop Section */}
      <section className="section-padding bg-ink text-bg relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/3 h-full bg-sage/10 -skew-x-12 transform translate-x-20" />
        
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <div className="relative">
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              transition={{ duration: 1 }}
              viewport={{ once: true }}
            >
              <ImageWithSkeleton 
                src="https://images.unsplash.com/photo-1513519245088-0e12902e35ca?auto=format&fit=crop&q=80&w=1000" 
                alt="Calm interior" 
                aspectRatio="aspect-[4/5]"
                className="rounded-[4px] shadow-2xl"
              />
            </motion.div>
            <div className="absolute -bottom-8 -right-8 p-12 bg-terracotta/90 backdrop-blur-md rounded-full flex flex-col items-center justify-center text-center">
              <span className="text-2xl font-serif">15%</span>
              <span className="text-[8px] uppercase tracking-widest">Off May</span>
            </div>
          </div>
          
          <div className="relative z-10">
            <p className="text-[10px] font-bold tracking-[0.3em] text-sage mb-6 uppercase">Healing Workshop</p>
            <h2 className="text-3xl md:text-5xl font-serif mb-8 leading-tight">
              마음 치유 워크숍 : <br /> <span className="text-2xl md:text-4xl">나를 찾는 시간</span>
            </h2>
            <p className="text-bg/60 font-light text-lg mb-12 leading-relaxed">
              분주한 소음에서 벗어나 고요한 숲을 걷듯, <br />
              내면의 목소리에 집중하는 치유의 시간을 경험하세요.
            </p>
            <div className="space-y-6 mb-12">
              <WorkshopBenefit label="소규모 정예 (최대 6인)" icon={<Sparkles size={16} />} />
              <WorkshopBenefit label="차(Tea)와 함께하는 명상 세션" icon={<Feather size={16} />} />
              <WorkshopBenefit label="직접 만드는 나만의 기록 노트" icon={<Book size={16} />} />
            </div>
            <Link 
              to="/healing" 
              className="btn-cta"
            >
              예약하기
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-bg flex items-center justify-center text-center">
        <div className="max-w-2xl">
          <h2 className="text-4xl md:text-6xl font-serif mb-12">당신의 이야기를 <br /> 책으로 만듭니다</h2>
          <Link 
            to="/contact"
            className="group relative inline-flex items-center justify-center"
          >
            <div className="absolute inset-0 bg-sage/20 rounded-full blur-2xl group-hover:bg-sage/40 transition-all" />
            <div className="relative px-12 py-6 bg-ink text-bg rounded-[4px] text-sm font-bold tracking-widest uppercase flex items-center space-x-4">
              <span>Consulting Start</span>
              <ArrowRight size={18} />
            </div>
          </Link>
        </div>
      </section>
    </div>
  );
}

function PortfolioPreview({ title, category, image }: { title: string; category: string; image: string }) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
      className="group"
    >
      <Link to="/portfolio" className="block overflow-hidden relative rounded-[4px] shadow-sm mb-6">
        <ImageWithSkeleton src={image} alt={title} aspectRatio="aspect-[3/4]" />
        <div className="absolute inset-0 bg-ink/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      </Link>
      <div className="flex justify-between items-start">
        <div>
          <h3 className="text-xl font-serif mb-1 group-hover:text-sage transition-colors">{title}</h3>
          <p className="text-[10px] uppercase tracking-widest text-ink/40">{category}</p>
        </div>
      </div>
    </motion.div>
  );
}

function WorkshopBenefit({ label, icon }: { label: string; icon: React.ReactNode }) {
  return (
    <div className="flex items-center space-x-4">
      <div className="w-8 h-8 rounded-full bg-bg/5 flex items-center justify-center text-sage">
        {icon}
      </div>
      <span className="text-sm font-light text-bg/80">{label}</span>
    </div>
  );
}
