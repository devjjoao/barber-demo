export const WHATSAPP_PHONE = "5586999999999";
export const WHATSAPP_LINK =
  `https://wa.me/${WHATSAPP_PHONE}?text=Ol%C3%A1!%20Quero%20agendar%20um%20hor%C3%A1rio%20VIP%20na%20Barbearia%20Prime.`;

export const getServiceWhatsAppLink = (serviceName) => {
  const text = encodeURIComponent(`Olá! Gostaria de agendar o serviço "${serviceName}" na Barbearia Prime.`);
  return `https://wa.me/${WHATSAPP_PHONE}?text=${text}`;
};

export const NAV_LINKS = [
  { label: "Início", href: "#inicio" },
  { label: "Diferenciais", href: "#diferenciais" },
  { label: "Serviços", href: "#servicos" },
  { label: "Sobre", href: "#sobre" },
  { label: "Galeria", href: "#galeria" },
  { label: "Depoimentos", href: "#depoimentos" },
  { label: "FAQ", href: "#faq" },
  { label: "Contato", href: "#contato" },
];

export const STATS = [
  { value: "+5.000", label: "Cortes Realizados", highlight: "Clientes atendidos com maestria" },
  { value: "4.9★", label: "Google Reviews", highlight: "Mais de 500 avaliações 5 estrelas" },
  { value: "8+", label: "Anos de Tradição", highlight: "Referência em barbearia clássica e moderna" },
  { value: "100%", label: "Garantia de Estilo", highlight: "Visagismo e acabamento impecável" },
];

export const DIFFERENTIALS = [
  {
    icon: "Crown",
    title: "Atendimento Premium",
    desc: "Experiência VIP com toalha quente aromática, massagem facial e café expresso ou chopp gelado de cortesia.",
  },
  {
    icon: "Award",
    title: "Profissionais Especializados",
    desc: "Barbeiros mestres com certificações internacionais e domínio em visagismo masculino personalizado.",
  },
  {
    icon: "Wind",
    title: "Ambiente Climatizado",
    desc: "Espaço lounge sofisticado, som ambiente acústico, poltronas em couro legítimo e Wi-Fi de alta velocidade.",
  },
  {
    icon: "Sparkles",
    title: "Produtos de Qualidade",
    desc: "Utilizamos exclusivamente linhas importadas e pomadas de alta performance para a saúde do seu cabelo e pele.",
  },
  {
    icon: "CalendarCheck",
    title: "Agendamento Fácil",
    desc: "Reserve seu horário online em menos de 1 minuto via WhatsApp, sem filas e com confirmação imediata.",
  },
  {
    icon: "Star",
    title: "Melhor Avaliação",
    desc: "A barbearia mais bem avaliada da cidade, eleita nota máxima 4.9⭐ no Google com centenas de feedbacks reais.",
  },
];

export const SERVICES = [
  {
    id: "corte-prime",
    icon: "Scissors",
    name: "Corte Masculino Prime",
    category: "Cabelo",
    desc: "Consultoria de visagismo, corte moderno ou clássico com acabamento na navalha, lavagem especial e styling.",
    duration: "40 min",
    price: "R$ 55",
    popular: false,
    features: ["Visagismo facial", "Lavagem refrescante", "Finalização com pomada premium"],
  },
  {
    id: "barba-terapia",
    icon: "Flame",
    name: "Barboterapia Tradicional",
    category: "Barba",
    desc: "Desenho da barba, toalha quente com óleos essenciais, massagem facial e hidratação profunda com balm.",
    duration: "35 min",
    price: "R$ 45",
    popular: false,
    features: ["Toalha quente aromática", "Navalhete esterilizado", "Massagem e hidratação profunda"],
  },
  {
    id: "combo-prime",
    icon: "Crown",
    name: "Combo Imperial (Cabelo + Barba)",
    category: "Mais Escolhido",
    desc: "A experiência completa de transformação. Corte personalizado, barboterapia relaxante, lavagem e bebida cortesia.",
    duration: "1h 15min",
    price: "R$ 90",
    popular: true,
    features: ["Corte completo + Barboterapia", "Toalha quente & óleos nobres", "Bebida cortesia (Chopp/Café)", "Consultoria de estilo"],
  },
  {
    id: "sobrancelha",
    icon: "Sparkles",
    name: "Design de Sobrancelha",
    category: "Acabamento",
    desc: "Alinhamento e limpeza precisa com navalha ou pinça, mantendo a naturalidade e harmonia do rosto.",
    duration: "20 min",
    price: "R$ 25",
    popular: false,
    features: ["Alinhamento natural", "Acabamento suave", "Harmonização do olhar"],
  },
  {
    id: "selagem-hidratacao",
    icon: "ShieldCheck",
    name: "Tratamento Capilar & Escova",
    category: "Tratamento",
    desc: "Hidratação profunda ou selagem para controle do frizz, revitalização do couro cabeludo e fios sedosos.",
    duration: "50 min",
    price: "R$ 75",
    popular: false,
    features: ["Nutrição profunda", "Proteção térmica", "Brilho e maciez duradouros"],
  },
  {
    id: "pigmentacao",
    icon: "Gem",
    name: "Pigmentação de Barba ou Cabelo",
    category: "Estilo",
    desc: "Camuflagem de fios brancos e preenchimento de falhas de maneira natural, discreta e sofisticada.",
    duration: "30 min",
    price: "R$ 40",
    popular: false,
    features: ["Cobertura homogênea", "Aspecto 100% natural", "Durabilidade prolongada"],
  },
];

