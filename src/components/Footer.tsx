import React from 'react';
import { Link } from 'react-router-dom';
import { Instagram, Mail, MapPin, Phone } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="w-full bg-sand/20 border-t border-ink/5 pt-20 pb-32 md:pb-12 px-6 md:px-12 lg:px-24">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-2">
            <h2 className="text-3xl font-serif mb-6">soom</h2>
            <p className="text-ink/70 max-w-sm leading-relaxed mb-8">
              당신의 숨을 고르고 이야기가 책이 되는 순간까지 함께합니다. 
              미니멀리즘 디자인과 마음의 여백을 위한 공간.
            </p>
            <div className="flex space-x-6">
              <SocialLink icon={<Instagram size={20} />} href="#" />
              <SocialLink icon={<Mail size={20} />} href="mailto:contact@soom.com" />
            </div>
          </div>
          
          <div>
            <h3 className="text-xs font-bold uppercase tracking-widest text-ink/40 mb-6">Menu</h3>
            <ul className="space-y-4">
              <FooterLink to="/" label="Home" />
              <FooterLink to="/about" label="About" />
              <FooterLink to="/services" label="Services" />
              <FooterLink to="/portfolio" label="Portfolio" />
            </ul>
          </div>
          
          <div>
            <h3 className="text-xs font-bold uppercase tracking-widest text-ink/40 mb-6">Contact</h3>
            <ul className="space-y-4 text-sm text-ink/70">
              <li className="flex items-start space-x-3">
                <MapPin size={18} className="text-sage mt-0.5" />
                <span>Seoul, Republic of Korea</span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone size={18} className="text-sage" />
                <span>+82 02-1234-5678</span>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="pt-8 border-t border-ink/5 flex flex-col md:flex-row justify-between items-center text-[10px] uppercase tracking-[0.2em] text-ink/40">
          <p>© 2026 soom. All rights reserved.</p>
          <div className="flex space-x-8 mt-4 md:mt-0">
            <a href="#" className="hover:text-ink transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-ink transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

function FooterLink({ to, label }: { to: string; label: string }) {
  return (
    <li>
      <Link to={to} className="text-sm text-ink/70 hover:text-sage transition-colors">
        {label}
      </Link>
    </li>
  );
}

function SocialLink({ icon, href }: { icon: React.ReactNode; href: string }) {
  return (
    <a 
      href={href} 
      className="w-10 h-10 rounded-[4px] bg-white flex items-center justify-center text-ink/60 hover:bg-sage hover:text-bg transition-all duration-300 shadow-sm"
    >
      {icon}
    </a>
  );
}
