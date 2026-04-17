import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Send, CheckCircle, MapPin, Mail, Phone, Clock } from 'lucide-react';

interface FormData {
  name: string;
  email: string;
  service: string;
  message: string;
  category: string;
}

const initialData: FormData = {
  name: '',
  email: '',
  service: 'publishing',
  message: '',
  category: 'general'
};

export default function Contact() {
  const [formData, setFormData] = useState<FormData>(() => {
    const saved = localStorage.getItem('soom_consulting_form');
    return saved ? JSON.parse(saved) : initialData;
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    localStorage.setItem('soom_consulting_form', JSON.stringify(formData));
  }, [formData]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      localStorage.removeItem('soom_consulting_form');
      setFormData(initialData);
    }, 1500);
  };

  return (
    <div className="pt-32 min-h-screen">
      <section className="section-padding">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-start">
            
            {/* Contact Info */}
            <div className="lg:sticky lg:top-40">
              <p className="text-[10px] font-bold tracking-[0.3em] text-sage uppercase mb-4">Get in Touch</p>
              <h1 className="text-4xl md:text-7xl font-serif mb-12 text-ink">당신의 이야기를 <br /> 들려주세요</h1>
              <p className="text-lg text-ink/60 font-light mb-16 max-w-md leading-relaxed">
                출판 컨설팅부터 디자인 의뢰, 워크숍 문의까지 
                당신의 소중한 이야기를 기다립니다. 모든 문의는 24시간 이내에 정성을 담아 답변 드립니다.
              </p>
              
              <div className="space-y-10">
                <ContactInfo icon={<MapPin className="text-terracotta" size={20} />} title="Location" value="서울특별시 종로구 고요로 123, 4층" />
                <ContactInfo icon={<Mail className="text-terracotta" size={20} />} title="Email" value="contact@soom.com" />
                <ContactInfo icon={<Phone className="text-terracotta" size={20} />} title="Phone" value="+82 02-1234-5678" />
                <ContactInfo icon={<Clock className="text-terracotta" size={20} />} title="Hours" value="Mon - Fri: 10:00 - 18:00" />
              </div>
            </div>

            {/* Form */}
            <div className="bg-white p-8 md:p-16 rounded-[4px] shadow-2xl border border-ink/5 relative overflow-hidden">
               <div className="absolute top-0 right-0 w-32 h-32 bg-sand/10 rounded-full -translate-y-16 translate-x-16" />
               
               <AnimatePresence mode="wait">
                {!isSubmitted ? (
                  <motion.form 
                    key="form"
                    initial={{ opacity: 1 }}
                    exit={{ opacity: 0, y: -20 }}
                    onSubmit={handleSubmit}
                    className="space-y-8"
                  >
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                       <FormInput 
                        label="이름" 
                        name="name" 
                        placeholder="성함을 입력해 주세요" 
                        value={formData.name} 
                        onChange={handleChange} 
                        required 
                       />
                       <FormInput 
                        label="이메일" 
                        name="email" 
                        type="email" 
                        placeholder="email@example.com" 
                        value={formData.email} 
                        onChange={handleChange} 
                        required 
                       />
                    </div>
                    
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold uppercase tracking-widest text-ink/30">문의 분야</label>
                      <select 
                        name="service"
                        value={formData.service}
                        onChange={handleChange}
                        className="w-full bg-bg/50 border-b border-ink/10 py-4 px-1 focus:outline-none focus:border-sage appearance-none text-sm font-medium transition-colors"
                      >
                        <option value="publishing">출판 컨설팅</option>
                        <option value="design">디자인 의뢰</option>
                        <option value="workshop">워크숍 문의</option>
                        <option value="other">기타</option>
                      </select>
                    </div>

                    <div className="space-y-2">
                      <label className="text-[10px] font-bold uppercase tracking-widest text-ink/30">메시지</label>
                      <textarea 
                        name="message"
                        rows={6}
                        placeholder="전하고 싶은 이야기를 자유롭게 적어주세요."
                        value={formData.message}
                        onChange={handleChange}
                        required
                        className="w-full bg-bg/50 border-b border-ink/10 py-4 px-1 focus:outline-none focus:border-sage resize-none text-sm font-light transition-colors leading-relaxed"
                      />
                    </div>

                    <button 
                      type="submit" 
                      disabled={isSubmitting}
                      className={`group w-full py-6 rounded-[4px] text-xs font-bold uppercase tracking-[0.2em] flex items-center justify-center space-x-4 transition-all duration-500 overflow-hidden relative ${
                        isSubmitting ? 'bg-ink/80 cursor-not-allowed text-bg' : 'bg-ink text-bg hover:bg-sage'
                      }`}
                    >
                      <div className={`absolute inset-0 bg-sage/20 scale-x-0 origin-left group-hover:scale-x-100 transition-transform duration-500`} />
                      <span className="relative z-10">{isSubmitting ? 'Sending...' : 'Send Message'}</span>
                      <Send size={14} className={`relative z-10 transition-transform duration-500 text-bg ${isSubmitting ? 'translate-x-10 opacity-0' : 'group-hover:translate-x-1 translate-y-[-1px]'}`} />
                    </button>
                    
                    <p className="text-[10px] text-center text-ink/30 font-medium">
                      작성 중인 내용은 자동으로 저장됩니다.
                    </p>
                  </motion.form>
                ) : (
                  <motion.div 
                    key="success"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="py-20 text-center"
                  >
                    <div className="w-20 h-20 bg-sage/10 rounded-full flex items-center justify-center mx-auto mb-8">
                       <CheckCircle className="text-sage" size={40} />
                    </div>
                    <h3 className="text-3xl font-serif mb-6 text-ink">메시지가 전달되었습니다</h3>
                    <p className="text-ink/60 font-light mb-12">
                      보내주신 소중한 이야기가 'soom'에 도착했습니다. <br />
                      검토 후에 기재하신 이메일로 곧 연락 드리겠습니다.
                    </p>
                    <button 
                      onClick={() => setIsSubmitted(false)}
                      className="px-10 py-4 border border-ink/10 rounded-[4px] text-xs font-bold uppercase tracking-widest hover:border-ink transition-all text-ink"
                    >
                      문의 새로 쓰기
                    </button>
                  </motion.div>
                )}
               </AnimatePresence>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

function ContactInfo({ icon, title, value }: { icon: React.ReactNode; title: string, value: string }) {
  return (
    <div className="flex items-start space-x-6 group">
      <div className="w-12 h-12 rounded-full border border-deep-charcoal/5 flex items-center justify-center transition-all duration-500 group-hover:bg-warm-white group-hover:shadow-lg group-hover:scale-110">
        {icon}
      </div>
      <div>
        <h4 className="text-[10px] font-bold uppercase tracking-widest text-deep-charcoal/30 mb-1">{title}</h4>
        <p className="text-sm font-medium text-deep-charcoal/80 group-hover:text-deep-charcoal transition-colors">{value}</p>
      </div>
    </div>
  );
}

function FormInput({ label, name, type = "text", placeholder, value, onChange, required = false }: any) {
  return (
    <div className="space-y-2">
      <label className="text-[10px] font-bold uppercase tracking-widest text-deep-charcoal/30">{label}</label>
      <input 
        type={type}
        name={name}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        required={required}
        className="w-full bg-warm-white/50 border-b border-deep-charcoal/10 py-4 px-1 focus:outline-none focus:border-sage-green text-sm font-medium transition-colors"
      />
    </div>
  );
}
