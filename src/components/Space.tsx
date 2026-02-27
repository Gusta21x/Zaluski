import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { SPACE_IMAGES, CONTACT_INFO } from '../constants';

export default function Space() {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % SPACE_IMAGES.length);
    }, 3000);
    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % SPACE_IMAGES.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + SPACE_IMAGES.length) % SPACE_IMAGES.length);
  };

  return (
    <section className="py-20 md:py-32 bg-beige-light" id="espaco">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          
          {/* Text Content */}
          <motion.div 
            className="w-full lg:w-1/3"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-serif text-text-dark mb-6">
              Conheça Nosso Espaço
            </h2>
            <p className="text-text-light leading-relaxed mb-8">
              Consultório moderno, equipado e acolhedor onde cada detalhe foi pensado para proporcionar uma experiência tranquila e segura. Aqui você encontra profissionalismo, tecnologia e cuidado em cada atendimento.
            </p>
            <a 
              href={`https://wa.me/${CONTACT_INFO.whatsapp}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block border border-text-dark text-text-dark px-8 py-3 rounded-full hover:bg-text-dark hover:text-white transition-colors duration-300 animate-pulse-glow"
            >
              Quero Conhecer Pessoalmente
            </a>
          </motion.div>

          {/* Carousel */}
          <motion.div 
            className="w-full lg:w-2/3"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <div className="relative rounded-2xl overflow-hidden shadow-2xl aspect-video bg-beige-light/20">
              <AnimatePresence mode="wait">
                <motion.img
                  key={currentIndex}
                  src={SPACE_IMAGES[currentIndex]}
                  alt={`Espaço Dra. Mariana Zaluski ${currentIndex + 1}`}
                  className="w-full h-full object-cover"
                  initial={{ opacity: 0, scale: 1.05 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.7 }}
                />
              </AnimatePresence>
              
              {/* Indicators */}
              <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 flex gap-2 z-10">
                {SPACE_IMAGES.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => setCurrentIndex(idx)}
                    className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                      idx === currentIndex ? 'bg-white w-8' : 'bg-white/50'
                    }`}
                  />
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
