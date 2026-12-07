/**
 * Spanish dictionary (neutral international Spanish, formal "usted" register).
 * Typed as `Dictionary`: a missing or extra key is a compile error.
 * Content integrity: no invented clients, results, statistics, contacts or history.
 */
import type { Dictionary } from './en';

const es: Dictionary = {
  meta: {
    siteName: 'Valorem Systems',
    defaultDescription:
      'Valorem Systems combina inteligencia de negocio, consultoría estratégica e ingeniería de software para diseñar soluciones a medida que transforman la complejidad en valor medible para el negocio.',
    ogImageAlt: 'Valorem Systems — Primero el negocio. Tecnología con propósito.',
  },

  a11y: {
    skipToContent: 'Saltar al contenido',
    primaryNavigation: 'Principal',
    footerNavigation: 'Pie de página',
    openMenu: 'Abrir menú',
    closeMenu: 'Cerrar menú',
    menu: 'Menú',
    language: 'Idioma',
    switchToLight: 'Cambiar al tema claro',
    switchToDark: 'Cambiar al tema oscuro',
    breadcrumb: 'Ruta de navegación',
    showServices: 'Mostrar servicios',
    homeLink: 'Valorem Systems, inicio',
  },

  nav: {
    home: 'Inicio',
    about: 'Nosotros',
    services: 'Servicios',
    approach: 'Metodología',
    solutions: 'Soluciones',
    insights: 'Artículos',
    contact: 'Contacto',
    cta: 'Hablemos de su proyecto',
    allServices: 'Todos los servicios',
    servicesIntro: 'Seis capacidades, un mismo punto de partida: su negocio.',
  },

  footer: {
    description:
      'Consultoría estratégica e ingeniería de software. Entendemos su negocio antes de diseñar su tecnología.',
    navigationTitle: 'Navegación',
    businessLinesTitle: 'Líneas de negocio',
    languagesTitle: 'Idiomas',
    legalTitle: 'Legal',
    privacy: 'Política de privacidad',
    terms: 'Términos de uso',
    rights: 'Todos los derechos reservados.',
  },

  common: {
    conceptualExample: 'Ejemplo conceptual',
    conceptualNote:
      'Los ejemplos conceptuales ilustran el tipo de sistemas que podemos diseñar. No son proyectos de clientes.',
    explore: 'Explorar',
    readArticle: 'Leer artículo',
    minutesRead: '{minutes} min de lectura',
    published: 'Publicado el',
    by: 'Por',
    home: 'Inicio',
    onThisPage: 'En esta página',
    relatedServices: 'Servicios relacionados',
  },

  home: {
    meta: {
      title: 'Valorem Systems — Consultoría estratégica e ingeniería de software',
      description:
        'Entendemos su negocio antes de diseñar su tecnología. Consultoría, software a medida, automatización, IA, análisis de datos e integración de sistemas.',
    },
    hero: {
      eyebrow: 'Consultoría estratégica e ingeniería de software',
      titleLine1: 'Primero el negocio.',
      titleLine2: 'Tecnología con propósito.',
      description:
        'Entendemos su negocio antes de diseñar su tecnología. Creamos soluciones de software a medida que transforman desafíos complejos en valor duradero para el negocio.',
      primaryCta: 'Hablemos de su proyecto',
      secondaryCta: 'Conozca nuestras capacidades',
      diagramTitle: 'De la complejidad a la claridad',
      diagramDescription:
        'Los puntos dispersos de la izquierda se ordenan, se alinean en una cuadrícula, se ensamblan en módulos y se unen en una sola línea que termina en un nodo. Las cinco etapas son negocio, análisis, arquitectura, ingeniería y valor.',
      stages: [
        { name: 'Negocio', note: 'La realidad tal como es' },
        { name: 'Análisis', note: 'Qué importa y por qué' },
        { name: 'Arquitectura', note: 'Una estructura adecuada' },
        { name: 'Ingeniería', note: 'Construido para durar' },
        { name: 'Valor', note: 'Medido por resultados' },
      ],
    },
    value: {
      title: 'Más allá del desarrollo de software.',
      intro:
        'Escribir código es el último paso, no el primero. Cada proyecto combina tres disciplinas, para que el sistema que entregamos responda a la pregunta que su negocio realmente se está haciendo.',
      pillars: [
        {
          title: 'Comprensión del negocio',
          text: 'Estudiamos cómo su organización genera valor: sus procesos, restricciones, personas y datos. Los requisitos nacen de la operación, no de suposiciones.',
        },
        {
          title: 'Pensamiento estratégico',
          text: 'Decidimos qué vale la pena construir, en qué orden y por qué. Las prioridades se fijan por impacto, riesgo y costo, y se acuerdan con usted antes de comenzar la ingeniería.',
        },
        {
          title: 'Ingeniería de software',
          text: 'Diseñamos y construimos sistemas fiables, seguros y mantenibles, con una arquitectura elegida para su contexto y no por moda.',
        },
      ],
      convergence: 'Una solución coherente',
    },
    capabilities: {
      title: 'Capacidades que generan valor.',
      intro:
        'Seis líneas de negocio, un solo método. La consultoría es la base: define lo que las otras cinco deben construir.',
      foundation: 'Base',
    },
    methodology: {
      title: 'De la comprensión al impacto.',
      intro:
        'Un método de seis etapas que mantiene cada decisión tecnológica ligada a resultados de negocio, con un punto de decisión claro al final de cada etapa.',
      cta: 'Vea cómo trabajamos',
    },
    solutions: {
      title: 'Desafíos reales de negocio. Soluciones a la medida.',
      intro:
        'Sistemas diseñados en torno a una operación concreta. Cada uno parte de un problema de negocio y termina en un software diseñado para resolverlo.',
      note: 'Todos los ejemplos son conceptuales. Ilustran lo que podemos diseñar; no son proyectos de clientes.',
      items: [
        {
          title: 'Plataformas de gestión corporativa',
          text: 'Una sola plataforma para los procesos, aprobaciones y registros que hoy viven en hojas de cálculo y correos electrónicos.',
        },
        {
          title: 'Paneles ejecutivos',
          text: 'Los indicadores que la dirección realmente usa, consolidados desde los sistemas de origen y actualizados automáticamente.',
        },
        {
          title: 'Sistemas de análisis financiero',
          text: 'Flujo de caja, márgenes y escenarios modelados sobre su propia estructura financiera, no sobre una plantilla genérica.',
        },
        {
          title: 'Procesamiento inteligente de documentos',
          text: 'Documentos clasificados y datos clave extraídos automáticamente, con personas revisando solo las excepciones.',
        },
        {
          title: 'Automatización de flujos operativos',
          text: 'Pasos repetitivos y basados en reglas ejecutados por el sistema, con cada traspaso visible y trazable.',
        },
        {
          title: 'Plataformas de integración empresarial',
          text: 'Sus sistemas intercambiando datos de forma fiable mediante interfaces bien definidas, en lugar de recaptura manual.',
        },
      ],
      cta: 'Explore conceptos de solución',
    },
    differentiators: {
      title: 'La tecnología no es el punto de partida. Su negocio sí.',
      intro: 'Lo que cambia cuando un proyecto parte del negocio y no de una tecnología.',
      items: [
        {
          title: 'Metodología centrada en el negocio',
          text: 'Cada proyecto comienza por entender la operación, los objetivos y las restricciones. La tecnología se elige después, para servirlos.',
        },
        {
          title: 'Soluciones a medida',
          text: 'Diseñamos para sus procesos y sus datos. Cuando un producto existente encaja mejor que un software a medida, se lo decimos.',
        },
        {
          title: 'Alineación estratégica de la tecnología',
          text: 'Cada decisión técnica puede vincularse a un objetivo de negocio, de modo que la inversión sigue las prioridades.',
        },
        {
          title: 'Decisiones tecnológicas independientes',
          text: 'Las recomendaciones se basan en sus requisitos, costos y riesgos, no en un proveedor preferido ni en una única tecnología.',
        },
        {
          title: 'Arquitecturas escalables',
          text: 'Los sistemas se diseñan para crecer en usuarios, datos y alcance sin tener que reconstruirse.',
        },
        {
          title: 'Creación de valor a largo plazo',
          text: 'El mantenimiento, la propiedad y el costo total se consideran desde el inicio, no solo la primera versión.',
        },
        {
          title: 'Seguridad desde el diseño',
          text: 'La seguridad, la privacidad y el control de acceso son requisitos desde el primer día, no una lista de verificación final.',
        },
      ],
    },
    philosophy: {
      title: 'Tecnología elegida para cada desafío.',
      intro:
        'No partimos de una tecnología favorita. Cada decisión tecnológica se evalúa con siete criterios, en el contexto de su negocio.',
      criteria: [
        {
          title: 'Requisitos del negocio',
          text: '¿Resuelve el problema que definimos, para las personas que lo van a usar?',
        },
        {
          title: 'Seguridad',
          text: '¿Protege los datos y el acceso al nivel que exigen su operación y la normativa?',
        },
        {
          title: 'Escalabilidad',
          text: '¿Soportará el crecimiento de usuarios, datos y transacciones sin rediseñarse?',
        },
        {
          title: 'Mantenibilidad',
          text: '¿Podrá su equipo, u otro equipo, entenderla, operarla y modificarla dentro de unos años?',
        },
        {
          title: 'Interoperabilidad',
          text: '¿Intercambia datos de forma limpia con los sistemas que ya tiene?',
        },
        {
          title: 'Rendimiento',
          text: '¿Es lo bastante rápida y fiable para el uso real que tendrá?',
        },
        {
          title: 'Costo total de propiedad',
          text: '¿Cuánto costará construirla, operarla, licenciarla y evolucionarla a lo largo de toda su vida?',
        },
      ],
    },
    insights: {
      title: 'Artículos',
      intro:
        'Perspectivas sobre análisis de negocio, transformación digital y el uso práctico de la tecnología.',
      cta: 'Todos los artículos',
    },
    finalCta: {
      title: 'Construyamos lo que su negocio necesita.',
      description:
        'Toda solución tecnológica valiosa comienza con una mejor comprensión del negocio.',
      cta: 'Iniciar una conversación',
    },
  },

  methodology: {
    activitiesLabel: 'Qué hacemos',
    outputsLabel: 'Qué recibe usted',
    benefitLabel: 'Beneficio para el negocio',
    steps: [
      {
        name: 'Descubrir',
        summary:
          'Nos sumergimos en su negocio: objetivos, operación, partes interesadas y el problema que hay detrás de la solicitud.',
        benefit:
          'Las decisiones parten de hechos sobre su negocio, no de una preferencia tecnológica.',
        activities: [
          'Entrevistas con las partes interesadas',
          'Revisión de objetivos y restricciones',
          'Inventario de sistemas y datos actuales',
        ],
        outputs: ['Planteamiento del problema', 'Criterios de éxito acordados con usted'],
      },
      {
        name: 'Analizar',
        summary:
          'Mapeamos procesos, datos y sistemas, identificamos dónde se pierden esfuerzo y valor, y definimos requisitos verificables.',
        benefit: 'Usted ve el problema real y su costo antes de comprometerse con una solución.',
        activities: [
          'Mapeo de los procesos actuales',
          'Evaluación de datos e integraciones',
          'Ingeniería de requisitos',
        ],
        outputs: ['Mapas de procesos', 'Requisitos priorizados y verificables'],
      },
      {
        name: 'Diseñar',
        summary:
          'Diseñamos la solución: alcance, arquitectura, integraciones, seguridad y una hoja de ruta por fases con sus compromisos explícitos.',
        benefit:
          'La inversión se planifica, se prioriza y se dimensiona según el valor que debe crear.',
        activities: [
          'Diseño de la solución y de la arquitectura',
          'Consideraciones de seguridad y cumplimiento',
          'Evaluación de construir frente a comprar',
        ],
        outputs: ['Plano de arquitectura', 'Hoja de ruta por fases y estimación'],
      },
      {
        name: 'Construir',
        summary:
          'Construimos en incrementos cortos y visibles, con pruebas automatizadas, revisión de código y documentación desde la primera iteración.',
        benefit: 'El avance es demostrable en cada etapa y los riesgos aparecen a tiempo.',
        activities: [
          'Desarrollo iterativo',
          'Pruebas automatizadas y revisión de código',
          'Integración y entrega continuas',
        ],
        outputs: ['Software funcional por incrementos', 'Documentación técnica'],
      },
      {
        name: 'Validar',
        summary:
          'Verificamos la solución frente a los requisitos, con usuarios, datos y flujos reales, antes de ponerla en producción.',
        benefit: 'El sistema se prueba en su operación, no solo en un entorno de pruebas.',
        activities: [
          'Pruebas de aceptación frente a los requisitos',
          'Pruebas con usuarios en flujos reales',
          'Verificación de rendimiento y seguridad',
        ],
        outputs: ['Versión validada', 'Plan de puesta en marcha'],
      },
      {
        name: 'Evolucionar',
        summary:
          'Medimos resultados, apoyamos la adopción y mejoramos el sistema a medida que el negocio cambia.',
        benefit:
          'La solución sigue el ritmo de su negocio en lugar de convertirse en el próximo sistema heredado.',
        activities: [
          'Apoyo a la adopción y capacitación',
          'Seguimiento de los indicadores acordados',
          'Lista de mejoras continuas',
        ],
        outputs: ['Revisión de resultados', 'Hoja de ruta de evolución'],
      },
    ],
  },

  servicesPage: {
    meta: {
      title: 'Servicios — Valorem Systems',
      description:
        'Consultoría de negocio y tecnología, software a medida, automatización de procesos, inteligencia artificial, análisis de datos e integración de sistemas.',
    },
    title: 'Servicios',
    heading: 'Seis capacidades. Un punto de partida.',
    intro:
      'Cada línea de negocio puede contratarse por separado, pero están diseñadas para trabajar juntas: la consultoría define el problema y las otras cinco construyen y conectan la respuesta.',
    startTitle: 'Cómo comienza un proyecto',
    startText:
      'Los proyectos comienzan con una etapa de descubrimiento de alcance limitado. Produce un planteamiento claro del problema, prioridades y una hoja de ruta, para que usted decida la siguiente inversión con toda la información.',
    startCta: 'Conozca nuestra metodología',
  },

  serviceLabels: {
    challenges: 'Desafíos de negocio',
    capabilities: 'Capacidades',
    solutions: 'Soluciones ilustrativas',
    solutionsNote:
      'Ilustraciones de lo que esta capacidad puede producir. Son conceptuales, no proyectos de clientes.',
    benefits: 'Beneficios potenciales',
    approach: 'Cómo trabajamos',
    faq: 'Preguntas frecuentes',
    otherServices: 'Otras líneas de negocio',
  },

  services: {
    consulting: {
      meta: {
        title: 'Consultoría de negocio y tecnología — Valorem Systems',
        description:
          'Análisis de negocio, mapeo de procesos, ingeniería de requisitos y estrategia tecnológica, para que cada inversión en tecnología parta de una comprensión clara de su negocio.',
      },
      name: 'Consultoría de negocio y tecnología',
      tagline: 'Claridad antes de invertir.',
      summary:
        'Entender los procesos, definir requisitos y fijar una estrategia tecnológica antes de comprometer presupuesto.',
      intro:
        'Antes de construir cualquier sistema, analizamos cómo opera su negocio, dónde se crea o se pierde valor y qué debería hacer la tecnología al respecto, y qué no. El resultado es un plan claro y priorizado que puede ejecutar con nosotros o con cualquier otro socio.',
      challenges: [
        {
          title: 'Requisitos poco claros',
          text: 'Los proyectos parten de una solicitud de software y no de un problema definido, y el alcance cambia constantemente.',
        },
        {
          title: 'Procesos que nadie ve completos',
          text: 'El trabajo atraviesa departamentos, hojas de cálculo y correos; nadie tiene la imagen completa de cómo fluye en realidad.',
        },
        {
          title: 'Decisiones tecnológicas sin estrategia',
          text: 'Las herramientas se adquieren una a una, con superposiciones, vacíos y costos difíciles de justificar.',
        },
        {
          title: 'Transformaciones que se estancan',
          text: 'Las iniciativas digitales pierden impulso porque las prioridades, los responsables y los resultados esperados nunca se explicitaron.',
        },
      ],
      capabilities: [
        {
          title: 'Análisis de negocio',
          text: 'Estudio estructurado de objetivos, operación, partes interesadas y restricciones.',
        },
        {
          title: 'Mapeo de procesos',
          text: 'Documentación de los procesos actuales, traspasos y puntos de decisión, tal como ocurren.',
        },
        {
          title: 'Evaluación de procesos de negocio',
          text: 'Identificación de cuellos de botella, reprocesos, riesgos y oportunidades de automatización.',
        },
        {
          title: 'Ingeniería de requisitos',
          text: 'Requisitos claros, priorizados y verificables, sobre los que los equipos pueden construir y probar.',
        },
        {
          title: 'Estrategia tecnológica',
          text: 'Orientación sobre qué construir, comprar, integrar o retirar, alineada con los objetivos del negocio.',
        },
        {
          title: 'Eficiencia operativa',
          text: 'Recomendaciones para reducir esfuerzo manual, demoras y errores en la operación diaria.',
        },
        {
          title: 'Transformación digital',
          text: 'Planificación del cambio organizacional y tecnológico en fases que el negocio pueda absorber.',
        },
        {
          title: 'Hojas de ruta tecnológicas',
          text: 'Iniciativas secuenciadas, con dependencias, estimaciones y puntos de decisión.',
        },
      ],
      solutions: [
        {
          title: 'Diagnóstico operativo',
          text: 'Una evaluación estructurada de un área del negocio, que termina con procesos mapeados, problemas documentados y recomendaciones priorizadas.',
        },
        {
          title: 'Especificación de requisitos para un nuevo sistema',
          text: 'Una descripción completa y verificable de lo que un sistema debe hacer, lista para su equipo interno, un proveedor o nuestros ingenieros.',
        },
        {
          title: 'Hoja de ruta tecnológica',
          text: 'Un plan por fases que vincula iniciativas con objetivos de negocio, con dependencias, estimaciones y puntos de decisión.',
        },
      ],
      benefits: [
        {
          title: 'Menor riesgo en los proyectos',
          text: 'Los problemas y requisitos se definen antes de comprometer presupuesto en desarrollo.',
        },
        {
          title: 'Inversión enfocada',
          text: 'Los recursos se destinan a las iniciativas con mayor impacto esperado.',
        },
        {
          title: 'Comprensión compartida',
          text: 'La dirección, la operación y los equipos de tecnología trabajan sobre la misma imagen del problema.',
        },
        {
          title: 'Libertad para elegir',
          text: 'Los entregables están redactados para poder usarse con cualquier socio de implementación.',
        },
      ],
      approach: [
        {
          title: 'Enmarcar',
          text: 'Acordar objetivos, alcance, partes interesadas y cómo se medirá el éxito.',
        },
        {
          title: 'Investigar',
          text: 'Entrevistas, observación y análisis de datos para entender la situación actual.',
        },
        {
          title: 'Sintetizar',
          text: 'Mapas de procesos, hallazgos y opciones, cada una con sus costos, riesgos y beneficios esperados.',
        },
        {
          title: 'Recomendar',
          text: 'Un plan priorizado y requisitos, listos para decidir y ejecutar.',
        },
      ],
      faq: [
        {
          q: '¿Tenemos que contratarlos para el desarrollo después de la etapa de consultoría?',
          a: 'No. Los entregables de consultoría están redactados para que pueda usarlos su equipo interno o cualquier proveedor que elija. Si desea que continuemos, el mismo conocimiento pasa directamente a la ingeniería.',
        },
        {
          q: '¿Cuánto dura un proyecto de consultoría?',
          a: 'Depende del alcance y de la disponibilidad de su equipo. La duración, los entregables y los puntos de control se acuerdan por escrito antes de comenzar.',
        },
        {
          q: '¿Qué necesitan de nuestro equipo?',
          a: 'Acceso a las personas que ejecutan los procesos, a los documentos y datos pertinentes, y un patrocinador con capacidad de decisión. Las entrevistas se planifican para afectar lo menos posible el trabajo diario.',
        },
        {
          q: '¿Pueden evaluar un sistema existente en lugar de una idea nueva?',
          a: 'Sí. Evaluamos un sistema actual frente a las necesidades del negocio y recomendamos si conviene mejorarlo, integrarlo, reemplazarlo o retirarlo.',
        },
      ],
      cta: {
        title: 'Comience con claridad.',
        text: 'Cuéntenos qué decisión o problema tiene por delante. Le propondremos el proyecto más pequeño capaz de responderlo.',
      },
    },

    software: {
      meta: {
        title: 'Desarrollo de software a medida — Valorem Systems',
        description:
          'Aplicaciones empresariales, plataformas internas, portales de clientes y sistemas de flujo de trabajo diseñados en torno a sus procesos, datos y usuarios.',
      },
      name: 'Desarrollo de software a medida',
      tagline: 'Software diseñado en torno a su operación.',
      summary:
        'Aplicaciones empresariales, portales y plataformas internas diseñadas para la forma en que trabaja su negocio.',
      intro:
        'Cuando los productos estándar obligan a su negocio a adaptarse a ellos, el software a medida puede hacer lo contrario. Diseñamos y construimos aplicaciones en torno a sus procesos, datos y usuarios, con la disciplina de ingeniería que exigen los sistemas que deben funcionar de forma fiable durante años.',
      challenges: [
        {
          title: 'Herramientas genéricas, procesos específicos',
          text: 'El software estándar cubre el caso común y deja sus procesos diferenciales en hojas de cálculo.',
        },
        {
          title: 'Hojas de cálculo como sistemas',
          text: 'Operaciones críticas dependen de archivos frágiles, difíciles de auditar y de escalar.',
        },
        {
          title: 'Sistemas heredados que frenan el cambio',
          text: 'Los sistemas antiguos son costosos de mantener y ralentizan cada nueva iniciativa.',
        },
        {
          title: 'Experiencias desconectadas',
          text: 'Clientes, socios y empleados usan canales distintos que no comparten información.',
        },
      ],
      capabilities: [
        {
          title: 'Aplicaciones empresariales',
          text: 'Aplicaciones robustas para la operación central, diseñadas para la fiabilidad y una larga vida útil.',
        },
        {
          title: 'Sistemas de negocio a medida',
          text: 'Software que refleja con precisión sus reglas, flujos de trabajo y modelo de datos.',
        },
        {
          title: 'Aplicaciones web',
          text: 'Aplicaciones rápidas, accesibles y seguras que funcionan en cualquier navegador moderno.',
        },
        {
          title: 'Plataformas corporativas internas',
          text: 'Herramientas que dan a los equipos un solo lugar para trabajar, decidir y llevar registros.',
        },
        {
          title: 'Sistemas de gestión',
          text: 'Sistemas para planificar, controlar y dar seguimiento a operaciones, proyectos o activos.',
        },
        {
          title: 'Portales de clientes',
          text: 'Acceso de autoservicio para que los clientes consulten información, hagan solicitudes y obtengan documentos.',
        },
        {
          title: 'Sistemas de gestión de flujos de trabajo',
          text: 'Flujos estructurados con roles, aprobaciones, plazos y trazabilidad completa.',
        },
        {
          title: 'Aplicaciones de negocio especializadas',
          text: 'Soluciones para procesos propios de su sector o modelo de negocio.',
        },
      ],
      solutions: [
        {
          title: 'Plataforma de gestión de operaciones',
          text: 'Sustituye hojas de cálculo desconectadas por un solo sistema para solicitudes, aprobaciones y registros, con acceso por roles.',
        },
        {
          title: 'Portal de autoservicio para clientes',
          text: 'Permite a los clientes seguir pedidos, descargar documentos y abrir solicitudes sin contactar a su equipo.',
        },
        {
          title: 'Sistema de control de proyectos',
          text: 'Da seguimiento a actividades, recursos y costos por proyecto, con información consolidada para la dirección.',
        },
      ],
      benefits: [
        {
          title: 'Ajuste, no concesiones',
          text: 'El sistema sigue sus procesos en lugar de obligar a soluciones improvisadas.',
        },
        {
          title: 'Control de la hoja de ruta',
          text: 'Las funcionalidades las prioriza su negocio, no el plan de versiones de un proveedor.',
        },
        {
          title: 'Datos confiables',
          text: 'Una única fuente de verdad, con validación en el punto de captura.',
        },
        {
          title: 'Margen para crecer',
          text: 'Una arquitectura diseñada para incorporar usuarios, módulos e integraciones con el tiempo.',
        },
      ],
      approach: [
        {
          title: 'Especificar',
          text: 'Requisitos, recorridos de usuario y modelo de datos validados con las personas que usarán el sistema.',
        },
        {
          title: 'Diseñar',
          text: 'Arquitectura, prototipos de interfaz y un plan de entregas por incrementos.',
        },
        {
          title: 'Construir',
          text: 'Desarrollo iterativo con pruebas automatizadas, revisión de código y demostraciones periódicas.',
        },
        {
          title: 'Implantar y dar soporte',
          text: 'Puesta en producción controlada, capacitación, documentación y soporte según lo acordado.',
        },
      ],
      faq: [
        {
          q: '¿Cuándo es mejor un software a medida que un producto estándar?',
          a: 'Cuando el proceso es una fuente de diferenciación, cuando los productos disponibles requerirían una personalización intensa o cuando las necesidades de integración son complejas. En muchos casos un producto estándar es la respuesta correcta, y se lo diremos.',
        },
        {
          q: '¿Qué tecnologías utilizan?',
          a: 'Las tecnologías se eligen para cada proyecto según los requisitos, la seguridad, la escalabilidad, la mantenibilidad, la interoperabilidad, el rendimiento y el costo total de propiedad. Los motivos de cada elección quedan documentados.',
        },
        {
          q: '¿Quién mantiene el software después de la entrega?',
          a: 'Usted decide: su equipo interno, con documentación completa y transferencia de conocimiento, o nuestro equipo, bajo un acuerdo de soporte definido de antemano.',
        },
        {
          q: '¿Cómo se controla el presupuesto?',
          a: 'El alcance se define antes de iniciar el desarrollo, se entrega en incrementos priorizados y se revisa en cada etapa, de modo que los cambios son visibles y se deciden de forma consciente.',
        },
      ],
      cta: {
        title: 'Construya software que encaje.',
        text: 'Describa el proceso o el sistema que necesita. Empezaremos por entender el negocio que hay detrás.',
      },
    },

    automation: {
      meta: {
        title: 'Automatización de procesos de negocio — Valorem Systems',
        description:
          'Automatización de flujos de trabajo, documentos, reglas e informes que elimina el trabajo repetitivo y mantiene cada paso trazable.',
      },
      name: 'Automatización de procesos de negocio',
      tagline: 'Que los sistemas hagan el trabajo repetitivo.',
      summary:
        'Automatizar flujos de trabajo, documentos e informes basados en reglas, para que las personas se concentren en decidir.',
      intro:
        'Muchos procesos dependen de personas que copian datos entre sistemas, persiguen aprobaciones y arman informes a mano. Identificamos qué pasos conviene automatizar, diseñamos las reglas con usted e implementamos una automatización fiable, auditable y fácil de modificar.',
      challenges: [
        {
          title: 'Recaptura manual',
          text: 'Los mismos datos se teclean en varios sistemas, con demoras y errores en cada paso.',
        },
        {
          title: 'Aprobaciones que se estancan',
          text: 'Las solicitudes esperan en bandejas de entrada sin visibilidad de su estado ni de su responsable.',
        },
        {
          title: 'Informes hechos a mano',
          text: 'Los informes periódicos tardan días en prepararse y llegan desactualizados.',
        },
        {
          title: 'Reglas que solo están en la cabeza de las personas',
          text: 'Las reglas de negocio se aplican de forma desigual porque no están documentadas ni se hacen cumplir.',
        },
      ],
      capabilities: [
        {
          title: 'Automatización de flujos de trabajo',
          text: 'Flujos de varios pasos con roles, condiciones, plazos y notificaciones.',
        },
        {
          title: 'Orquestación de procesos',
          text: 'Coordinación de tareas entre personas, sistemas y departamentos.',
        },
        {
          title: 'Automatización documental',
          text: 'Generación, envío y archivo de documentos a partir de datos estructurados.',
        },
        {
          title: 'Automatización de reglas de negocio',
          text: 'Reglas definidas una vez, aplicadas de forma coherente y modificables sin reescribir el proceso.',
        },
        {
          title: 'Informes automatizados',
          text: 'Informes periódicos generados y distribuidos según calendario a partir de los datos de origen.',
        },
        {
          title: 'Automatización operativa',
          text: 'Tareas operativas rutinarias ejecutadas por el sistema, con las excepciones escaladas a personas.',
        },
        {
          title: 'Integración de procesos de negocio',
          text: 'Procesos de principio a fin conectados entre los sistemas que los soportan.',
        },
      ],
      solutions: [
        {
          title: 'Flujo de aprobaciones',
          text: 'Solicitudes de compra, gastos o contratos enrutadas por reglas, con el estado visible para todos los involucrados.',
        },
        {
          title: 'Informe mensual automatizado',
          text: 'Datos recopilados de los sistemas de origen y un informe estándar generado y entregado según calendario.',
        },
        {
          title: 'Orquestación de incorporaciones',
          text: 'Tareas para un nuevo cliente, proveedor o empleado activadas y seguidas entre departamentos.',
        },
      ],
      benefits: [
        {
          title: 'Tiempo para trabajo de mayor valor',
          text: 'Las personas dedican menos tiempo a transcribir y a hacer seguimiento.',
        },
        { title: 'Coherencia', text: 'Las reglas se aplican de la misma manera, siempre.' },
        { title: 'Trazabilidad', text: 'Cada paso queda registrado: quién hizo qué y cuándo.' },
        {
          title: 'Ciclos más cortos',
          text: 'El trabajo avanza en cuanto está listo, sin esperar traspasos manuales.',
        },
      ],
      approach: [
        {
          title: 'Mapear',
          text: 'Documentar el proceso actual, sus volúmenes, excepciones y reglas.',
        },
        {
          title: 'Seleccionar',
          text: 'Identificar los pasos en los que la automatización es fiable y conveniente, y los que deben seguir siendo humanos.',
        },
        {
          title: 'Automatizar',
          text: 'Implementar flujos, reglas e integraciones con monitoreo y manejo de errores.',
        },
        {
          title: 'Medir',
          text: 'Seguir tiempos de ciclo, volúmenes y excepciones para seguir mejorando el proceso.',
        },
      ],
      faq: [
        {
          q: '¿Qué procesos son buenos candidatos para la automatización?',
          a: 'Los procesos repetitivos, basados en reglas, frecuentes y apoyados en datos digitales. Cada candidato se evalúa en viabilidad y beneficio esperado antes de recomendarlo.',
        },
        {
          q: '¿La automatización reemplazará a nuestro equipo?',
          a: 'La automatización se dirige a tareas repetitivas. El objetivo es liberar a las personas para trabajos que requieren criterio, relaciones y experiencia; cómo se use esa capacidad es una decisión de negocio.',
        },
        {
          q: '¿Qué ocurre cuando un caso no encaja en las reglas?',
          a: 'Las excepciones se envían a una persona, junto con el contexto necesario para decidir. Diseñar el manejo de excepciones forma parte de toda automatización.',
        },
        {
          q: '¿Pueden automatizar procesos que usan nuestros sistemas actuales?',
          a: 'Normalmente sí: mediante API, plataformas de integración o, si no existe una interfaz, otros métodos controlados. Las opciones se evalúan durante el análisis.',
        },
      ],
      cta: {
        title: 'Automatice lo que debería ser automático.',
        text: 'Cuéntenos qué proceso le toma más tiempo del que debería.',
      },
    },

    ai: {
      meta: {
        title: 'Inteligencia artificial y soluciones inteligentes — Valorem Systems',
        description:
          'IA empresarial, asistentes, procesamiento inteligente de documentos y apoyo a la decisión, aplicados a problemas de negocio definidos, con seguridad y supervisión humana.',
      },
      name: 'Inteligencia artificial y soluciones inteligentes',
      tagline: 'IA práctica, aplicada donde rinde.',
      summary:
        'Asistentes, inteligencia documental y apoyo a la decisión construidos sobre sus datos, con supervisión humana.',
      intro:
        'La inteligencia artificial genera valor cuando se aplica a un problema de negocio bien definido, con datos fiables y controles claros. Le ayudamos a identificar esos problemas, a evaluar si la IA es la herramienta adecuada y a construir soluciones seguras, medibles y supervisadas por personas.',
      challenges: [
        {
          title: 'Entusiasmo sin caso de uso',
          text: 'Presión por “hacer algo con IA” sin un problema definido ni un resultado esperado.',
        },
        {
          title: 'Conocimiento atrapado en documentos',
          text: 'Políticas, contratos y procedimientos son difíciles de consultar y se aplican de forma desigual.',
        },
        {
          title: 'Información no estructurada',
          text: 'Correos, formularios y documentos deben leerse a mano antes de poder actuar.',
        },
        {
          title: 'Riesgo y confianza',
          text: 'Las dudas sobre privacidad, precisión y responsabilidad frenan la adopción.',
        },
      ],
      capabilities: [
        {
          title: 'Soluciones de IA empresarial',
          text: 'Componentes de IA integrados en los sistemas y procesos del negocio, no experimentos aislados.',
        },
        {
          title: 'Asistentes con IA',
          text: 'Asistentes que responden preguntas y apoyan tareas usando su información aprobada.',
        },
        {
          title: 'Procesamiento inteligente de documentos',
          text: 'Clasificación y extracción de datos de documentos, con revisión humana cuando es necesario.',
        },
        {
          title: 'Integración de IA generativa',
          text: 'Modelos de lenguaje conectados a sus sistemas con controles de acceso y políticas de uso.',
        },
        {
          title: 'Sistemas de conocimiento empresarial',
          text: 'Búsqueda en el conocimiento interno, con referencias a las fuentes originales.',
        },
        {
          title: 'Sistemas de apoyo a la decisión',
          text: 'Análisis y recomendaciones que ayudan a las personas a decidir, con el razonamiento visible.',
        },
        {
          title: 'Automatización inteligente de procesos',
          text: 'Automatización capaz de manejar entradas no estructuradas, como textos y documentos.',
        },
      ],
      solutions: [
        {
          title: 'Asistente de conocimiento interno',
          text: 'Responde preguntas de los empleados sobre políticas y procedimientos, citando los documentos de origen.',
        },
        {
          title: 'Automatización de la recepción de documentos',
          text: 'Lee los documentos entrantes, extrae los campos clave y los enruta, enviando los casos dudosos a revisión humana.',
        },
        {
          title: 'Clasificación de solicitudes de clientes',
          text: 'Clasifica las solicitudes entrantes por tema y urgencia y sugiere un borrador de respuesta para revisión.',
        },
      ],
      benefits: [
        {
          title: 'Acceso más rápido al conocimiento',
          text: 'Las personas encuentran respuestas en sus propios documentos sin buscar carpeta por carpeta.',
        },
        {
          title: 'Menos lectura manual',
          text: 'El manejo rutinario de documentos se automatiza; las personas se concentran en las excepciones.',
        },
        {
          title: 'Decisiones mejor informadas',
          text: 'La información relevante se resume y se presenta en el momento de decidir.',
        },
        {
          title: 'Adopción controlada',
          text: 'Políticas claras, control de acceso y supervisión humana desde el inicio.',
        },
      ],
      approach: [
        {
          title: 'Calificar',
          text: 'Definir el caso de uso, los criterios de éxito, los datos disponibles y los riesgos.',
        },
        {
          title: 'Prototipar',
          text: 'Probar la viabilidad con datos representativos, midiendo la calidad frente a los criterios acordados.',
        },
        {
          title: 'Integrar',
          text: 'Conectar la solución a sus sistemas con seguridad, registro de actividad y revisión humana.',
        },
        {
          title: 'Monitorear',
          text: 'Seguir la calidad, el uso y el costo, y ajustar a medida que cambian los modelos y las necesidades.',
        },
      ],
      faq: [
        {
          q: '¿Se usan nuestros datos para entrenar modelos públicos?',
          a: 'Las soluciones se diseñan para que sus datos se procesen solo en las condiciones que usted aprueba. Revisamos las condiciones de tratamiento de datos de cada proveedor y preferimos opciones que excluyan el entrenamiento con sus datos, cuando el proveedor las ofrece.',
        },
        {
          q: '¿Cómo manejan las respuestas incorrectas?',
          a: 'La calidad se mide con casos representativos antes de la puesta en marcha, las respuestas se basan en sus fuentes, con referencias, y las personas participan en las decisiones importantes.',
        },
        {
          q: '¿Necesitamos grandes cantidades de datos?',
          a: 'No siempre. Muchas aplicaciones útiles se apoyan en documentos existentes y en modelos preentrenados. Los requisitos de datos se evalúan durante la calificación.',
        },
        {
          q: '¿Cómo sabemos si la IA vale la pena en nuestro caso?',
          a: 'Empezamos con un prototipo acotado y criterios de éxito acordados. Si los resultados no justifican la inversión, nuestra recomendación es no continuar.',
        },
      ],
      cta: {
        title: 'Encuentre el caso de uso de IA que importa.',
        text: 'Describa el proceso o la decisión que quiere mejorar y evaluaremos si la IA es la herramienta adecuada.',
      },
    },

    data: {
      meta: {
        title: 'Análisis de datos e inteligencia de negocio — Valorem Systems',
        description:
          'Paneles ejecutivos, inteligencia de negocio, análisis financiero y operativo y apoyo a la decisión, construidos sobre datos fiables y bien definidos.',
      },
      name: 'Análisis de datos e inteligencia de negocio',
      tagline: 'Convierta los datos operativos en decisiones.',
      summary:
        'Paneles, informes y análisis que dan a la dirección indicadores fiables y oportunos.',
      intro:
        'La mayoría de las organizaciones ya tiene los datos que necesita, dispersos en sistemas y hojas de cálculo. Los consolidamos, definimos los indicadores que importan y construimos análisis en los que la dirección y los equipos pueden confiar y que usan a diario.',
      challenges: [
        {
          title: 'Varias versiones de la verdad',
          text: 'Los departamentos reportan cifras distintas para el mismo indicador.',
        },
        {
          title: 'Informes que llegan tarde',
          text: 'La información se compila a mano y está desactualizada cuando se toman las decisiones.',
        },
        {
          title: 'Datos sin significado',
          text: 'Los paneles muestran muchos gráficos, pero no responden a las preguntas de la dirección.',
        },
        {
          title: 'Poca confianza en las cifras',
          text: 'Definiciones incoherentes y problemas de calidad hacen que las personas vuelvan a sus propias hojas de cálculo.',
        },
      ],
      capabilities: [
        {
          title: 'Paneles ejecutivos',
          text: 'Una vista concisa de los indicadores que orientan las decisiones de la dirección.',
        },
        {
          title: 'Plataformas de inteligencia de negocio',
          text: 'Modelos de datos consolidados y análisis de autoservicio para los equipos de negocio.',
        },
        {
          title: 'Análisis financiero',
          text: 'Análisis de ingresos, costos, márgenes y flujo de caja con el nivel de detalle que necesita.',
        },
        {
          title: 'Análisis operativo',
          text: 'Seguimiento de volúmenes, tiempos de ciclo, calidad y capacidad.',
        },
        {
          title: 'Visualización de datos',
          text: 'Gráficos e interfaces diseñados para la claridad y la lectura rápida.',
        },
        {
          title: 'Informes de gestión',
          text: 'Informes estándar generados de forma automática y coherente.',
        },
        {
          title: 'Indicadores de desempeño',
          text: 'Definiciones de KPI acordadas con el negocio, con fórmulas y fuentes documentadas.',
        },
        {
          title: 'Herramientas de apoyo a la decisión',
          text: 'Análisis de escenarios e hipótesis para comparar opciones antes de decidir.',
        },
      ],
      solutions: [
        {
          title: 'Panel de indicadores ejecutivos',
          text: 'Indicadores clave de finanzas, ventas y operación, actualizados automáticamente, con acceso al detalle.',
        },
        {
          title: 'Análisis del desempeño financiero',
          text: 'Análisis de márgenes y costos por producto, cliente o unidad de negocio, construido sobre su plan de cuentas.',
        },
        {
          title: 'Monitoreo operativo',
          text: 'Una vista diaria de volúmenes, demoras y cuellos de botella, con alertas cuando se superan los umbrales.',
        },
      ],
      benefits: [
        {
          title: 'Una sola versión de la verdad',
          text: 'Definiciones y fuentes compartidas para cada indicador.',
        },
        {
          title: 'Información oportuna',
          text: 'Datos actualizados automáticamente en lugar de compilados a mano.',
        },
        { title: 'Foco', text: 'Solo los indicadores que respaldan decisiones reales.' },
        { title: 'Confianza', text: 'Cálculos documentados y controles de calidad de datos.' },
      ],
      approach: [
        {
          title: 'Definir',
          text: 'Acordar las decisiones que se deben respaldar y los indicadores que las informan.',
        },
        {
          title: 'Consolidar',
          text: 'Conectar las fuentes, modelar los datos e implementar controles de calidad.',
        },
        {
          title: 'Visualizar',
          text: 'Diseñar paneles e informes junto con quienes los van a usar.',
        },
        {
          title: 'Adoptar',
          text: 'Capacitar a los usuarios, documentar las definiciones y ajustar según el uso real.',
        },
      ],
      faq: [
        {
          q: '¿Con qué herramientas de BI trabajan?',
          a: 'Las herramientas se recomiendan según sus sistemas actuales, licencias, competencias y requisitos. A veces la respuesta correcta es una plataforma de BI; otras, un panel integrado en una aplicación existente.',
        },
        {
          q: 'Nuestros datos están desordenados. ¿Podemos empezar igualmente?',
          a: 'Sí. La calidad de los datos se evalúa al inicio, y el plan incluye la limpieza y las reglas necesarias para obtener indicadores fiables.',
        },
        {
          q: '¿Quién define los indicadores?',
          a: 'Usted, con nuestro apoyo. Facilitamos la definición de cada indicador, su fórmula, su fuente y su responsable, y los documentamos.',
        },
        {
          q: '¿Los paneles pueden actualizarse automáticamente?',
          a: 'Sí. Los flujos de datos actualizan los indicadores con la frecuencia adecuada para cada fuente y cada decisión.',
        },
      ],
      cta: {
        title: 'Haga que sus datos respondan preguntas reales.',
        text: 'Cuéntenos qué decisiones necesitan mejor información.',
      },
    },

    integration: {
      meta: {
        title: 'Integración de sistemas y arquitectura — Valorem Systems',
        description:
          'Integración empresarial, API, arquitectura de software y modernización de sistemas heredados para que sus sistemas funcionen como uno solo y crezcan con su negocio.',
      },
      name: 'Integración de sistemas y arquitectura',
      tagline: 'Sistemas que funcionan como uno solo.',
      summary:
        'API, integración y arquitectura que conectan sus sistemas y los preparan para escalar.',
      intro:
        'El crecimiento suele sumar sistemas más rápido de lo que los conecta. Diseñamos arquitecturas e integraciones que permiten a las aplicaciones intercambiar datos de forma fiable, modernizamos plataformas heredadas paso a paso y creamos una base técnica para lo que el negocio necesitará después.',
      challenges: [
        {
          title: 'Islas de datos',
          text: 'Cada sistema guarda una parte de la información y nadie ve el conjunto.',
        },
        {
          title: 'Conexiones punto a punto frágiles',
          text: 'Las integraciones improvisadas fallan sin aviso y son difíciles de mantener.',
        },
        {
          title: 'Limitaciones de los sistemas heredados',
          text: 'Las plataformas antiguas limitan el cambio, pero reemplazarlas todas de una vez es demasiado arriesgado.',
        },
        {
          title: 'Una arquitectura que no escala',
          text: 'El rendimiento y la fiabilidad se degradan a medida que crecen los usuarios y los datos.',
        },
      ],
      capabilities: [
        {
          title: 'Integración de sistemas empresariales',
          text: 'Intercambio fiable de datos entre ERP, CRM, finanzas y sistemas operativos.',
        },
        {
          title: 'Desarrollo de API',
          text: 'API seguras y documentadas que exponen capacidades del negocio a otros sistemas.',
        },
        {
          title: 'Arquitectura de software',
          text: 'Diseño y revisión de arquitectura para sistemas nuevos y existentes.',
        },
        {
          title: 'Arquitecturas nativas de la nube',
          text: 'Soluciones que aprovechan servicios en la nube para la resiliencia y la elasticidad, cuando corresponde.',
        },
        {
          title: 'Modernización de sistemas heredados',
          text: 'Modernización gradual que reduce el riesgo y preserva lo que funciona.',
        },
        {
          title: 'Interoperabilidad',
          text: 'Formatos de datos e interfaces basados en estándares que mantienen los sistemas reemplazables.',
        },
        {
          title: 'Diseño de sistemas escalables',
          text: 'Diseños que se mantienen rápidos y fiables a medida que crece la demanda.',
        },
      ],
      solutions: [
        {
          title: 'Capa de integración entre sistemas centrales',
          text: 'Pedidos, clientes y datos financieros sincronizados entre el ERP, el CRM y las herramientas operativas.',
        },
        {
          title: 'API para socios',
          text: 'Acceso documentado y seguro para que los socios obtengan los datos y servicios que necesitan.',
        },
        {
          title: 'Modernización gradual de un sistema heredado',
          text: 'Una aplicación heredada reemplazada progresivamente por componentes modernos, sin interrumpir la operación.',
        },
      ],
      benefits: [
        {
          title: 'Datos que fluyen',
          text: 'La información se captura una vez y está disponible dondequiera que se necesite.',
        },
        {
          title: 'Menor riesgo operativo',
          text: 'Integraciones monitoreadas y con manejo de errores, en lugar de fallos silenciosos.',
        },
        {
          title: 'Libertad para evolucionar',
          text: 'Los sistemas pueden reemplazarse o añadirse sin reconstruirlo todo.',
        },
        {
          title: 'Una base para crecer',
          text: 'Una arquitectura preparada para nuevos usuarios, canales y volúmenes.',
        },
      ],
      approach: [
        {
          title: 'Evaluar',
          text: 'Mapear los sistemas actuales, los flujos de datos, las interfaces y las restricciones.',
        },
        {
          title: 'Diseñar',
          text: 'Definir la arquitectura objetivo, los patrones de integración y el plan de transición.',
        },
        {
          title: 'Implementar',
          text: 'Construir integraciones y API con pruebas automatizadas, seguridad y monitoreo.',
        },
        {
          title: 'Operar',
          text: 'Entregar con documentación y monitoreo, o dar soporte a la operación según lo acordado.',
        },
      ],
      faq: [
        {
          q: '¿Tenemos que reemplazar nuestros sistemas heredados?',
          a: 'No necesariamente. A menudo el mejor camino es integrarlos, aislar sus limitaciones y modernizarlos por etapas, según las prioridades del negocio.',
        },
        {
          q: '¿Pueden integrar sistemas de distintos proveedores?',
          a: 'Sí, siempre que ofrezcan algún tipo de interfaz: API, archivos, bases de datos o mensajería. La viabilidad se confirma durante la evaluación.',
        },
        {
          q: '¿Trabajan con entornos en la nube y locales?',
          a: 'Sí. La elección depende de sus requisitos de seguridad, normativa, costo e infraestructura existente.',
        },
        {
          q: '¿Cómo garantizan la seguridad de las integraciones?',
          a: 'La autenticación, la autorización, el cifrado en tránsito, la validación de entradas, el registro de actividad y el acceso con privilegios mínimos forman parte del diseño.',
        },
      ],
      cta: {
        title: 'Conecte los sistemas con los que opera su negocio.',
        text: 'Cuéntenos qué sistemas necesitan trabajar juntos.',
      },
    },
  },

  about: {
    meta: {
      title: 'Nosotros — Valorem Systems',
      description:
        'Valorem Systems es una empresa de consultoría estratégica e ingeniería de software. Entendemos su negocio antes de diseñar su tecnología.',
    },
    title: 'Nosotros',
    statement: 'Entendemos su negocio antes de diseñar su tecnología.',
    intro:
      'Valorem Systems combina inteligencia de negocio, consultoría estratégica e ingeniería de software para diseñar soluciones a medida que transforman la complejidad en valor medible para el negocio.',
    whoWeAre: {
      title: 'Quiénes somos',
      paragraphs: [
        'Valorem Systems es una empresa de consultoría de negocio, consultoría tecnológica y desarrollo de software a medida. Trabajamos con organizaciones que necesitan que la tecnología sirva a un propósito de negocio concreto, no tecnología por sí misma.',
        'Valorem proviene del latín y se refiere al valor, como en la expresión ad valorem. El valor es también la medida que aplicamos a cada decisión que recomendamos.',
      ],
    },
    purpose: {
      title: 'Nuestro propósito',
      text: 'Poner la tecnología al servicio del negocio: comprender los problemas en profundidad, decidir con disciplina y construir soluciones que generen valor duradero.',
    },
    philosophy: {
      title: 'Nuestra filosofía',
      paragraphs: [
        'El negocio es el punto de partida. La tecnología es el instrumento. El valor es el objetivo.',
        'El buen software es consecuencia de una buena comprensión. Cuando un problema está claramente definido, la solución correcta suele ser más simple, menos costosa y más duradera que la imaginada al principio.',
      ],
    },
    mission: {
      title: 'Misión',
      text: 'Transformar los desafíos de negocio en soluciones tecnológicas inteligentes, fiables y a medida.',
    },
    vision: {
      title: 'Visión',
      text: 'Ser un socio tecnológico de confianza para las organizaciones que buscan una transformación de negocio significativa y sostenible.',
    },
    values: {
      title: 'Valores',
      items: [
        {
          title: 'Integridad',
          text: 'Recomendamos lo que es correcto para el cliente, incluso cuando eso significa construir menos.',
        },
        {
          title: 'Excelencia',
          text: 'Sometemos nuestro análisis y nuestra ingeniería a estándares profesionales y verificamos nuestro trabajo.',
        },
        {
          title: 'Curiosidad intelectual',
          text: 'Preguntamos por qué antes que cómo, y seguimos aprendiendo sobre cada negocio al que servimos.',
        },
        {
          title: 'Comprensión del negocio',
          text: 'Aprendemos el lenguaje, las restricciones y los objetivos de cada organización antes de proponer soluciones.',
        },
        {
          title: 'Disciplina de ingeniería',
          text: 'Las pruebas, la revisión, la documentación y la seguridad son parte del trabajo, no extras.',
        },
        {
          title: 'Innovación con propósito',
          text: 'Adoptamos nuevas tecnologías cuando resuelven mejor un problema real.',
        },
        {
          title: 'Visión de largo plazo',
          text: 'Diseñamos para los años en que un sistema estará en uso, no solo para su lanzamiento.',
        },
        {
          title: 'Confidencialidad y confianza',
          text: 'Tratamos la información, las estrategias y los datos de nuestros clientes con discreción.',
        },
      ],
    },
    approach: {
      title: 'Nuestro enfoque centrado en el negocio',
      text: 'Cada proyecto sigue el mismo camino: descubrir, analizar, diseñar, construir, validar y evolucionar. Cada etapa termina con una decisión que usted toma con toda la información.',
      cta: 'Conozca nuestra metodología',
    },
  },

  approach: {
    meta: {
      title: 'Metodología — Valorem Systems',
      description:
        'Descubrir, analizar, diseñar, construir, validar y evolucionar: un método de seis etapas que vincula cada decisión tecnológica con un resultado de negocio.',
    },
    title: 'Metodología',
    heading: 'De la comprensión al impacto.',
    intro:
      'Nuestro método se basa en una idea: las decisiones sobre tecnología deben tomarse con una comprensión clara del negocio. Seis etapas, cada una con actividades, entregables y un punto de decisión definidos.',
    principles: {
      title: 'Principios de cada proyecto',
      items: [
        {
          title: 'El problema antes que la solución',
          text: 'No proponemos tecnología hasta que el problema esté comprendido y acordado.',
        },
        {
          title: 'Pasos pequeños y visibles',
          text: 'El trabajo se entrega en incrementos que usted puede ver, probar y reorientar.',
        },
        {
          title: 'Compromisos explícitos',
          text: 'Las opciones se presentan con sus costos, riesgos y beneficios para que usted pueda elegir.',
        },
        {
          title: 'Puntos de decisión',
          text: 'Cada etapa termina con una revisión, y usted decide si continuar y cómo hacerlo.',
        },
        {
          title: 'Transparencia',
          text: 'El avance, los riesgos y los cambios se comunican abiertamente y en lenguaje claro.',
        },
      ],
    },
    cta: {
      title: 'Empecemos por el descubrimiento.',
      text: 'Cuéntenos su objetivo y le propondremos una etapa de descubrimiento dimensionada para él.',
      button: 'Iniciar una conversación',
    },
  },

  solutionsPage: {
    meta: {
      title: 'Soluciones — Valorem Systems',
      description:
        'Ejemplos conceptuales de sistemas que podemos diseñar para gestión financiera y operativa, inteligencia de negocio, automatización, documentos, IA, integración y apoyo a la decisión.',
    },
    title: 'Soluciones',
    heading: 'Sistemas diseñados en torno a problemas reales de negocio.',
    intro:
      'Los ejemplos siguientes muestran el tipo de sistemas que puede producir un enfoque centrado en el negocio. Están organizados por necesidad de negocio, no por tecnología.',
    note: 'Todos los ejemplos de esta página son conceptuales. Ilustran lo que podemos diseñar; no son proyectos de clientes ni describen resultados obtenidos.',
    indexLabel: 'Categorías',
    problemLabel: 'Problema de negocio',
    conceptLabel: 'Concepto',
    includesLabel: 'Componentes habituales',
    categories: [
      {
        title: 'Gestión financiera',
        problem:
          'La información financiera se consolida a mano desde varias fuentes, lo que retrasa el cierre y el análisis.',
        concept: 'Plataforma de control financiero',
        includes: [
          'Consolidación de datos contables y operativos',
          'Seguimiento del flujo de caja y del presupuesto',
          'Análisis de márgenes por producto, cliente o unidad',
          'Simulación de escenarios',
        ],
      },
      {
        title: 'Gestión operativa',
        problem:
          'Solicitudes, aprobaciones y registros están dispersos entre correos y hojas de cálculo, sin visibilidad de su estado.',
        concept: 'Plataforma de gestión de operaciones',
        includes: [
          'Flujos de solicitudes y aprobaciones',
          'Acceso por roles',
          'Registro de auditoría completo',
          'Informes operativos',
        ],
      },
      {
        title: 'Inteligencia de negocio',
        problem:
          'La dirección recibe informes tardíos e incoherentes que no responden a sus preguntas.',
        concept: 'Panel de indicadores ejecutivos',
        includes: [
          'Definiciones de KPI acordadas',
          'Flujos de datos automatizados',
          'Navegación del resumen al detalle',
          'Distribución programada',
        ],
      },
      {
        title: 'Automatización de flujos de trabajo',
        problem:
          'Los pasos repetitivos consumen la capacidad del equipo y generan demoras y errores.',
        concept: 'Flujo automatizado de aprobación y atención',
        includes: [
          'Motor de reglas de negocio',
          'Plazos y escalamientos',
          'Notificaciones',
          'Manejo de excepciones',
        ],
      },
      {
        title: 'Gestión documental',
        problem: 'Los contratos y registros son difíciles de encontrar, versionar y controlar.',
        concept: 'Sistema de control documental',
        includes: [
          'Repositorio estructurado con metadatos',
          'Versiones y aprobaciones',
          'Reglas de conservación',
          'Control de permisos',
        ],
      },
      {
        title: 'Inteligencia artificial',
        problem: 'Los equipos dedican horas a leer documentos y a buscar información.',
        concept: 'Asistente de conocimiento con inteligencia documental',
        includes: [
          'Búsqueda en fuentes internas aprobadas',
          'Respuestas con referencias a las fuentes',
          'Extracción de campos de documentos',
          'Revisión humana de los casos dudosos',
        ],
      },
      {
        title: 'Integración de sistemas',
        problem: 'Los mismos datos se capturan en varios sistemas, y los sistemas no coinciden.',
        concept: 'Plataforma central de integración',
        includes: [
          'API y conectores',
          'Mapeo y validación de datos',
          'Monitoreo y alertas',
          'Recuperación ante errores',
        ],
      },
      {
        title: 'Apoyo a decisiones ejecutivas',
        problem: 'Las decisiones estratégicas se toman sin comparar opciones con datos coherentes.',
        concept: 'Herramienta de análisis de escenarios',
        includes: [
          'Modelos basados en variables clave',
          'Comparación de escenarios lado a lado',
          'Seguimiento de supuestos',
          'Resúmenes exportables',
        ],
      },
    ],
    cta: {
      title: '¿Tiene un problema que no encaja en ninguna de estas categorías?',
      text: 'Cada negocio es distinto. Cuéntenos sobre el suyo.',
    },
  },

  insights: {
    meta: {
      title: 'Artículos — Valorem Systems',
      description:
        'Artículos sobre análisis de negocio, transformación digital, software a medida, inteligencia de negocio, inteligencia artificial y automatización.',
    },
    title: 'Artículos',
    intro:
      'Perspectivas sobre cómo las organizaciones pueden tomar mejores decisiones sobre tecnología.',
    topicsLabel: 'Temas',
    categories: {
      'business-analysis': 'Análisis de negocio',
      'digital-transformation': 'Transformación digital',
      'custom-software': 'Software a medida',
      'business-intelligence': 'Inteligencia de negocio',
      'artificial-intelligence': 'Inteligencia artificial',
      automation: 'Automatización',
    },
    allInsights: 'Todos los artículos',
    articleCta: {
      title: '¿Quiere analizar este tema para su negocio?',
      text: 'Cuéntenos su contexto. Comenzamos cada proyecto entendiendo el problema.',
      button: 'Iniciar una conversación',
    },
  },

  contact: {
    meta: {
      title: 'Contacto — Valorem Systems',
      description:
        'Cuéntenos sobre su negocio y su proyecto. Cada proyecto comienza por entender el problema.',
    },
    title: 'Contacto',
    heading: 'Cuéntenos sobre su negocio.',
    intro:
      'Describa el desafío con sus propias palabras. En esta etapa, el contexto de negocio nos resulta más útil que el detalle técnico.',
    form: {
      title: 'Consulta sobre un proyecto',
      fullName: 'Nombre completo',
      company: 'Empresa',
      email: 'Correo electrónico corporativo',
      phone: 'Teléfono',
      country: 'País',
      service: 'Servicio de interés',
      description: 'Descripción del proyecto',
      optional: 'opcional',
      selectService: 'Seleccione un servicio',
      otherService: 'Otro o aún no lo sé',
      descriptionHint:
        '¿Cuál es el problema de negocio, a quién afecta y cómo sería un buen resultado? Al menos {min} caracteres.',
      consentBefore: 'He leído la ',
      consentLink: 'Política de privacidad',
      consentAfter: ' y entiendo que mi información se utilizará para responder a esta solicitud.',
      submit: 'Enviar mensaje',
      sending: 'Enviando…',
      honeypot: 'Deje este campo vacío',
      characterCount: '{count} de {max} caracteres',
      errors: {
        summary: 'Corrija los campos señalados.',
        required: 'Este campo es obligatorio.',
        email: 'Introduzca un correo electrónico con el formato nombre@empresa.com.',
        tooShort: 'Introduzca al menos {min} caracteres.',
        tooLong: 'Use como máximo {max} caracteres.',
        select: 'Seleccione un servicio de interés.',
        consent: 'Confirme que ha leído la Política de privacidad.',
        network:
          'No se pudo enviar su mensaje. Compruebe su conexión e inténtelo de nuevo; su texto sigue en el formulario.',
      },
    },
    next: {
      title: 'Qué sucede después',
      steps: [
        'Leemos su mensaje y respondemos al correo corporativo que nos indicó.',
        'Si hay afinidad, programamos una conversación para entender su contexto.',
        'Proponemos el siguiente paso más pequeño capaz de aportar claridad, a menudo una breve etapa de descubrimiento.',
      ],
    },
    privacyNote:
      'La información que envía se utiliza únicamente para responder a su solicitud, según se describe en la Política de privacidad.',
  },

  thankYou: {
    meta: {
      title: 'Mensaje enviado — Valorem Systems',
      description: 'Gracias por contactar a Valorem Systems.',
    },
    title: 'Mensaje enviado.',
    text: 'Gracias. Hemos recibido su mensaje y responderemos al correo corporativo que nos indicó.',
    home: 'Volver al inicio',
    insights: 'Leer nuestros artículos',
  },

  notFound: {
    meta: {
      title: 'Página no encontrada — Valorem Systems',
      description: 'La página solicitada no existe.',
    },
    title: 'Esta página no existe.',
    text: 'Es posible que la dirección esté mal escrita o que la página se haya movido. Estas páginas pueden ayudarle a continuar:',
  },

  legal: {
    draftNotice:
      'Borrador pendiente de revisión jurídica. Este texto es una plantilla preliminar y debe ser revisado por un asesor jurídico cualificado antes de que se pueda confiar en él.',
    lastUpdated: 'Última actualización',
    privacy: {
      meta: {
        title: 'Política de privacidad — Valorem Systems',
        description:
          'Cómo trata Valorem Systems la información personal recopilada a través de este sitio web.',
      },
      title: 'Política de privacidad',
      sections: [
        {
          title: 'Alcance',
          paragraphs: [
            'Esta política explica cómo trata Valorem Systems la información personal recopilada a través de este sitio web.',
          ],
        },
        {
          title: 'Información que recopilamos',
          paragraphs: [
            'Cuando envía el formulario de contacto, recopilamos la información que usted proporciona: nombre completo, empresa, correo electrónico corporativo, el servicio de interés y la descripción de su proyecto y, si decide indicarlos, su número de teléfono y su país.',
            'Este sitio web no utiliza herramientas de analítica, publicidad ni rastreadores de redes sociales.',
          ],
        },
        {
          title: 'Cómo la utilizamos',
          paragraphs: [
            'Utilizamos esta información únicamente para responder a su solicitud y, si usted lo desea, para continuar la conversación sobre un posible proyecto. No vendemos su información ni la utilizamos para fines de marketing ajenos a su solicitud.',
          ],
        },
        {
          title: 'Proveedores de servicios',
          paragraphs: [
            'Este sitio web está alojado por Netlify, Inc., que también recibe y almacena en nuestro nombre los envíos del formulario de contacto. Por ello, su información puede tratarse en países distintos del suyo.',
          ],
        },
        {
          title: 'Almacenamiento en su dispositivo',
          paragraphs: [
            'Este sitio web no instala cookies de seguimiento. Guarda su preferencia de tema de color (claro u oscuro) en el almacenamiento local de su navegador; esta preferencia no se nos envía.',
          ],
        },
        {
          title: 'Conservación',
          paragraphs: [
            'Conservamos las solicitudes de contacto solo durante el tiempo necesario para responderlas y para gestionar la relación que pueda derivarse de ellas, salvo que una obligación legal exija un plazo mayor.',
          ],
        },
        {
          title: 'Sus derechos',
          paragraphs: [
            'Según las leyes que le sean aplicables, puede tener derecho a acceder a su información personal, rectificarla, suprimirla u obtener una copia, así como a oponerse a su tratamiento o a solicitar su limitación. Para ejercer estos derechos, contáctenos a través del formulario de contacto.',
          ],
        },
        {
          title: 'Seguridad',
          paragraphs: [
            'La información se transmite mediante conexiones cifradas (HTTPS), y el acceso a los envíos está restringido a personas autorizadas.',
          ],
        },
        {
          title: 'Cambios en esta política',
          paragraphs: [
            'Podemos actualizar esta política. La fecha de la última revisión se indica al inicio de esta página.',
          ],
        },
        {
          title: 'Contacto',
          paragraphs: [
            'Si tiene preguntas sobre esta política, utilice el formulario de contacto de este sitio web.',
          ],
        },
      ],
    },
    terms: {
      meta: {
        title: 'Términos de uso — Valorem Systems',
        description: 'Términos que rigen el uso del sitio web de Valorem Systems.',
      },
      title: 'Términos de uso',
      sections: [
        {
          title: 'Aceptación',
          paragraphs: [
            'Al utilizar este sitio web, usted acepta estos términos. Si no está de acuerdo, le pedimos que no lo utilice.',
          ],
        },
        {
          title: 'Finalidad del sitio web',
          paragraphs: [
            'Este sitio web ofrece información general sobre Valorem Systems y sus servicios. Su contenido es informativo y no constituye una propuesta comercial ni asesoramiento profesional para ninguna situación concreta.',
          ],
        },
        {
          title: 'Ejemplos conceptuales',
          paragraphs: [
            'Las soluciones, interfaces y escenarios presentados como ejemplos conceptuales son ilustraciones. No describen proyectos de clientes ni resultados obtenidos.',
          ],
        },
        {
          title: 'Propiedad intelectual',
          paragraphs: [
            'Los textos, los gráficos, el nombre y la identidad visual de Valorem Systems y el código de este sitio web no pueden reproducirse con fines comerciales sin autorización previa por escrito.',
          ],
        },
        {
          title: 'Uso aceptable',
          paragraphs: [
            'Usted se compromete a no utilizar el sitio web de una forma que pueda dañarlo, interferir en su funcionamiento o intentar obtener acceso no autorizado, y a no enviar contenido ilícito o engañoso a través de sus formularios.',
          ],
        },
        {
          title: 'Enlaces externos',
          paragraphs: [
            'Los enlaces a sitios web de terceros se ofrecen por conveniencia. No somos responsables de su contenido ni de sus prácticas.',
          ],
        },
        {
          title: 'Limitación de responsabilidad',
          paragraphs: [
            'Procuramos mantener la información exacta, pero el sitio web se ofrece “tal cual”, sin garantía de que sea completo, esté actualizado o no contenga errores.',
          ],
        },
        {
          title: 'Cambios en estos términos',
          paragraphs: [
            'Podemos revisar estos términos. La fecha de la última revisión se indica al inicio de esta página.',
          ],
        },
        {
          title: 'Contacto',
          paragraphs: [
            'Las preguntas sobre estos términos pueden enviarse a través del formulario de contacto.',
          ],
        },
      ],
    },
  },
};

export default es;