export const GALLERY_IMAGES = [
  {
    url: "https://images.unsplash.com/photo-1503951914875-452162b0f3f1?w=800&q=80",
    title: "Corte Clássico & Fade",
    subtitle: "Acabamento com precisão milimétrica",
  },
  {
    url: "https://images.unsplash.com/photo-1621605815971-fbc98d665033?w=800&q=80",
    title: "Barboterapia Relaxante",
    subtitle: "Toalha quente e óleos essenciais",
  },
  {
    url: "https://images.unsplash.com/photo-1585747860715-2ba37e788b70?w=800&q=80",
    title: "Ambiente & Lounge VIP",
    subtitle: "Conforto e sofisticação no coração da cidade",
  },
  {
    url: "https://images.unsplash.com/photo-1599351431202-1e0f0137899a?w=800&q=80",
    title: "Navalhado Impecável",
    subtitle: "Técnica apurada de alta definição",
  },
  {
    url: "https://images.unsplash.com/photo-1622287162716-f311baa1a2b8?w=800&q=80",
    title: "Styling & Finalização",
    subtitle: "Produtos de linha profissional importada",
  },
  {
    url: "https://images.unsplash.com/photo-1580618672591-eb180b1a973f?w=800&q=80",
    title: "Visagismo e Design de Barba",
    subtitle: "Harmonia completa com traços do cliente",
  },
];

export const TESTIMONIALS = [
  {
    name: "Carlos Eduardo Mendes",
    role: "Empresário",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=faces&q=80",
    text: "Experiência de outro nível. O atendimento é pontual, o ambiente é super agradável e o corte supera qualquer expectativa. O combo com a toalha quente é indispensável.",
    stars: 5,
    service: "Combo Imperial",
  },
  {
    name: "Rafael Souza Brandão",
    role: "Advogado",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&crop=faces&q=80",
    text: "Barbearia impecável! Você é recebido com café especial ou cerveja gelada, os profissionais entendem de verdade o que combina com seu rosto. Não troco por nenhuma outra.",
    stars: 5,
    service: "Corte Prime & Visagismo",
  },
  {
    name: "Lucas Almeida Ramos",
    role: "Arquiteto & Designer",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=faces&q=80",
    text: "A atenção aos mínimos detalhes me conquistou desde o primeiro dia. O alinhamento de barba é perfeito e o ambiente é digno de clube de cavalheiros de luxo.",
    stars: 5,
    service: "Barboterapia Tradicional",
  },
];

export const FAQ_ITEMS = [
  {
    question: "Preciso agendar com antecedência ou posso chegar sem horário?",
    answer: "Trabalhamos preferencialmente com agendamento prévio para garantir que você tenha um atendimento exclusivo e pontual, sem tempo de espera. Porém, atendemos encaixes conforme a disponibilidade dos barbeiros.",
  },
  {
    question: "Como funciona a cortesia de bebidas do Lounge Bar?",
    answer: "Todos os nossos clientes contam com café expresso gourmet, água mineral e chopp artesanal ou cerveja premium gelada como cortesia durante o atendimento.",
  },
  {
    question: "A barbearia possui estacionamento?",
    answer: "Sim! Dispomos de convênio com estacionamento privativo e seguro bem em frente ao nosso estabelecimento, com gratuidade para nossos clientes durante o tempo de serviço.",
  },
  {
    question: "Quais são as formas de pagamento aceitas?",
    answer: "Aceitamos Pix, cartões de crédito e débito de todas as bandeiras, além de pagamentos por aproximação e dinheiro.",
  },
  {
    question: "Como posso reagendar ou cancelar meu horário?",
    answer: "Basta nos enviar uma mensagem no WhatsApp com até 1 hora de antecedência para que possamos reagendar seu horário no melhor dia e horário para você.",
  },
];

export const CONTACT_INFO = {
  phone: "(86) 99999-9999",
  whatsapp: "(86) 99999-9999",
  email: "contato@barbeariaprime.com.br",
  address: "Rua das Palmeiras, 123 — Bairro Nobre",
  city: "Teresina, PI",
  mapsUrl: "https://maps.google.com/?q=Barbearia+Prime+Teresina",
  instagram: "@barbeariaprime",
  instagramUrl: "https://instagram.com",
  schedule: {
    weekdays: "Segunda a Sexta: 09h às 20h",
    saturday: "Sábado: 08h30 às 19h",
    sunday: "Domingo: Fechado (Atendimentos especiais sob consulta)",
  },
};

