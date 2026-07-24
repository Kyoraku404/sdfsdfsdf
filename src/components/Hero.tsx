import { motion, useScroll, useTransform, useSpring } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { useI18n } from '../lib/i18n';
import { useEffect, useState } from 'react';

export function Hero() {
  const { t } = useI18n();
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({
        x: (e.clientX / window.innerWidth) - 0.5,
        y: (e.clientY / window.innerHeight) - 0.5
      });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const springConfig = { damping: 50, stiffness: 100, mass: 1 };
  const mouseX = useSpring(mousePosition.x * 20, springConfig);
  const mouseY = useSpring(mousePosition.y * 20, springConfig);

  const title1Chars = t.hero.title1.split('');
  const title2Chars = t.hero.title2.split('');

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.05,
        delayChildren: 0.2
      }
    }
  };

  const charVariants = {
    hidden: { opacity: 0, y: 50, rotateX: -90 },
    visible: { 
      opacity: 1, 
      y: 0, 
      rotateX: 0,
      transition: { duration: 0.8, ease: [0.33, 1, 0.68, 1] } 
    }
  };
  
  return (
    <section id="home" className="relative h-screen w-full flex items-center justify-center overflow-hidden perspective-1000">
      {/* Background Image & Overlay */}
      <div className="absolute inset-0 z-0">
        <motion.div 
          style={{ x: mouseX, y: mouseY, scale: 1.05 }}
          animate={{ 
            scale: [1.05, 1.15, 1.05]
          }}
          transition={{ 
            duration: 40, 
            repeat: Infinity,
            repeatType: "reverse",
            ease: "linear"
          }}
          className="w-[110%] h-[110%] -left-[5%] -top-[5%] relative"
        >
          <img
            src="https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=2070&auto=format&fit=crop"
            alt="Cinematic Wedding Photography"
            className="w-full h-full object-cover"
          />
        </motion.div>
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-[#111111]"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12 w-full flex flex-col items-center text-center mt-20 pointer-events-none">
        <motion.div
          initial={{ opacity: 0, scaleX: 0 }}
          animate={{ opacity: 1, scaleX: 1 }}
          transition={{ duration: 1.5, delay: 0.5, ease: "circOut" }}
          className="origin-center pointer-events-auto"
        >
          <div className="w-24 h-[1px] bg-gold mb-8 mx-auto"></div>
        </motion.div>
        
        <motion.h1
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="font-playfair text-6xl md:text-8xl text-white mb-6 leading-none flex flex-col items-center pointer-events-auto"
          style={{ perspective: 1000 }}
        >
          <span className="flex overflow-hidden">
            {title1Chars.map((char, index) => (
              <motion.span key={`t1-${index}`} variants={charVariants} className="inline-block font-normal">
                {char === ' ' ? '\u00A0' : char}
              </motion.span>
            ))}
          </span>
          <span className="flex overflow-hidden italic text-gold mt-2">
            {title2Chars.map((char, index) => (
              <motion.span key={`t2-${index}`} variants={charVariants} className="inline-block">
                {char === ' ' ? '\u00A0' : char}
              </motion.span>
            ))}
          </span>
        </motion.h1>
        
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 1.2, ease: "easeOut" }}
          className="max-w-md text-white/60 font-light text-sm leading-relaxed mb-10 tracking-wide pointer-events-auto"
        >
          {t.hero.desc}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.5 }}
          className="flex space-x-4 items-center pointer-events-auto"
        >
          <motion.a
            href="https://wa.me/212600573921?text=Bonjour%20Studio%20Arabesque,%20je%20souhaite%20r%C3%A9server%20une%20s%C3%A9ance."
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            animate={{
              boxShadow: ["0px 0px 0px 0px rgba(199,154,43,0.1)", "0px 0px 20px 5px rgba(199,154,43,0.5)", "0px 0px 0px 0px rgba(199,154,43,0.1)"]
            }}
            transition={{
              duration: 2.5,
              repeat: Infinity,
              repeatType: "reverse"
            }}
            className="px-8 py-4 bg-gold text-[#111111] text-[11px] font-bold uppercase tracking-widest hover:bg-white overflow-hidden relative group"
          >
            <span className="relative z-10">{t.hero.reserve}</span>
            <div className="absolute inset-0 h-full w-0 bg-white group-hover:w-full transition-all duration-500 ease-out z-0"></div>
          </motion.a>
          <a
            href="#portfolio"
            className="px-8 py-4 border border-white/20 text-white text-[11px] font-bold uppercase tracking-widest hover:bg-white hover:text-[#111111] transition-all hidden sm:inline-flex"
          >
            {t.hero.showreel}
          </a>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.5, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center"
      >
        <span className="text-xs tracking-widest uppercase text-gray-400 mb-4 [writing-mode:vertical-lr]">{t.hero.scroll}</span>
        <div className="w-[1px] h-12 bg-white/20 relative overflow-hidden">
          <motion.div 
            animate={{ y: [0, 48] }}
            transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }}
            className="absolute top-0 left-0 w-full h-1/2 bg-gold"
          />
        </div>
      </motion.div>
    </section>
  );
}
