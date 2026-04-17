import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Calendar as CalendarIcon, Clock, Users, X, ChevronLeft, ChevronRight, Check } from 'lucide-react';
import ImageWithSkeleton from '../components/ImageWithSkeleton';

interface Workshop {
  id: number;
  title: string;
  category: string;
  date: string;
  time: string;
  capacity: string;
  price: string;
  description: string;
  image: string;
}

const workshops: Workshop[] = [
  {
    id: 1,
    title: '고요한 숲 산책과 마음 기록',
    category: 'Meditation & Journaling',
    date: '2026. 05. 24',
    time: '14:00 - 17:00 (3h)',
    capacity: '6명 정원',
    price: '₩ 85,000',
    description: '오전의 숲을 산책하며 감각을 깨우고, 돌아와 따뜻한 차와 함께 정갈한 종이 노트에 당신의 마음을 기록합니다.',
    image: 'https://images.unsplash.com/photo-1542332213-31f87348057f?auto=format&fit=crop&q=80&w=1000'
  },
  {
    id: 2,
    title: '나만의 시 집 만들기',
    category: 'Creative Writing',
    date: '2026. 06. 12',
    time: '10:00 - 16:00 (6h)',
    capacity: '4명 정원',
    price: '₩ 120,000',
    description: '짧은 문장 속에 숨겨진 당신의 진심을 발견하세요. 편집자와 함께 직접 교정하고 디자인하여 한 권의 시 집을 완성합니다.',
    image: 'https://images.unsplash.com/photo-1517842644237-48836330b6e6?auto=format&fit=crop&q=80&w=1000'
  },
  {
    id: 3,
    title: '차(Tea)와 함께하는 디자인 철학',
    category: 'Design & Philosophy',
    date: '2026. 06. 28',
    time: '18:30 - 20:30 (2h)',
    capacity: '8명 정원',
    price: '₩ 55,000',
    description: '미니멀리즘 디자인이 주는 심리적 안정감을 탐구합니다. 다기를 이용한 차 행법과 함께 아름다움에 대해 고찰하는 저녁 시간.',
    image: 'https://images.unsplash.com/photo-1516321497487-e288fb19713f?auto=format&fit=crop&q=80&w=1000'
  }
];

