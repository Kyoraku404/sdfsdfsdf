import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useI18n } from '../lib/i18n';

export function Portfolio() {
  const [activeCategoryIndex, setActiveCategoryIndex] = useState(0);
  const { t } = useI18n();
  const categories = t.portfolio.categories;
  const activeCategory = categories[activeCategoryIndex];

  const projects = [
    {
      id: 1,
      title: t.portfolio.projects.p1,
      category: categories[1], // Mariage
      image: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?q=80&w=2069&auto=format&fit=crop",
      aspect: "aspect-square"
    },
    {
      id: 2,
      title: t.portfolio.projects.p2,
      category: categories[2], // Portrait
      image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=1964&auto=format&fit=crop",
      aspect: "aspect-[3/4]"
    },
    {
      id: 3,
      title: t.portfolio.projects.p3,
      category: categories[3], // Commercial
      image: "https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?q=80&w=2053&auto=format&fit=crop",
      aspect: "aspect-[4/3]"
    },
    {
      id: 4,
      title: t.portfolio.projects.p4,
      category: categories[4], // Drone
      image: "https://images.unsplash.com/photo-1506197603052-3cc9c3a201bd?q=80&w=2070&auto=format&fit=crop",
      aspect: "aspect-square"
    },
    {
      id: 5,
      title: t.portfolio.projects.p5,
      category: categories[1], // Mariage
      image: "https://images.unsplash.com/photo-1520854221256-17451cc331bf?q=80&w=2070&auto=format&fit=crop",
      aspect: "aspect-[3/4]"
    },
    {
      id: 6,
      title: t.portfolio.projects.p6,
      category: categories[2], // Portrait
      image: "https://images.unsplash.com/photo-1512413914562-b9e7c3e5362e?q=80&w=1974&auto=format&fit=crop",
      aspect: "aspect-square"
    },
    {
      id: 7,
      title: t.portfolio.projects.p7,
      category: categories[3], // Commercial
      image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2070&auto=format&fit=crop",
      aspect: "aspect-[4/3]"
    },
    {
      id: 8,
      title: t.portfolio.projects.p8,
      category: categories[4], // Drone
      image: "https://images.unsplash.com/photo-1536697246787-1f276329ef31?q=80&w=2070&auto=format&fit=crop",
      aspect: "aspect-[3/4]"
    },
    {
      id: 9,
      title: t.portfolio.projects.p9,
      category: categories[1], // Mariage
      image: "https://images.unsplash.com/photo-1519225421980-715cb0215aed?q=80&w=2070&auto=format&fit=crop",
      aspect: "aspect-square"
    }
  ];

  const filteredProjects = activeCategoryIndex === 0 
    ? projects 
    : projects.filter(p => p.category === activeCategory);

  return (
    <section id="portfolio" className="py-24 bg-black-light relative">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <div className="w-12 h-1 bg-gold mb-6"></div>
            <h2 className="font-playfair text-5xl lg:text-6xl text-white mb-4 leading-none">
              {t.portfolio.title1} <br /><span className="text-gold italic">{t.portfolio.title2}</span>
            </h2>
            <p className="text-white/60 font-light text-sm max-w-md tracking-wide">{t.portfolio.desc}</p>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
            className="flex flex-wrap gap-4"
          >
            {categories.map((cat, idx) => (
              <button
                key={cat}
                onClick={() => setActiveCategoryIndex(idx)}
                className={`text-[10px] uppercase tracking-[0.2em] px-4 py-2 rounded-none border transition-all duration-300 ${
                  activeCategoryIndex === idx 
                    ? 'border-gold text-gold bg-gold/5' 
                    : 'border-white/20 text-white/40 hover:border-white/50 hover:text-white'
                }`}
              >
                {cat}
              </button>
            ))}
          </motion.div>
        </div>

        <motion.div 
          layout
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={{
            visible: { transition: { staggerChildren: 0.1 } }
          }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <AnimatePresence>
            {filteredProjects.map((project) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, y: 50, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.5, ease: "easeOut" }}
                className={`group relative overflow-hidden cursor-pointer ${project.aspect}`}
              >
                <motion.img 
                  src={project.image} 
                  alt={project.title}
                  className="w-full h-full object-cover"
                  animate={{
                    scale: [1.05, 1.15, 1.05],
                    x: [0, -10, 0],
                    y: [0, -5, 0]
                  }}
                  transition={{
                    duration: 20 + (project.id % 5) * 5, // Randomize duration slightly
                    repeat: Infinity,
                    repeatType: "reverse",
                    ease: "linear"
                  }}
                  whileHover={{ scale: 1.2, transition: { duration: 1.5 } }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                
                <div className="absolute bottom-6 left-6 translate-y-4 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-500">
                  <span className="text-[9px] uppercase tracking-widest text-gold mb-1 block">0{project.id} — {project.category}</span>
                  <h3 className="text-sm uppercase tracking-wider font-playfair text-white">{project.title}</h3>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
        
        <div className="mt-16 flex justify-center">
           <button className="group relative overflow-hidden border border-white/20 px-8 py-4 text-xs uppercase tracking-widest text-white hover:text-black-main transition-colors duration-300">
             <span className="relative z-10">{t.portfolio.btn}</span>
             <div className="absolute inset-0 bg-gold translate-y-[100%] group-hover:translate-y-0 transition-transform duration-300 ease-out z-0"></div>
           </button>
        </div>
      </div>
    </section>
  );
}
