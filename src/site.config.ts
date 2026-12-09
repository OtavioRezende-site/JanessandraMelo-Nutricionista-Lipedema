import areaClinicaImg from './assets/images/area_nutricao_clinica_1796674476866.jpg';
import areaEsportivaImg from './assets/images/area_nutricao_esportiva_1796674476977.jpg';
import areaOrganizacaoImg from './assets/images/hero_nutrition_editorial_1796668997777.jpg';
import diferenciaisImg from './assets/images/sports_nutrition_flatlay_1796668999341.jpg';
import modalidadePresencialImg from './assets/images/consultation_space_detail_1796668998855.jpg';
import modalidadeOnlineImg from './assets/images/modalidade_online_editorial_1796674477885.jpg';
import localizacaoAmbienteImg from './assets/images/localizacao_ambiente_ilustrativo_1796674478036.jpg';

export type SectionKey =
  | 'presentation'
  | 'areas'
  | 'steps'
  | 'differentials'
  | 'modalities'
  | 'plans'
  | 'testimonials'
  | 'preContact'
  | 'faq'
  | 'location'
  | 'finalCta';

export interface NavItemConfig {
  label: string;
  href: string;
  sectionKey?: SectionKey;
}

export interface HeroVideoSource {
  mp4Url?: string;
  webmUrl?: string;
  aspectRatio: '16:9' | '9:16';
}

export interface SiteConfig {
  professional: {
    name: string;
    shortName: string;
    title: string;
    registration?: string;
    cityTag: string;
    bio: {
      eyebrow: string;
      heading: string;
      lead: string;
      paragraphs: string[];
      pillars: Array<{
        label: string;
        description: string;
      }>;
    };
    portrait: {
      src: string;
      alt: string;
      objectPosition: string;
      caption: string;
    };
  };
  brand: {
    logo: {
      wordmark: string;
      monogram: string;
      descriptor: string;
    };
    colors: {
      warmWhite: string;
      deepGreen: string;
      supportSand: string;
      darkText: string;
      lightGreen: string;
    };
    fonts: {
      serif: string;
      sans: string;
    };
  };
  hero: {
    identification: string;
    headline: string;
    subheadline: string;
    primaryCta: {
      label: string;
      href: string;
    };
    secondaryCta: {
      label: string;
      href: string;
    };
    videos: {
      enabled: boolean;
      concept: string;
      desktop: HeroVideoSource;
      mobile: HeroVideoSource;
    };
    covers: {
      desktopSrc: string;
      desktopAlt: string;
      mobileSrc: string;
      mobileAlt: string;
    };
    framing: {
      desktopObjectPosition: string;
      mobileObjectPosition: string;
    };
  };
  content: {
    areas: {
      eyebrow: string;
      title: string;
      subtitle: string;
      items: Array<{
        id: string;
        number: string;
        title: string;
        shortDescription: string;
        details: string;
        focusPoints: string[];
        image: {
          src: string;
          alt: string;
          objectPosition: string;
        };
      }>;
    };
    steps: {
      eyebrow: string;
      title: string;
      subtitle: string;
      items: Array<{
        step: string;
        title: string;
        description: string;
      }>;
    };
    differentials: {
      eyebrow: string;
      title: string;
      subtitle: string;
      image: {
        src: string;
        alt: string;
        objectPosition: string;
      };
      items: Array<{
        number: string;
        title: string;
        description: string;
      }>;
    };
    modalities: {
      eyebrow: string;
      title: string;
      subtitle: string;
      items: Array<{
        id: 'presencial' | 'online';
        enabled: boolean;
        label: string;
        title: string;
        description: string;
        ctaLabel: string;
        image: {
          src: string;
          alt: string;
          objectPosition: string;
        };
      }>;
    };
    plans: {
      eyebrow: string;
      title: string;
      subtitle: string;
      illustrativeNote: string;
      featureCatalog: Array<{
        id: string;
        label: string;
      }>;
      items: Array<{
        id: string;
        name: string;
        purpose: string;
        price: string;
        priceNote: string;
        description: string;
        highlight?: boolean;
        includedFeatureIds: string[];
        ctaLabel: string;
      }>;
    };
    testimonials: {
      eyebrow: string;
      title: string;
      subtitle: string;
      items: Array<{
        id: string;
        author: string;
        context: string;
        quote: string;
      }>;
    };
    preContact: {
      eyebrow: string;
      title: string;
      subtitle: string;
      stepTitles: [string, string, string];
      objectives: string[];
      modalityOptions: string[];
      periodOptions: string[];
      demoNotice: string;
      labels: {
        back: string;
        next: string;
        finish: string;
        edit: string;
        copy: string;
        copied: string;
        whatsapp: string;
        nameLabel: string;
        namePlaceholder: string;
        notesLabel: string;
        notesPlaceholder: string;
        planPrefix: string;
      };
    };
    faq: {
      eyebrow: string;
      title: string;
      subtitle: string;
      items: Array<{
        question: string;
        answer: string;
      }>;
    };
    finalCta: {
      eyebrow: string;
      title: string;
      subtitle: string;
      ctaLabel: string;
      href: string;
    };
  };
  contact: {
    whatsapp: {
      number: string;
      display: string;
      defaultMessage: string;
      baseUrl: string;
    };
    instagram: {
      handle: string;
      url: string;
    };
    email: {
      address: string;
      mailto: string;
    };
    hours: string;
  };
  location: {
    eyebrow: string;
    title: string;
    subtitle: string;
    addressConfirmed: boolean;
    demoTitle: string;
    demoSubtitle: string;
    demoMapLabel: string;
    clinicName: string;
    address: {
      street: string;
      complement: string;
      cityState: string;
      zipCode: string;
    };
    reference: string;
    image: {
      src: string;
      alt: string;
      caption: string;
    };
    map: {
      center: { lat: number; lng: number } | null;
      zoom: number;
      demoCenter: { lat: number; lng: number };
      demoZoom: number;
      mapId: string;
    };
    routeLinks: Array<{
      id: 'google-maps' | 'waze';
      label: string;
      url: string;
    }>;
  };
  settings: {
    demoMode: boolean;
    demoNotice: string;
    demoActionNotices: {
      whatsapp: string;
      instagram: string;
      maps: string;
    };
    headerCtaLabel: string;
    navigation: NavItemConfig[];
    sections: Record<SectionKey, boolean>;
  };
}

