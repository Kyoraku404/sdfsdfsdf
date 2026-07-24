import { Instagram } from 'lucide-react';
import { useI18n } from '../lib/i18n';
import { motion } from 'motion/react';

export function Footer() {
  const { t } = useI18n();

  return (
    <motion.footer 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-10px" }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="bg-white/5 border-t border-white/10 py-10 md:h-24 md:py-0 flex items-center"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12 w-full">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 md:gap-4 items-center">
          
          <div className="flex flex-col">
            <span className="text-[8px] uppercase tracking-widest text-white/40 mb-1">{t.footer.contact}</span>
            <span className="text-[11px] font-medium tracking-tighter text-white">06.00.57.39.21 • 06.66.16.56.72</span>
          </div>
          
          <div className="flex flex-col">
            <span className="text-[8px] uppercase tracking-widest text-white/40 mb-1">{t.footer.email}</span>
            <a href="mailto:studioarabesque2@gmail.com" className="text-[11px] font-medium tracking-tighter text-white underline underline-offset-4 decoration-gold hover:text-gold transition-colors">
              studioarabesque2@gmail.com
            </a>
          </div>
          
          <div className="flex flex-col">
            <span className="text-[8px] uppercase tracking-widest text-white/40 mb-1">{t.footer.social}</span>
            <a href="https://instagram.com/studio_arabesque0" target="_blank" rel="noreferrer" className="text-[11px] font-medium tracking-tighter italic text-white hover:text-gold transition-colors">
              @studio_arabesque0
            </a>
          </div>
          
          <div className="flex md:justify-end">
            <div className="text-left md:text-right">
              <span className="text-[10px] uppercase tracking-[0.3em] font-playfair text-white">{t.footer.legal}</span>
              <p className="text-[8px] text-white/30 uppercase tracking-widest mt-1 italic font-sans">
                &copy; {new Date().getFullYear()} {t.footer.rights}
              </p>
            </div>
          </div>
          
        </div>
      </div>
    </motion.footer>
  );
}
