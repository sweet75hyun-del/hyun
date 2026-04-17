import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Home as HomeIcon, 
  Info, 
  Layers, 
  Heart, 
  Briefcase, 
  Mail, 
  BookOpen,
  Menu,
  X
} from 'lucide-react';
import React, { useState, useEffect } from 'react';

// Components
import Navbar from './components/Navbar';
import Footer from './components/Footer';

// Pages
import Home from './pages/Home';
import About from './pages/About';
import Services from './pages/Services';
import Healing from './pages/Healing';
import Portfolio from './pages/Portfolio';
import Journal from './pages/Journal';
import Contact from './pages/Contact';

export default function App() {
  return (
    <Router>
      <div className="min-h-screen flex flex-col items-center selection:bg-sand selection:text-ink">
        <Navbar />
        <main className="w-full flex-grow max-w-7xl">
          <PageContent />
        </main>
        <Footer />
        
        {/* Mobile Navigation (Bottom) */}
        <div className="md:hidden fixed bottom-6 left-6 right-6 z-50">
          <nav className="bg-white/80 backdrop-blur-lg border border-white/20 rounded-[4px] px-6 py-4 flex justify-between items-center shadow-lg">
        <MobileNavLink to="/" icon={<HomeIcon size={20} />} label="홈" />
        <MobileNavLink to="/services" icon={<Layers size={20} />} label="서비스" />
        <MobileNavLink to="/healing" icon={<Heart size={20} />} label="치유" />
        <MobileNavLink to="/portfolio" icon={<Briefcase size={20} />} label="작업물" />
        <MobileNavLink to="/contact" icon={<Mail size={20} />} label="문의" />
      </nav>
        </div>
      </div>
    </Router>
  );
}

function PageContent() {
  const location = useLocation();
  
  return (
    <AnimatePresence mode="wait">
      <div key={location.pathname}>
        <Routes location={location}>
          <Route path="/" element={<PageWrapper><Home /></PageWrapper>} />
          <Route path="/about" element={<PageWrapper><About /></PageWrapper>} />
          <Route path="/services" element={<PageWrapper><Services /></PageWrapper>} />
          <Route path="/healing" element={<PageWrapper><Healing /></PageWrapper>} />
          <Route path="/portfolio" element={<PageWrapper><Portfolio /></PageWrapper>} />
          <Route path="/journal" element={<PageWrapper><Journal /></PageWrapper>} />
          <Route path="/contact" element={<PageWrapper><Contact /></PageWrapper>} />
        </Routes>
      </div>
    </AnimatePresence>
  );
}

function PageWrapper({ children }: { children: React.ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

function MobileNavLink({ to, icon, label }: { to: string; icon: React.ReactNode; label: string }) {
  const location = useLocation();
  const isActive = location.pathname === to;
  
  return (
    <Link 
      to={to} 
      className={`flex flex-col items-center space-y-1 transition-colors ${isActive ? 'text-sage' : 'text-ink/40'}`}
    >
      {icon}
      <span className="text-[10px] font-medium">{label}</span>
      {isActive && (
        <motion.div 
          layoutId="activeTab"
          className="w-1 h-1 bg-sage rounded-full"
        />
      )}
    </Link>
  );
}
