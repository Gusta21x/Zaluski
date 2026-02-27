import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useScroll, useMotionValueEvent } from 'motion/react';
import { Menu, X } from 'lucide-react';
import { CONTACT_INFO } from '../constants';

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isHidden, setIsHidden] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { scrollY } = useScroll();
  const lastScrollY = useRef(0);

  useMotionValueEvent(scrollY, "change", (latest) => {
    const previous = lastScrollY.current;
    if (latest > previous && latest > 150) {
      setIsHidden(true);
    } else {
      setIsHidden(false);
    }
    lastScrollY.current = latest;
    setIsScrolled(latest > 50);
  });

  return (
    <>
      <motion.header 
        variants={{
          visible: { y: 0 },
          hidden: { y: "-100%" },
        }}
        animate={isHidden ? "hidden" : "visible"}
        transition={{ duration: 0.35, ease: "easeInOut" }}
        className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-300 ${
          isScrolled ? 'bg-white/90 backdrop-blur-md shadow-sm py-4' : 'bg-transparent py-6'
        }`}
      >
        <div className="container mx-auto px-6 flex items-center justify-between">
          <a href="#" className={`font-serif text-xl md:text-2xl font-medium tracking-wide ${isScrolled ? 'text-text-dark' : 'text-text-dark'}`}>
            Dra. Mariana Zaluski
          </a>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            {['Sobre', 'Serviços', 'Espaço', 'Depoimentos', 'FAQ'].map((item) => (
              <a 
                key={item}
                href={`#${item.toLowerCase().replace('ç', 'c').replace('õ', 'o')}`}
                className="text-sm uppercase tracking-widest text-text-dark hover:text-accent transition-colors"
              >
                {item}
              </a>
            ))}
            <a 
              href={`https://wa.me/${CONTACT_INFO.whatsapp}`}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-accent hover:bg-accent-hover text-white px-6 py-2 rounded-full text-sm transition-all shadow-md hover:shadow-lg"
            >
              Agendar
            </a>
          </nav>

          {/* Mobile Toggle */}
          <button 
            className="md:hidden text-text-dark"
            onClick={() => setIsMenuOpen(true)}
          >
            <Menu size={28} />
          </button>
        </div>
      </motion.header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ type: "tween", duration: 0.3 }}
            className="fixed inset-0 z-[60] bg-white flex flex-col items-center justify-center"
          >
            <button 
              onClick={() => setIsMenuOpen(false)}
              className="absolute top-6 right-6 text-text-dark p-2"
            >
              <X size={32} />
            </button>

            <nav className="flex flex-col items-center gap-8 text-center">
              {['Sobre', 'Serviços', 'Espaço', 'Depoimentos', 'FAQ'].map((item) => (
                <a 
                  key={item}
                  href={`#${item.toLowerCase().replace('ç', 'c').replace('õ', 'o')}`}
                  onClick={() => setIsMenuOpen(false)}
                  className="font-serif text-3xl text-text-dark hover:text-accent transition-colors"
                >
                  {item}
                </a>
              ))}
              <a 
                href={`https://wa.me/${CONTACT_INFO.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 bg-accent text-white px-8 py-3 rounded-full text-lg shadow-lg"
              >
                Agendar Avaliação
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
