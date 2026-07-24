import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, Instagram } from 'lucide-react';
import { cn } from '../lib/utils';
import { useI18n } from '../lib/i18n';
import { Language } from '../lib/translations';

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { t, lang, setLang } = useI18n();

  const navLinks = [
    { name: t.nav.home, href: '#home' },
    { name: t.nav.portfolio, href: '#portfolio' },
    { name: t.nav.services, href: '#services' },
    { name: t.nav.about, href: '#about' },
    { name: t.nav.contact, href: '#contact' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <motion.header
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className={cn(
        'fixed top-0 w-full z-50 transition-all duration-500',
        isScrolled ? 'glass py-4 border-b border-white/5' : 'bg-transparent py-6'
      )}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12 flex justify-between items-center">
        {/* Logo */}
        <a href="#home" className="flex flex-col z-50 group">
          <span className="text-gold font-playfair text-2xl tracking-widest uppercase transition-colors duration-300">
            Studio Arabesque
          </span>
          <span className="text-[9px] uppercase tracking-[0.4em] text-white/50 -mt-1 font-sans">
            {t.hero.subtitle}
          </span>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center space-x-12">
          <ul className="flex space-x-8">
            {navLinks.map((link) => (
              <li key={link.name}>
                <a
                  href={link.href}
                  className="text-[10px] uppercase tracking-[0.2em] font-medium text-gray-300 hover:text-gold transition-colors relative group"
                >
                  {link.name}
                  <span className="absolute -bottom-2 left-0 w-0 h-[1px] bg-gold transition-all duration-300 group-hover:w-full"></span>
                </a>
              </li>
            ))}
          </ul>
          
          <div className="flex items-center space-x-6 border-l border-white/10 pl-6">
            <div className="flex space-x-3 text-[10px] uppercase tracking-tighter text-white/40">
              <button 
                onClick={() => setLang('fr')}
                className={cn("cursor-pointer transition-colors", lang === 'fr' ? 'text-gold' : 'hover:text-white')}
              >
                FR
              </button>
              <button 
                onClick={() => setLang('ar')}
                className={cn("cursor-pointer transition-colors", lang === 'ar' ? 'text-gold' : 'hover:text-white')}
              >
                AR
              </button>
              <button 
                onClick={() => setLang('en')}
                className={cn("cursor-pointer transition-colors", lang === 'en' ? 'text-gold' : 'hover:text-white')}
              >
                EN
              </button>
            </div>
            <div className="hidden md:block w-10 h-[1px] bg-gold ml-4"></div>
            <a 
              href="https://instagram.com/studio_arabesque0" 
              target="_blank" 
              rel="noreferrer"
              className="text-white hover:text-gold transition-colors"
            >
              <Instagram size={20} strokeWidth={1.5} />
            </a>
          </div>
        </nav>

        {/* Mobile Toggle */}
        <button
          className="md:hidden z-50 text-white hover:text-gold transition-colors"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={28} strokeWidth={1} /> : <Menu size={28} strokeWidth={1} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, clipPath: 'circle(0% at top right)' }}
            animate={{ opacity: 1, clipPath: 'circle(150% at top right)' }}
            exit={{ opacity: 0, clipPath: 'circle(0% at top right)' }}
            transition={{ duration: 0.8, ease: [0.33, 1, 0.68, 1] }}
            className="fixed inset-0 bg-[#0a0a0a] z-40 flex flex-col items-center justify-center space-y-8"
          >
            <ul className="flex flex-col items-center space-y-6">
              {navLinks.map((link, i) => (
                <motion.li 
                  key={link.name}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 20 }}
                  transition={{ duration: 0.5, delay: 0.1 + i * 0.1 }}
                >
                  <a
                    href={link.href}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="font-playfair text-4xl text-white hover:text-gold transition-colors relative group"
                  >
                    {link.name}
                    <span className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-0 h-[1px] bg-gold transition-all duration-300 group-hover:w-full"></span>
                  </a>
                </motion.li>
              ))}
            </ul>
            
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.5 }}
              className="flex flex-col items-center space-y-6 pt-8 border-t border-white/10 w-64"
            >
              <div className="flex space-x-4 text-sm font-light text-gray-400">
                <button 
                  onClick={() => { setLang('fr'); setIsMobileMenuOpen(false); }}
                  className={cn(lang === 'fr' ? 'text-white' : '')}
                >
                  FR
                </button>
                <button 
                  onClick={() => { setLang('ar'); setIsMobileMenuOpen(false); }}
                  className={cn(lang === 'ar' ? 'text-white' : '')}
                >
                  AR
                </button>
                <button 
                  onClick={() => { setLang('en'); setIsMobileMenuOpen(false); }}
                  className={cn(lang === 'en' ? 'text-white' : '')}
                >
                  EN
                </button>
              </div>
              <a 
                href="https://instagram.com/studio_arabesque0" 
                target="_blank" 
                rel="noreferrer"
                className="flex items-center space-x-2 text-gold"
              >
                <Instagram size={20} strokeWidth={1.5} />
                <span className="text-sm tracking-widest">@studio_arabesque0</span>
              </a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
