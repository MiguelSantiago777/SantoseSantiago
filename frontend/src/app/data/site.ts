export const SITE = {
  name: 'Santos & Santiago',
  tagline: 'Advogadas Associadas',
  since: 2001,
  phoneDisplay: '(21) 99419-7314',
  whatsappNumber: '5521994197314',
  email: 'santosesantiago1@gmail.com',
  instagram: 'santosesantiago',
  address: {
    street: 'Rua Raul, 475',
    city: 'Mesquita',
    state: 'RJ',
    zip: '26551-210',
  },
  hours: 'Segunda a sexta, em horário comercial',
  cities: [
    'Mesquita',
    'Nova Iguaçu',
    'Nilópolis',
    'Olinda',
    'Anchieta',
    'Belford Roxo',
    'Ricardo de Albuquerque',
    'Deodoro',
  ],
};

export function whatsappLink(message = 'Olá! Vim pelo site e gostaria de falar com uma advogada.'): string {
  return `https://wa.me/${SITE.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export const MAPS_LINK =
  'https://www.google.com/maps/search/?api=1&query=' +
  encodeURIComponent(`${SITE.address.street}, ${SITE.address.city} - ${SITE.address.state}, ${SITE.address.zip}`);

export type IconName = 'scale' | 'briefcase' | 'shield' | 'home' | 'heart' | 'handshake';

export interface PracticeArea {
  slug: string;
  title: string;
  icon: IconName;
  summary: string;
  intro: string;
  topics: string[];
}

export const AREAS: PracticeArea[] = [
  {
    slug: 'direito-do-consumidor',
    title: 'Direito do Consumidor',
    icon: 'scale',
    summary: 'Cobranças indevidas, negativação, falhas de serviço e contratos abusivos.',
    intro:
      'Atuamos na defesa de consumidores diante de empresas, bancos e concessionárias, buscando a reparação de danos e o equilíbrio das relações de consumo.',
    topics: [
      'Cobranças indevidas e negativação do nome',
      'Falhas na prestação de serviços',
      'Cortes de luz, água e telefonia',
      'Contratos e cláusulas abusivas',
      'Problemas com bancos e financeiras',
      'Indenização por danos morais e materiais',
    ],
  },
  {
    slug: 'direito-do-trabalho',
    title: 'Direito do Trabalho',
    icon: 'briefcase',
    summary: 'Verbas rescisórias, horas extras, vínculo empregatício e assédio.',
    intro:
      'Acompanhamos trabalhadores em todas as fases da relação de trabalho, das audiências aos recursos nos Tribunais Regionais e Superiores.',
    topics: [
      'Verbas rescisórias não pagas',
      'Horas extras e adicionais',
      'Reconhecimento de vínculo empregatício',
      'Assédio moral e sexual',
      'Acidentes e doenças do trabalho',
      'Audiências e recursos trabalhistas',
    ],
  },
  {
    slug: 'direito-previdenciario',
    title: 'Direito Previdenciário',
    icon: 'shield',
    summary: 'Benefícios negados pelo INSS, perícias, BPC/LOAS e aposentadorias.',
    intro:
      'Orientamos e representamos segurados junto ao INSS e à Justiça, do pedido administrativo à revisão de benefícios.',
    topics: [
      'Benefício negado ou cessado pelo INSS',
      'Perícia médica e auxílio-doença',
      'BPC/LOAS',
      'Aposentadorias',
      'Pensão por morte',
      'Revisão de benefícios',
    ],
  },
  {
    slug: 'direito-civil-e-imobiliario',
    title: 'Direito Cível e Imobiliário',
    icon: 'home',
    summary: 'Contratos, responsabilidade civil, cobranças e regularização de imóveis.',
    intro:
      'Cuidamos das relações civis e patrimoniais com segurança jurídica, prevenindo conflitos e defendendo seus interesses quando eles surgem.',
    topics: [
      'Elaboração e revisão de contratos',
      'Responsabilidade civil e indenizações',
      'Cobranças e execuções',
      'Compra, venda e locação de imóveis',
      'Registro e regularização de imóveis',
      'Usucapião',
    ],
  },
  {
    slug: 'familia-e-sucessoes',
    title: 'Família e Sucessões',
    icon: 'heart',
    summary: 'Divórcio, guarda, pensão alimentícia, inventários e planejamento sucessório.',
    intro:
      'Questões de família pedem técnica e sensibilidade. Conduzimos cada caso com discrição, acolhimento e foco em soluções duradouras.',
    topics: [
      'Divórcio judicial e extrajudicial',
      'Guarda e convivência',
      'Pensão alimentícia',
      'Reconhecimento e dissolução de união estável',
      'Inventários e partilhas',
      'Planejamento sucessório',
    ],
  },
  {
    slug: 'advocacia-extrajudicial',
    title: 'Advocacia Extrajudicial',
    icon: 'handshake',
    summary: 'Mediação, acordos e soluções administrativas, sem a demora do processo.',
    intro:
      'Nem todo conflito precisa chegar ao Judiciário. Buscamos acordos e resoluções administrativas que economizam tempo e desgaste.',
    topics: [
      'Mediação e conciliação',
      'Negociação de acordos',
      'Notificações extrajudiciais',
      'Procedimentos administrativos',
      'Divórcios e inventários em cartório',
      'Consultoria preventiva',
    ],
  },
];

export interface Partner {
  slug: string;
  name: string;
  role: string;
  oab?: string;
  photo: string;
  short: string;
  bio: string[];
  focus: string[];
}

export const PARTNERS: Partner[] = [
  {
    slug: 'cintia-santiago',
    name: 'Dra. Cintia Santiago',
    role: 'Sócia Diretora',
    photo: 'img/cintia.jpg',
    short:
      'Advogada há 25 anos, com destacada atuação institucional na OAB/RJ. Especialista em Direito do Consumidor e do Trabalho.',
    bio: [
      'Advogada com 25 anos de experiência sólida e destacada atuação institucional na OAB/RJ. Especialista em Direito do Consumidor e do Trabalho, com vasta expertise em audiências, mediação de conflitos e gestão de pautas volumosas.',
      'Atualmente exerce funções de liderança na defesa das prerrogativas profissionais e em iniciativas de responsabilidade social da advocacia.',
    ],
    focus: ['Direito do Consumidor', 'Direito do Trabalho', 'Mediação de conflitos', 'Atuação institucional na OAB/RJ'],
  },
  {
    slug: 'juliana-santos',
    name: 'Dra. Juliana Santos',
    role: 'Sócia Diretora',
    oab: 'OAB/RJ 166.890',
    photo: 'img/juliana.jpg',
    short:
      'Atua na advocacia judicial e extrajudicial nas esferas cível e trabalhista, com forte experiência em audiências e recursos.',
    bio: [
      'Atua na advocacia judicial e extrajudicial nas esferas cível e trabalhista, com forte experiência em audiências presenciais e online.',
      'Conduz recursos nos Tribunais Regionais do Trabalho e nos Tribunais Superiores, além de execuções e da construção de acordos.',
    ],
    focus: ['Direito Cível', 'Direito do Trabalho', 'Recursos em TRTs e Tribunais Superiores', 'Execuções e acordos'],
  },
];

export const PRINCIPLES = [
  {
    title: 'Escuta atenta',
    text: 'Cada caso começa por uma conversa sem pressa. Entendemos a sua história antes de falar em estratégia.',
  },
  {
    title: 'Clareza em cada etapa',
    text: 'Explicamos o caminho, os prazos e os riscos em linguagem simples. Você sabe o que está acontecendo.',
  },
  {
    title: 'Técnica apurada',
    text: 'Mais de duas décadas de audiências, recursos e acordos se traduzem em uma atuação precisa.',
  },
  {
    title: 'Presencial e online',
    text: 'Atendemos na sede em Mesquita e de forma online em toda a Baixada Fluminense e no Rio de Janeiro.',
  },
];
