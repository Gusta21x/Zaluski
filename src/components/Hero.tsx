import { motion } from 'motion/react';
import { CONTACT_INFO } from '../constants';

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center bg-beige-light overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://i.imgur.com/GQtARzS.png" 
          alt="Dra. Mariana Zaluski" 
          className="w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-black/20 md:bg-black/10"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-beige-light/90 via-beige-light/70 to-transparent md:via-beige-light/40"></div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="font-serif text-5xl md:text-7xl text-text-dark leading-[1.1] mb-6">
              Dra. Mariana Zaluski: <br />
              <span className="italic font-light">Ciência e Estética</span> para Sua Beleza Natural
            </h1>
            <p className="text-lg md:text-xl text-text-light/90 font-medium max-w-xl mb-10 leading-relaxed drop-shadow-sm">
              Procedimentos biomédicos com técnica, ciência e resultados naturais. Sua pausa que você precisa.
            </p>
            
            <a 
              href={`https://wa.me/${CONTACT_INFO.whatsapp}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block bg-accent hover:bg-accent-hover text-white px-8 py-4 rounded-full transition-all duration-300 text-lg tracking-wide shadow-lg hover:shadow-xl transform hover:-translate-y-1 animate-pulse-glow"
            >
              Agendar Avaliação
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
