import { motion } from 'motion/react';
import { Check } from 'lucide-react';

export default function About() {
  return (
    <section className="py-20 md:py-32 bg-white" id="sobre">
      <div className="container mx-auto px-6">
        <motion.h2 
          className="text-4xl md:text-5xl font-serif text-text-dark mb-12 text-center md:text-left"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          Dra. Mariana Zaluski
        </motion.h2>

        <div className="flex flex-col md:flex-row items-start gap-12 md:gap-20">
          
          {/* Image Column */}
          <motion.div 
            className="w-full md:w-1/2"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="relative">
              <div className="absolute -inset-4 border border-accent/30 rounded-2xl transform rotate-2"></div>
              <img 
                src="https://i.imgur.com/Tr1h7vy.png" 
                alt="Dra. Mariana Zaluski" 
                className="relative rounded-xl shadow-2xl w-full object-cover aspect-[3/4]"
              />
            </div>
          </motion.div>

          {/* Text Column */}
          <motion.div 
            className="w-full md:w-1/2"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className="bg-beige-light p-8 rounded-2xl shadow-sm border border-beige-medium/30">
              <p className="text-text-light leading-relaxed mb-6">
                Sou Mariana Zaluski, biomédica esteta e tricologista com formação científica sólida: <strong className="text-text-dark">Mestre em Nanociências, Doutoranda em Química e registrada no CRBM 2662</strong>.
              </p>
              <p className="text-text-light leading-relaxed mb-6">
                Minha paixão é unir ciência e estética para cuidar da sua beleza com segurança e resultados naturais, sempre priorizando o equilíbrio e o bem-estar de cada paciente.
              </p>

              <ul className="space-y-3 mt-6">
                {[
                  "Biomédica Esteta e Tricologista (CRBM 2662)",
                  "Mestre em Nanociências",
                  "Doutoranda em Química",
                  "Harmonização Facial Natural",
                  "Tratamentos Capilares Avançados",
                  "Embasamento Científico em Cada Procedimento"
                ].map((item, index) => (
                  <li key={index} className="flex items-start gap-3 text-text-dark">
                    <span className="mt-1 text-accent">
                      <Check size={18} strokeWidth={3} />
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
