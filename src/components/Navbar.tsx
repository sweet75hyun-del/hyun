import { Link, useLocation } from 'react-router-dom';
import { motion } from 'motion/react';
import { useState, useEffect } from 'react';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'About', path: '/about' },
    { name: 'Services', path: '/services' },
    { name: 'Healing', path: '/healing' },
    { name: 'Portfolio', path: '/portfolio' },
    { name: 'Journal', path: '/journal' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <nav 
      className={`fixed top-0 w-full z-50 transition-all duration-500 px-6 md:px-12 py-6 md:py-8 ${
        isScrolled ? 'bg-bg/90 backdrop-blur-md py-4' : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <Link 
          to="/" 
          className="text-2xl md:text-3xl font-serif tracking-tighter text-ink hover:opacity-70 transition-opacity"
        >
          soom
        </Link>
        
        <div className="hidden md:flex items-center space-x-10">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={`text-sm font-medium tracking-wide transition-all relative group ${
                location.pathname === link.path ? 'text-sage' : 'text-ink/60 hover:text-ink'
              }`}
            >
              {link.name}
              <motion.span 
                className={`absolute -bottom-1 left-0 w-full h-[1px] bg-sage origin-left transition-transform duration-300 ${
                  location.pathname === link.path ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                }`}
              />
            </Link>
          ))}
        </div>
        
        {/* Reservation CTA for Desktop */}
        <Link 
          to="/contact" 
          className="hidden md:block px-6 py-2 border border-ink/10 rounded-[4px] text-xs font-semibold tracking-widest uppercase hover:bg-ink hover:text-bg transition-all duration-500"
        >
          Book Consultation
        </Link>
      </div>
    </nav>
  );
}