export default function Healing() {
  const [selectedWorkshop, setSelectedWorkshop] = useState<Workshop | null>(null);
  const [isBookingOpen, setIsBookingOpen] = useState(false);

  return (
    <div className="pt-32 min-h-screen">
      <section className="section-padding">
        <div className="max-w-7xl mx-auto">
          <div className="mb-20 text-center">
            <p className="text-[10px] font-bold tracking-[0.3em] text-sage-green uppercase mb-4">Healing Workshop</p>
            <h1 className="text-4xl md:text-6xl font-serif mb-8">잠시 멈춰, 소리에 집중하다</h1>
            <p className="max-w-xl mx-auto text-deep-charcoal/60 font-light leading-relaxed">
              복잡한 일상에서 벗어나 당신의 속도에 맞춘 시간을 가져보세요. 
              소규모로 진행되는 워크숍을 통해 깊은 휴식과 창의적인 영감을 얻을 수 있습니다.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
            {workshops.map((workshop) => (
              <motion.div 
                key={workshop.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="group cursor-pointer"
                onClick={() => {
                  setSelectedWorkshop(workshop);
                  setIsBookingOpen(true);
                }}
              >
                <div className="overflow-hidden rounded-[4px] shadow-sm mb-6 aspect-[4/5] relative">
                  <ImageWithSkeleton src={workshop.image} alt={workshop.title} className="group-hover:scale-105 transition-transform duration-700" />
                  <div className="absolute top-4 right-4 bg-bg/90 backdrop-blur-md px-4 py-2 rounded-full text-[10px] font-bold text-ink tracking-widest uppercase">
                    {workshop.category}
                  </div>
                </div>
                <h3 className="text-2xl font-serif mb-4 group-hover:text-terracotta transition-colors">{workshop.title}</h3>
                <div className="space-y-2 text-xs text-ink/50 font-medium tracking-wide">
                  <div className="flex items-center space-x-2">
                    <CalendarIcon size={14} className="text-sage" />
                    <span>{workshop.date}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Clock size={14} className="text-sage" />
                    <span>{workshop.time}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Booking Modal */}
      <AnimatePresence>
        {isBookingOpen && selectedWorkshop && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsBookingOpen(false)}
              className="absolute inset-0 bg-deep-charcoal/60 backdrop-blur-md"
            />
            
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative w-full max-w-4xl bg-bg rounded-2xl overflow-hidden shadow-2xl flex flex-col md:flex-row max-h-[90vh]"
            >
              <div className="hidden md:block w-2/5 relative">
                <img 
                  src={selectedWorkshop.image} 
                  alt={selectedWorkshop.title} 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-ink/20" />
              </div>

              <div className="flex-1 p-8 md:p-12 overflow-y-auto">
                <button 
                  onClick={() => setIsBookingOpen(false)}
                  className="absolute top-6 right-6 p-2 hover:bg-sand/20 rounded-full transition-colors"
                >
                  <X size={24} />
                </button>

                <p className="text-[10px] font-bold text-sage tracking-[0.3em] uppercase mb-4">{selectedWorkshop.category}</p>
                <h2 className="text-3xl md:text-4xl font-serif mb-8">{selectedWorkshop.title}</h2>
                <p className="text-ink/60 font-light leading-relaxed mb-12">
                  {selectedWorkshop.description}
                </p>

                <div className="grid grid-cols-2 gap-8 mb-12">
                  <InfoItem icon={<CalendarIcon size={18} />} title="날짜" value={selectedWorkshop.date} />
                  <InfoItem icon={<Clock size={18} />} title="시간" value={selectedWorkshop.time} />
                  <InfoItem icon={<Users size={18} />} title="인원" value={selectedWorkshop.capacity} />
                  <InfoItem icon={<Check size={18} />} title="가격" value={selectedWorkshop.price} />
                </div>

                {/* Calendar UI Mock */}
                <div className="mb-12">
                  <p className="text-[10px] font-bold uppercase tracking-widest text-ink/30 mb-6">Select Date</p>
                  <div className="border border-ink/10 rounded-xl p-6">
                    <div className="flex justify-between items-center mb-6">
                      <span className="text-sm font-bold uppercase tracking-widest">May 2026</span>
                      <div className="flex space-x-2">
                        <button className="p-1 hover:bg-sand/20 rounded"><ChevronLeft size={16} /></button>
                        <button className="p-1 hover:bg-sand/20 rounded"><ChevronRight size={16} /></button>
                      </div>
                    </div>
                    <div className="grid grid-cols-7 gap-2">
                      {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map(d => (
                        <div key={d} className="text-[10px] text-center font-bold text-ink/30 pb-2">{d}</div>
                      ))}
                      {/* Mock calendar days */}
                      {Array.from({ length: 31 }).map((_, i) => (
                        <div 
                          key={i} 
                          className={`
                            h-10 flex items-center justify-center rounded-lg text-xs transition-all cursor-pointer
                            ${i + 1 === 24 ? 'bg-sage text-bg font-bold shadow-lg' : 'hover:bg-sand/10'}
                            ${i + 1 > 28 ? 'text-ink/20' : 'text-ink/80'}
                          `}
                        >
                          {i + 1}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <button className="btn-cta w-full">
                  신청하기
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}

function InfoItem({ icon, title, value }: { icon: React.ReactNode; title: string, value: string }) {
  return (
    <div className="flex items-start space-x-3">
      <div className="text-sage-green">{icon}</div>
      <div>
        <h4 className="text-[10px] font-bold uppercase tracking-widest text-deep-charcoal/30">{title}</h4>
        <p className="text-sm font-medium">{value}</p>
      </div>
    </div>
  );
}
