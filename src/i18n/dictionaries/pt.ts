/**
 * Brazilian Portuguese dictionary (pt-BR, "você" register).
 * Typed as `Dictionary`: a missing or extra key is a compile error.
 * Content integrity: no invented clients, results, statistics, contacts or history.
 */
import type { Dictionary } from './en';

const pt: Dictionary = {
  meta: {
    siteName: 'Valorem Systems',
    defaultDescription:
      'A Valorem Systems combina inteligência de negócios, consultoria estratégica e engenharia de software para projetar soluções customizadas que transformam complexidade em valor mensurável para o negócio.',
    ogImageAlt: 'Valorem Systems — Primeiro o negócio. Tecnologia com propósito.',
  },

  a11y: {
    skipToContent: 'Pular para o conteúdo',
    primaryNavigation: 'Principal',
    footerNavigation: 'Rodapé',
    openMenu: 'Abrir menu',
    closeMenu: 'Fechar menu',
    menu: 'Menu',
    language: 'Idioma',
    switchToLight: 'Mudar para o tema claro',
    switchToDark: 'Mudar para o tema escuro',
    breadcrumb: 'Trilha de navegação',
    showServices: 'Mostrar serviços',
    homeLink: 'Valorem Systems, página inicial',
  },

  nav: {
    home: 'Início',
    about: 'Sobre',
    services: 'Serviços',
    approach: 'Metodologia',
    solutions: 'Soluções',
    insights: 'Artigos',
    contact: 'Contato',
    cta: 'Fale sobre seu projeto',
    allServices: 'Todos os serviços',
    servicesIntro: 'Seis capacidades, um mesmo ponto de partida: o seu negócio.',
  },

  footer: {
    description:
      'Consultoria estratégica e engenharia de software. Entendemos o seu negócio antes de projetar a sua tecnologia.',
    navigationTitle: 'Navegação',
    businessLinesTitle: 'Linhas de negócio',
    languagesTitle: 'Idiomas',
    legalTitle: 'Jurídico',
    privacy: 'Política de Privacidade',
    terms: 'Termos de Uso',
    rights: 'Todos os direitos reservados.',
  },

  common: {
    conceptualExample: 'Exemplo conceitual',
    conceptualNote:
      'Os exemplos conceituais ilustram o tipo de sistema que podemos projetar. Não são projetos de clientes.',
    explore: 'Explorar',
    readArticle: 'Ler artigo',
    minutesRead: '{minutes} min de leitura',
    published: 'Publicado em',
    by: 'Por',
    home: 'Início',
    onThisPage: 'Nesta página',
    relatedServices: 'Serviços relacionados',
  },

  home: {
    meta: {
      title: 'Valorem Systems — Consultoria estratégica e engenharia de software',
      description:
        'Entendemos o seu negócio antes de projetar a sua tecnologia. Consultoria, software customizado, automação, IA, análise de dados e integração de sistemas.',
    },
    hero: {
      eyebrow: 'Consultoria estratégica e engenharia de software',
      titleLine1: 'Primeiro o negócio.',
      titleLine2: 'Tecnologia com propósito.',
      description:
        'Entendemos o seu negócio antes de projetar a sua tecnologia. Criamos soluções de software customizadas que transformam desafios complexos em valor duradouro para o negócio.',
      primaryCta: 'Fale sobre seu projeto',
      secondaryCta: 'Conheça nossas capacidades',
      diagramTitle: 'Da complexidade à clareza',
      diagramDescription:
        'Os pontos dispersos à esquerda são organizados, alinhados a uma grade, montados em módulos e unidos em uma única linha que termina em um nó. As cinco etapas são negócio, análise, arquitetura, engenharia e valor.',
      stages: [
        { name: 'Negócio', note: 'A realidade como ela é' },
        { name: 'Análise', note: 'O que importa e por quê' },
        { name: 'Arquitetura', note: 'Uma estrutura adequada' },
        { name: 'Engenharia', note: 'Construído para durar' },
        { name: 'Valor', note: 'Medido por resultados' },
      ],
    },
    value: {
      title: 'Muito além do desenvolvimento de software.',
      intro:
        'Escrever código é o último passo, não o primeiro. Cada projeto combina três disciplinas, para que o sistema entregue responda à pergunta que o seu negócio realmente está fazendo.',
      pillars: [
        {
          title: 'Compreensão do negócio',
          text: 'Estudamos como a sua organização gera valor: processos, restrições, pessoas e dados. Os requisitos vêm da operação, não de suposições.',
        },
        {
          title: 'Pensamento estratégico',
          text: 'Decidimos o que vale a pena construir, em que ordem e por quê. As prioridades são definidas por impacto, risco e custo, e acordadas com você antes de a engenharia começar.',
        },
        {
          title: 'Engenharia de software',
          text: 'Projetamos e construímos sistemas confiáveis, seguros e de fácil manutenção, com uma arquitetura escolhida para o seu contexto, e não por modismo.',
        },
      ],
      convergence: 'Uma solução coerente',
    },
    capabilities: {
      title: 'Capacidades que geram valor.',
      intro:
        'Seis linhas de negócio, um único método. A consultoria é a base: ela define o que as outras cinco devem construir.',
      foundation: 'Base',
    },
    methodology: {
      title: 'Do entendimento ao impacto.',
      intro:
        'Um método de seis etapas que mantém cada decisão de tecnologia ligada a resultados de negócio, com um ponto de decisão claro ao final de cada etapa.',
      cta: 'Veja como trabalhamos',
    },
    solutions: {
      title: 'Desafios reais de negócio. Soluções sob medida.',
      intro:
        'Sistemas desenhados em torno de uma operação específica. Cada um parte de um problema de negócio e termina em um software projetado para resolvê-lo.',
      note: 'Todos os exemplos são conceituais. Eles ilustram o que podemos projetar; não são projetos de clientes.',
      items: [
        {
          title: 'Plataformas de gestão corporativa',
          text: 'Uma única plataforma para os processos, aprovações e registros que hoje vivem em planilhas e e-mails.',
        },
        {
          title: 'Painéis executivos',
          text: 'Os indicadores que a liderança realmente usa, consolidados a partir dos sistemas de origem e atualizados automaticamente.',
        },
        {
          title: 'Sistemas de análise financeira',
          text: 'Fluxo de caixa, margens e cenários modelados sobre a sua própria estrutura financeira, e não sobre um modelo genérico.',
        },
        {
          title: 'Processamento inteligente de documentos',
          text: 'Documentos classificados e dados-chave extraídos automaticamente, com pessoas revisando apenas as exceções.',
        },
        {
          title: 'Automação de fluxos operacionais',
          text: 'Etapas repetitivas e baseadas em regras executadas pelo sistema, com cada passagem visível e rastreável.',
        },
        {
          title: 'Plataformas de integração empresarial',
          text: 'Seus sistemas trocando dados de forma confiável por meio de interfaces bem definidas, em vez de redigitação manual.',
        },
      ],
      cta: 'Explore conceitos de solução',
    },
    differentiators: {
      title: 'A tecnologia não é o ponto de partida. O seu negócio é.',
      intro: 'O que muda quando um projeto parte do negócio, e não de uma tecnologia.',
      items: [
        {
          title: 'Metodologia orientada ao negócio',
          text: 'Todo projeto começa pelo entendimento da operação, dos objetivos e das restrições. A tecnologia é escolhida depois, para servi-los.',
        },
        {
          title: 'Soluções customizadas',
          text: 'Projetamos para os seus processos e os seus dados. Quando um produto existente atende melhor do que um software customizado, nós dizemos.',
        },
        {
          title: 'Alinhamento estratégico da tecnologia',
          text: 'Cada decisão técnica pode ser rastreada até um objetivo de negócio, de modo que o investimento segue as prioridades.',
        },
        {
          title: 'Decisões de tecnologia independentes',
          text: 'As recomendações se baseiam nos seus requisitos, custos e riscos, e não em um fornecedor preferido ou em uma única tecnologia.',
        },
        {
          title: 'Arquiteturas escaláveis',
          text: 'Os sistemas são projetados para crescer em usuários, dados e escopo sem precisar ser reconstruídos.',
        },
        {
          title: 'Geração de valor no longo prazo',
          text: 'Manutenção, propriedade e custo total são considerados desde o início, e não apenas a primeira versão.',
        },
        {
          title: 'Segurança desde a concepção',
          text: 'Segurança, privacidade e controle de acesso são requisitos desde o primeiro dia, e não um checklist final.',
        },
      ],
    },
    philosophy: {
      title: 'Tecnologia escolhida para cada desafio.',
      intro:
        'Não partimos de uma tecnologia favorita. Cada decisão de tecnologia é avaliada segundo sete critérios, no contexto do seu negócio.',
      criteria: [
        {
          title: 'Requisitos de negócio',
          text: 'Ela resolve o problema que definimos, para as pessoas que vão usá-la?',
        },
        {
          title: 'Segurança',
          text: 'Ela protege os dados e o acesso no nível que a sua operação e a regulação exigem?',
        },
        {
          title: 'Escalabilidade',
          text: 'Ela suportará o crescimento de usuários, dados e transações sem um redesenho?',
        },
        {
          title: 'Manutenibilidade',
          text: 'A sua equipe, ou outra equipe, conseguirá entendê-la, operá-la e modificá-la daqui a alguns anos?',
        },
        {
          title: 'Interoperabilidade',
          text: 'Ela troca dados de forma limpa com os sistemas que você já tem?',
        },
        {
          title: 'Desempenho',
          text: 'Ela é rápida e confiável o suficiente para o uso real que terá?',
        },
        {
          title: 'Custo total de propriedade',
          text: 'Quanto custará construí-la, operá-la, licenciá-la e evoluí-la ao longo de toda a sua vida?',
        },
      ],
    },
    insights: {
      title: 'Artigos',
      intro:
        'Perspectivas sobre análise de negócios, transformação digital e o uso prático da tecnologia.',
      cta: 'Todos os artigos',
    },
    finalCta: {
      title: 'Vamos construir o que o seu negócio precisa.',
      description:
        'Toda solução tecnológica relevante começa com um entendimento melhor do negócio.',
      cta: 'Iniciar uma conversa',
    },
  },

  methodology: {
    activitiesLabel: 'O que fazemos',
    outputsLabel: 'O que você recebe',
    benefitLabel: 'Benefício para o negócio',
    steps: [
      {
        name: 'Descobrir',
        summary:
          'Mergulhamos no seu negócio: objetivos, operação, partes interessadas e o problema por trás da solicitação.',
        benefit:
          'As decisões partem de fatos sobre o seu negócio, e não de uma preferência tecnológica.',
        activities: [
          'Entrevistas com as partes interessadas',
          'Revisão de objetivos e restrições',
          'Inventário dos sistemas e dados atuais',
        ],
        outputs: ['Definição do problema', 'Critérios de sucesso acordados com você'],
      },
      {
        name: 'Analisar',
        summary:
          'Mapeamos processos, dados e sistemas, identificamos onde esforço e valor se perdem e definimos requisitos verificáveis.',
        benefit:
          'Você enxerga o problema real e o seu custo antes de se comprometer com uma solução.',
        activities: [
          'Mapeamento dos processos atuais',
          'Avaliação de dados e integrações',
          'Engenharia de requisitos',
        ],
        outputs: ['Mapas de processos', 'Requisitos priorizados e verificáveis'],
      },
      {
        name: 'Arquitetar',
        summary:
          'Projetamos a solução: escopo, arquitetura, integrações, segurança e um roadmap em fases, com as escolhas e renúncias explícitas.',
        benefit:
          'O investimento é planejado, priorizado e dimensionado conforme o valor que deve gerar.',
        activities: [
          'Desenho da solução e da arquitetura',
          'Considerações de segurança e conformidade',
          'Avaliação entre construir e comprar',
        ],
        outputs: ['Blueprint de arquitetura', 'Roadmap em fases e estimativa'],
      },
      {
        name: 'Construir',
        summary:
          'Construímos em incrementos curtos e visíveis, com testes automatizados, revisão de código e documentação desde a primeira iteração.',
        benefit: 'O progresso é demonstrável a cada etapa, e os riscos aparecem cedo.',
        activities: [
          'Desenvolvimento iterativo',
          'Testes automatizados e revisão de código',
          'Integração e entrega contínuas',
        ],
        outputs: ['Software funcional em incrementos', 'Documentação técnica'],
      },
      {
        name: 'Validar',
        summary:
          'Verificamos a solução em relação aos requisitos, com usuários, dados e fluxos reais, antes de colocá-la em produção.',
        benefit: 'O sistema é comprovado na sua operação, e não apenas em um ambiente de testes.',
        activities: [
          'Testes de aceitação em relação aos requisitos',
          'Testes com usuários em fluxos reais',
          'Verificação de desempenho e segurança',
        ],
        outputs: ['Versão validada', 'Plano de entrada em produção'],
      },
      {
        name: 'Evoluir',
        summary:
          'Medimos resultados, apoiamos a adoção e aprimoramos o sistema à medida que o negócio muda.',
        benefit:
          'A solução acompanha o ritmo do seu negócio em vez de se tornar o próximo sistema legado.',
        activities: [
          'Apoio à adoção e treinamento',
          'Acompanhamento dos indicadores acordados',
          'Backlog de melhoria contínua',
        ],
        outputs: ['Revisão de resultados', 'Roadmap de evolução'],
      },
    ],
  },

  servicesPage: {
    meta: {
      title: 'Serviços — Valorem Systems',
      description:
        'Consultoria de negócios e tecnologia, software customizado, automação de processos, inteligência artificial, análise de dados e integração de sistemas.',
    },
    title: 'Serviços',
    heading: 'Seis capacidades. Um ponto de partida.',
    intro:
      'Cada linha de negócio pode ser contratada separadamente, mas todas foram pensadas para trabalhar juntas: a consultoria define o problema, e as outras cinco constroem e conectam a resposta.',
    startTitle: 'Como um projeto começa',
    startText:
      'Os projetos começam com uma etapa de descoberta de escopo limitado. Ela produz uma definição clara do problema, prioridades e um roadmap, para que você decida o próximo investimento com todas as informações.',
    startCta: 'Conheça nossa metodologia',
  },

  serviceLabels: {
    challenges: 'Desafios de negócio',
    capabilities: 'Capacidades',
    solutions: 'Soluções ilustrativas',
    solutionsNote:
      'Ilustrações do que esta capacidade pode produzir. São conceituais, não projetos de clientes.',
    benefits: 'Benefícios potenciais',
    approach: 'Como trabalhamos',
    faq: 'Perguntas frequentes',
    otherServices: 'Outras linhas de negócio',
  },

  services: {
    consulting: {
      meta: {
        title: 'Consultoria de negócios e tecnologia — Valorem Systems',
        description:
          'Análise de negócios, mapeamento de processos, engenharia de requisitos e estratégia de tecnologia, para que cada investimento em tecnologia parta de um entendimento claro do seu negócio.',
      },
      name: 'Consultoria de negócios e tecnologia',
      tagline: 'Clareza antes do investimento.',
      summary:
        'Entender processos, definir requisitos e estabelecer uma estratégia de tecnologia antes de comprometer orçamento.',
      intro:
        'Antes de construir qualquer sistema, analisamos como o seu negócio opera, onde o valor é criado ou perdido e o que a tecnologia deve, e não deve, fazer a respeito. O resultado é um plano claro e priorizado, que você pode executar conosco ou com qualquer outro parceiro.',
      challenges: [
        {
          title: 'Requisitos pouco claros',
          text: 'Os projetos começam a partir de um pedido de software, e não de um problema definido, e o escopo muda o tempo todo.',
        },
        {
          title: 'Processos que ninguém enxerga por inteiro',
          text: 'O trabalho atravessa áreas, planilhas e e-mails; ninguém tem a visão completa de como ele realmente flui.',
        },
        {
          title: 'Decisões de tecnologia sem estratégia',
          text: 'As ferramentas são adquiridas uma a uma, gerando sobreposições, lacunas e custos difíceis de justificar.',
        },
        {
          title: 'Transformações que travam',
          text: 'As iniciativas digitais perdem força porque prioridades, responsáveis e resultados esperados nunca foram explicitados.',
        },
      ],
      capabilities: [
        {
          title: 'Análise de negócios',
          text: 'Estudo estruturado de objetivos, operação, partes interessadas e restrições.',
        },
        {
          title: 'Mapeamento de processos',
          text: 'Documentação dos processos atuais, passagens e pontos de decisão, como de fato acontecem.',
        },
        {
          title: 'Avaliação de processos de negócio',
          text: 'Identificação de gargalos, retrabalho, riscos e oportunidades de automação.',
        },
        {
          title: 'Engenharia de requisitos',
          text: 'Requisitos claros, priorizados e verificáveis, a partir dos quais as equipes podem construir e testar.',
        },
        {
          title: 'Estratégia de tecnologia',
          text: 'Orientação sobre o que construir, comprar, integrar ou descontinuar, alinhada aos objetivos do negócio.',
        },
        {
          title: 'Eficiência operacional',
          text: 'Recomendações para reduzir esforço manual, atrasos e erros na operação do dia a dia.',
        },
        {
          title: 'Transformação digital',
          text: 'Planejamento da mudança organizacional e tecnológica em fases que o negócio consiga absorver.',
        },
        {
          title: 'Roadmaps de tecnologia',
          text: 'Iniciativas sequenciadas, com dependências, estimativas e pontos de decisão.',
        },
      ],
      solutions: [
        {
          title: 'Diagnóstico operacional',
          text: 'Uma avaliação estruturada de uma área do negócio, que termina com processos mapeados, problemas documentados e recomendações priorizadas.',
        },
        {
          title: 'Especificação de requisitos para um novo sistema',
          text: 'Uma descrição completa e testável do que um sistema deve fazer, pronta para a sua equipe interna, um fornecedor ou os nossos engenheiros.',
        },
        {
          title: 'Roadmap de tecnologia',
          text: 'Um plano em fases que liga iniciativas a objetivos de negócio, com dependências, estimativas e pontos de decisão.',
        },
      ],
      benefits: [
        {
          title: 'Menor risco nos projetos',
          text: 'Problemas e requisitos são definidos antes de o orçamento ser comprometido com desenvolvimento.',
        },
        {
          title: 'Investimento focado',
          text: 'Os recursos vão para as iniciativas com maior impacto esperado.',
        },
        {
          title: 'Entendimento compartilhado',
          text: 'Liderança, operação e equipes de tecnologia trabalham a partir da mesma visão do problema.',
        },
        {
          title: 'Liberdade de escolha',
          text: 'As entregas são redigidas para poderem ser usadas com qualquer parceiro de implementação.',
        },
      ],
      approach: [
        {
          title: 'Enquadrar',
          text: 'Acordar objetivos, escopo, partes interessadas e como o sucesso será medido.',
        },
        {
          title: 'Investigar',
          text: 'Entrevistas, observação e análise de dados para entender a situação atual.',
        },
        {
          title: 'Sintetizar',
          text: 'Mapas de processos, constatações e opções, cada uma com seus custos, riscos e benefícios esperados.',
        },
        {
          title: 'Recomendar',
          text: 'Um plano priorizado e requisitos, prontos para decisão e execução.',
        },
      ],
      faq: [
        {
          q: 'Precisamos contratar vocês para o desenvolvimento depois da etapa de consultoria?',
          a: 'Não. As entregas da consultoria são redigidas para que possam ser usadas pela sua equipe interna ou por qualquer fornecedor que você escolher. Se quiser que continuemos, o mesmo conhecimento segue diretamente para a engenharia.',
        },
        {
          q: 'Quanto tempo dura um projeto de consultoria?',
          a: 'Depende do escopo e da disponibilidade da sua equipe. Duração, entregas e pontos de controle são acordados por escrito antes do início.',
        },
        {
          q: 'O que vocês precisam da nossa equipe?',
          a: 'Acesso às pessoas que executam os processos, aos documentos e dados relevantes e a um patrocinador com poder de decisão. As entrevistas são planejadas para interferir o mínimo possível no trabalho diário.',
        },
        {
          q: 'Vocês podem avaliar um sistema existente, em vez de uma nova ideia?',
          a: 'Sim. Avaliamos um sistema atual em relação às necessidades do negócio e recomendamos se ele deve ser aprimorado, integrado, substituído ou descontinuado.',
        },
      ],
      cta: {
        title: 'Comece com clareza.',
        text: 'Conte-nos qual decisão ou problema você tem pela frente. Vamos sugerir o menor projeto capaz de respondê-lo.',
      },
    },

    software: {
      meta: {
        title: 'Desenvolvimento de software customizado — Valorem Systems',
        description:
          'Aplicações corporativas, plataformas internas, portais de clientes e sistemas de fluxo de trabalho projetados em torno dos seus processos, dados e usuários.',
      },
      name: 'Desenvolvimento de software customizado',
      tagline: 'Software desenhado em torno da sua operação.',
      summary:
        'Aplicações corporativas, portais e plataformas internas projetados para a forma como o seu negócio funciona.',
      intro:
        'Quando produtos prontos obrigam o seu negócio a se adaptar a eles, o software customizado pode fazer o contrário. Projetamos e construímos aplicações em torno dos seus processos, dados e usuários, com a disciplina de engenharia exigida por sistemas que precisam funcionar de forma confiável por anos.',
      challenges: [
        {
          title: 'Ferramentas genéricas, processos específicos',
          text: 'O software de prateleira cobre o caso comum e deixa os seus processos diferenciais em planilhas.',
        },
        {
          title: 'Planilhas fazendo papel de sistema',
          text: 'Operações críticas dependem de arquivos frágeis, difíceis de auditar e de escalar.',
        },
        {
          title: 'Legado que trava a mudança',
          text: 'Sistemas antigos são caros de manter e atrasam cada nova iniciativa.',
        },
        {
          title: 'Experiências desconectadas',
          text: 'Clientes, parceiros e colaboradores usam canais diferentes que não compartilham informações.',
        },
      ],
      capabilities: [
        {
          title: 'Aplicações corporativas',
          text: 'Aplicações robustas para a operação principal, projetadas para confiabilidade e longa vida útil.',
        },
        {
          title: 'Sistemas de negócio customizados',
          text: 'Software que traduz com precisão as suas regras, fluxos de trabalho e modelo de dados.',
        },
        {
          title: 'Aplicações web',
          text: 'Aplicações rápidas, acessíveis e seguras, que funcionam em qualquer navegador moderno.',
        },
        {
          title: 'Plataformas corporativas internas',
          text: 'Ferramentas que dão às equipes um único lugar para trabalhar, decidir e manter registros.',
        },
        {
          title: 'Sistemas de gestão',
          text: 'Sistemas para planejar, controlar e acompanhar operações, projetos ou ativos.',
        },
        {
          title: 'Portais de clientes',
          text: 'Acesso de autoatendimento para que os clientes consultem informações, façam solicitações e obtenham documentos.',
        },
        {
          title: 'Sistemas de gestão de fluxos de trabalho',
          text: 'Fluxos estruturados com papéis, aprovações, prazos e rastreabilidade completa.',
        },
        {
          title: 'Aplicações de negócio especializadas',
          text: 'Soluções para processos próprios do seu setor ou modelo de negócio.',
        },
      ],
      solutions: [
        {
          title: 'Plataforma de gestão de operações',
          text: 'Substitui planilhas desconectadas por um único sistema para solicitações, aprovações e registros, com acesso por perfil.',
        },
        {
          title: 'Portal de autoatendimento para clientes',
          text: 'Permite que os clientes acompanhem pedidos, baixem documentos e abram solicitações sem precisar acionar a sua equipe.',
        },
        {
          title: 'Sistema de controle de projetos',
          text: 'Acompanha atividades, recursos e custos por projeto, com informações consolidadas para a gestão.',
        },
      ],
      benefits: [
        {
          title: 'Aderência, não concessões',
          text: 'O sistema segue os seus processos, em vez de forçar soluções improvisadas.',
        },
        {
          title: 'Controle do roadmap',
          text: 'As funcionalidades são priorizadas pelo seu negócio, e não pelo calendário de versões de um fornecedor.',
        },
        {
          title: 'Dados confiáveis',
          text: 'Uma única fonte da verdade, com validação no momento da entrada.',
        },
        {
          title: 'Espaço para crescer',
          text: 'Uma arquitetura pensada para receber novos usuários, módulos e integrações ao longo do tempo.',
        },
      ],
      approach: [
        {
          title: 'Especificar',
          text: 'Requisitos, jornadas de usuário e modelo de dados validados com as pessoas que vão usar o sistema.',
        },
        {
          title: 'Projetar',
          text: 'Arquitetura, protótipos de interface e um plano de entregas incrementais.',
        },
        {
          title: 'Construir',
          text: 'Desenvolvimento iterativo com testes automatizados, revisão de código e demonstrações regulares.',
        },
        {
          title: 'Implantar e apoiar',
          text: 'Entrada em produção controlada, treinamento, documentação e suporte conforme acordado.',
        },
      ],
      faq: [
        {
          q: 'Quando um software customizado é melhor do que um produto pronto?',
          a: 'Quando o processo é uma fonte de diferenciação, quando os produtos disponíveis exigiriam muita customização ou quando as necessidades de integração são complexas. Em muitos casos um produto pronto é a resposta certa, e nós diremos isso.',
        },
        {
          q: 'Quais tecnologias vocês usam?',
          a: 'As tecnologias são escolhidas para cada projeto de acordo com requisitos, segurança, escalabilidade, manutenibilidade, interoperabilidade, desempenho e custo total de propriedade. Os motivos de cada escolha são documentados.',
        },
        {
          q: 'Quem mantém o software depois da entrega?',
          a: 'Você decide: a sua equipe interna, com documentação completa e transferência de conhecimento, ou a nossa equipe, sob um acordo de suporte definido previamente.',
        },
        {
          q: 'Como o orçamento é controlado?',
          a: 'O escopo é definido antes do início do desenvolvimento, entregue em incrementos priorizados e revisado a cada etapa, para que as mudanças fiquem visíveis e sejam decididas de forma consciente.',
        },
      ],
      cta: {
        title: 'Construa um software que se encaixe.',
        text: 'Descreva o processo ou o sistema de que você precisa. Vamos começar entendendo o negócio por trás dele.',
      },
    },

    automation: {
      meta: {
        title: 'Automação de processos de negócio — Valorem Systems',
        description:
          'Automação de fluxos de trabalho, documentos, regras e relatórios que elimina o trabalho repetitivo e mantém cada etapa rastreável.',
      },
      name: 'Automação de processos de negócio',
      tagline: 'Deixe os sistemas fazerem o trabalho repetitivo.',
      summary:
        'Automatizar fluxos de trabalho, documentos e relatórios baseados em regras, para que as pessoas se concentrem nas decisões.',
      intro:
        'Muitos processos dependem de pessoas copiando dados entre sistemas, cobrando aprovações e montando relatórios à mão. Identificamos quais etapas devem ser automatizadas, desenhamos as regras com você e implementamos uma automação confiável, auditável e fácil de alterar.',
      challenges: [
        {
          title: 'Redigitação manual',
          text: 'Os mesmos dados são digitados em vários sistemas, com atrasos e erros a cada etapa.',
        },
        {
          title: 'Aprovações que travam',
          text: 'As solicitações ficam paradas em caixas de entrada, sem visibilidade de status ou de responsável.',
        },
        {
          title: 'Relatórios feitos à mão',
          text: 'Relatórios recorrentes levam dias para ser montados e chegam desatualizados.',
        },
        {
          title: 'Regras que só existem na cabeça das pessoas',
          text: 'As regras de negócio são aplicadas de forma inconsistente porque não estão documentadas nem são garantidas pelo sistema.',
        },
      ],
      capabilities: [
        {
          title: 'Automação de fluxos de trabalho',
          text: 'Fluxos de várias etapas com papéis, condições, prazos e notificações.',
        },
        {
          title: 'Orquestração de processos',
          text: 'Coordenação de tarefas entre pessoas, sistemas e áreas.',
        },
        {
          title: 'Automação de documentos',
          text: 'Geração, encaminhamento e arquivamento de documentos a partir de dados estruturados.',
        },
        {
          title: 'Automação de regras de negócio',
          text: 'Regras definidas uma vez, aplicadas de forma consistente e alteradas sem reescrever o processo.',
        },
        {
          title: 'Relatórios automatizados',
          text: 'Relatórios recorrentes gerados e distribuídos no prazo a partir dos dados de origem.',
        },
        {
          title: 'Automação operacional',
          text: 'Tarefas operacionais rotineiras executadas pelo sistema, com as exceções encaminhadas a pessoas.',
        },
        {
          title: 'Integração de processos de negócio',
          text: 'Processos de ponta a ponta conectados entre os sistemas que os suportam.',
        },
      ],
      solutions: [
        {
          title: 'Fluxo de aprovações',
          text: 'Solicitações de compra, despesas ou contratos encaminhadas por regras, com o status visível para todos os envolvidos.',
        },
        {
          title: 'Relatório mensal automatizado',
          text: 'Dados coletados dos sistemas de origem e um relatório padrão gerado e entregue no prazo.',
        },
        {
          title: 'Orquestração de onboarding',
          text: 'Tarefas para um novo cliente, fornecedor ou colaborador disparadas e acompanhadas entre as áreas.',
        },
      ],
      benefits: [
        {
          title: 'Tempo para trabalhos de maior valor',
          text: 'As pessoas passam menos tempo transcrevendo dados e cobrando retornos.',
        },
        { title: 'Consistência', text: 'As regras são aplicadas da mesma forma, sempre.' },
        { title: 'Rastreabilidade', text: 'Cada etapa fica registrada: quem fez o quê, e quando.' },
        {
          title: 'Ciclos mais curtos',
          text: 'O trabalho avança assim que está pronto, sem esperar passagens manuais.',
        },
      ],
      approach: [
        {
          title: 'Mapear',
          text: 'Documentar o processo atual, seus volumes, exceções e regras.',
        },
        {
          title: 'Selecionar',
          text: 'Identificar as etapas em que a automação é confiável e vale a pena, e as que devem continuar humanas.',
        },
        {
          title: 'Automatizar',
          text: 'Implementar fluxos, regras e integrações com monitoramento e tratamento de erros.',
        },
        {
          title: 'Medir',
          text: 'Acompanhar tempos de ciclo, volumes e exceções para continuar refinando o processo.',
        },
      ],
      faq: [
        {
          q: 'Quais processos são bons candidatos à automação?',
          a: 'Processos repetitivos, baseados em regras, frequentes e apoiados em dados digitais. Cada candidato é avaliado quanto à viabilidade e ao benefício esperado antes de ser recomendado.',
        },
        {
          q: 'A automação vai substituir a nossa equipe?',
          a: 'A automação se concentra em tarefas repetitivas. O objetivo é liberar as pessoas para trabalhos que exigem julgamento, relacionamento e conhecimento; como essa capacidade será usada é uma decisão de negócio.',
        },
        {
          q: 'O que acontece quando um caso não se encaixa nas regras?',
          a: 'As exceções são encaminhadas a uma pessoa, com o contexto necessário para decidir. Desenhar o tratamento de exceções faz parte de toda automação.',
        },
        {
          q: 'Vocês conseguem automatizar processos que usam os nossos sistemas atuais?',
          a: 'Em geral, sim: por meio de APIs, plataformas de integração ou, quando não existe interface, outros métodos controlados. As opções são avaliadas durante a análise.',
        },
      ],
      cta: {
        title: 'Automatize o que deveria ser automático.',
        text: 'Conte-nos qual processo leva mais tempo do que deveria.',
      },
    },

    ai: {
      meta: {
        title: 'Inteligência artificial e soluções inteligentes — Valorem Systems',
        description:
          'IA corporativa, assistentes, processamento inteligente de documentos e apoio à decisão, aplicados a problemas de negócio definidos, com segurança e supervisão humana.',
      },
      name: 'Inteligência artificial e soluções inteligentes',
      tagline: 'IA prática, aplicada onde gera retorno.',
      summary:
        'Assistentes, inteligência documental e apoio à decisão construídos sobre os seus dados, com supervisão humana.',
      intro:
        'A inteligência artificial gera valor quando é aplicada a um problema de negócio bem definido, com dados confiáveis e controles claros. Ajudamos você a identificar esses problemas, avaliar se a IA é a ferramenta certa e construir soluções seguras, mensuráveis e supervisionadas por pessoas.',
      challenges: [
        {
          title: 'Entusiasmo sem caso de uso',
          text: 'Pressão para "fazer algo com IA" sem um problema definido nem um resultado esperado.',
        },
        {
          title: 'Conhecimento preso em documentos',
          text: 'Políticas, contratos e procedimentos são difíceis de consultar e aplicados de forma inconsistente.',
        },
        {
          title: 'Informação não estruturada',
          text: 'E-mails, formulários e documentos precisam ser lidos manualmente antes que qualquer ação seja tomada.',
        },
        {
          title: 'Risco e confiança',
          text: 'Preocupações com privacidade, precisão e responsabilidade travam a adoção.',
        },
      ],
      capabilities: [
        {
          title: 'Soluções corporativas de IA',
          text: 'Componentes de IA integrados aos sistemas e processos do negócio, e não experimentos isolados.',
        },
        {
          title: 'Assistentes com IA',
          text: 'Assistentes que respondem perguntas e apoiam tarefas usando as informações aprovadas pela sua empresa.',
        },
        {
          title: 'Processamento inteligente de documentos',
          text: 'Classificação e extração de dados de documentos, com revisão humana quando necessário.',
        },
        {
          title: 'Integração de IA generativa',
          text: 'Modelos de linguagem conectados aos seus sistemas, com controles de acesso e políticas de uso.',
        },
        {
          title: 'Sistemas de conhecimento corporativo',
          text: 'Busca no conhecimento interno, com referências às fontes originais.',
        },
        {
          title: 'Sistemas de apoio à decisão',
          text: 'Análises e recomendações que ajudam as pessoas a decidir, com o raciocínio visível.',
        },
        {
          title: 'Automação inteligente de processos',
          text: 'Automação capaz de lidar com entradas não estruturadas, como textos e documentos.',
        },
      ],
      solutions: [
        {
          title: 'Assistente de conhecimento interno',
          text: 'Responde às perguntas dos colaboradores sobre políticas e procedimentos, citando os documentos de origem.',
        },
        {
          title: 'Automação da entrada de documentos',
          text: 'Lê os documentos recebidos, extrai os campos principais e os encaminha, enviando os casos duvidosos para revisão humana.',
        },
        {
          title: 'Triagem de solicitações de clientes',
          text: 'Classifica as solicitações recebidas por assunto e urgência e sugere um rascunho de resposta para revisão.',
        },
      ],
      benefits: [
        {
          title: 'Acesso mais rápido ao conhecimento',
          text: 'As pessoas encontram respostas nos seus próprios documentos, sem vasculhar pastas.',
        },
        {
          title: 'Menos leitura manual',
          text: 'O tratamento rotineiro de documentos é automatizado; as pessoas se concentram nas exceções.',
        },
        {
          title: 'Decisões mais bem informadas',
          text: 'As informações relevantes são resumidas e apresentadas no momento da decisão.',
        },
        {
          title: 'Adoção controlada',
          text: 'Políticas claras, controle de acesso e supervisão humana desde o início.',
        },
      ],
      approach: [
        {
          title: 'Qualificar',
          text: 'Definir o caso de uso, os critérios de sucesso, os dados disponíveis e os riscos.',
        },
        {
          title: 'Prototipar',
          text: 'Testar a viabilidade com dados representativos, medindo a qualidade em relação aos critérios acordados.',
        },
        {
          title: 'Integrar',
          text: 'Conectar a solução aos seus sistemas com segurança, registro de atividades e revisão humana.',
        },
        {
          title: 'Monitorar',
          text: 'Acompanhar qualidade, uso e custo, e ajustar conforme os modelos e as necessidades mudam.',
        },
      ],
      faq: [
        {
          q: 'Os nossos dados são usados para treinar modelos públicos?',
          a: 'As soluções são projetadas para que os seus dados sejam processados somente nas condições que você aprovar. Revisamos os termos de tratamento de dados de cada fornecedor e preferimos opções que excluam o treinamento com os seus dados, quando o fornecedor as oferece.',
        },
        {
          q: 'Como vocês lidam com respostas incorretas?',
          a: 'A qualidade é medida em casos representativos antes da entrada em produção, as respostas se baseiam nas suas fontes, com referências, e as pessoas continuam no circuito nas decisões importantes.',
        },
        {
          q: 'Precisamos de grandes volumes de dados?',
          a: 'Nem sempre. Muitas aplicações úteis se apoiam em documentos existentes e em modelos pré-treinados. As necessidades de dados são avaliadas na qualificação.',
        },
        {
          q: 'Como sabemos se a IA vale a pena no nosso caso?',
          a: 'Começamos com um protótipo limitado e critérios de sucesso acordados. Se os resultados não justificarem o investimento, a nossa recomendação é não seguir adiante.',
        },
      ],
      cta: {
        title: 'Encontre o caso de uso de IA que importa.',
        text: 'Descreva o processo ou a decisão que você quer melhorar, e avaliaremos se a IA é a ferramenta certa.',
      },
    },

    data: {
      meta: {
        title: 'Análise de dados e business intelligence — Valorem Systems',
        description:
          'Dashboards executivos, business intelligence, análises financeiras e operacionais e apoio à decisão construídos sobre dados confiáveis e bem definidos.',
      },
      name: 'Análise de dados e business intelligence',
      tagline: 'Transforme dados operacionais em decisões.',
      summary:
        'Dashboards, relatórios e análises que dão à liderança indicadores confiáveis e oportunos.',
      intro:
        'A maioria das organizações já tem os dados de que precisa, espalhados por sistemas e planilhas. Nós os consolidamos, definimos os indicadores que importam e construímos análises em que a liderança e as equipes podem confiar e que usam todos os dias.',
      challenges: [
        {
          title: 'Várias versões da verdade',
          text: 'As áreas apresentam números diferentes para o mesmo indicador.',
        },
        {
          title: 'Relatórios que chegam tarde',
          text: 'As informações são compiladas manualmente e estão desatualizadas quando as decisões são tomadas.',
        },
        {
          title: 'Dados sem significado',
          text: 'Os dashboards mostram muitos gráficos, mas não respondem às perguntas que a liderança faz.',
        },
        {
          title: 'Pouca confiança nos números',
          text: 'Definições inconsistentes e problemas de qualidade levam as pessoas de volta às suas próprias planilhas.',
        },
      ],
      capabilities: [
        {
          title: 'Dashboards executivos',
          text: 'Uma visão concisa dos indicadores que orientam as decisões da liderança.',
        },
        {
          title: 'Plataformas de business intelligence',
          text: 'Modelos de dados consolidados e análise self-service para as equipes de negócio.',
        },
        {
          title: 'Análise financeira',
          text: 'Análise de receitas, custos, margens e fluxo de caixa no nível de detalhe de que você precisa.',
        },
        {
          title: 'Análise operacional',
          text: 'Monitoramento de volumes, tempos de ciclo, qualidade e capacidade.',
        },
        {
          title: 'Visualização de dados',
          text: 'Gráficos e interfaces projetados para clareza e leitura rápida.',
        },
        {
          title: 'Relatórios gerenciais',
          text: 'Relatórios padrão gerados de forma automática e consistente.',
        },
        {
          title: 'Indicadores de desempenho',
          text: 'Definições de KPIs acordadas com o negócio, com fórmulas e fontes documentadas.',
        },
        {
          title: 'Ferramentas de apoio à decisão',
          text: 'Análises de cenários e simulações para comparar opções antes de decidir.',
        },
      ],
      solutions: [
        {
          title: 'Painel de indicadores executivos',
          text: 'Indicadores-chave de finanças, vendas e operações, atualizados automaticamente, com detalhamento até o nível de transação.',
        },
        {
          title: 'Análise do desempenho financeiro',
          text: 'Análise de margens e custos por produto, cliente ou unidade de negócio, construída sobre o seu plano de contas.',
        },
        {
          title: 'Monitoramento operacional',
          text: 'Uma visão diária de volumes, atrasos e gargalos, com alertas quando os limites são ultrapassados.',
        },
      ],
      benefits: [
        {
          title: 'Uma única versão da verdade',
          text: 'Definições e fontes compartilhadas para cada indicador.',
        },
        {
          title: 'Informação oportuna',
          text: 'Dados atualizados automaticamente, em vez de compilados à mão.',
        },
        { title: 'Foco', text: 'Apenas os indicadores que apoiam decisões reais.' },
        {
          title: 'Confiança',
          text: 'Cálculos documentados e verificações de qualidade dos dados.',
        },
      ],
      approach: [
        {
          title: 'Definir',
          text: 'Acordar as decisões a apoiar e os indicadores que as informam.',
        },
        {
          title: 'Consolidar',
          text: 'Conectar as fontes, modelar os dados e implementar verificações de qualidade.',
        },
        {
          title: 'Visualizar',
          text: 'Projetar dashboards e relatórios junto com os seus futuros usuários.',
        },
        {
          title: 'Adotar',
          text: 'Treinar os usuários, documentar as definições e refinar com base no uso real.',
        },
      ],
      faq: [
        {
          q: 'Com quais ferramentas de BI vocês trabalham?',
          a: 'As ferramentas são recomendadas com base nos seus sistemas atuais, licenças, competências e requisitos. Às vezes a resposta certa é uma plataforma de BI; às vezes, um dashboard incorporado a uma aplicação existente.',
        },
        {
          q: 'Os nossos dados estão desorganizados. Ainda assim podemos começar?',
          a: 'Sim. A qualidade dos dados é avaliada logo no início, e o plano inclui a limpeza e as regras necessárias para obter indicadores confiáveis.',
        },
        {
          q: 'Quem define os indicadores?',
          a: 'Você, com o nosso apoio. Conduzimos a definição de cada indicador, sua fórmula, fonte e responsável, e documentamos tudo.',
        },
        {
          q: 'Os dashboards podem ser atualizados automaticamente?',
          a: 'Sim. Pipelines de dados atualizam os indicadores com a frequência adequada a cada fonte e a cada decisão.',
        },
      ],
      cta: {
        title: 'Faça os seus dados responderem a perguntas reais.',
        text: 'Conte-nos quais decisões precisam de informações melhores.',
      },
    },

    integration: {
      meta: {
        title: 'Integração de sistemas e arquitetura — Valorem Systems',
        description:
          'Integração corporativa, APIs, arquitetura de software e modernização de legados para que os seus sistemas funcionem como um só e acompanhem o crescimento do negócio.',
      },
      name: 'Integração de sistemas e arquitetura',
      tagline: 'Sistemas que funcionam como um só.',
      summary:
        'APIs, integração e arquitetura que conectam os seus sistemas e os preparam para escalar.',
      intro:
        'O crescimento costuma acrescentar sistemas mais rápido do que os conecta. Projetamos arquiteturas e integrações que permitem às aplicações trocar dados de forma confiável, modernizamos plataformas legadas passo a passo e criamos uma base técnica para o que o negócio vai precisar em seguida.',
      challenges: [
        {
          title: 'Ilhas de dados',
          text: 'Cada sistema guarda uma parte da informação, e ninguém enxerga o todo.',
        },
        {
          title: 'Conexões ponto a ponto frágeis',
          text: 'Integrações improvisadas falham em silêncio e são difíceis de manter.',
        },
        {
          title: 'Limitações do legado',
          text: 'Plataformas antigas restringem a mudança, mas substituí-las todas de uma vez é arriscado demais.',
        },
        {
          title: 'Arquitetura que não escala',
          text: 'Desempenho e confiabilidade se degradam à medida que usuários e dados crescem.',
        },
      ],
      capabilities: [
        {
          title: 'Integração de sistemas corporativos',
          text: 'Troca confiável de dados entre ERP, CRM, sistemas financeiros e operacionais.',
        },
        {
          title: 'Desenvolvimento de APIs',
          text: 'APIs seguras e documentadas que expõem capacidades do negócio a outros sistemas.',
        },
        {
          title: 'Arquitetura de software',
          text: 'Desenho e revisão de arquitetura para sistemas novos e existentes.',
        },
        {
          title: 'Arquiteturas cloud-native',
          text: 'Soluções que usam serviços em nuvem para resiliência e elasticidade, quando apropriado.',
        },
        {
          title: 'Modernização de sistemas legados',
          text: 'Modernização incremental que reduz o risco e preserva o que funciona.',
        },
        {
          title: 'Interoperabilidade',
          text: 'Formatos de dados e interfaces baseados em padrões, que mantêm os sistemas substituíveis.',
        },
        {
          title: 'Projeto de sistemas escaláveis',
          text: 'Projetos que continuam rápidos e confiáveis à medida que a demanda cresce.',
        },
      ],
      solutions: [
        {
          title: 'Camada de integração entre sistemas centrais',
          text: 'Pedidos, clientes e dados financeiros sincronizados entre ERP, CRM e ferramentas operacionais.',
        },
        {
          title: 'API para parceiros',
          text: 'Acesso documentado e protegido para que os parceiros obtenham os dados e serviços de que precisam.',
        },
        {
          title: 'Modernização incremental de legado',
          text: 'Uma aplicação legada substituída gradualmente por componentes modernos, sem interromper a operação.',
        },
      ],
      benefits: [
        {
          title: 'Dados que fluem',
          text: 'Informação registrada uma única vez e disponível onde for necessária.',
        },
        {
          title: 'Menor risco operacional',
          text: 'Integrações monitoradas, com tratamento de erros em vez de falhas silenciosas.',
        },
        {
          title: 'Liberdade para evoluir',
          text: 'Sistemas podem ser substituídos ou adicionados sem reconstruir tudo.',
        },
        {
          title: 'Uma base para crescer',
          text: 'Uma arquitetura preparada para novos usuários, canais e volumes.',
        },
      ],
      approach: [
        {
          title: 'Avaliar',
          text: 'Mapear os sistemas atuais, os fluxos de dados, as interfaces e as restrições.',
        },
        {
          title: 'Projetar',
          text: 'Definir a arquitetura-alvo, os padrões de integração e o plano de transição.',
        },
        {
          title: 'Implementar',
          text: 'Construir integrações e APIs com testes automatizados, segurança e monitoramento.',
        },
        {
          title: 'Operar',
          text: 'Entregar com documentação e monitoramento, ou apoiar a operação mediante acordo.',
        },
      ],
      faq: [
        {
          q: 'Precisamos substituir os nossos sistemas legados?',
          a: 'Não necessariamente. Muitas vezes o melhor caminho é integrá-los, isolar as suas limitações e modernizar por etapas, seguindo as prioridades do negócio.',
        },
        {
          q: 'Vocês conseguem integrar sistemas de fornecedores diferentes?',
          a: 'Sim, desde que ofereçam algum tipo de interface: APIs, arquivos, bancos de dados ou mensageria. A viabilidade é confirmada durante a avaliação.',
        },
        {
          q: 'Vocês trabalham com ambientes em nuvem e locais?',
          a: 'Sim. A escolha depende dos seus requisitos de segurança, regulação, custo e da infraestrutura existente.',
        },
        {
          q: 'Como vocês tornam as integrações seguras?',
          a: 'Autenticação, autorização, criptografia em trânsito, validação de entradas, registro de atividades e acesso com privilégio mínimo fazem parte do projeto.',
        },
      ],
      cta: {
        title: 'Conecte aquilo que move o seu negócio.',
        text: 'Conte-nos quais sistemas precisam funcionar juntos.',
      },
    },
  },

  about: {
    meta: {
      title: 'Sobre — Valorem Systems',
      description:
        'A Valorem Systems é uma empresa de consultoria estratégica e engenharia de software. Entendemos o seu negócio antes de projetar a sua tecnologia.',
    },
    title: 'Sobre',
    statement: 'Entendemos o seu negócio antes de projetar a sua tecnologia.',
    intro:
      'A Valorem Systems combina inteligência de negócios, consultoria estratégica e engenharia de software para projetar soluções customizadas que transformam complexidade em valor mensurável para o negócio.',
    whoWeAre: {
      title: 'Quem somos',
      paragraphs: [
        'A Valorem Systems é uma empresa de consultoria de negócios, consultoria em tecnologia e desenvolvimento de software customizado. Trabalhamos com organizações que precisam de tecnologia a serviço de um propósito de negócio específico, e não de tecnologia por si só.',
        'Valorem vem do latim e se refere a valor, como na expressão ad valorem. Valor é também a medida que aplicamos a cada decisão que recomendamos.',
      ],
    },
    purpose: {
      title: 'Nosso propósito',
      text: 'Colocar a tecnologia a serviço do negócio: entender os problemas a fundo, decidir com disciplina e construir soluções que gerem valor duradouro.',
    },
    philosophy: {
      title: 'Nossa filosofia',
      paragraphs: [
        'O negócio é o ponto de partida. A tecnologia é o instrumento. O valor é o objetivo.',
        'Um bom software é consequência de um bom entendimento. Quando um problema está claramente definido, a solução certa costuma ser mais simples, mais barata e mais duradoura do que a imaginada no início.',
      ],
    },
    mission: {
      title: 'Missão',
      text: 'Transformar desafios de negócio em soluções tecnológicas inteligentes, confiáveis e customizadas.',
    },
    vision: {
      title: 'Visão',
      text: 'Ser um parceiro de tecnologia de confiança para organizações que buscam uma transformação de negócio significativa e sustentável.',
    },
    values: {
      title: 'Valores',
      items: [
        {
          title: 'Integridade',
          text: 'Recomendamos o que é certo para o cliente, inclusive quando isso significa construir menos.',
        },
        {
          title: 'Excelência',
          text: 'Mantemos a nossa análise e a nossa engenharia em padrões profissionais, e verificamos o nosso trabalho.',
        },
        {
          title: 'Curiosidade intelectual',
          text: 'Perguntamos o porquê antes do como, e continuamos aprendendo sobre cada negócio que atendemos.',
        },
        {
          title: 'Entendimento do negócio',
          text: 'Aprendemos a linguagem, as restrições e os objetivos de cada organização antes de propor soluções.',
        },
        {
          title: 'Disciplina de engenharia',
          text: 'Testes, revisão, documentação e segurança fazem parte do trabalho, não são extras.',
        },
        {
          title: 'Inovação com propósito',
          text: 'Adotamos novas tecnologias quando elas resolvem melhor um problema real.',
        },
        {
          title: 'Visão de longo prazo',
          text: 'Projetamos para os anos em que um sistema estará em uso, e não apenas para o seu lançamento.',
        },
        {
          title: 'Confidencialidade e confiança',
          text: 'Tratamos as informações, as estratégias e os dados dos nossos clientes com discrição.',
        },
      ],
    },
    approach: {
      title: 'Nossa abordagem: primeiro o negócio',
      text: 'Todo projeto segue o mesmo caminho: descobrir, analisar, arquitetar, construir, validar e evoluir. Cada etapa termina com uma decisão que você toma com todas as informações.',
      cta: 'Conheça nossa metodologia',
    },
  },

  approach: {
    meta: {
      title: 'Nossa metodologia — Valorem Systems',
      description:
        'Descobrir, analisar, arquitetar, construir, validar e evoluir: um método em seis etapas que liga cada decisão de tecnologia a um resultado de negócio.',
    },
    title: 'Nossa metodologia',
    heading: 'Do entendimento ao impacto.',
    intro:
      'O nosso método se apoia em uma ideia: as decisões sobre tecnologia devem ser tomadas com um entendimento claro do negócio. São seis etapas, cada uma com atividades, entregas e um ponto de decisão definidos.',
    principles: {
      title: 'Princípios de todo projeto',
      items: [
        {
          title: 'O problema antes da solução',
          text: 'Não propomos tecnologia até que o problema esteja entendido e acordado.',
        },
        {
          title: 'Passos pequenos e visíveis',
          text: 'O trabalho é entregue em incrementos que você pode ver, testar e redirecionar.',
        },
        {
          title: 'Escolhas explícitas',
          text: 'As opções são apresentadas com seus custos, riscos e benefícios, para que você possa escolher.',
        },
        {
          title: 'Pontos de decisão',
          text: 'Cada etapa termina com uma revisão, e você decide se e como continuar.',
        },
        {
          title: 'Transparência',
          text: 'Avanços, riscos e mudanças são comunicados abertamente e em linguagem simples.',
        },
      ],
    },
    cta: {
      title: 'Vamos começar pela descoberta.',
      text: 'Conte-nos o seu objetivo, e proporemos uma etapa de descoberta dimensionada para ele.',
      button: 'Iniciar uma conversa',
    },
  },

  solutionsPage: {
    meta: {
      title: 'Soluções — Valorem Systems',
      description:
        'Exemplos conceituais de sistemas que podemos projetar para gestão financeira e operacional, business intelligence, automação, documentos, IA, integração e apoio à decisão.',
    },
    title: 'Soluções',
    heading: 'Sistemas moldados em torno de problemas reais de negócio.',
    intro:
      'Os exemplos abaixo mostram os tipos de sistema que uma abordagem centrada no negócio pode produzir. Estão organizados por necessidade de negócio, e não por tecnologia.',
    note: 'Todos os exemplos desta página são conceituais. Ilustram o que podemos projetar; não são projetos de clientes nem descrevem resultados obtidos.',
    indexLabel: 'Categorias',
    problemLabel: 'Problema de negócio',
    conceptLabel: 'Conceito',
    includesLabel: 'Componentes típicos',
    categories: [
      {
        title: 'Gestão financeira',
        problem:
          'As informações financeiras são consolidadas à mão a partir de várias fontes, o que atrasa o fechamento e a análise.',
        concept: 'Plataforma de controle financeiro',
        includes: [
          'Consolidação de dados contábeis e operacionais',
          'Acompanhamento de fluxo de caixa e orçamento',
          'Análise de margens por produto, cliente ou unidade',
          'Simulação de cenários',
        ],
      },
      {
        title: 'Gestão operacional',
        problem:
          'Solicitações, aprovações e registros estão espalhados entre e-mails e planilhas, sem visibilidade de status.',
        concept: 'Plataforma de gestão de operações',
        includes: [
          'Fluxos de solicitação e aprovação',
          'Acesso por perfil',
          'Trilha de auditoria completa',
          'Relatórios operacionais',
        ],
      },
      {
        title: 'Business intelligence',
        problem:
          'A liderança recebe relatórios tardios e inconsistentes, que não respondem às suas perguntas.',
        concept: 'Painel de indicadores executivos',
        includes: [
          'Definições de KPIs acordadas',
          'Pipelines de dados automatizados',
          'Detalhamento do resumo até o detalhe',
          'Distribuição programada',
        ],
      },
      {
        title: 'Automação de fluxos de trabalho',
        problem: 'Etapas repetitivas consomem a capacidade da equipe e geram atrasos e erros.',
        concept: 'Fluxo automatizado de aprovação e atendimento',
        includes: [
          'Motor de regras de negócio',
          'Prazos e escalonamentos',
          'Notificações',
          'Tratamento de exceções',
        ],
      },
      {
        title: 'Gestão documental',
        problem: 'Contratos e registros são difíceis de localizar, versionar e controlar.',
        concept: 'Sistema de controle de documentos',
        includes: [
          'Repositório estruturado com metadados',
          'Versionamento e aprovações',
          'Regras de retenção',
          'Controle de permissões',
        ],
      },
      {
        title: 'Inteligência artificial',
        problem: 'As equipes passam horas lendo documentos e procurando informações.',
        concept: 'Assistente de conhecimento com inteligência documental',
        includes: [
          'Busca em fontes internas aprovadas',
          'Respostas com referência às fontes',
          'Extração de campos de documentos',
          'Revisão humana dos casos duvidosos',
        ],
      },
      {
        title: 'Integração de sistemas',
        problem: 'Os mesmos dados são registrados em vários sistemas, e os sistemas não coincidem.',
        concept: 'Hub de integração',
        includes: [
          'APIs e conectores',
          'Mapeamento e validação de dados',
          'Monitoramento e alertas',
          'Recuperação de erros',
        ],
      },
      {
        title: 'Apoio à decisão executiva',
        problem: 'Decisões estratégicas são tomadas sem comparar opções sobre dados consistentes.',
        concept: 'Ferramenta de análise de cenários',
        includes: [
          'Modelos baseados em direcionadores',
          'Comparação de cenários lado a lado',
          'Registro de premissas',
          'Resumos exportáveis',
        ],
      },
    ],
    cta: {
      title: 'Tem um problema que não se encaixa em nenhum destes?',
      text: 'Cada negócio é diferente. Conte-nos sobre o seu.',
    },
  },

  insights: {
    meta: {
      title: 'Artigos — Valorem Systems',
      description:
        'Artigos sobre análise de negócios, transformação digital, software customizado, business intelligence, inteligência artificial e automação.',
    },
    title: 'Artigos',
    intro:
      'Perspectivas sobre como as organizações podem tomar decisões melhores sobre tecnologia.',
    topicsLabel: 'Temas',
    categories: {
      'business-analysis': 'Análise de negócios',
      'digital-transformation': 'Transformação digital',
      'custom-software': 'Software customizado',
      'business-intelligence': 'Business intelligence',
      'artificial-intelligence': 'Inteligência artificial',
      automation: 'Automação',
    },
    allInsights: 'Todos os artigos',
    articleCta: {
      title: 'Quer discutir isso para o seu negócio?',
      text: 'Conte-nos o seu contexto. Começamos todo projeto entendendo o problema.',
      button: 'Iniciar uma conversa',
    },
  },

  contact: {
    meta: {
      title: 'Contato — Valorem Systems',
      description:
        'Conte-nos sobre o seu negócio e o seu projeto. Todo projeto começa pelo entendimento do problema.',
    },
    title: 'Contato',
    heading: 'Conte-nos sobre o seu negócio.',
    intro:
      'Descreva o desafio com as suas palavras. Nesta etapa, o contexto do negócio nos é mais útil do que os detalhes técnicos.',
    form: {
      title: 'Consulta sobre um projeto',
      fullName: 'Nome completo',
      company: 'Empresa',
      email: 'E-mail corporativo',
      phone: 'Telefone',
      country: 'País',
      service: 'Serviço de interesse',
      description: 'Descrição do projeto',
      optional: 'opcional',
      selectService: 'Selecione um serviço',
      otherService: 'Outro ou ainda não sei',
      descriptionHint:
        'Qual é o problema de negócio, quem é afetado e como seria um bom resultado? No mínimo {min} caracteres.',
      consentBefore: 'Li a ',
      consentLink: 'Política de Privacidade',
      consentAfter:
        ' e entendo que as minhas informações serão usadas para responder a esta solicitação.',
      submit: 'Enviar mensagem',
      sending: 'Enviando…',
      honeypot: 'Deixe este campo em branco',
      characterCount: '{count} de {max} caracteres',
      errors: {
        summary: 'Corrija os campos destacados.',
        required: 'Este campo é obrigatório.',
        email: 'Informe um e-mail no formato nome@empresa.com.',
        tooShort: 'Informe pelo menos {min} caracteres.',
        tooLong: 'Use no máximo {max} caracteres.',
        select: 'Selecione um serviço de interesse.',
        consent: 'Confirme que você leu a Política de Privacidade.',
        network:
          'Não foi possível enviar a sua mensagem. Verifique a sua conexão e tente novamente; o seu texto continua no formulário.',
      },
    },
    next: {
      title: 'O que acontece em seguida',
      steps: [
        'Lemos a sua mensagem e respondemos ao e-mail corporativo informado.',
        'Se houver aderência, agendamos uma conversa para entender o seu contexto.',
        'Propomos o menor próximo passo capaz de trazer clareza, muitas vezes uma breve etapa de descoberta.',
      ],
    },
    privacyNote:
      'As informações que você envia são usadas apenas para responder à sua solicitação, conforme descrito na Política de Privacidade.',
  },

  thankYou: {
    meta: {
      title: 'Mensagem enviada — Valorem Systems',
      description: 'Obrigado por entrar em contato com a Valorem Systems.',
    },
    title: 'Mensagem enviada.',
    text: 'Obrigado. Recebemos a sua mensagem e responderemos ao e-mail corporativo informado.',
    home: 'Voltar ao início',
    insights: 'Leia os nossos artigos',
  },

  notFound: {
    meta: {
      title: 'Página não encontrada — Valorem Systems',
      description: 'A página solicitada não existe.',
    },
    title: 'Esta página não existe.',
    text: 'O endereço pode ter sido digitado incorretamente, ou a página pode ter mudado de lugar. Estas páginas podem ajudar você a continuar:',
  },

  legal: {
    draftNotice:
      'Minuta pendente de revisão jurídica. Este texto é um modelo preliminar e deve ser revisado por um profissional jurídico qualificado antes de ser considerado válido.',
    lastUpdated: 'Última atualização',
    privacy: {
      meta: {
        title: 'Política de Privacidade — Valorem Systems',
        description:
          'Como a Valorem Systems trata as informações pessoais coletadas por meio deste site.',
      },
      title: 'Política de Privacidade',
      sections: [
        {
          title: 'Abrangência',
          paragraphs: [
            'Esta política explica como a Valorem Systems trata as informações pessoais coletadas por meio deste site.',
          ],
        },
        {
          title: 'Informações que coletamos',
          paragraphs: [
            'Quando você envia o formulário de contato, coletamos as informações que você fornece: nome completo, empresa, e-mail corporativo, o serviço de interesse e a descrição do seu projeto e, se você optar por informá-los, o seu telefone e o seu país.',
            'Este site não usa rastreadores de análise, publicidade ou redes sociais.',
          ],
        },
        {
          title: 'Como as usamos',
          paragraphs: [
            'Usamos essas informações apenas para responder à sua solicitação e, se você desejar, para dar continuidade à conversa sobre um possível projeto. Não vendemos as suas informações nem as usamos para marketing não relacionado.',
          ],
        },
        {
          title: 'Prestadores de serviço',
          paragraphs: [
            'Este site é hospedado pela Netlify, Inc., que também recebe e armazena, em nosso nome, os envios do formulário de contato. Por isso, as suas informações podem ser tratadas em países diferentes do seu.',
          ],
        },
        {
          title: 'Armazenamento no seu dispositivo',
          paragraphs: [
            'Este site não define cookies de rastreamento. Ele guarda a sua preferência de tema de cores (claro ou escuro) no armazenamento local do seu navegador; essa preferência não é enviada para nós.',
          ],
        },
        {
          title: 'Retenção',
          paragraphs: [
            'Mantemos as solicitações de contato apenas pelo tempo necessário para respondê-las e para gerir qualquer relação delas decorrente, salvo se uma obrigação legal exigir uma retenção mais longa.',
          ],
        },
        {
          title: 'Os seus direitos',
          paragraphs: [
            'Dependendo das leis aplicáveis ao seu caso, você pode ter o direito de acessar, corrigir, excluir ou obter uma cópia das suas informações pessoais, e de se opor ao seu tratamento ou restringi-lo. Para exercer esses direitos, entre em contato conosco pelo formulário de contato.',
          ],
        },
        {
          title: 'Segurança',
          paragraphs: [
            'As informações são transmitidas por conexões criptografadas (HTTPS), e o acesso aos envios é restrito a pessoas autorizadas.',
          ],
        },
        {
          title: 'Alterações nesta política',
          paragraphs: [
            'Podemos atualizar esta política. A data da revisão mais recente aparece no topo desta página.',
          ],
        },
        {
          title: 'Contato',
          paragraphs: ['Para dúvidas sobre esta política, use o formulário de contato deste site.'],
        },
      ],
    },
    terms: {
      meta: {
        title: 'Termos de Uso — Valorem Systems',
        description: 'Termos que regem o uso do site da Valorem Systems.',
      },
      title: 'Termos de Uso',
      sections: [
        {
          title: 'Aceitação',
          paragraphs: [
            'Ao usar este site, você concorda com estes termos. Se não concordar, por favor não use o site.',
          ],
        },
        {
          title: 'Finalidade do site',
          paragraphs: [
            'Este site oferece informações gerais sobre a Valorem Systems e os seus serviços. O seu conteúdo é informativo e não constitui uma proposta comercial nem aconselhamento profissional para nenhuma situação específica.',
          ],
        },
        {
          title: 'Exemplos conceituais',
          paragraphs: [
            'As soluções, interfaces e cenários apresentados como exemplos conceituais são ilustrações. Não descrevem projetos de clientes nem resultados obtidos.',
          ],
        },
        {
          title: 'Propriedade intelectual',
          paragraphs: [
            'Os textos, os gráficos, o nome e a identidade visual da Valorem Systems e o código deste site não podem ser reproduzidos para fins comerciais sem autorização prévia por escrito.',
          ],
        },
        {
          title: 'Uso aceitável',
          paragraphs: [
            'Você concorda em não usar o site de forma que possa danificá-lo, interferir no seu funcionamento ou tentar obter acesso não autorizado a ele, e em não enviar conteúdo ilícito ou enganoso por meio dos seus formulários.',
          ],
        },
        {
          title: 'Links externos',
          paragraphs: [
            'Links para sites de terceiros são oferecidos por conveniência. Não somos responsáveis pelo seu conteúdo nem pelas suas práticas.',
          ],
        },
        {
          title: 'Limitação de responsabilidade',
          paragraphs: [
            'Procuramos manter as informações corretas, mas o site é oferecido "no estado em que se encontra", sem garantia de que esteja completo, atualizado ou livre de erros.',
          ],
        },
        {
          title: 'Alterações nestes termos',
          paragraphs: [
            'Podemos revisar estes termos. A data da revisão mais recente aparece no topo desta página.',
          ],
        },
        {
          title: 'Contato',
          paragraphs: ['Dúvidas sobre estes termos podem ser enviadas pelo formulário de contato.'],
        },
      ],
    },
  },
};

export default pt;
