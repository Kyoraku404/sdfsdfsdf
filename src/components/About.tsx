import { motion, useScroll, useTransform } from 'motion/react';
import { useRef } from 'react';
import { useI18n } from '../lib/i18n';

export function About() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });
  const { t } = useI18n();

  const y = useTransform(scrollYProgress, [0, 1], [100, -100]);
  const yImage = useTransform(scrollYProgress, [0, 1], [50, -150]);
  const opacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0, 1, 1, 0]);

  const staggerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
  };

  return (
    <section id="about" ref={containerRef} className="py-32 lg:py-48 bg-[#111111] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 flex flex-col lg:flex-row items-center gap-16 lg:gap-24">
        
        {/* Left: Typography & Text */}
        <div className="w-full lg:w-1/2 z-10">
          <motion.div 
            style={{ opacity }}
            variants={staggerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
          >
            <motion.div variants={itemVariants} className="w-12 h-1 bg-gold mb-8"></motion.div>
            <motion.h2 variants={itemVariants} className="font-playfair text-5xl lg:text-7xl text-white mb-8 leading-none">
              {t.about.title1} <br />
              <span className="text-gold italic">{t.about.title2}</span>
            </motion.h2>
            
            <motion.p variants={itemVariants} className="text-white/60 font-light text-sm leading-relaxed mb-6 tracking-wide">
              {t.about.desc1}
            </motion.p>
            <motion.p variants={itemVariants} className="text-white/60 font-light text-sm leading-relaxed mb-10 tracking-wide">
              {t.about.desc2}
            </motion.p>
            
            <motion.div variants={itemVariants} className="grid grid-cols-2 gap-8">
              <div>
                <span className="block font-playfair text-3xl text-white mb-2">10+</span>
                <span className="text-xs uppercase tracking-widest text-gold">{t.about.stat1}</span>
              </div>
              <div>
                <span className="block font-playfair text-3xl text-white mb-2">4K</span>
                <span className="text-xs uppercase tracking-widest text-gold">{t.about.stat2}</span>
              </div>
            </motion.div>
          </motion.div>
        </div>

        {/* Right: Abstract Imagery */}
        <div className="w-full lg:w-1/2 relative">
          <motion.div 
            style={{ y: yImage, opacity }}
            className="relative aspect-[3/4] w-full max-w-[500px] mx-auto"
          >
            <div className="w-full h-full rounded-sm overflow-hidden">
              <motion.img 
                src="https://images.unsplash.com/photo-1604904612715-47bf9d9bc670?q=80&w=1974&auto=format&fit=crop" 
                alt="Behind the scenes camera" 
                className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
                animate={{
                  scale: [1.05, 1.15, 1.05],
                  x: [0, 10, 0],
                  y: [0, 5, 0]
                }}
                transition={{
                  duration: 25,
                  repeat: Infinity,
                  repeatType: "reverse",
                  ease: "linear"
                }}
              />
            </div>
            {/* Decorative elements */}
            <motion.div 
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              className="absolute -top-6 -right-6 w-32 h-32 border border-gold/30 border-dashed rounded-full"
            />
            <motion.div 
              animate={{ rotate: -360 }}
              transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
              className="absolute -bottom-10 -left-10 w-48 h-48 border border-white/10 border-dashed rounded-full"
            />
            
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1, delay: 0.5 }}
              className="absolute bottom-8 -left-12 bg-black-light p-6 border border-white/5 shadow-2xl glass z-20"
            >
              <p className="font-playfair italic text-white text-lg">{t.about.quote}</p>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
