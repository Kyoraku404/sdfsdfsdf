import { Phone, Mail, MapPin } from 'lucide-react';
import { motion } from 'motion/react';
import { useI18n } from '../lib/i18n';

export function Contact() {
  const { t } = useI18n();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.3
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } }
  };

  return (
    <section id="contact" className="py-24 bg-black-light overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <div className="w-12 h-1 bg-gold mb-8"></div>
            <h2 className="font-playfair text-5xl lg:text-7xl text-white mb-6 leading-none">
              {t.contact.title1} <br />
              <span className="text-gold italic">{t.contact.title2}</span>
            </h2>
            <p className="text-white/60 font-light text-sm mb-12 max-w-md leading-relaxed tracking-wide">
              {t.contact.desc}
            </p>
            
            <div className="space-y-8">
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="flex items-start space-x-6 group"
              >
                <div className="w-12 h-12 bg-white/5 rounded-full flex items-center justify-center shrink-0 border border-white/10 group-hover:bg-gold/10 group-hover:border-gold/30 transition-all duration-300">
                  <Phone className="text-gold" size={20} strokeWidth={1.5} />
                </div>
                <div>
                  <h4 className="font-playfair text-xl text-white mb-2">{t.contact.phone}</h4>
                  <p className="text-gray-400 font-light">+212 600 57 39 21</p>
                  <p className="text-gray-400 font-light">+212 666 16 56 72</p>
                </div>
              </motion.div>
              
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.3 }}
                className="flex items-start space-x-6 group"
              >
                <div className="w-12 h-12 bg-white/5 rounded-full flex items-center justify-center shrink-0 border border-white/10 group-hover:bg-gold/10 group-hover:border-gold/30 transition-all duration-300">
                  <Mail className="text-gold" size={20} strokeWidth={1.5} />
                </div>
                <div>
                  <h4 className="font-playfair text-xl text-white mb-2">{t.contact.email}</h4>
                  <p className="text-gray-400 font-light hover:text-gold transition-colors">
                    <a href="mailto:labophototariql@gmail.com">labophototariql@gmail.com</a>
                  </p>
                  <p className="text-gray-400 font-light hover:text-gold transition-colors">
                    <a href="mailto:studioarabesque2@gmail.com">studioarabesque2@gmail.com</a>
                  </p>
                </div>
              </motion.div>
              
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.4 }}
                className="flex items-start space-x-6 group"
              >
                <div className="w-12 h-12 bg-white/5 rounded-full flex items-center justify-center shrink-0 border border-white/10 group-hover:bg-gold/10 group-hover:border-gold/30 transition-all duration-300">
                  <MapPin className="text-gold" size={20} strokeWidth={1.5} />
                </div>
                <div>
                  <h4 className="font-playfair text-xl text-white mb-2">{t.contact.studio}</h4>
                  <p className="text-gray-400 font-light">{t.contact.studioDesc}</p>
                </div>
              </motion.div>
            </div>
          </motion.div>
          
          {/* Contact Form */}
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
            className="bg-[#1a1a1a] p-8 lg:p-12 border border-white/10 relative group hover:border-white/20 transition-colors duration-500"
          >
            <div className="absolute inset-0 bg-gradient-to-b from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>
            
            <h3 className="font-playfair text-sm uppercase tracking-wider text-white mb-8 relative z-10">{t.contact.formTitle}</h3>
            <motion.form 
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="space-y-6 relative z-10"
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <motion.div variants={itemVariants} className="space-y-2">
                  <label htmlFor="name" className="text-[10px] uppercase tracking-[0.2em] text-white/40">{t.contact.formName}</label>
                  <input 
                    type="text" 
                    id="name" 
                    className="w-full bg-transparent border-b border-white/20 pb-2 text-sm text-white focus:outline-none focus:border-gold transition-colors"
                  />
                </motion.div>
                <motion.div variants={itemVariants} className="space-y-2">
                  <label htmlFor="phone" className="text-[10px] uppercase tracking-[0.2em] text-white/40">{t.contact.formPhone}</label>
                  <input 
                    type="tel" 
                    id="phone" 
                    className="w-full bg-transparent border-b border-white/20 pb-2 text-sm text-white focus:outline-none focus:border-gold transition-colors"
                  />
                </motion.div>
              </div>
              
              <motion.div variants={itemVariants} className="space-y-2">
                <label htmlFor="email" className="text-[10px] uppercase tracking-[0.2em] text-white/40">{t.contact.formEmail}</label>
                <input 
                  type="email" 
                  id="email" 
                  className="w-full bg-transparent border-b border-white/20 pb-2 text-sm text-white focus:outline-none focus:border-gold transition-colors"
                />
              </motion.div>
              
              <motion.div variants={itemVariants} className="space-y-2">
                <label htmlFor="service" className="text-[10px] uppercase tracking-[0.2em] text-white/40">{t.contact.formService}</label>
                <select 
                  id="service" 
                  defaultValue=""
                  className="w-full bg-transparent border-b border-white/20 pb-2 text-sm text-white focus:outline-none focus:border-gold transition-colors appearance-none rounded-none"
                >
                  <option value="" disabled className="bg-[#1a1a1a]">{t.contact.formSelect}</option>
                  <option value="wedding" className="bg-[#1a1a1a]">{t.contact.wedding}</option>
                  <option value="portrait" className="bg-[#1a1a1a]">{t.contact.portrait}</option>
                  <option value="commercial" className="bg-[#1a1a1a]">{t.contact.commercial}</option>
                  <option value="drone" className="bg-[#1a1a1a]">{t.contact.drone}</option>
                </select>
              </motion.div>
              
              <motion.div variants={itemVariants} className="space-y-2">
                <label htmlFor="message" className="text-[10px] uppercase tracking-[0.2em] text-white/40">{t.contact.formMsg}</label>
                <textarea 
                  id="message" 
                  rows={4}
                  className="w-full bg-transparent border-b border-white/20 pb-2 text-sm text-white focus:outline-none focus:border-gold transition-colors resize-none"
                  placeholder={t.contact.formMsgPlace}
                ></textarea>
              </motion.div>
              
              <motion.div variants={itemVariants}>
                <motion.a 
                  href="https://wa.me/212600573921?text=Bonjour%20Studio%20Arabesque,%20je%20souhaite%20r%C3%A9server%20une%20s%C3%A9ance."
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-full flex items-center justify-center px-8 py-4 bg-gold text-[#111111] text-[11px] font-bold uppercase tracking-widest hover:bg-white transition-all mt-8 relative overflow-hidden group/btn"
                >
                  <span className="relative z-10">{t.contact.formBtn}</span>
                  <div className="absolute inset-0 h-full w-0 bg-white group-hover/btn:w-full transition-all duration-500 ease-out z-0"></div>
                </motion.a>
              </motion.div>
            </motion.form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
