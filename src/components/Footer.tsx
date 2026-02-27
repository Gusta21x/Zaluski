import { CONTACT_INFO } from '../constants';
import { Instagram, Phone, MapPin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-text-dark text-beige-light py-16">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
          
          {/* Brand */}
          <div>
            <h2 className="font-serif text-2xl text-white mb-4">Dra. Mariana Zaluski</h2>
            <p className="text-sm opacity-80 mb-2">Biomédica Esteta e Tricologista</p>
            <p className="text-sm opacity-80 mb-6">CRBM 2662</p>
            <p className="text-xs opacity-60 uppercase tracking-wider">
              Mestre em Nanociências <br /> Doutoranda em Química
            </p>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-serif text-xl text-white mb-6">Contato</h3>
            <ul className="space-y-4">
              <li>
                <a 
                  href={`https://wa.me/${CONTACT_INFO.whatsapp}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 hover:text-accent transition-colors"
                >
                  <Phone size={18} />
                  <span>{CONTACT_INFO.whatsappDisplay}</span>
                </a>
              </li>
              <li>
                <a 
                  href={CONTACT_INFO.mapsLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-3 hover:text-accent transition-colors"
                >
                  <MapPin size={18} className="mt-1 shrink-0" />
                  <span className="max-w-xs">{CONTACT_INFO.address}</span>
                </a>
              </li>
              <li>
                <a 
                  href={`https://instagram.com/${CONTACT_INFO.instagram.replace('@', '')}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 hover:text-accent transition-colors"
                >
                  <Instagram size={18} />
                  <span>{CONTACT_INFO.instagram}</span>
                </a>
              </li>
            </ul>
          </div>

          {/* Links */}
          <div>
            <h3 className="font-serif text-xl text-white mb-6">Links Rápidos</h3>
            <ul className="space-y-3 text-sm opacity-80">
              <li><a href="#sobre" className="hover:text-accent transition-colors">Sobre</a></li>
              <li><a href="#servicos" className="hover:text-accent transition-colors">Procedimentos</a></li>
              <li><a href="#espaco" className="hover:text-accent transition-colors">O Espaço</a></li>
              <li><a href="#depoimentos" className="hover:text-accent transition-colors">Depoimentos</a></li>
              <li><a href="#faq" className="hover:text-accent transition-colors">Dúvidas Frequentes</a></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 mt-12 pt-8 text-center text-xs opacity-40">
          <p>&copy; {new Date().getFullYear()} Dra. Mariana Zaluski. Todos os direitos reservados.</p>
        </div>
      </div>
    </footer>
  );
}
