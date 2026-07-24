import { Camera, Video, Plane, Sparkles } from 'lucide-react';
import { motion, useScroll, useTransform, useMotionValue, useSpring } from 'motion/react';
import { useI18n } from '../lib/i18n';
import { useRef } from 'react';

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
  hidden: { opacity: 0, y: 30 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { duration: 0.8, ease: "easeOut" }
  }
};

function ServiceCard({ service, index }: { service: any, index: number }) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const springConfig = { damping: 20, stiffness: 200, mass: 0.5 };
  const mouseXSpring = useSpring(x, springConfig);
  const mouseYSpring = useSpring(y, springConfig);

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["10deg", "-10deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-10deg", "10deg"]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement, MouseEvent>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;
    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  const Icon = service.icon;

  return (
    <motion.div 
      variants={itemVariants}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateY,
        rotateX,
        transformStyle: "preserve-3d",
      }}
      className="group border border-white/10 bg-[#1a1a1a] hover:bg-[#111111] hover:border-gold transition-colors duration-500 relative"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-gold/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-0"></div>
      
      <div style={{ transform: "translateZ(30px)", transformStyle: "preserve-3d" }} className="p-8 relative z-10 h-full flex flex-col">
        <div className="absolute top-6 right-6 text-[9px] uppercase tracking-widest text-gold opacity-50 block group-hover:scale-110 group-hover:opacity-100 transition-all duration-500">0{index + 1}</div>
        <div className="w-12 h-12 bg-white/5 flex items-center justify-center rounded-none mb-8 group-hover:scale-110 transition-transform duration-500">
          <Icon className="text-gold" size={24} strokeWidth={1.5} />
        </div>
        <h3 className="font-playfair text-sm uppercase tracking-wider text-white mb-4 group-hover:text-gold transition-colors">{service.title}</h3>
        <p className="text-white/60 text-[13px] font-light leading-relaxed tracking-wide flex-grow">
          {service.description}
        </p>
        <div className="absolute bottom-0 left-0 w-full h-[2px] bg-gold scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left"></div>
      </div>
    </motion.div>
  );
}

export function Services() {
  const { t } = useI18n();
  const containerRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const bgX = useTransform(scrollYProgress, [0, 1], ["0%", "-30%"]);
  const bgOpacity = useTransform(scrollYProgress, [0, 0.5, 1], [0, 0.05, 0]);

  const services = [
    {
      icon: Camera,
      title: t.services.s1.title,
      description: t.services.s1.desc
    },
    {
      icon: Video,
      title: t.services.s2.title,
      description: t.services.s2.desc
    },
    {
      icon: Sparkles,
      title: t.services.s3.title,
      description: t.services.s3.desc
    },
    {
      icon: Plane,
      title: t.services.s4.title,
      description: t.services.s4.desc
    }
  ];

  return (
    <section ref={containerRef} id="services" className="py-24 lg:py-32 bg-[#111111] relative border-t border-white/5 overflow-hidden" style={{ perspective: 1000 }}>
      <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1 }}
          className="text-center mb-20 flex flex-col items-center"
        >
          <div className="w-12 h-1 bg-gold mb-8"></div>
          <h2 className="font-playfair text-5xl lg:text-7xl text-white mb-6 leading-none">
            {t.services.title1} <span className="text-gold italic">{t.services.title2}</span>
          </h2>
          <p className="text-white/60 font-light text-sm max-w-xl mx-auto tracking-wide">
            {t.services.desc}
          </p>
        </motion.div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
        >
          {services.map((service, index) => (
            <ServiceCard key={index} service={service} index={index} />
          ))}
        </motion.div>
      </div>
      
      {/* Decorative large text background */}
      <motion.div 
        style={{ x: bgX, opacity: bgOpacity }}
        className="absolute top-1/2 left-0 -translate-y-1/2 w-full overflow-hidden flex pointer-events-none"
      >
        <span className="font-playfair text-[25vw] whitespace-nowrap text-white">SERVICES & EXPERTISE</span>
      </motion.div>
    </section>
  );
}
