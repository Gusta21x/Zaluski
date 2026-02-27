import { motion } from 'motion/react';
import { AlertCircle, CheckCircle2 } from 'lucide-react';

export default function Care() {
  return (
    <section className="py-20 bg-white" id="cuidados">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto">
          <motion.div 
            className="text-center mb-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-serif text-text-dark mb-4">Cuidados Pós-Procedimento</h2>
            <p className="text-text-light">Para garantir os melhores resultados e recuperação adequada</p>
          </motion.div>

          <motion.div 
            className="bg-beige-light rounded-3xl p-8 md:p-12 shadow-lg border border-beige-medium/50"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className="grid md:grid-cols-2 gap-x-12 gap-y-6">
              {[
                "Evite exposição solar direta por 48h (use FPS 50+)",
                "Não manipule ou massageie as áreas tratadas por 24-48h",
                "Evite exercícios físicos intensos por 24-48h",
                "Não deite de bruços nas primeiras 4-6h (procedimentos faciais)",
                "Mantenha a pele limpa e hidratada",
                "Evite calor excessivo (saunas, banhos muito quentes) por 48h",
                "Não consuma bebidas alcoólicas por 24h",
                "Siga todas as orientações específicas passadas na consulta"
              ].map((item, index) => (
                <div key={index} className="flex items-start gap-3">
                  <CheckCircle2 className="text-accent shrink-0 mt-1" size={20} />
                  <span className="text-text-dark">{item}</span>
                </div>
              ))}
            </div>

            <div className="mt-10 p-6 bg-white/60 rounded-xl border-l-4 border-accent flex items-start gap-4">
              <AlertCircle className="text-accent shrink-0 mt-1" size={24} />
              <div>
                <h4 className="font-serif text-lg text-text-dark mb-1">Observações Importantes</h4>
                <p className="text-text-light text-sm">
                  Leve inchaço, vermelhidão ou sensibilidade são reações normais que desaparecem em poucos dias. Qualquer dúvida, entre em contato imediatamente!
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
