export type Testimonial = {
  quote: string
  name: string
  role: string
}

// `featured` projects appear under "Recent work" on the home page; /projects
// lists all of them. `result` is the one-liner on the cards.
// TODO(hunter): the `result` lines restate each project's description. Swap in
// measured outcomes if you have real numbers.
export const translations = {
  en: {
    meta: {
      homeTitle: 'Hunter Johnstone | Web applications, internal tools, automation',
      homeDescription:
        'Senior full-stack engineer in Melbourne. Fast, resilient web applications, internal tools and automation for your business or team.',
      projectsTitle: 'Projects',
      projectsDescription:
        'Web platforms, apps and automation shipped by Hunter Johnstone.',
      shareAlt: 'Hunter Johnstone. Web applications, internal tools, automation.',
    },
    nav: {
      label: 'Main',
      work: 'Work',
      how: 'How it works',
      faq: 'FAQ',
    },
    hero: {
      title: 'Web applications,\ninternal tools,\nautomation.',
      subtitle:
        "I'm Hunter Johnstone, a senior full-stack engineer in Melbourne. I ship fast, resilient products for your business or team.",
      work: 'See my work',
    },
    proof: {
      // Not shown on the page: names the project strip for screen readers.
      label: "I've worked on",
    },
    how: {
      heading: 'How it works',
      steps: [
        "Tell me what's broken.",
        'I build it in short cycles.',
        'You own it, and I stay on for support.',
      ],
      // Drift past behind step one. Decorative.
      broken: [
        'Manual data entry',
        'Slow website',
        'Spreadsheets',
        'Double bookings',
        'Paper forms',
        'Lost emails',
        'Old software',
        'Copy and paste',
      ],
    },
    build: {
      heading: 'What I build',
      web: {
        title: 'Web applications',
        detail: 'Products your customers use, from first sketch to production.',
      },
      tools: {
        title: 'Internal tools',
        detail: 'Dashboards and admin panels that replace the spreadsheet.',
      },
      automation: {
        title: 'Automation',
        detail: 'Repetitive work, handed to software.',
      },
      support: {
        title: 'Ongoing support',
        detail: 'Fixes, updates and new features after launch.',
      },
    },
    projects: {
      heading: 'Recent work',
      pageHeading: 'All projects',
      viewAll: 'View all projects',
      visit: 'Visit site',
      newTab: 'opens in a new tab',
      items: [
        {
          name: 'WalkAware',
          shortName: 'WalkAware',
          result: 'Safer walking routes, in development for iOS and Android.',
          description:
            'Route planning built on CCTV, street lighting and incident data. I am lead developer on the iOS and Android apps, now in development.',
          type: 'Mobile app',
          sector: 'Safety',
          url: 'https://walkaware.co.uk/',
          preview: '/work/walkaware.jpg',
          featured: true,
        },
        {
          name: 'Victorian Clinical Genetics Services (VCGS)',
          shortName: 'VCGS',
          result: 'Compliant, accessible tools for genetics patients.',
          description:
            'Embedded with partner teams to ship compliant, accessible patient tools for a major Australian government body.',
          type: 'Web platform',
          sector: 'Healthcare',
          url: 'https://www.vcgs.org.au/',
          preview: '/work/vcgs.png',
          featured: true,
        },
        {
          name: 'Trenerry Property Group',
          shortName: 'Trenerry Property',
          result: "A property group's developments, easy to explore and enquire about.",
          description:
            'Website for a hospitality and residential property group, covering its developments, news and enquiries.',
          type: 'Corporate website',
          sector: 'Property',
          url: 'https://www.trenerryproperty.com.au/',
          preview: '/work/trenerry.jpg',
          featured: true,
        },
        {
          name: 'Shared Membership staff portal',
          shortName: 'Shared Membership',
          result: 'Customers and inventory, run from one staff portal.',
          description:
            'The CRM and inventory management system the team works in, behind a private staff login.',
          type: 'Internal tool',
          sector: 'Subscriptions',
          url: 'https://www.sharedmembership.com/en',
          // TODO(hunter): the portal is private, so this card shows a drawing.
          // Add a screenshot with customer data blanked out if you can share one.
          preview: null,
          featured: false,
        },
        {
          name: 'Embassy Alerts',
          shortName: 'Embassy Alerts',
          result: 'Teams hear the moment a visa appointment opens.',
          description:
            'Automation core that monitors embassy calendars and pings teams the moment new visa appointments drop.',
          type: 'Automation platform',
          sector: 'Travel',
          url: 'https://www.embassyalerts.com/',
          preview: '/work/embassy.png',
          featured: false,
        },
        {
          name: 'Karis Building Group',
          shortName: 'Karis Building Group',
          result: 'A website that puts finished homes first.',
          description:
            'Website for a Melbourne builder, covering services, recent projects, process and quote requests.',
          type: 'Website',
          sector: 'Construction',
          url: 'https://www.karisgroup.com.au/',
          preview: '/work/karis.jpg',
          featured: false,
        },
        // Touch Base is hidden for now: the work has only just started.
        // Uncomment it here and in the other language to bring it back.
        // {
        //   name: 'Touch Base',
        //   shortName: 'Touch Base',
        //   result: 'A free club app for footy clubs.',
        //   description:
        //     'Club app for senior footy clubs. I am the technical consultant.',
        //   type: 'Technical consulting',
        //   sector: 'Sport',
        //   url: 'https://touchbase.au/',
        //   preview: '/work/touchbase.jpg',
        //   featured: false,
        // },
        {
          name: 'Granite Hill Capital',
          shortName: 'Granite Hill Capital',
          result: 'A corporate site with secure resources for partners.',
          description:
            'Responsive corporate site with tailored storytelling and secure LP resources for an Australian real-estate partnership.',
          type: 'Corporate website',
          sector: 'Real estate',
          url: 'https://www.granitehillcapital.com.au/',
          preview: '/work/granite.png',
          featured: false,
        },
        {
          name: 'Mova — Made to Move',
          shortName: 'Mova',
          result: 'Workouts and subscriptions in one cross-platform app.',
          description:
            'Mobile app integrating workouts, subscriptions, and content delivery; I led the cross-platform engineering effort.',
          type: 'Mobile app',
          sector: 'Fitness',
          url: 'https://mova.madetomove.co.za/',
          preview: '/work/mova.png',
          featured: false,
        },
      ],
    },
    testimonials: {
      heading: 'What clients say',
      // TODO(hunter): add real quotes here (and in `es`). The section stays
      // hidden while this list is empty.
      items: [] as readonly Testimonial[],
    },
    faq: {
      heading: 'Questions, answered',
      items: [
        {
          question: 'What does it cost?',
          answer: 'It depends on the scope. Tell me what you need and I quote before any work starts.',
        },
        {
          question: 'How long does it take?',
          answer: 'That depends on the scope too. You see working software in short cycles along the way.',
        },
        {
          question: 'Who does the work?',
          answer: 'I do. You talk directly to the person writing your code.',
        },
        {
          question: 'What do you build with?',
          answer: 'Mostly TypeScript, React, Next.js, Node and Postgres. I can also work in the stack you already have.',
        },
        {
          question: 'Who owns the code?',
          answer: 'You do, all of it.',
        },
        {
          question: 'What happens after launch?',
          answer: 'I stay on for support: fixes, updates and new features when you need them.',
        },
      ],
    },
    contact: {
      heading: 'Got something that needs building?',
      detail: "Send a few lines on what you need and I'll reply with a quote or a question.",
      emailSubject: 'Quote request',
      form: {
        name: 'Name',
        email: 'Email',
        message: 'What do you need?',
        send: 'Send request',
        sending: 'Sending…',
        sent: "Sent. I'll reply by email.",
        // Followed by the email address.
        failed: "That didn't send. Email me instead:",
      },
    },
    ctas: {
      quote: 'Request a quote',
    },
    localeSwitch: {
      label: 'Language',
    },
    a11y: {
      skipToContent: 'Skip to main content',
      home: 'Hunter Johnstone, home',
      github: 'Hunter Johnstone on GitHub',
    },
  },
  es: {
    meta: {
      homeTitle: 'Hunter Johnstone | Aplicaciones web, herramientas internas, automatización',
      homeDescription:
        'Ingeniería full-stack sénior en Melbourne. Aplicaciones web, herramientas internas y automatización rápidas y resilientes para tu empresa o equipo.',
      projectsTitle: 'Proyectos',
      projectsDescription:
        'Plataformas web, apps y automatizaciones lanzadas por Hunter Johnstone.',
      shareAlt: 'Hunter Johnstone. Aplicaciones web, herramientas internas, automatización.',
    },
    nav: {
      label: 'Principal',
      work: 'Proyectos',
      how: 'Cómo funciona',
      faq: 'Preguntas',
    },
    hero: {
      title: 'Aplicaciones web,\nherramientas internas,\nautomatización.',
      // Worded to avoid a gendered job title ("ingeniero/ingeniera").
      subtitle:
        'Soy Hunter Johnstone y hago ingeniería full-stack sénior en Melbourne. Creo productos rápidos y resilientes para tu empresa o equipo.',
      work: 'Ver proyectos',
    },
    proof: {
      // Not shown on the page: names the project strip for screen readers.
      label: 'He trabajado en',
    },
    how: {
      heading: 'Cómo funciona',
      steps: [
        'Cuéntame qué no funciona.',
        'Lo construyo en ciclos cortos.',
        'Es tuyo, y sigo contigo para darte soporte.',
      ],
      broken: [
        'Datos a mano',
        'Web lenta',
        'Hojas de cálculo',
        'Reservas duplicadas',
        'Formularios en papel',
        'Correos perdidos',
        'Software viejo',
        'Copiar y pegar',
      ],
    },
    build: {
      heading: 'Qué construyo',
      web: {
        title: 'Aplicaciones web',
        detail: 'Productos para tus clientes, del primer boceto a producción.',
      },
      tools: {
        title: 'Herramientas internas',
        detail: 'Paneles de gestión que reemplazan la hoja de cálculo.',
      },
      automation: {
        title: 'Automatización',
        detail: 'El trabajo repetitivo, en manos del software.',
      },
      support: {
        title: 'Soporte continuo',
        detail: 'Arreglos, mejoras y funciones nuevas tras el lanzamiento.',
      },
    },
    projects: {
      heading: 'Proyectos recientes',
      pageHeading: 'Todos los proyectos',
      viewAll: 'Ver todos los proyectos',
      visit: 'Visitar sitio',
      newTab: 'se abre en una pestaña nueva',
      items: [
        {
          name: 'WalkAware',
          shortName: 'WalkAware',
          result: 'Rutas a pie más seguras, en desarrollo para iOS y Android.',
          description:
            'Planificación de rutas con datos de cámaras, alumbrado e incidentes. Lidero el desarrollo de las apps de iOS y Android, hoy en curso.',
          type: 'Aplicación móvil',
          sector: 'Seguridad',
          url: 'https://walkaware.co.uk/',
          preview: '/work/walkaware.jpg',
          featured: true,
        },
        {
          name: 'Victorian Clinical Genetics Services (VCGS)',
          shortName: 'VCGS',
          result: 'Herramientas accesibles y seguras para pacientes de genética.',
          description:
            'Trabajé con equipos asociados para lanzar herramientas accesibles y seguras para pacientes del gobierno australiano.',
          type: 'Plataforma web',
          sector: 'Salud',
          url: 'https://www.vcgs.org.au/',
          preview: '/work/vcgs.png',
          featured: true,
        },
        {
          name: 'Trenerry Property Group',
          shortName: 'Trenerry Property',
          result: 'Los proyectos de un grupo inmobiliario, fáciles de explorar y consultar.',
          description:
            'Sitio web para un grupo inmobiliario de hostelería y vivienda, con sus proyectos, noticias y consultas.',
          type: 'Sitio corporativo',
          sector: 'Inmobiliaria',
          url: 'https://www.trenerryproperty.com.au/',
          preview: '/work/trenerry.jpg',
          featured: true,
        },
        {
          name: 'Portal interno de Shared Membership',
          shortName: 'Shared Membership',
          result: 'Clientes e inventario, desde un solo portal interno.',
          description:
            'El CRM y el sistema de inventario con los que trabaja el equipo, tras un acceso privado.',
          type: 'Herramienta interna',
          sector: 'Suscripciones',
          url: 'https://www.sharedmembership.com/en',
          preview: null,
          featured: false,
        },
        {
          name: 'Embassy Alerts',
          shortName: 'Embassy Alerts',
          result: 'El equipo se entera apenas se abre una cita de visa.',
          description:
            'Núcleo de automatización que vigila calendarios de embajadas y avisa al equipo apenas aparecen nuevas citas.',
          type: 'Plataforma de automatización',
          sector: 'Viajes',
          url: 'https://www.embassyalerts.com/',
          preview: '/work/embassy.png',
          featured: false,
        },
        {
          name: 'Karis Building Group',
          shortName: 'Karis Building Group',
          result: 'Un sitio web que pone las obras terminadas en primer plano.',
          description:
            'Sitio web para una constructora de Melbourne, con servicios, proyectos recientes, proceso y solicitud de presupuesto.',
          type: 'Sitio web',
          sector: 'Construcción',
          url: 'https://www.karisgroup.com.au/',
          preview: '/work/karis.jpg',
          featured: false,
        },
        // Touch Base is hidden for now: the work has only just started.
        // Uncomment it here and in the other language to bring it back.
        // {
        //   name: 'Touch Base',
        //   shortName: 'Touch Base',
        //   result: 'Una app gratuita para clubes de fútbol australiano.',
        //   description:
        //     'App para clubes sénior de fútbol australiano. Me encargo de la consultoría técnica.',
        //   type: 'Consultoría técnica',
        //   sector: 'Deporte',
        //   url: 'https://touchbase.au/',
        //   preview: '/work/touchbase.jpg',
        //   featured: false,
        // },
        {
          name: 'Granite Hill Capital',
          shortName: 'Granite Hill Capital',
          result: 'Un sitio corporativo con recursos seguros para socios.',
          description:
            'Sitio corporativo responsivo con narrativa a medida y recursos seguros para socios inmobiliarios en Australia.',
          type: 'Sitio corporativo',
          sector: 'Inmobiliaria',
          url: 'https://www.granitehillcapital.com.au/',
          preview: '/work/granite.png',
          featured: false,
        },
        {
          name: 'Mova — Made to Move',
          shortName: 'Mova',
          result: 'Entrenamientos y suscripciones en una app multiplataforma.',
          description:
            'App móvil con entrenamientos, suscripciones y contenido; lideré la ingeniería multiplataforma.',
          type: 'Aplicación móvil',
          sector: 'Fitness',
          url: 'https://mova.madetomove.co.za/',
          preview: '/work/mova.png',
          featured: false,
        },
      ],
    },
    testimonials: {
      heading: 'Lo que dicen mis clientes',
      // TODO(hunter): add the Spanish versions of your real quotes here.
      items: [] as readonly Testimonial[],
    },
    faq: {
      heading: 'Preguntas y respuestas',
      items: [
        {
          question: '¿Cuánto cuesta?',
          answer: 'Depende del alcance. Cuéntame qué necesitas y te doy un presupuesto antes de empezar.',
        },
        {
          question: '¿Cuánto tarda?',
          answer: 'También depende del alcance. Ves software funcionando en ciclos cortos durante todo el proceso.',
        },
        {
          question: '¿Quién hace el trabajo?',
          answer: 'Yo. Hablas directamente con quien escribe tu código.',
        },
        {
          question: '¿Con qué tecnologías trabajas?',
          answer: 'Sobre todo TypeScript, React, Next.js, Node y Postgres. También puedo trabajar con las que ya usas.',
        },
        {
          question: '¿De quién es el código?',
          answer: 'Tuyo, todo.',
        },
        {
          question: '¿Qué pasa tras el lanzamiento?',
          answer: 'Sigo contigo para darte soporte: arreglos, mejoras y funciones nuevas cuando las necesites.',
        },
      ],
    },
    contact: {
      heading: '¿Tienes algo que construir?',
      detail: 'Escríbeme unas líneas sobre lo que necesitas y te respondo con un presupuesto o una pregunta.',
      emailSubject: 'Solicitud de presupuesto',
      form: {
        name: 'Nombre',
        email: 'Correo electrónico',
        message: '¿Qué necesitas?',
        send: 'Enviar solicitud',
        sending: 'Enviando…',
        sent: 'Enviado. Te respondo por correo.',
        failed: 'No se pudo enviar. Mejor escríbeme a:',
      },
    },
    ctas: {
      quote: 'Pedir presupuesto',
    },
    localeSwitch: {
      label: 'Idioma',
    },
    a11y: {
      skipToContent: 'Ir al contenido principal',
      home: 'Hunter Johnstone, inicio',
      github: 'Hunter Johnstone en GitHub',
    },
  },
} as const

export type Locale = keyof typeof translations
export type Translation = (typeof translations)[Locale]
export type Project = Translation['projects']['items'][number]

/**
 * The address of a page in one language: English at the path itself, Spanish
 * under /es. Keeps the visitor's language when linking between pages and
 * sections.
 */
export function localeHref(path: '/' | '/projects', locale: Locale, hash = '') {
  const localized = locale === 'en' ? path : path === '/' ? '/es' : `/es${path}`
  return `${localized}${hash}`
}