export function buildWhatsAppUrl(rawNumber: string, message?: string): string {
  const digits = rawNumber.replace(/\D/g, '');
  if (!digits) return '';
  const base = `https://wa.me/${digits}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

export const siteConfig: SiteConfig = {
  professional: {
    name: 'Janessandra Melo',
    shortName: 'Janessandra Melo',
    title: 'Nutricionista — Lipedema',
    registration: 'CRN9 18722',
    cityTag: 'Atendimento presencial e online',
    bio: {
      eyebrow: 'Apresentação',
      heading: 'Conheça Janessandra Melo',
      lead: 'Nutricionista referência em lipedema e criadora do Método Corpo Leve — com escuta, ciência e uma rotina possível, sem terrorismo nutricional.',
      paragraphs: [
        'Janessandra Melo é nutricionista (CRN9 18722) e referência em nutrição para lipedema. Ela convive com o lipedema no dia a dia e criou o Método Corpo Leve para acompanhar mulheres que sentem dor, inchaço e a sensação de pernas pesadas.',
        'O acompanhamento olha para a sua rotina, para os sinais do seu corpo e para a sua relação com o espelho — com um plano alimentar pensado para a sua vida real, sem dietas impossíveis e sem culpa.',
      ],
      pillars: [
        {
          label: 'Escuta individualizada',
          description: 'Atenção à sua rotina, aos sinais do lipedema e à sua relação com a comida e com o espelho.',
        },
        {
          label: 'Método Corpo Leve',
          description: 'Método próprio, criado por Janessandra a partir da vivência com o lipedema.',
        },
        {
          label: 'Rotina possível',
          description: 'Pequenas mudanças que cabem no seu dia a dia, com ciência e sem terrorismo nutricional.',
        },
      ],
    },
    portrait: {
      src: 'https://scontent-gig4-1.cdninstagram.com/v/t51.82787-19/810699993_18627724537063690_1699376613235598825_n.jpg?stp=dst-jpg_s150x150_tt6&_nc_cat=100&_nc_map=urlgen_bucketless&ig_cache_key=GNlMUjAKaQEY0S1CAOmlg6sGZpUXbmNDAQAB1501500j-ccb7-5&ccb=7-5&_nc_sid=669407&efg=eyJ2ZW5jb2RlX3RhZyI6InByb2ZpbGVfcGljLnd3dy4xMDgwLkMzIn0%3D&_nc_ohc=BCEfNcGJ9WUQ7kNvwG6w8ep&_nc_oc=AdpBvj7kk2qvhJc-a3gM96svXvwDxV1b6-noxi5qA2YWcYv-uNjXhoOjV3tkF_3XVPAsR428OkLV--plPejrYgMZ&_nc_zt=24&_nc_ht=scontent-gig4-1.cdninstagram.com&_nc_gid=W5N7ru7_jjgS4976jJOwqQ&_nc_ss=7b7a8&_nc_ct=FQQ1Ciw8FQIVAgAAAA&oh=00_AQVt2mdyVn6PAmJkys9VOOWGJRy5jcKe6-vIJXHJxlRO9w&oe=6B1F25A5',
      alt: 'Retrato de Janessandra Melo, nutricionista, sorrindo em seu consultório.',
      objectPosition: '50% 20%',
      caption: 'Janessandra Melo · Nutricionista — CRN9 18722',
    },
  },
  brand: {
    logo: {
      wordmark: 'Janessandra Melo',
      monogram: 'JM',
      descriptor: 'Nutricionista — Lipedema',
    },
    colors: {
      warmWhite: '#FBF5F0',
      deepGreen: '#C74A33',
      supportSand: '#EFB9A0',
      darkText: '#2B1D18',
      lightGreen: '#F9E8DF',
    },
    fonts: {
      serif: '"Cormorant Garamond", Georgia, serif',
      sans: '"Plus Jakarta Sans", -apple-system, BlinkMacSystemFont, sans-serif',
    },
  },
  hero: {
    identification: 'Janessandra Melo • Nutricionista — Lipedema',
    headline: 'Menos dor e inchaço, mais paz com o espelho.',
    subheadline:
      'Acompanhamento nutricional para quem vive com lipedema — com o Método Corpo Leve, criado por Janessandra Melo, nutricionista (CRN9 18722).',
    primaryCta: {
      label: 'Quero conversar no WhatsApp',
      href: '#pre-contato',
    },
    secondaryCta: {
      label: 'Conheça o Método Corpo Leve',
      href: '#areas',
    },
    videos: {
      enabled: false,
      concept:
        'Mulher pedalando em trilha verde ao ar livre — movimento leve e bem-estar no dia a dia.',
      desktop: {
        mp4Url: 'https://videos.pexels.com/video-files/11379214/11379214-hd_1920_1080_25fps.mp4',
        webmUrl: '',
        aspectRatio: '16:9',
      },
      mobile: {
        mp4Url: 'https://videos.pexels.com/video-files/38796390/38796390-hd_1080_1920_25fps.mp4',
        webmUrl: '',
        aspectRatio: '9:16',
      },
    },
    covers: {
      desktopSrc:
        'https://images.pexels.com/photos/34663451/pexels-photo-34663451.jpeg?auto=compress&cs=tinysrgb&w=1920',
      desktopAlt:
        'Mulher de capacete e óculos pedalando em trilha verde sob luz natural.',
      mobileSrc:
        'https://images.pexels.com/photos/21424797/pexels-photo-21424797.jpeg?auto=compress&cs=tinysrgb&w=1080',
      mobileAlt:
        'Mulher de capacete pedalando em rua arborizada com flores.',
    },
    framing: {
      desktopObjectPosition: '50% 45%',
      mobileObjectPosition: '50% 35%',
    },
  },
  content: {
    areas: {
      eyebrow: 'Áreas de atuação',
      title: 'Cuidado pensado para quem vive com lipedema.',
      subtitle:
        'Conheça as frentes do acompanhamento e como o plano se adapta à sua rotina.',
      items: [
        {
          id: 'nutricao-lipedema',
          number: '01',
          title: 'Nutrição para lipedema',
          shortDescription:
            'Acompanhamento nutricional para quem convive com lipedema, com foco em menos dor e inchaço e mais leveza no dia a dia.',
          details:
            'O acompanhamento parte da escuta da sua rotina e dos sinais do lipedema para organizar uma alimentação possível — com atenção a dor, inchaço, sensação de pernas pesadas e à sua relação com o espelho.',
          focusPoints: [
            'Dor e inchaço nas pernas',
            'Sensação de pernas pesadas',
            'Rotina alimentar possível, sem terrorismo nutricional',
          ],
          image: {
            src: areaClinicaImg,
            alt: 'Caderno de anotações, xícara de chá e ramos de oliveira sobre mesa clara sob luz da manhã.',
            objectPosition: '50% 50%',
          },
        },
        {
          id: 'metodo-corpo-leve',
          number: '02',
          title: 'Método Corpo Leve',
          shortDescription:
            'O método criado por Janessandra para organizar a rotina de quem vive com lipedema — com passos claros e acompanhamento próximo.',
          details:
            'O Método Corpo Leve organiza a rotina alimentar em passos possíveis para o dia a dia, com acompanhamento próximo e ajustes ao longo do processo. É o método próprio de Janessandra, criado a partir da sua vivência com o lipedema.',
          focusPoints: [
            'Método próprio, criado para o lipedema',
            'Passos claros para o dia a dia',
            'Acompanhamento próximo e contínuo',
          ],
          image: {
            src: areaEsportivaImg,
            alt: 'Tigela artesanal com iogurte, frutas frescas, sementes e garrafa de água sobre pedra natural.',
            objectPosition: '50% 50%',
          },
        },
        {
          id: 'bem-estar-autoestima',
          number: '03',
          title: 'Bem-estar e autoestima',
          shortDescription:
            'Cuidar da alimentação também é cuidar da relação com o próprio corpo — com acolhimento, sem culpa e com metas que fazem sentido.',
          details:
            'O acompanhamento inclui o olhar para a relação com o espelho e com a comida: pequenas mudanças de rotina, mais disposição no dia a dia e um cuidado que respeita o seu momento.',
          focusPoints: [
            'Relação com o espelho',
            'Energia e disposição no dia a dia',
            'Autocuidado sem culpa',
          ],
          image: {
            src: areaOrganizacaoImg,
            alt: 'Ingredientes frescos em tigelas de cerâmica com ervas aromáticas e linho sobre mesa iluminada.',
            objectPosition: '50% 50%',
          },
        },
      ],
    },
    steps: {
      eyebrow: 'Como funciona',
      title: 'Quatro etapas do primeiro contato ao acompanhamento.',
      subtitle:
        'Um processo claro, conduzido com calma para você entender cada passo.',
      items: [
        {
          step: '01',
          title: 'Primeiro contato',
          description:
            'Você chama no WhatsApp e conta o que está sentindo. A gente combina o melhor formato para você começar.',
        },
        {
          step: '02',
          title: 'Consulta e escuta',
          description:
            'Na consulta, Janessandra entende a sua rotina, os sinais do lipedema e a sua relação com a alimentação.',
        },
        {
          step: '03',
          title: 'Plano do Método Corpo Leve',
          description:
            'Você recebe um plano alimentar pensado para a sua vida real, com passos claros e possíveis de manter.',
        },
        {
          step: '04',
          title: 'Acompanhamento e ajustes',
          description:
            'Nos retornos, o plano é ajustado à sua evolução — com apoio contínuo, sem culpa e sem terrorismo nutricional.',
        },
      ],
    },
    differentials: {
      eyebrow: 'Diferenciais',
      title: 'Cuidado próximo, feito para a sua vida real.',
      subtitle:
        'Nada de fórmulas prontas: o plano nasce da sua rotina e do seu momento.',
      image: {
        src: diferenciaisImg,
        alt: 'Refeição natural colorida servida em prato de cerâmica sobre pedra clara sob luz suave.',
        objectPosition: '50% 50%',
      },
      items: [
        {
          number: '01',
          title: 'Quem acompanha vive o lipedema',
          description:
            'Janessandra convive com o lipedema todos os dias — e criou o Método Corpo Leve a partir dessa vivência, com a escuta de quem entende o que você sente.',
        },
        {
          number: '02',
          title: 'Método próprio, não um plano genérico',
          description:
            'O acompanhamento segue o Método Corpo Leve, com passos claros organizados para a rotina de quem vive com lipedema.',
        },
        {
          number: '03',
          title: 'Acompanhamento próximo e contínuo',
          description:
            'Consultas online e presenciais, com retornos e ajustes ao longo do processo — você não caminha sozinha.',
        },
      ],
    },
    modalities: {
      eyebrow: 'Atendimento',
      title: 'Presencial e online, do jeito que cabe na sua rotina.',
      subtitle:
        'Escolha o formato que funciona para você — o cuidado é o mesmo.',
      items: [
        {
          id: 'presencial',
          enabled: true,
          label: 'Encontro em consultório',
          title: 'Atendimento presencial',
          description:
            'Consulta realizada pessoalmente, em consultório, com escuta e acompanhamento próximo. Endereço e horários confirmados no WhatsApp.',
          ctaLabel: 'Tenho interesse no presencial',
          image: {
            src: modalidadePresencialImg,
            alt: 'Imagem ilustrativa de sala acolhedora preparada para atendimento nutricional presencial.',
            objectPosition: '50% 45%',
          },
        },
        {
          id: 'online',
          enabled: true,
          label: 'Videochamada de onde estiver',
          title: 'Atendimento online',
          description:
            'Encontro por vídeo com a mesma escuta e atenção à rotina, ideal para quem busca praticidade sem abrir mão de um plano individualizado.',
          ctaLabel: 'Tenho interesse no online',
          image: {
            src: modalidadeOnlineImg,
            alt: 'Imagem ilustrativa de mesa organizada com notebook e caderno para atendimento nutricional online.',
            objectPosition: '50% 50%',
          },
        },
      ],
    },
    plans: {
      eyebrow: 'Planos de acompanhamento',
      title: 'Valores informados no WhatsApp.',
      subtitle:
        'Os formatos e valores são combinados diretamente com a Janessandra, de acordo com o acompanhamento escolhido.',
      illustrativeNote:
        'Nenhum valor é exibido nesta prévia: os formatos e valores são informados no WhatsApp.',
      featureCatalog: [],
      items: [],
    },
    testimonials: {
      eyebrow: 'Depoimentos',
      title: 'Relatos de pacientes',
      subtitle:
        'Espaço reservado para depoimentos reais e devidamente autorizados.',
      items: [],
    },
    preContact: {
      eyebrow: 'Pré-contato',
      title: 'Vamos conversar sobre o seu momento?',
      subtitle:
        'Responda às três perguntas rápidas para organizar sua mensagem antes de chamar no WhatsApp.',
      stepTitles: [
        'Qual é o principal objetivo do contato?',
        'Qual modalidade você prefere?',
        'Qual é o melhor período para retorno?',
      ],
      objectives: [
        'Nutrição para lipedema',
        'Método Corpo Leve',
        'Acompanhamento nutricional',
        'Outro objetivo',
      ],
      modalityOptions: [
        'Atendimento presencial',
        'Atendimento online',
        'Ainda estou avaliando',
      ],
      periodOptions: ['Manhã', 'Tarde', 'Início da noite'],
      demoNotice: '',
      labels: {
        back: 'Voltar',
        next: 'Avançar',
        finish: 'Ver mensagem organizada',
        edit: 'Alterar escolhas',
        copy: 'Copiar prévia',
        copied: 'Prévia copiada',
        whatsapp: 'Abrir no WhatsApp',
        nameLabel: 'Seu nome (opcional)',
        namePlaceholder: 'Como gostaria de ser chamado(a)',
        notesLabel: 'Algo breve que queira acrescentar (opcional)',
        notesPlaceholder: 'Ex.: preferência por determinado dia da semana.',
        planPrefix: 'Modalidade consultada',
      },
    },
    faq: {
      eyebrow: 'Dúvidas frequentes',
      title: 'Perguntas sobre o acompanhamento.',
      subtitle:
        'Respostas diretas sobre a consulta, o formato online e o Método Corpo Leve.',
      items: [
        {
          question: 'Como funciona a primeira consulta?',
          answer:
            'A primeira consulta é uma conversa: Janessandra escuta a sua história, entende a sua rotina e os sinais do lipedema e, a partir disso, constrói o plano com você.',
        },
        {
          question: 'O atendimento online funciona para quem tem lipedema?',
          answer:
            'Sim. As consultas online têm o mesmo cuidado do presencial e são uma opção para quem não pode ir ao consultório. O formato é combinado no WhatsApp.',
        },
        {
          question: 'Preciso seguir um cardápio fechado todos os dias?',
          answer:
            'Não. O plano é montado para a sua vida real, com alimentos e uma rotina que você consegue manter — sem terrorismo nutricional.',
        },
        {
          question: 'Como agendo um horário?',
          answer:
            'É só chamar no WhatsApp (32) 99958-5163. Você conta o seu objetivo e combina o melhor dia, horário e formato de atendimento.',
        },
      ],
    },
    finalCta: {
      eyebrow: 'Próximo passo',
      title: 'Quer viver com menos dor e inchaço — e mais paz com o espelho?',
      subtitle:
        'Chame no WhatsApp e comece a conversa sobre o acompanhamento para lipedema.',
      ctaLabel: 'Chamar no WhatsApp',
      href: '#pre-contato',
    },
  },
  contact: {
    whatsapp: {
      number: '5532999585163',
      display: '(32) 99958-5163',
      defaultMessage:
        'Olá, Janessandra! Vim pelo seu site e quero saber mais sobre o acompanhamento para lipedema.',
      baseUrl: 'https://wa.me/5532999585163',
    },
    instagram: {
      handle: '@janemelonutricionista',
      url: 'https://www.instagram.com/janemelonutricionista/',
    },
    email: {
      address: '',
      mailto: '',
    },
    hours: 'Horários combinados no WhatsApp',
  },
  location: {
    eyebrow: 'Localização',
    title: 'Espaço de atendimento presencial.',
    subtitle:
      'O endereço do consultório é confirmado no WhatsApp, junto com os horários disponíveis.',
    addressConfirmed: false,
    demoTitle: 'Endereço confirmado no WhatsApp',
    demoSubtitle:
      'O endereço do consultório e os horários são confirmados diretamente com a Janessandra no WhatsApp.',
    demoMapLabel: 'Mapa disponível após a confirmação do endereço',
    clinicName: '',
    address: {
      street: '',
      complement: '',
      cityState: '',
      zipCode: '',
    },
    reference: '',
    image: {
      src: localizacaoAmbienteImg,
      alt: 'Imagem ilustrativa de recepção tranquila com parede verde profunda, madeira clara e iluminação natural.',
      caption: 'Fotografia ilustrativa de ambientação.',
    },
    map: {
      center: null,
      zoom: 16,
      demoCenter: { lat: -14.235, lng: -51.9253 },
      demoZoom: 4,
      mapId: 'DEMO_MAP_ID',
    },
    routeLinks: [
      {
        id: 'google-maps',
        label: 'Google Maps',
        url: '',
      },
      {
        id: 'waze',
        label: 'Waze',
        url: '',
      },
    ],
  },
  settings: {
    demoMode: false,
    demoNotice: '',
    demoActionNotices: {
      whatsapp: '',
      instagram: '',
      maps: '',
    },
    headerCtaLabel: 'Agendar consulta',
    navigation: [
      { label: 'Sobre', href: '#apresentacao', sectionKey: 'presentation' },
      { label: 'Acompanhamento', href: '#etapas', sectionKey: 'steps' },
      { label: 'Atendimento', href: '#modalidades', sectionKey: 'modalities' },
      { label: 'Contato', href: '#pre-contato', sectionKey: 'preContact' },
    ],
    sections: {
      presentation: true,
      areas: true,
      steps: true,
      differentials: true,
      modalities: true,
      plans: false,
      testimonials: false,
      preContact: true,
      faq: true,
      location: false,
      finalCta: true,
    },
  },
};
