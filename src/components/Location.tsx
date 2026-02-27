import { motion } from 'motion/react';
import { MapPin, ArrowRight } from 'lucide-react';
import { CONTACT_INFO } from '../constants';

export default function Location() {
  return (
    <section className="py-20 bg-beige-light relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-white/30 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-accent/10 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2"></div>

      <div className="container mx-auto px-6 relative z-10">
        <motion.div 
          className="max-w-3xl mx-auto"
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
        >
          <div className="bg-white p-10 md:p-16 rounded-[2.5rem] shadow-2xl text-center border border-beige-medium">
            <div className="w-20 h-20 bg-beige-light rounded-full flex items-center justify-center mx-auto mb-8 text-accent">
              <MapPin size={32} />
            </div>
            
            <h2 className="text-4xl font-serif text-text-dark mb-6">Onde Me Encontrar</h2>
            
            <div className="space-y-2 mb-10">
              <p className="text-xl text-text-dark font-medium">Guarapuava - PR</p>
              <p className="text-text-light text-lg max-w-md mx-auto">
                {CONTACT_INFO.address}
              </p>
            </div>

            <a 
              href={CONTACT_INFO.mapsLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-text-dark text-white px-8 py-4 rounded-full hover:bg-accent hover:text-white transition-all duration-300 shadow-lg group"
            >
              <span>Ver no Google Maps</span>
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
