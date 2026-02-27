import { Service, Testimonial, FAQItem } from './types';

export const SERVICES: Service[] = [
  {
    title: "Preenchimento de Olheiras",
    description: "Técnica de preenchimento que suaviza olheiras, rejuvenesce o olhar e devolve viço para a região dos olhos. Resultado natural e harmonioso.",
    image: "https://i.imgur.com/SnP2sXJ.png"
  },
  {
    title: "Preenchimento Labial",
    description: "Harmonização labial que valoriza o formato natural dos lábios, promove volume equilibrado e hidratação profunda. Lábios mais bonitos e naturais.",
    image: "https://i.imgur.com/1wYJ3q8.png"
  },
  {
    title: "Código de Barras",
    description: "Tratamento que suaviza as linhas periorais (código de barras), promove rejuvenescimento e previne o envelhecimento precoce da região.",
    image: "https://i.imgur.com/RecIa16.png"
  },
  {
    title: "Rinomodelação",
    description: "Harmonização nasal não cirúrgica que corrige pequenas imperfeições, melhora o contorno e promove equilíbrio facial. Procedimento seguro e reversível.",
    image: "https://i.imgur.com/Gp5ITMr.png"
  },
  {
    title: "Toxina Botulínica (Botox)",
    description: "Aplicação estratégica para suavizar rugas de expressão, prevenir envelhecimento e promover rejuvenescimento facial natural e equilibrado.",
    image: "https://i.imgur.com/7IvVaLQ.png"
  },
  {
    title: "Tratamento Capilar",
    description: "Protocolos avançados para queda capilar, fortalecimento dos fios e saúde do couro cabeludo. Tricologia aplicada com resultados comprovados.",
    image: "https://i.imgur.com/Umf4DNz.png"
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    text: "A Dra. Mariana é simplesmente excepcional! Fiz preenchimento labial e o resultado ficou perfeito, super natural. Ela é super cuidadosa, explica tudo e realmente se importa com o resultado. Confiança total!",
    author: "Carolina Silva",
    rating: 5
  },
  {
    text: "Faço tratamento capilar com a Dra. Mariana e meu cabelo melhorou muito! A queda diminuiu e os fios estão mais fortes. Profissional extremamente competente e atualizada. Super recomendo!",
    author: "Juliana Santos",
    rating: 5
  },
  {
    text: "Melhor escolha que fiz! Fiz rinomodelação e botox com ela e o resultado é incrível. Natural, harmonioso e exatamente o que eu queria. Profissionalismo e técnica impecáveis!",
    author: "Amanda Costa",
    rating: 5
  }
];

export const FAQS: FAQItem[] = [
  {
    question: "Quais procedimentos você realiza?",
    answer: "Trabalho com harmonização facial (preenchimento de olheiras, labial, código de barras, rinomodelação, toxina botulínica) e tratamentos capilares avançados para queda e fortalecimento dos fios."
  },
  {
    question: "Os procedimentos são seguros?",
    answer: "Sim! Sou biomédica registrada (CRBM 2662) com formação científica sólida (Mestre em Nanociências, Doutoranda em Química). Uso produtos aprovados, técnicas atualizadas e sigo todos os protocolos de segurança."
  },
  {
    question: "Os resultados ficam naturais?",
    answer: "Sim! Minha filosofia é promover harmonização natural, respeitando suas características únicas. O objetivo é realçar sua beleza sem artificialidade, mantendo seu aspecto natural e equilibrado."
  },
  {
    question: "Quanto tempo duram os resultados?",
    answer: "Varia por procedimento. Toxina botulínica: 4-6 meses. Preenchimentos: 8-18 meses. Rinomodelação: 12-24 meses. Tratamentos capilares: resultados progressivos com protocolo contínuo. Explico tudo na consulta!"
  },
  {
    question: "Preciso fazer avaliação antes?",
    answer: "Sim, sempre! Na avaliação, analiso suas características, histórico, expectativas e indico os procedimentos mais adequados. É fundamental para planejamento personalizado e resultados seguros."
  },
  {
    question: "Como agendar uma consulta?",
    answer: "Pelo WhatsApp! É rápido e prático. Podemos conversar sobre suas necessidades, tirar dúvidas sobre procedimentos e já agendar sua avaliação. Estou à disposição!"
  }
];

export const SPACE_IMAGES = [
  "https://i.imgur.com/iCFVQmB.png",
  "https://i.imgur.com/uJS7Tgs.png",
  "https://i.imgur.com/0zkXZdj.png"
];

export const CONTACT_INFO = {
  whatsapp: "5542984125391",
  whatsappDisplay: "(42) 98412-5391",
  address: "R. Ávio Bitencourt Ribas, 176, Bonsucesso, Guarapuava - PR, 85035-240",
  mapsLink: "https://www.google.com/maps/search/R.+Ávio+Bitencourt+Ribas,+176,+Bonsucesso,+Guarapuava+-+PR,+85035-240,+Brasil/@-25.3845,-51.4625,17z",
  instagram: "@dramarianazaluski"
};
