/**
 * English dictionary — the reference shape for every locale.
 * `es.ts` and `pt.ts` are typed as `Dictionary`, so a missing or extra key is a
 * compile error (`npm run check`); tests/unit/i18n.test.ts also compares array
 * lengths and rejects empty strings.
 *
 * Content integrity: no invented clients, results, statistics, contacts or history.
 */
const en = {
  meta: {
    siteName: 'Valorem Systems',
    defaultDescription:
      'Valorem Systems combines business intelligence, strategic consulting and software engineering to design custom solutions that transform complexity into measurable business value.',
    ogImageAlt: 'Valorem Systems — Business First. Technology With Purpose.',
  },

  a11y: {
    skipToContent: 'Skip to content',
    primaryNavigation: 'Primary',
    footerNavigation: 'Footer',
    openMenu: 'Open menu',
    closeMenu: 'Close menu',
    menu: 'Menu',
    language: 'Language',
    switchToLight: 'Switch to light theme',
    switchToDark: 'Switch to dark theme',
    breadcrumb: 'Breadcrumb',
    showServices: 'Show services',
    homeLink: 'Valorem Systems, home',
  },

  nav: {
    home: 'Home',
    about: 'About',
    services: 'Services',
    approach: 'Our Approach',
    solutions: 'Solutions',
    insights: 'Insights',
    contact: 'Contact',
    cta: 'Discuss Your Project',
    allServices: 'All services',
    servicesIntro: 'Six capabilities, one starting point: your business.',
  },

  footer: {
    description:
      'Strategic consulting and software engineering. We understand your business before we engineer your technology.',
    navigationTitle: 'Navigation',
    businessLinesTitle: 'Business lines',
    languagesTitle: 'Languages',
    legalTitle: 'Legal',
    privacy: 'Privacy Policy',
    terms: 'Terms of Use',
    rights: 'All rights reserved.',
  },

  common: {
    conceptualExample: 'Conceptual example',
    conceptualNote:
      'Conceptual examples illustrate the kind of systems we can design. They are not client projects.',
    explore: 'Explore',
    readArticle: 'Read article',
    minutesRead: '{minutes} min read',
    published: 'Published',
    by: 'By',
    home: 'Home',
    onThisPage: 'On this page',
    relatedServices: 'Related services',
  },

  home: {
    meta: {
      title: 'Valorem Systems — Strategic Consulting & Software Engineering',
      description:
        'We understand your business before we engineer your technology. Consulting, custom software, automation, AI, data analytics and systems integration.',
    },
    hero: {
      eyebrow: 'Strategic Consulting & Software Engineering',
      titleLine1: 'Business First.',
      titleLine2: 'Technology With Purpose.',
      description:
        'We understand your business before we engineer your technology. We design custom software solutions that transform complex challenges into lasting business value.',
      primaryCta: 'Discuss Your Project',
      secondaryCta: 'Explore Our Capabilities',
      diagramTitle: 'From complexity to clarity',
      diagramDescription:
        'Scattered points on the left are sorted, aligned to a grid, assembled into modules and joined into a single line that ends in one node. The five stages are business, analysis, architecture, engineering and value.',
      stages: [
        { name: 'Business', note: 'The reality as it is' },
        { name: 'Analysis', note: 'What matters, and why' },
        { name: 'Architecture', note: 'A structure that fits' },
        { name: 'Engineering', note: 'Built to last' },
        { name: 'Value', note: 'Measured by outcomes' },
      ],
    },
    value: {
      title: 'Beyond Software Development.',
      intro:
        'Writing code is the last step, not the first. Every engagement combines three disciplines, so the system we deliver answers the question your business is actually asking.',
      pillars: [
        {
          title: 'Business Understanding',
          text: 'We study how your organization creates value: its processes, constraints, people and data. Requirements come from operations, not from assumptions.',
        },
        {
          title: 'Strategic Thinking',
          text: 'We decide what is worth building, in which order and why. Priorities are set by impact, risk and cost, and agreed with you before engineering begins.',
        },
        {
          title: 'Software Engineering',
          text: 'We design and build reliable, secure and maintainable systems, with an architecture chosen for your context rather than for fashion.',
        },
      ],
      convergence: 'One coherent solution',
    },
    capabilities: {
      title: 'Capabilities That Create Value.',
      intro:
        'Six business lines, one method. Consulting is the foundation: it defines what the other five should build.',
      foundation: 'Foundation',
    },
    methodology: {
      title: 'From Understanding to Impact.',
      intro:
        'A six-stage method that keeps technology decisions tied to business outcomes, with a clear decision point at the end of every stage.',
      cta: 'See how we work',
    },
    solutions: {
      title: 'Real Business Challenges. Purpose-Built Solutions.',
      intro:
        'Systems shaped around a specific operation. Each one starts from a business problem and ends in software designed for it.',
      note: 'All examples are conceptual. They illustrate what we can design; they are not client projects.',
      items: [
        {
          title: 'Corporate Management Platforms',
          text: 'One platform for the processes, approvals and records that today live in spreadsheets and email.',
        },
        {
          title: 'Executive Dashboards',
          text: 'The indicators leadership actually uses, consolidated from source systems and updated automatically.',
        },
        {
          title: 'Financial Analysis Systems',
          text: 'Cash flow, margins and scenarios modeled on your own financial structure, not on a generic template.',
        },
        {
          title: 'Intelligent Document Processing',
          text: 'Documents classified and key data extracted automatically, with people reviewing only the exceptions.',
        },
        {
          title: 'Operational Workflow Automation',
          text: 'Repetitive, rule-based steps executed by the system, with every hand-off visible and traceable.',
        },
        {
          title: 'Enterprise Integration Platforms',
          text: 'Your systems exchanging data reliably through well-defined interfaces instead of manual re-entry.',
        },
      ],
      cta: 'Explore solution concepts',
    },
    differentiators: {
      title: 'Technology Is Not the Starting Point. Your Business Is.',
      intro:
        'What changes when an engagement starts from the business rather than from a technology.',
      items: [
        {
          title: 'Business-first methodology',
          text: 'Every project begins with understanding operations, objectives and constraints. Technology is chosen afterwards, to serve them.',
        },
        {
          title: 'Customized solutions',
          text: 'We design for your processes and your data. When an existing product fits better than custom software, we say so.',
        },
        {
          title: 'Strategic technology alignment',
          text: 'Each technical decision is traceable to a business objective, so investment follows priorities.',
        },
        {
          title: 'Independent technology decisions',
          text: 'Recommendations are based on your requirements, cost and risk, not on a preferred vendor or a single technology stack.',
        },
        {
          title: 'Scalable architectures',
          text: 'Systems are designed to grow in users, data and scope without having to be rebuilt.',
        },
        {
          title: 'Long-term value creation',
          text: 'Maintenance, ownership and total cost are considered from the start, not only the first release.',
        },
        {
          title: 'Security by design',
          text: 'Security, privacy and access control are requirements from day one, not a final checklist.',
        },
      ],
    },
    philosophy: {
      title: 'Technology Chosen for the Challenge.',
      intro:
        'We do not start from a favorite stack. Every technology decision is weighed against seven criteria, in the context of your business.',
      criteria: [
        {
          title: 'Business requirements',
          text: 'Does it solve the problem we defined, for the people who will use it?',
        },
        {
          title: 'Security',
          text: 'Does it protect data and access at the level your operation and regulations demand?',
        },
        {
          title: 'Scalability',
          text: 'Will it support growth in users, data and transactions without a redesign?',
        },
        {
          title: 'Maintainability',
          text: 'Can your team, or another team, understand, operate and change it years from now?',
        },
        {
          title: 'Interoperability',
          text: 'Does it exchange data cleanly with the systems you already have?',
        },
        {
          title: 'Performance',
          text: 'Is it fast and reliable enough for the way it will actually be used?',
        },
        {
          title: 'Total cost of ownership',
          text: 'What will it cost to build, run, license and evolve over its whole life?',
        },
      ],
    },
    insights: {
      title: 'Insights',
      intro:
        'Perspectives on business analysis, digital transformation and the practical use of technology.',
      cta: 'All insights',
    },
    finalCta: {
      title: "Let's Build What Your Business Needs.",
      description:
        'Every meaningful technology solution begins with a better understanding of the business.',
      cta: 'Start a Conversation',
    },
  },

  /** Shared by the homepage, the approach page and the service pages. */
  methodology: {
    activitiesLabel: 'What we do',
    outputsLabel: 'What you receive',
    benefitLabel: 'Business benefit',
    steps: [
      {
        name: 'Discover',
        summary:
          'We immerse ourselves in your business: objectives, operations, stakeholders and the problem behind the request.',
        benefit:
          'Decisions start from facts about your business, not from a technology preference.',
        activities: [
          'Stakeholder interviews',
          'Review of objectives and constraints',
          'Inventory of current systems and data',
        ],
        outputs: ['Problem statement', 'Success criteria agreed with you'],
      },
      {
        name: 'Analyze',
        summary:
          'We map processes, data and systems, identify where effort and value are lost, and define requirements that can be verified.',
        benefit: 'You see the real problem and its cost before committing to a solution.',
        activities: [
          'Current-state process mapping',
          'Data and integration assessment',
          'Requirements engineering',
        ],
        outputs: ['Process maps', 'Prioritized, verifiable requirements'],
      },
      {
        name: 'Architect',
        summary:
          'We design the solution: scope, architecture, integrations, security and a phased roadmap with explicit trade-offs.',
        benefit: 'Investment is planned, prioritized and sized to the value it should create.',
        activities: [
          'Solution and architecture design',
          'Security and compliance considerations',
          'Build-versus-buy assessment',
        ],
        outputs: ['Architecture blueprint', 'Phased roadmap and estimate'],
      },
      {
        name: 'Engineer',
        summary:
          'We build in short, visible increments, with automated tests, code review and documentation from the first iteration.',
        benefit: 'Progress is demonstrable at every stage, and risks surface early.',
        activities: [
          'Iterative development',
          'Automated testing and code review',
          'Continuous integration and delivery',
        ],
        outputs: ['Working software in increments', 'Technical documentation'],
      },
      {
        name: 'Validate',
        summary:
          'We verify the solution against the requirements, with real users, data and workflows, before it goes live.',
        benefit: 'The system is proven in your operation, not only in a test environment.',
        activities: [
          'Acceptance testing against requirements',
          'User testing with real workflows',
          'Performance and security verification',
        ],
        outputs: ['Validated release', 'Go-live plan'],
      },
      {
        name: 'Evolve',
        summary:
          'We measure results, support adoption and improve the system as the business changes.',
        benefit:
          'The solution keeps pace with your business instead of becoming the next legacy system.',
        activities: [
          'Adoption support and training',
          'Monitoring of agreed indicators',
          'Continuous improvement backlog',
        ],
        outputs: ['Results review', 'Evolution roadmap'],
      },
    ],
  },

  servicesPage: {
    meta: {
      title: 'Services — Valorem Systems',
      description:
        'Business and technology consulting, custom software, business process automation, artificial intelligence, data analytics and systems integration.',
    },
    title: 'Services',
    heading: 'Six capabilities. One starting point.',
    intro:
      'Each business line can be engaged on its own, but they are designed to work together: consulting defines the problem, and the other five build and connect the answer.',
    startTitle: 'How an engagement starts',
    startText:
      'Engagements begin with a discovery stage of limited scope. It produces a clear problem statement, priorities and a roadmap, so you can decide on the next investment with full information.',
    startCta: 'See our approach',
  },

  /** Labels shared by every service page. */
  serviceLabels: {
    challenges: 'Business challenges',
    capabilities: 'Capabilities',
    solutions: 'Illustrative solutions',
    solutionsNote:
      'Illustrations of what this capability can produce. They are conceptual, not client projects.',
    benefits: 'Potential benefits',
    approach: 'How we work',
    faq: 'Frequently asked questions',
    otherServices: 'Other business lines',
  },

  services: {
    consulting: {
      meta: {
        title: 'Business & Technology Consulting — Valorem Systems',
        description:
          'Business analysis, process mapping, requirements engineering and technology strategy, so every technology investment starts from a clear understanding of your business.',
      },
      name: 'Business & Technology Consulting',
      tagline: 'Clarity before investment.',
      summary:
        'Understand processes, define requirements and set a technology strategy before committing budget.',
      intro:
        'Before any system is built, we analyze how your business operates, where value is created or lost, and what technology should, and should not, do about it. The result is a clear, prioritized plan you can act on with us or with any other partner.',
      challenges: [
        {
          title: 'Unclear requirements',
          text: 'Projects start from a request for software rather than from a defined problem, and the scope keeps changing.',
        },
        {
          title: 'Processes nobody fully sees',
          text: 'Work crosses departments, spreadsheets and email; no one has the complete picture of how it really flows.',
        },
        {
          title: 'Technology decisions without a strategy',
          text: 'Tools are acquired one at a time, creating overlaps, gaps and costs that are hard to justify.',
        },
        {
          title: 'Transformation that stalls',
          text: 'Digital initiatives lose momentum because priorities, ownership and expected results were never made explicit.',
        },
      ],
      capabilities: [
        {
          title: 'Business analysis',
          text: 'Structured study of objectives, operations, stakeholders and constraints.',
        },
        {
          title: 'Process mapping',
          text: 'Documentation of current processes, hand-offs and decision points, as they actually happen.',
        },
        {
          title: 'Business process assessment',
          text: 'Identification of bottlenecks, rework, risks and automation opportunities.',
        },
        {
          title: 'Requirements engineering',
          text: 'Clear, prioritized and verifiable requirements that teams can build and test against.',
        },
        {
          title: 'Technology strategy',
          text: 'Guidance on what to build, buy, integrate or retire, aligned with business objectives.',
        },
        {
          title: 'Operational efficiency',
          text: 'Recommendations to reduce manual effort, delays and errors in day-to-day operations.',
        },
        {
          title: 'Digital transformation',
          text: 'Planning of organizational and technological change in phases the business can absorb.',
        },
        {
          title: 'Technology roadmaps',
          text: 'Sequenced initiatives with dependencies, estimates and decision points.',
        },
      ],
      solutions: [
        {
          title: 'Operational diagnostic',
          text: 'A structured assessment of one business area, ending with mapped processes, documented pain points and prioritized recommendations.',
        },
        {
          title: 'Requirements specification for a new system',
          text: 'A complete, testable description of what a system must do, ready for your internal team, a vendor or our engineers.',
        },
        {
          title: 'Technology roadmap',
          text: 'A phased plan linking initiatives to business objectives, with dependencies, estimates and decision points.',
        },
      ],
      benefits: [
        {
          title: 'Lower project risk',
          text: 'Problems and requirements are defined before budget is committed to development.',
        },
        {
          title: 'Focused investment',
          text: 'Resources go to the initiatives with the greatest expected impact.',
        },
        {
          title: 'Shared understanding',
          text: 'Leadership, operations and technology teams work from the same picture of the problem.',
        },
        {
          title: 'Freedom to choose',
          text: 'Deliverables are written to be usable with any implementation partner.',
        },
      ],
      approach: [
        {
          title: 'Frame',
          text: 'Agree on objectives, scope, stakeholders and how success will be measured.',
        },
        {
          title: 'Investigate',
          text: 'Interviews, observation and data analysis to understand the current state.',
        },
        {
          title: 'Synthesize',
          text: 'Process maps, findings and options, each with its costs, risks and expected benefits.',
        },
        {
          title: 'Recommend',
          text: 'A prioritized plan and requirements, ready for decision and execution.',
        },
      ],
      faq: [
        {
          q: 'Do we have to hire you for development after the consulting stage?',
          a: 'No. Consulting deliverables are written to be usable by your internal team or by any vendor you choose. If you want us to continue, the same knowledge carries straight into engineering.',
        },
        {
          q: 'How long does a consulting engagement take?',
          a: 'It depends on the scope and on the availability of your team. Duration, deliverables and checkpoints are agreed in writing before the engagement starts.',
        },
        {
          q: 'What do you need from our team?',
          a: 'Access to the people who run the processes, the relevant documents and data, and a sponsor who can make decisions. Interviews are planned to minimize disruption to daily work.',
        },
        {
          q: 'Can you assess an existing system rather than a new idea?',
          a: 'Yes. We evaluate a current system against business needs and recommend whether to improve, integrate, replace or retire it.',
        },
      ],
      cta: {
        title: 'Start with clarity.',
        text: 'Tell us about the decision or problem in front of you. We will suggest the smallest engagement that can answer it.',
      },
    },

    software: {
      meta: {
        title: 'Custom Software Development — Valorem Systems',
        description:
          'Enterprise applications, internal platforms, customer portals and workflow systems designed around your processes, data and users.',
      },
      name: 'Custom Software Development',
      tagline: 'Software shaped around your operation.',
      summary:
        'Enterprise applications, portals and internal platforms designed for the way your business works.',
      intro:
        'When packaged products force your business to work around them, custom software can do the opposite. We design and build applications around your processes, data and users, with the engineering discipline required by systems that must run reliably for years.',
      challenges: [
        {
          title: 'Generic tools, specific processes',
          text: 'Packaged software covers the common case and leaves your differentiating processes in spreadsheets.',
        },
        {
          title: 'Spreadsheets as systems',
          text: 'Critical operations depend on files that are fragile, hard to audit and difficult to scale.',
        },
        {
          title: 'Legacy that blocks change',
          text: 'Older systems are costly to maintain and slow down every new initiative.',
        },
        {
          title: 'Disconnected experiences',
          text: 'Customers, partners and employees use different channels that do not share information.',
        },
      ],
      capabilities: [
        {
          title: 'Enterprise applications',
          text: 'Robust applications for core operations, designed for reliability and a long service life.',
        },
        {
          title: 'Custom business systems',
          text: 'Software that encodes your rules, workflows and data model precisely.',
        },
        {
          title: 'Web applications',
          text: 'Fast, accessible and secure applications that run in any modern browser.',
        },
        {
          title: 'Internal corporate platforms',
          text: 'Tools that give teams one place to work, decide and keep records.',
        },
        {
          title: 'Management systems',
          text: 'Systems to plan, control and follow up operations, projects or assets.',
        },
        {
          title: 'Customer portals',
          text: 'Self-service access for customers to information, requests and documents.',
        },
        {
          title: 'Workflow management systems',
          text: 'Structured flows with roles, approvals, deadlines and full traceability.',
        },
        {
          title: 'Specialized business applications',
          text: 'Solutions for processes particular to your sector or business model.',
        },
      ],
      solutions: [
        {
          title: 'Operations management platform',
          text: 'Replaces disconnected spreadsheets with one system for requests, approvals and records, with role-based access.',
        },
        {
          title: 'Customer self-service portal',
          text: 'Lets customers follow orders, download documents and open requests without contacting your team.',
        },
        {
          title: 'Project control system',
          text: 'Tracks activities, resources and costs per project, with information consolidated for management.',
        },
      ],
      benefits: [
        {
          title: 'Fit, not compromise',
          text: 'The system follows your processes instead of forcing workarounds.',
        },
        {
          title: 'Control over the roadmap',
          text: "Features are prioritized by your business, not by a vendor's release plan.",
        },
        {
          title: 'Data you can trust',
          text: 'One source of truth, with validation at the point of entry.',
        },
        {
          title: 'Room to grow',
          text: 'An architecture designed to add users, modules and integrations over time.',
        },
      ],
      approach: [
        {
          title: 'Specify',
          text: 'Requirements, user journeys and data model validated with the people who will use the system.',
        },
        {
          title: 'Design',
          text: 'Architecture, interface prototypes and a delivery plan in increments.',
        },
        {
          title: 'Build',
          text: 'Iterative development with automated tests, code review and regular demonstrations.',
        },
        {
          title: 'Deploy and support',
          text: 'Controlled release, training, documentation and support as agreed.',
        },
      ],
      faq: [
        {
          q: 'When is custom software a better choice than a ready-made product?',
          a: 'When the process is a source of differentiation, when available products would need heavy customization, or when integration needs are complex. In many cases a ready-made product is the right answer, and we will tell you so.',
        },
        {
          q: 'Which technologies do you use?',
          a: 'Technologies are selected for each project according to requirements, security, scalability, maintainability, interoperability, performance and total cost of ownership. The reasons for each choice are documented.',
        },
        {
          q: 'Who maintains the software after delivery?',
          a: 'Your choice: your internal team, with full documentation and handover, or our team under a support agreement defined in advance.',
        },
        {
          q: 'How is the budget controlled?',
          a: 'Scope is defined before development starts, delivered in prioritized increments and reviewed at every stage, so changes are visible and decided consciously.',
        },
      ],
      cta: {
        title: 'Build software that fits.',
        text: 'Describe the process or system you need. We will start by understanding the business behind it.',
      },
    },

    automation: {
      meta: {
        title: 'Business Process Automation — Valorem Systems',
        description:
          'Workflow, document, rules and reporting automation that removes repetitive work and keeps every step traceable.',
      },
      name: 'Business Process Automation',
      tagline: 'Let systems do the repetitive work.',
      summary:
        'Automate rule-based workflows, documents and reports so people can focus on decisions.',
      intro:
        'Many processes depend on people copying data between systems, chasing approvals and assembling reports by hand. We identify which steps should be automated, design the rules with you and implement automation that is reliable, auditable and easy to change.',
      challenges: [
        {
          title: 'Manual re-entry',
          text: 'The same data is typed into several systems, with delays and errors at every step.',
        },
        {
          title: 'Approvals that stall',
          text: 'Requests wait in inboxes with no visibility of status or responsibility.',
        },
        {
          title: 'Reports built by hand',
          text: 'Recurring reports take days to compile and are out of date when they arrive.',
        },
        {
          title: "Rules in people's heads",
          text: 'Business rules are applied inconsistently because they are neither documented nor enforced.',
        },
      ],
      capabilities: [
        {
          title: 'Workflow automation',
          text: 'Multi-step flows with roles, conditions, deadlines and notifications.',
        },
        {
          title: 'Process orchestration',
          text: 'Coordination of tasks across people, systems and departments.',
        },
        {
          title: 'Document automation',
          text: 'Generation, routing and filing of documents from structured data.',
        },
        {
          title: 'Business rules automation',
          text: 'Rules defined once, applied consistently and changed without rewriting the process.',
        },
        {
          title: 'Automated reporting',
          text: 'Recurring reports produced and distributed on schedule from source data.',
        },
        {
          title: 'Operational automation',
          text: 'Routine operational tasks executed by the system, with exceptions escalated to people.',
        },
        {
          title: 'Integration of business processes',
          text: 'End-to-end processes connected across the systems that support them.',
        },
      ],
      solutions: [
        {
          title: 'Approval workflow',
          text: 'Purchase, expense or contract requests routed by rules, with status visible to everyone involved.',
        },
        {
          title: 'Automated monthly reporting',
          text: 'Data collected from source systems, and a standard report generated and delivered on schedule.',
        },
        {
          title: 'Onboarding orchestration',
          text: 'Tasks for a new customer, supplier or employee triggered and tracked across departments.',
        },
      ],
      benefits: [
        {
          title: 'Time for higher-value work',
          text: 'People spend less time on transcription and follow-up.',
        },
        { title: 'Consistency', text: 'Rules are applied the same way, every time.' },
        { title: 'Traceability', text: 'Every step is recorded: who did what, and when.' },
        {
          title: 'Shorter cycle times',
          text: 'Work moves as soon as it is ready, without waiting for manual hand-offs.',
        },
      ],
      approach: [
        { title: 'Map', text: 'Document the current process, its volumes, exceptions and rules.' },
        {
          title: 'Select',
          text: 'Identify the steps where automation is reliable and worthwhile, and those that should remain human.',
        },
        {
          title: 'Automate',
          text: 'Implement flows, rules and integrations with monitoring and error handling.',
        },
        {
          title: 'Measure',
          text: 'Track cycle times, volumes and exceptions to keep refining the process.',
        },
      ],
      faq: [
        {
          q: 'Which processes are good candidates for automation?',
          a: 'Processes that are repetitive, rule-based, frequent and supported by digital data. Each candidate is assessed for feasibility and expected benefit before we recommend it.',
        },
        {
          q: 'Will automation replace our team?',
          a: 'Automation targets repetitive tasks. The goal is to free people for work that requires judgment, relationships and expertise; how that capacity is used is a business decision.',
        },
        {
          q: 'What happens when a case does not fit the rules?',
          a: 'Exceptions are routed to a person, together with the context needed to decide. Designing exception handling is part of every automation.',
        },
        {
          q: 'Can you automate processes that use our existing systems?',
          a: 'Usually, yes: through APIs, integration platforms or, where no interface exists, other controlled methods. The options are assessed during analysis.',
        },
      ],
      cta: {
        title: 'Automate what should be automatic.',
        text: 'Tell us which process takes more time than it should.',
      },
    },

    ai: {
      meta: {
        title: 'Artificial Intelligence & Intelligent Solutions — Valorem Systems',
        description:
          'Enterprise AI, assistants, intelligent document processing and decision support, applied to defined business problems with security and human oversight.',
      },
      name: 'Artificial Intelligence & Intelligent Solutions',
      tagline: 'Practical AI, applied where it pays off.',
      summary:
        'Assistants, document intelligence and decision support built on your data, with human oversight.',
      intro:
        'Artificial intelligence creates value when it is applied to a well-defined business problem, with reliable data and clear controls. We help you identify those problems, evaluate whether AI is the right tool, and build solutions that are secure, measurable and supervised by people.',
      challenges: [
        {
          title: 'Hype without a use case',
          text: 'Pressure to "do something with AI" without a defined problem or an expected result.',
        },
        {
          title: 'Knowledge locked in documents',
          text: 'Policies, contracts and procedures are hard to search and inconsistently applied.',
        },
        {
          title: 'Unstructured information',
          text: 'Emails, forms and documents must be read manually before any action can be taken.',
        },
        {
          title: 'Risk and trust',
          text: 'Concerns about privacy, accuracy and accountability block adoption.',
        },
      ],
      capabilities: [
        {
          title: 'Enterprise AI solutions',
          text: 'AI components integrated into business systems and processes, not isolated experiments.',
        },
        {
          title: 'AI-powered assistants',
          text: 'Assistants that answer questions and support tasks using your approved information.',
        },
        {
          title: 'Intelligent document processing',
          text: 'Classification and data extraction from documents, with human review where needed.',
        },
        {
          title: 'Generative AI integration',
          text: 'Language models connected to your systems with access controls and usage policies.',
        },
        {
          title: 'Enterprise knowledge systems',
          text: 'Search across internal knowledge, with references to the original sources.',
        },
        {
          title: 'Decision support systems',
          text: 'Analysis and recommendations that help people decide, with the reasoning made visible.',
        },
        {
          title: 'Intelligent process automation',
          text: 'Automation that can handle unstructured inputs such as text and documents.',
        },
      ],
      solutions: [
        {
          title: 'Internal knowledge assistant',
          text: "Answers employees' questions about policies and procedures, citing the source documents.",
        },
        {
          title: 'Document intake automation',
          text: 'Reads incoming documents, extracts key fields and routes them, sending uncertain cases to human review.',
        },
        {
          title: 'Customer request triage',
          text: 'Classifies incoming requests by topic and urgency and suggests a draft reply for review.',
        },
      ],
      benefits: [
        {
          title: 'Faster access to knowledge',
          text: 'People find answers in your own documents without searching through folders.',
        },
        {
          title: 'Less manual reading',
          text: 'Routine document handling is automated; people focus on exceptions.',
        },
        {
          title: 'Better-informed decisions',
          text: 'Relevant information is summarized and presented at the moment of decision.',
        },
        {
          title: 'Controlled adoption',
          text: 'Clear policies, access control and human oversight from the start.',
        },
      ],
      approach: [
        {
          title: 'Qualify',
          text: 'Define the use case, success criteria, available data and risks.',
        },
        {
          title: 'Prototype',
          text: 'Test feasibility on representative data, measuring quality against the agreed criteria.',
        },
        {
          title: 'Integrate',
          text: 'Connect the solution to your systems with security, logging and human review.',
        },
        {
          title: 'Monitor',
          text: 'Track quality, usage and cost, and adjust as models and needs change.',
        },
      ],
      faq: [
        {
          q: 'Is our data used to train public models?',
          a: "Solutions are designed so that your data is processed only under terms you approve. We review each provider's data-handling terms and prefer options that exclude training on your data, where the provider offers them.",
        },
        {
          q: 'How do you deal with incorrect answers?',
          a: 'Quality is measured on representative cases before go-live, answers are grounded in your sources with references, and people stay in the loop for decisions that matter.',
        },
        {
          q: 'Do we need large amounts of data?',
          a: 'Not always. Many useful applications rely on existing documents and pre-trained models. Data requirements are assessed during qualification.',
        },
        {
          q: 'How do we know whether AI is worth it in our case?',
          a: 'We start with a limited prototype and agreed success criteria. If the results do not justify the investment, our recommendation is not to proceed.',
        },
      ],
      cta: {
        title: 'Find the AI use case that matters.',
        text: 'Describe the process or decision you want to improve, and we will assess whether AI is the right tool.',
      },
    },

    data: {
      meta: {
        title: 'Data Analytics & Business Intelligence — Valorem Systems',
        description:
          'Executive dashboards, business intelligence, financial and operational analytics and decision support built on reliable, well-defined data.',
      },
      name: 'Data Analytics & Business Intelligence',
      tagline: 'Turn operational data into decisions.',
      summary:
        'Dashboards, reporting and analytics that give leadership reliable and timely indicators.',
      intro:
        'Most organizations already hold the data they need, scattered across systems and spreadsheets. We consolidate it, define the indicators that matter and build analytics that leadership and teams can trust and use every day.',
      challenges: [
        {
          title: 'Multiple versions of the truth',
          text: 'Departments report different numbers for the same indicator.',
        },
        {
          title: 'Reports that arrive too late',
          text: 'Information is compiled manually and is out of date when decisions are made.',
        },
        {
          title: 'Data without meaning',
          text: 'Dashboards show many charts but do not answer the questions leadership asks.',
        },
        {
          title: 'Low trust in the numbers',
          text: 'Inconsistent definitions and quality issues send people back to their own spreadsheets.',
        },
      ],
      capabilities: [
        {
          title: 'Executive dashboards',
          text: 'A concise view of the indicators that guide leadership decisions.',
        },
        {
          title: 'Business intelligence platforms',
          text: 'Consolidated data models and self-service analysis for business teams.',
        },
        {
          title: 'Financial analytics',
          text: 'Analysis of revenue, costs, margins and cash flow at the level of detail you need.',
        },
        {
          title: 'Operational analytics',
          text: 'Monitoring of volumes, cycle times, quality and capacity.',
        },
        {
          title: 'Data visualization',
          text: 'Charts and interfaces designed for clarity and fast reading.',
        },
        {
          title: 'Management reporting',
          text: 'Standard reports produced automatically and consistently.',
        },
        {
          title: 'Performance indicators',
          text: 'KPI definitions agreed with the business, with documented formulas and sources.',
        },
        {
          title: 'Decision support tools',
          text: 'Scenario and what-if analysis to compare options before deciding.',
        },
      ],
      solutions: [
        {
          title: 'Executive indicator panel',
          text: 'Key indicators from finance, sales and operations, updated automatically, with drill-down to detail.',
        },
        {
          title: 'Financial performance analysis',
          text: 'Margin and cost analysis by product, customer or business unit, built on your chart of accounts.',
        },
        {
          title: 'Operational monitoring',
          text: 'A daily view of volumes, delays and bottlenecks, with alerts when thresholds are crossed.',
        },
      ],
      benefits: [
        {
          title: 'One version of the truth',
          text: 'Shared definitions and sources for every indicator.',
        },
        {
          title: 'Timely information',
          text: 'Data refreshed automatically rather than compiled by hand.',
        },
        { title: 'Focus', text: 'Only the indicators that support real decisions.' },
        { title: 'Trust', text: 'Documented calculations and data-quality checks.' },
      ],
      approach: [
        {
          title: 'Define',
          text: 'Agree on the decisions to support and the indicators that inform them.',
        },
        {
          title: 'Consolidate',
          text: 'Connect sources, model the data and implement quality checks.',
        },
        {
          title: 'Visualize',
          text: 'Design dashboards and reports together with their intended users.',
        },
        {
          title: 'Adopt',
          text: 'Train users, document definitions and refine based on actual use.',
        },
      ],
      faq: [
        {
          q: 'Which BI tools do you work with?',
          a: 'Tools are recommended based on your existing systems, licensing, skills and requirements. Sometimes the right answer is a BI platform; sometimes it is a dashboard built into an existing application.',
        },
        {
          q: 'Our data is messy. Can we still start?',
          a: 'Yes. Data quality is assessed early, and the plan includes the cleaning and rules needed for reliable indicators.',
        },
        {
          q: 'Who defines the indicators?',
          a: 'You do, with our support. We facilitate the definition of each indicator, its formula, source and owner, and document them.',
        },
        {
          q: 'Can dashboards update automatically?',
          a: 'Yes. Data pipelines refresh indicators on a schedule appropriate to each source and decision.',
        },
      ],
      cta: {
        title: 'Make your data answer real questions.',
        text: 'Tell us which decisions need better information.',
      },
    },

    integration: {
      meta: {
        title: 'Systems Integration & Architecture — Valorem Systems',
        description:
          'Enterprise integration, APIs, software architecture and legacy modernization that let your systems work as one and scale with your business.',
      },
      name: 'Systems Integration & Architecture',
      tagline: 'Systems that work as one.',
      summary:
        'APIs, integration and architecture that connect your systems and prepare them to scale.',
      intro:
        'Growth tends to add systems faster than it connects them. We design architectures and integrations that let applications exchange data reliably, modernize legacy platforms step by step and create a technical foundation for what the business will need next.',
      challenges: [
        {
          title: 'Islands of data',
          text: 'Each system holds part of the information, and nobody sees the whole.',
        },
        {
          title: 'Fragile point-to-point connections',
          text: 'Ad hoc integrations break silently and are hard to maintain.',
        },
        {
          title: 'Legacy constraints',
          text: 'Older platforms limit change, but replacing them all at once is too risky.',
        },
        {
          title: 'Architecture that does not scale',
          text: 'Performance and reliability degrade as users and data grow.',
        },
      ],
      capabilities: [
        {
          title: 'Enterprise systems integration',
          text: 'Reliable data exchange between ERP, CRM, finance and operational systems.',
        },
        {
          title: 'API development',
          text: 'Secure, documented APIs that expose business capabilities to other systems.',
        },
        {
          title: 'Software architecture',
          text: 'Architecture design and review for new and existing systems.',
        },
        {
          title: 'Cloud-native architectures',
          text: 'Solutions that use cloud services for resilience and elasticity, where appropriate.',
        },
        {
          title: 'Legacy systems modernization',
          text: 'Incremental modernization that reduces risk while preserving what works.',
        },
        {
          title: 'Interoperability',
          text: 'Standards-based data formats and interfaces that keep systems replaceable.',
        },
        {
          title: 'Scalable system design',
          text: 'Designs that remain fast and reliable as demand grows.',
        },
      ],
      solutions: [
        {
          title: 'Integration layer between core systems',
          text: 'Orders, customers and financial data synchronized between ERP, CRM and operational tools.',
        },
        {
          title: 'Partner API',
          text: 'Documented, secured access for partners to the data and services they need.',
        },
        {
          title: 'Incremental legacy modernization',
          text: 'A legacy application gradually replaced by modern components, without interrupting operations.',
        },
      ],
      benefits: [
        {
          title: 'Data that flows',
          text: 'Information entered once and available wherever it is needed.',
        },
        {
          title: 'Lower operational risk',
          text: 'Monitored integrations with error handling instead of silent failures.',
        },
        {
          title: 'Freedom to evolve',
          text: 'Systems can be replaced or added without rebuilding everything.',
        },
        {
          title: 'A foundation for growth',
          text: 'An architecture prepared for new users, channels and volumes.',
        },
      ],
      approach: [
        {
          title: 'Assess',
          text: 'Map current systems, data flows, interfaces and constraints.',
        },
        {
          title: 'Design',
          text: 'Define the target architecture, integration patterns and transition plan.',
        },
        {
          title: 'Implement',
          text: 'Build integrations and APIs with automated tests, security and monitoring.',
        },
        {
          title: 'Operate',
          text: 'Hand over with documentation and monitoring, or support operations under agreement.',
        },
      ],
      faq: [
        {
          q: 'Do we need to replace our legacy systems?',
          a: 'Not necessarily. Often the better path is to integrate them, isolate their limitations and modernize in stages, following business priorities.',
        },
        {
          q: 'Can you integrate systems from different vendors?',
          a: 'Yes, provided they offer some form of interface: APIs, files, databases or messaging. Feasibility is confirmed during the assessment.',
        },
        {
          q: 'Do you work with cloud and on-premises environments?',
          a: 'Yes. The choice depends on your requirements for security, regulation, cost and existing infrastructure.',
        },
        {
          q: 'How do you make integrations secure?',
          a: 'Authentication, authorization, encryption in transit, input validation, logging and least-privilege access are part of the design.',
        },
      ],
      cta: {
        title: 'Connect what your business runs on.',
        text: 'Tell us which systems need to work together.',
      },
    },
  },

  about: {
    meta: {
      title: 'About — Valorem Systems',
      description:
        'Valorem Systems is a strategic consulting and software engineering company. We understand your business before we engineer your technology.',
    },
    title: 'About',
    statement: 'We understand your business before we engineer your technology.',
    intro:
      'Valorem Systems combines business intelligence, strategic consulting and software engineering to design custom solutions that transform complexity into measurable business value.',
    whoWeAre: {
      title: 'Who we are',
      paragraphs: [
        'Valorem Systems is a business consulting, technology consulting and custom software development company. We work with organizations that need technology to serve a specific business purpose, not technology for its own sake.',
        'Valorem comes from Latin and refers to value, as in the expression ad valorem. Value is also the measure we apply to every decision we recommend.',
      ],
    },
    purpose: {
      title: 'Our purpose',
      text: 'To make technology serve the business: understanding problems deeply, deciding with discipline and building solutions that create lasting value.',
    },
    philosophy: {
      title: 'Our philosophy',
      paragraphs: [
        'The business is the starting point. Technology is the instrument. Value is the objective.',
        'Good software is a consequence of good understanding. When a problem is clearly defined, the right solution is often simpler, less costly and more durable than the one first imagined.',
      ],
    },
    mission: {
      title: 'Mission',
      text: 'Transform business challenges into intelligent, reliable and customized technology solutions.',
    },
    vision: {
      title: 'Vision',
      text: 'To be a trusted technology partner for organizations seeking meaningful and sustainable business transformation.',
    },
    values: {
      title: 'Values',
      items: [
        {
          title: 'Integrity',
          text: 'We recommend what is right for the client, including when that means building less.',
        },
        {
          title: 'Excellence',
          text: 'We hold our analysis and our engineering to professional standards, and we verify our work.',
        },
        {
          title: 'Intellectual curiosity',
          text: 'We ask why before how, and keep learning about every business we serve.',
        },
        {
          title: 'Business understanding',
          text: 'We learn the language, constraints and goals of each organization before proposing solutions.',
        },
        {
          title: 'Engineering discipline',
          text: 'Testing, review, documentation and security are part of the work, not extras.',
        },
        {
          title: 'Innovation with purpose',
          text: 'We adopt new technology when it solves a real problem better.',
        },
        {
          title: 'Long-term thinking',
          text: 'We design for the years a system will be in use, not only for its launch.',
        },
        {
          title: 'Confidentiality and trust',
          text: "We treat our clients' information, strategies and data with discretion.",
        },
      ],
    },
    approach: {
      title: 'Our business-first approach',
      text: 'Every engagement follows the same path: discover, analyze, architect, engineer, validate and evolve. Each stage ends with a decision you make with full information.',
      cta: 'See our approach',
    },
  },

  approach: {
    meta: {
      title: 'Our Approach — Valorem Systems',
      description:
        'Discover, analyze, architect, engineer, validate and evolve: a six-stage method that ties every technology decision to a business outcome.',
    },
    title: 'Our Approach',
    heading: 'From understanding to impact.',
    intro:
      'Our method is built on one idea: decisions about technology should be made with a clear understanding of the business. Six stages, each with defined activities, outputs and a decision point.',
    principles: {
      title: 'Principles of every engagement',
      items: [
        {
          title: 'Problem before solution',
          text: 'We do not propose technology until the problem is understood and agreed.',
        },
        {
          title: 'Small, visible steps',
          text: 'Work is delivered in increments you can see, test and redirect.',
        },
        {
          title: 'Explicit trade-offs',
          text: 'Options are presented with their costs, risks and benefits so that you can choose.',
        },
        {
          title: 'Decision points',
          text: 'Each stage ends with a review, and you decide whether and how to continue.',
        },
        {
          title: 'Transparency',
          text: 'Progress, risks and changes are reported openly and in plain language.',
        },
      ],
    },
    cta: {
      title: "Let's start with discovery.",
      text: 'Tell us about your objective, and we will propose a discovery stage sized to it.',
      button: 'Start a Conversation',
    },
  },

  solutionsPage: {
    meta: {
      title: 'Solutions — Valorem Systems',
      description:
        'Conceptual examples of systems we can design for financial and operational management, business intelligence, automation, documents, AI, integration and decision support.',
    },
    title: 'Solutions',
    heading: 'Systems shaped around real business problems.',
    intro:
      'The examples below show the kinds of systems a business-first approach can produce. They are organized by business need, not by technology.',
    note: 'All examples on this page are conceptual. They illustrate what we can design; they are not client projects and do not describe results achieved.',
    indexLabel: 'Categories',
    problemLabel: 'Business problem',
    conceptLabel: 'Concept',
    includesLabel: 'Typical components',
    categories: [
      {
        title: 'Financial Management',
        problem:
          'Financial information is consolidated by hand from several sources, delaying the closing and the analysis.',
        concept: 'Financial control platform',
        includes: [
          'Consolidation of accounting and operational data',
          'Cash flow and budget tracking',
          'Margin analysis by product, customer or unit',
          'Scenario simulation',
        ],
      },
      {
        title: 'Operational Management',
        problem:
          'Requests, approvals and records are spread across email and spreadsheets, with no visibility of status.',
        concept: 'Operations management platform',
        includes: [
          'Request and approval flows',
          'Role-based access',
          'Complete audit trail',
          'Operational reports',
        ],
      },
      {
        title: 'Business Intelligence',
        problem: 'Leadership receives late, inconsistent reports that do not answer its questions.',
        concept: 'Executive indicator panel',
        includes: [
          'Agreed KPI definitions',
          'Automated data pipelines',
          'Drill-down from summary to detail',
          'Scheduled distribution',
        ],
      },
      {
        title: 'Workflow Automation',
        problem: 'Repetitive steps consume team capacity and create delays and errors.',
        concept: 'Automated approval and fulfillment flow',
        includes: [
          'Business rules engine',
          'Deadlines and escalations',
          'Notifications',
          'Exception handling',
        ],
      },
      {
        title: 'Document Management',
        problem: 'Contracts and records are hard to find, version and control.',
        concept: 'Document control system',
        includes: [
          'Structured repository with metadata',
          'Versioning and approvals',
          'Retention rules',
          'Permission control',
        ],
      },
      {
        title: 'Artificial Intelligence',
        problem: 'Teams spend hours reading documents and searching for information.',
        concept: 'Knowledge assistant with document intelligence',
        includes: [
          'Search over approved internal sources',
          'Answers with source references',
          'Field extraction from documents',
          'Human review of uncertain cases',
        ],
      },
      {
        title: 'Systems Integration',
        problem: 'The same data is entered in several systems, and the systems disagree.',
        concept: 'Integration hub',
        includes: [
          'APIs and connectors',
          'Data mapping and validation',
          'Monitoring and alerts',
          'Error recovery',
        ],
      },
      {
        title: 'Executive Decision Support',
        problem: 'Strategic decisions are made without comparing options on consistent data.',
        concept: 'Scenario analysis tool',
        includes: [
          'Driver-based models',
          'Side-by-side scenario comparison',
          'Assumption tracking',
          'Exportable summaries',
        ],
      },
    ],
    cta: {
      title: 'Have a problem that fits none of these?',
      text: 'Every business is different. Tell us about yours.',
    },
  },

  insights: {
    meta: {
      title: 'Insights — Valorem Systems',
      description:
        'Articles on business analysis, digital transformation, custom software, business intelligence, artificial intelligence and automation.',
    },
    title: 'Insights',
    intro: 'Perspectives on how organizations can make better decisions about technology.',
    topicsLabel: 'Topics',
    categories: {
      'business-analysis': 'Business analysis',
      'digital-transformation': 'Digital transformation',
      'custom-software': 'Custom software',
      'business-intelligence': 'Business intelligence',
      'artificial-intelligence': 'Artificial intelligence',
      automation: 'Automation',
    },
    allInsights: 'All insights',
    articleCta: {
      title: 'Want to discuss this for your business?',
      text: 'Tell us about your context. We start every engagement by understanding the problem.',
      button: 'Start a Conversation',
    },
  },

  contact: {
    meta: {
      title: 'Contact — Valorem Systems',
      description:
        'Tell us about your business and your project. Every engagement starts by understanding the problem.',
    },
    title: 'Contact',
    heading: 'Tell us about your business.',
    intro:
      'Describe the challenge in your own words. At this stage, business context is more useful to us than technical detail.',
    form: {
      title: 'Project inquiry',
      fullName: 'Full name',
      company: 'Company',
      email: 'Business email',
      phone: 'Phone',
      country: 'Country',
      service: 'Service of interest',
      description: 'Project description',
      optional: 'optional',
      selectService: 'Select a service',
      otherService: 'Other or not sure yet',
      descriptionHint:
        'What is the business problem, who is affected and what would a good outcome look like? At least {min} characters.',
      consentBefore: 'I have read the ',
      consentLink: 'Privacy Policy',
      consentAfter: ' and understand that my information will be used to respond to this request.',
      submit: 'Send message',
      sending: 'Sending…',
      honeypot: 'Leave this field empty',
      characterCount: '{count} of {max} characters',
      errors: {
        summary: 'Please correct the highlighted fields.',
        required: 'This field is required.',
        email: 'Enter an email address in the format name@company.com.',
        tooShort: 'Enter at least {min} characters.',
        tooLong: 'Use at most {max} characters.',
        select: 'Select a service of interest.',
        consent: 'Confirm that you have read the Privacy Policy.',
        network:
          'Your message could not be sent. Check your connection and try again; your text is still in the form.',
      },
    },
    next: {
      title: 'What happens next',
      steps: [
        'We read your message and reply to the business email you provided.',
        'If there is a fit, we schedule a conversation to understand your context.',
        'We propose the smallest next step that can bring clarity, often a short discovery stage.',
      ],
    },
    privacyNote:
      'The information you send is used only to respond to your request, as described in the Privacy Policy.',
  },

  thankYou: {
    meta: {
      title: 'Message sent — Valorem Systems',
      description: 'Thank you for contacting Valorem Systems.',
    },
    title: 'Message sent.',
    text: 'Thank you. We have received your message and will reply to the business email you provided.',
    home: 'Back to home',
    insights: 'Read our insights',
  },

  notFound: {
    meta: {
      title: 'Page not found — Valorem Systems',
      description: 'The page you requested does not exist.',
    },
    title: 'This page does not exist.',
    text: 'The address may be mistyped, or the page may have moved. These pages can help you continue:',
  },

  legal: {
    draftNotice:
      'Draft pending legal review. This text is a preliminary template and must be reviewed by qualified legal counsel before it is relied upon.',
    lastUpdated: 'Last updated',
    privacy: {
      meta: {
        title: 'Privacy Policy — Valorem Systems',
        description:
          'How Valorem Systems handles personal information collected through this website.',
      },
      title: 'Privacy Policy',
      sections: [
        {
          title: 'Scope',
          paragraphs: [
            'This policy explains how Valorem Systems handles personal information collected through this website.',
          ],
        },
        {
          title: 'Information we collect',
          paragraphs: [
            'When you submit the contact form, we collect the information you provide: full name, company, business email, the service of interest and the description of your project, and, if you choose to provide them, your phone number and country.',
            'This website does not use analytics, advertising or social media trackers.',
          ],
        },
        {
          title: 'How we use it',
          paragraphs: [
            'We use this information only to respond to your request and, if you wish, to continue the conversation about a potential engagement. We do not sell your information or use it for unrelated marketing.',
          ],
        },
        {
          title: 'Service providers',
          paragraphs: [
            'This website is hosted by Netlify, Inc., which also receives and stores contact-form submissions on our behalf. Your information may therefore be processed in countries other than your own.',
          ],
        },
        {
          title: 'Storage on your device',
          paragraphs: [
            "This website does not set tracking cookies. It stores your color-theme preference (light or dark) in your browser's local storage; this preference is not sent to us.",
          ],
        },
        {
          title: 'Retention',
          paragraphs: [
            'We keep contact requests only for as long as necessary to respond and to manage any resulting relationship, unless a legal obligation requires longer retention.',
          ],
        },
        {
          title: 'Your rights',
          paragraphs: [
            'Depending on the laws that apply to you, you may have the right to access, correct, delete or obtain a copy of your personal information, and to object to or restrict its processing. To exercise these rights, contact us through the contact form.',
          ],
        },
        {
          title: 'Security',
          paragraphs: [
            'Information is transmitted over encrypted connections (HTTPS), and access to submissions is restricted to authorized people.',
          ],
        },
        {
          title: 'Changes to this policy',
          paragraphs: [
            'We may update this policy. The date of the latest revision is shown at the top of this page.',
          ],
        },
        {
          title: 'Contact',
          paragraphs: [
            'For questions about this policy, please use the contact form on this website.',
          ],
        },
      ],
    },
    terms: {
      meta: {
        title: 'Terms of Use — Valorem Systems',
        description: 'Terms that govern the use of the Valorem Systems website.',
      },
      title: 'Terms of Use',
      sections: [
        {
          title: 'Acceptance',
          paragraphs: [
            'By using this website you agree to these terms. If you do not agree, please do not use the website.',
          ],
        },
        {
          title: 'Purpose of the website',
          paragraphs: [
            'This website provides general information about Valorem Systems and its services. Its content is informational and does not constitute a commercial proposal or professional advice for any specific situation.',
          ],
        },
        {
          title: 'Conceptual examples',
          paragraphs: [
            'Solutions, interfaces and scenarios presented as conceptual examples are illustrations. They do not describe client projects or results achieved.',
          ],
        },
        {
          title: 'Intellectual property',
          paragraphs: [
            'The texts, graphics, the Valorem Systems name and visual identity, and the code of this website may not be reproduced for commercial purposes without prior written permission.',
          ],
        },
        {
          title: 'Acceptable use',
          paragraphs: [
            'You agree not to use the website in a way that could damage it, interfere with its operation or attempt to gain unauthorized access to it, and not to submit unlawful or misleading content through its forms.',
          ],
        },
        {
          title: 'External links',
          paragraphs: [
            'Links to third-party websites are provided for convenience. We are not responsible for their content or practices.',
          ],
        },
        {
          title: 'Limitation of liability',
          paragraphs: [
            'We take care to keep the information accurate, but the website is provided "as is", without guarantee that it is complete, current or free of errors.',
          ],
        },
        {
          title: 'Changes to these terms',
          paragraphs: [
            'We may revise these terms. The date of the latest revision is shown at the top of this page.',
          ],
        },
        {
          title: 'Contact',
          paragraphs: ['Questions about these terms can be sent through the contact form.'],
        },
      ],
    },
  },
};

export type Dictionary = typeof en;
export default en;
