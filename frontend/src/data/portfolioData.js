export const sharedConfig = {
  githubUsername: "jhonnyyunda86",
  logoUrl: "/images/logo-jy.jpg",
  photoUrl: "/images/foto-jhonny.png",
  workspacePhotoUrl: "/images/foto-workspace-wide.jpg",
  contactPhotoUrl: "/images/foto-contacto.jpg",
  cvUrl: "/cv-jhonny-yunda.pdf",
  email: "jhonnyyunda86@gmail.com",
  web3formsAccessKey: "06455512-ebb9-405b-b5cf-70f5a5c68458",
  phone: "+57 322 453 2789",
  whatsappNumber: "573224532789",
  whatsappUrl: "https://wa.me/573224532789",
  githubUrl: "https://github.com/jhonnyyunda86",
  linkedinUrl: "",
};

export const portfolioData = {
  es: {
    nav: [
      { id: "inicio", label: "Inicio" },
      { id: "sobre-mi", label: "Sobre mí" },
      { id: "proyectos", label: "Proyectos" },
      { id: "github", label: "GitHub" },
      { id: "habilidades", label: "Habilidades" },
      { id: "experiencia", label: "Experiencia" },
      { id: "contacto", label: "Contacto" },
    ],
    ui: {
      ctaTalk: "Hablemos",
      viewProjects: "Ver proyectos",
      contactMe: "Contactar",
      downloadCv: "Descargar CV",
      previewCv: "Ver Hoja de Vida",
      openNewTab: "Abrir en pestaña nueva",
      quickSearch: "Buscar o ejecutar...",
      quickCommandsHint: "Comandos rápidos",
      noResults: "Sin resultados para esa búsqueda.",
      sharePortfolio: "Compartir / QR",
      shareTitle: "Compartir portafolio",
      shareSubtitle: "Copia el enlace, compártelo en redes o escanea el código QR.",
      copyLink: "Copiar enlace",
      linkCopied: "¡Enlace copiado!",
      downloadQr: "Descargar QR",
      viewCredential: "Ver credencial",
      featured: "Destacado",
      viewDetails: "Ver detalles",
      viewDemo: "Ver demo",
      viewCode: "Código",
      allCategories: "Todos",
      close: "Cerrar",
      keyFeatures: "Características clave",
      architectureLabel: "Arquitectura y enfoque",
      techUsed: "Tecnologías utilizadas",
      copyEmail: "Copiar correo",
      copied: "¡Copiado!",
      sendEmail: "Enviar al correo",
      sending: "Enviando...",
      sendWhatsapp: "Enviar por WhatsApp",
      backToTop: "Volver arriba ↑",
      rightsReserved: "Todos los derechos reservados.",
      photoPlaceholderHint: "Foto profesional próximamente",
      toggleThemeDark: "Cambiar a modo oscuro",
      toggleThemeLight: "Cambiar a modo claro",
    },
    personalInfo: {
      name: "Jhonny Yunda",
      shortName: "Jhonny",
      greeting: "Hola, soy",
      role: "Desarrollador Full Stack · Tecnólogo en Análisis y Desarrollo de Software",
      tagline:
        "Con 2 años de experiencia construyendo aplicaciones web completas, funcionales y orientadas a resolver necesidades reales de negocio, desde la base de datos hasta la interfaz de usuario.",
      typewriterRoles: [
        "Desarrollador Full Stack",
        "Backend en Python & PHP (MVC)",
        "Bases de Datos SQL & NoSQL",
        "Interfaces Modernas con React",
      ],
      location: "Neiva, Huila — Colombia",
      availability: "Disponible para proyectos y oportunidades laborales",
      aboutTitle: "01. Sobre mí",
      aboutHeading: "Quién soy y cómo trabajo",
      about: [
        "Soy Jhonny Yunda, Tecnólogo en Análisis y Desarrollo de Software y Desarrollador Full Stack con 2 años de experiencia creando sistemas web en producción desde Neiva, Huila (Colombia).",
        "Trabajo con tecnologías como Python, PHP, bases de datos SQL y NoSQL, además de interfaces modernas en React y Tailwind CSS. Mi enfoque está en escribir código mantenible, estructurar bien los datos y entregar soluciones listas para usar mientras continúo mi camino hacia la Ingeniería.",
      ],
      profileCodeFocus: [
        "Código limpio y mantenible",
        "Arquitectura MVC y APIs",
        "Bases de datos SQL y NoSQL",
      ],
      stats: [
        { label: "Años de experiencia", value: "2+" },
        { label: "Proyectos en producción", value: "2+" },
        { label: "Enfoque de desarrollo", value: "Full Stack" },
      ],
    },
    projectsSection: {
      eyebrow: "02. Proyectos",
      heading: "Proyectos destacados",
      subtitle:
        "Sistemas web reales desplegados en producción. Haz clic en cualquier proyecto para explorar sus detalles.",
    },
    projects: [
      {
        id: 1,
        title: "Sistema La Tribu",
        category: "Full Stack",
        shortTag: "Restaurantes · MVC",
        domain: "la-tribu.wasmer.app",
        gradient: "from-cyan-500/20 via-slate-900 to-emerald-500/20",
        image: "/images/proyecto-la-tribu.jpg",
        description:
          "Sistema web integral de gestión para restaurantes desarrollado bajo arquitectura MVC en PHP con control de acceso por roles.",
        architecture:
          "Arquitectura MVC limpia en PHP nativo, autenticación segura con hashing de contraseñas, sesiones protegidas por rol y despliegue serverless en Wasmer.",
        highlights: [
          "Panel de Administrador para usuarios, inventario, menú, mesas, reservaciones, pedidos y reportes.",
          "Vista de Mesero enfocada en control de mesas, reservaciones, pedidos activos y disponibilidad.",
          "Portal de Cliente con perfil, gestión de reservas e historial de pedidos.",
        ],
        tech: ["PHP", "MVC", "SQL", "HTML5 & CSS3", "Wasmer"],
        repoUrl: "https://github.com/jhonnyyunda86",
        demoUrl: "https://la-tribu.wasmer.app/",
        featured: true,
      },
      {
        id: 2,
        title: "SIGMAP-AQUA",
        category: "Full Stack",
        shortTag: "Acuicultura · IoT & IA",
        domain: "sigmap-aqua.wasmer.app",
        gradient: "from-sky-500/20 via-slate-900 to-cyan-500/20",
        image: "/images/proyecto-sigmap-aqua.jpg",
        description:
          "Plataforma inteligente para el monitoreo en tiempo real de la calidad del agua y el estado de las piscinas piscícolas, integrando IoT e inteligencia artificial.",
        architecture:
          "Sistema Full Stack con panel de telemetría en vivo, alertas automáticas de parámetros críticos (temperatura, pH y turbidez), base de datos estructurada y despliegue en Wasmer.",
        highlights: [
          "Monitoreo en tiempo real de Temperatura (°C), pH y Turbidez (NTU) con indicadores de estado Óptimo / Riesgo.",
          "Dashboard interactivo para gestión y control inteligente de piscinas piscícolas.",
          "Integración de enfoque IoT e inteligencia artificial desplegada en producción sobre Wasmer.",
        ],
        tech: ["PHP", "Python", "SQL", "IoT & IA", "JavaScript", "Wasmer"],
        repoUrl: "https://github.com/jhonnyyunda86",
        demoUrl: "https://sigmap-aqua.wasmer.app/",
        featured: true,
      },
    ],
    githubSection: {
      eyebrow: "03. Código abierto",
      heading: "Actividad en GitHub",
      subtitle:
        "Repositorios públicos cargados automáticamente desde mi cuenta de GitHub.",
      viewProfile: "Ver perfil completo en GitHub ↗",
      loading: "Cargando repositorios desde GitHub...",
      empty: "No se encontraron repositorios públicos disponibles en este momento.",
      error:
        "No se pudo consultar la API de GitHub en este momento. Puedes visitar mi perfil directamente.",
      noDescription: "Proyecto de desarrollo de software disponible en GitHub.",
      updatedLabel: "Actualizado",
    },
    skillsSection: {
      eyebrow: "04. Habilidades",
      heading: "Stack técnico y herramientas",
    },
    servicesSection: {
      eyebrow: "Servicios",
      heading: "¿Qué puedo construir por ti?",
      subtitle:
        "Soluciones a medida para negocios, emprendimientos y equipos técnicos que buscan resultados rápidos y código mantenible.",
      items: [
        {
          id: "fullstack",
          icon: "code",
          title: "Aplicaciones Web Full Stack",
          description:
            "Sistemas completos desde cero (paneles administrativos, reservas, gestión de inventarios y portales de clientes) listos para producción.",
          tags: ["PHP MVC", "Python", "React", "Tailwind"],
        },
        {
          id: "databases",
          icon: "database",
          title: "APIs & Bases de Datos SQL / NoSQL",
          description:
            "Modelado relacional y no relacional, optimización de consultas, autenticación segura por roles e integración con servicios externos.",
          tags: ["MySQL", "PostgreSQL", "MongoDB", "REST APIs"],
        },
        {
          id: "deploy",
          icon: "cloud",
          title: "Despliegue y Modernización",
          description:
            "Publicación en la nube (Wasmer, VPS o hosting), mejoras de rendimiento, diseño responsivo y mantenimiento evolutivo.",
          tags: ["Wasmer", "Git & GitHub", "SEO", "Responsive"],
        },
      ],
    },
    terminalSection: {
      eyebrow: "Modo Desarrollador",
      heading: "Terminal interactiva",
      subtitle:
        "Explora mi perfil como un desarrollador: escribe un comando o haz clic en los atajos rápidos.",
      welcome: "Bienvenido a jhonny-os v2.0 — escribe 'help' para ver los comandos disponibles.",
      placeholder: "Escribe un comando (ej: help, stack, proyectos, cv)...",
      quickCommands: ["help", "sobre-mi", "stack", "proyectos", "contacto", "cv", "clear"],
    },
    processSection: {
      eyebrow: "Metodología",
      heading: "Cómo trabajo",
      subtitle:
        "Un proceso claro en 4 etapas para pasar de tu idea a un sistema real funcionando en producción.",
      steps: [
        {
          number: "01",
          title: "Análisis y Requerimientos",
          description:
            "Entiendo el problema de negocio, los roles de usuario y los objetivos clave antes de escribir la primera línea de código.",
        },
        {
          number: "02",
          title: "Arquitectura y Base de Datos",
          description:
            "Diseño el modelo de datos (SQL o NoSQL), la estructura MVC/API y los flujos de pantalla para que el sistema sea escalable.",
        },
        {
          number: "03",
          title: "Desarrollo Full Stack",
          description:
            "Construyo backend y frontend con código limpio, autenticación segura, validaciones y diseño adaptable a celular y escritorio.",
        },
        {
          number: "04",
          title: "Pruebas y Despliegue",
          description:
            "Verifico cada módulo, publico el proyecto en la nube y dejo documentación lista para mantenimiento y futuras mejoras.",
        },
      ],
    },
    certificationsSection: {
      eyebrow: "Reconocimientos",
      heading: "Certificaciones y logros",
      subtitle:
        "Formación acreditada y hitos técnicos que respaldan mi trabajo como desarrollador.",
      items: [
        {
          id: "sena-adso",
          badge: "SENA",
          title: "Tecnólogo en Análisis y Desarrollo de Software",
          issuer: "Servicio Nacional de Aprendizaje (SENA) — Colombia",
          status: "Acreditado",
          description:
            "Formación integral en ingeniería de requerimientos, desarrollo Full Stack, bases de datos relacionales/NoSQL y despliegue.",
          url: "",
        },
        {
          id: "tecnico-dev",
          badge: "Técnico",
          title: "Formación Técnica en Desarrollo de Software",
          issuer: "Formación Técnica Especializada",
          status: "Acreditado",
          description:
            "Bases sólidas en algoritmos, lógica de programación, desarrollo web y administración de bases de datos.",
          url: "",
        },
        {
          id: "prod-systems",
          badge: "Producción",
          title: "Despliegue de Sistemas Web en Wasmer Edge",
          issuer: "Sistema La Tribu & SIGMAP Aqua",
          status: "En vivo",
          description:
            "Dos sistemas Full Stack completos diseñados, desarrollados y puestos en producción con acceso público real.",
          url: "https://la-tribu.wasmer.app/",
        },
      ],
    },
    faqSection: {
      eyebrow: "Preguntas Frecuentes",
      heading: "Resuelve tus dudas",
      subtitle:
        "Respuestas rápidas sobre mi disponibilidad, modalidad de trabajo y cómo podemos colaborar.",
      items: [
        {
          q: "¿Estás disponible para trabajo remoto, presencial o freelance?",
          a: "Sí. Estoy ubicado en Neiva, Huila (Colombia) y cuento con disponibilidad tanto para oportunidades laborales tiempo completo (remoto o presencial) como para proyectos freelance a medida.",
        },
        {
          q: "¿Con qué tecnologías desarrollas principalmente?",
          a: "Trabajo Full Stack con Python, PHP (arquitectura MVC), bases de datos SQL (MySQL/PostgreSQL) y NoSQL (MongoDB), además de interfaces modernas con React, JavaScript y Tailwind CSS.",
        },
        {
          q: "¿Puedes desarrollar un sistema completo desde cero y dejarlo publicado?",
          a: "Sí. Me encargo de todo el ciclo: análisis de requerimientos, base de datos, backend, interfaz web responsiva y despliegue en la nube (Wasmer, Vercel, VPS o hosting).",
        },
        {
          q: "¿Ofreces mantenimiento o mejoras sobre proyectos ya existentes?",
          a: "Claro. Puedo auditar código existente, corregir errores, optimizar consultas SQL, agregar nuevos módulos o modernizar interfaces web.",
        },
        {
          q: "¿Cuál es la forma más rápida de contactarte?",
          a: "Puedes escribirme directo por WhatsApp (+57 322 453 2789) o enviarme un mensaje desde el formulario de Contacto al final de esta página; llega directo a mi correo jhonnyyunda86@gmail.com.",
        },
      ],
    },
    skillGroups: [
      {
        title: "Backend & Lenguajes",
        items: [
          { name: "Python", level: "Avanzado" },
          { name: "PHP", level: "Avanzado" },
          { name: "Arquitectura MVC", level: "Avanzado" },
          { name: "APIs REST", level: "Intermedio" },
        ],
      },
      {
        title: "Bases de Datos",
        items: [
          { name: "SQL (MySQL / PostgreSQL)", level: "Avanzado" },
          { name: "NoSQL (MongoDB)", level: "Intermedio" },
          { name: "Modelado relacional", level: "Avanzado" },
          { name: "Consultas y optimización", level: "Intermedio" },
        ],
      },
      {
        title: "Frontend & Herramientas",
        items: [
          { name: "React & Tailwind CSS", level: "Intermedio" },
          { name: "JavaScript, HTML5 & CSS3", level: "Avanzado" },
          { name: "Git & GitHub", level: "Avanzado" },
          { name: "Despliegue en Wasmer", level: "Intermedio" },
        ],
      },
    ],
    experienceSection: {
      eyebrow: "05. Trayectoria",
      heading: "Experiencia y formación",
      workTitle: "Experiencia en proyectos",
      eduTitle: "Educación y proyección",
    },
    experience: [
      {
        id: 1,
        role: "Desarrollador Full Stack — Sistema La Tribu",
        company: "Proyecto en producción · la-tribu.wasmer.app",
        period: "Experiencia en desarrollo",
        description:
          "Análisis, diseño e implementación completa de un sistema de gestión para restaurantes en PHP (MVC) con base de datos SQL, módulos diferenciados por rol (Administrador, Mesero y Cliente), control de mesas, pedidos, reservas, inventario y despliegue en Wasmer.",
        tags: ["PHP", "MVC", "SQL", "Autenticación", "Wasmer"],
      },
      {
        id: 2,
        role: "Desarrollador Full Stack — SIGMAP-AQUA",
        company: "Proyecto en producción · sigmap-aqua.wasmer.app",
        period: "Experiencia en desarrollo",
        description:
          "Desarrollo de plataforma inteligente de monitoreo para acuicultura con seguimiento en tiempo real de temperatura, pH y turbidez en piscinas piscícolas, alertas de riesgo, base de datos SQL y despliegue en Wasmer.",
        tags: ["Full Stack", "IoT & IA", "SQL", "Dashboard", "Wasmer"],
      },
    ],
    education: [
      {
        id: 1,
        degree: "Ingeniería de Sistemas / Software",
        institution: "Próxima etapa académica (En proyección)",
        period: "Futura Ingeniería",
        description:
          "Continuación de formación profesional para profundizar en arquitectura de software, sistemas distribuidos e ingeniería de soluciones escalables.",
      },
      {
        id: 2,
        degree: "Tecnólogo en Análisis y Desarrollo de Software",
        institution: "Formación Tecnológica",
        period: "Completado",
        description:
          "Análisis de requerimientos, diseño de arquitectura, desarrollo Full Stack con Python, PHP, bases de datos SQL y NoSQL, pruebas y despliegue.",
      },
      {
        id: 3,
        degree: "Formación Técnica en Desarrollo de Software",
        institution: "Formación Técnica",
        period: "Completado",
        description:
          "Fundamentos de programación, lógica computacional, desarrollo web y administración de bases de datos.",
      },
    ],
    contactSection: {
      eyebrow: "06. Contacto",
      heading: "¿Tienes un proyecto en mente?",
      subtitle:
        "Envíame un mensaje directo a mi correo o escríbeme por WhatsApp. Respondo rápido.",
      emailLabel: "Correo electrónico",
      phoneLabel: "Teléfono / WhatsApp",
      locationLabel: "Ubicación",
      socialLabel: "Redes",
      nameField: "Nombre",
      namePlaceholder: "Tu nombre",
      emailField: "Correo",
      emailPlaceholder: "correo@ejemplo.com",
      messageField: "Mensaje",
      messagePlaceholder: "Cuéntame sobre tu proyecto, vacante o idea...",
      successMessage:
        "¡Mensaje enviado correctamente! Revisa tu bandeja o escríbeme por WhatsApp si prefieres respuesta inmediata.",
      errorMessage:
        "No se pudo enviar automáticamente en este momento. Puedes usar el botón de WhatsApp o escribirme directo al correo.",
    },
  },

  en: {
    nav: [
      { id: "inicio", label: "Home" },
      { id: "sobre-mi", label: "About" },
      { id: "proyectos", label: "Projects" },
      { id: "github", label: "GitHub" },
      { id: "habilidades", label: "Skills" },
      { id: "experiencia", label: "Experience" },
      { id: "contacto", label: "Contact" },
    ],
    ui: {
      ctaTalk: "Let's talk",
      viewProjects: "View projects",
      contactMe: "Contact me",
      downloadCv: "Download CV",
      previewCv: "Preview Resume",
      openNewTab: "Open in new tab",
      quickSearch: "Search or run a command...",
      quickCommandsHint: "Quick commands",
      noResults: "No matching commands found.",
      sharePortfolio: "Share / QR",
      shareTitle: "Share portfolio",
      shareSubtitle: "Copy the link, share on social media, or scan the QR code.",
      copyLink: "Copy link",
      linkCopied: "Link copied!",
      downloadQr: "Download QR",
      viewCredential: "View credential",
      featured: "Featured",
      viewDetails: "View details",
      viewDemo: "Live demo",
      viewCode: "Code",
      allCategories: "All",
      close: "Close",
      keyFeatures: "Key features",
      architectureLabel: "Architecture & approach",
      techUsed: "Technologies used",
      copyEmail: "Copy email",
      copied: "Copied!",
      sendEmail: "Send to email",
      sending: "Sending...",
      sendWhatsapp: "Send via WhatsApp",
      backToTop: "Back to top ↑",
      rightsReserved: "All rights reserved.",
      photoPlaceholderHint: "Professional photo coming soon",
      toggleThemeDark: "Switch to dark mode",
      toggleThemeLight: "Switch to light mode",
    },
    personalInfo: {
      name: "Jhonny Yunda",
      shortName: "Jhonny",
      greeting: "Hi, I'm",
      role: "Full Stack Developer · Software Analysis & Development Technologist",
      tagline:
        "2 years of experience building complete, production-ready web applications that solve real business needs — from database modeling to clean user interfaces.",
      typewriterRoles: [
        "Full Stack Developer",
        "Python & PHP (MVC) Backend",
        "SQL & NoSQL Databases",
        "Modern React Interfaces",
      ],
      location: "Neiva, Huila — Colombia",
      availability: "Available for projects & job opportunities",
      aboutTitle: "01. About me",
      aboutHeading: "Who I am & how I work",
      about: [
        "I'm Jhonny Yunda, a Software Analysis & Development Technologist and Full Stack Developer with 2 years of experience shipping web systems from Neiva, Huila (Colombia).",
        "I work with Python, PHP, SQL and NoSQL databases, along with modern React and Tailwind CSS interfaces. My focus is writing maintainable code, designing solid data models, and delivering practical solutions as I advance toward my Software Engineering degree.",
      ],
      profileCodeFocus: [
        "Clean & maintainable code",
        "MVC architecture & APIs",
        "SQL & NoSQL databases",
      ],
      stats: [
        { label: "Years of experience", value: "2+" },
        { label: "Production projects", value: "2+" },
        { label: "Development focus", value: "Full Stack" },
      ],
    },
    projectsSection: {
      eyebrow: "02. Projects",
      heading: "Featured projects",
      subtitle:
        "Real web systems deployed in production. Click any project to inspect its details.",
    },
    projects: [
      {
        id: 1,
        title: "Sistema La Tribu",
        category: "Full Stack",
        shortTag: "Restaurants · MVC",
        domain: "la-tribu.wasmer.app",
        gradient: "from-cyan-500/20 via-slate-900 to-emerald-500/20",
        image: "/images/proyecto-la-tribu.jpg",
        description:
          "End-to-end restaurant management web system built with PHP MVC architecture and role-based access control.",
        architecture:
          "Clean native PHP MVC architecture, secure password hashing authentication, role-protected sessions, and serverless deployment on Wasmer.",
        highlights: [
          "Admin dashboard for users, inventory, menu catalog, tables, reservations, orders, and reports.",
          "Waiter view tailored for table tracking, reservations, active orders, and stock checks.",
          "Customer portal with profile management, reservations, and order history.",
        ],
        tech: ["PHP", "MVC", "SQL", "HTML5 & CSS3", "Wasmer"],
        repoUrl: "https://github.com/jhonnyyunda86",
        demoUrl: "https://la-tribu.wasmer.app/",
        featured: true,
      },
      {
        id: 2,
        title: "SIGMAP-AQUA",
        category: "Full Stack",
        shortTag: "Aquaculture · IoT & AI",
        domain: "sigmap-aqua.wasmer.app",
        gradient: "from-sky-500/20 via-slate-900 to-cyan-500/20",
        image: "/images/proyecto-sigmap-aqua.jpg",
        description:
          "Smart platform for real-time water quality and fish pond monitoring, combining IoT and AI for more efficient and sustainable aquaculture.",
        architecture:
          "Full Stack web platform featuring live telemetry dashboards, automated alerts for critical metrics (temperature, pH, turbidity), relational SQL storage, and Wasmer deployment.",
        highlights: [
          "Real-time monitoring of Temperature (°C), pH, and Turbidity (NTU) with Optimal / Risk status indicators.",
          "Interactive dashboard built for smart aquaculture pond management and decision-making.",
          "IoT & AI-oriented architecture deployed publicly in production on Wasmer.",
        ],
        tech: ["PHP", "Python", "SQL", "IoT & AI", "JavaScript", "Wasmer"],
        repoUrl: "https://github.com/jhonnyyunda86",
        demoUrl: "https://sigmap-aqua.wasmer.app/",
        featured: true,
      },
    ],
    githubSection: {
      eyebrow: "03. Open source",
      heading: "GitHub activity",
      subtitle:
        "Public repositories loaded automatically from my GitHub account.",
      viewProfile: "View full GitHub profile ↗",
      loading: "Loading repositories from GitHub...",
      empty: "No public repositories found right now.",
      error:
        "Could not reach the GitHub API right now. You can visit my profile directly.",
      noDescription: "Software development project available on GitHub.",
      updatedLabel: "Updated",
    },
    skillsSection: {
      eyebrow: "04. Skills",
      heading: "Tech stack & tools",
    },
    servicesSection: {
      eyebrow: "Services",
      heading: "What can I build for you?",
      subtitle:
        "Tailored solutions for businesses, startups, and engineering teams looking for reliable software and clean code.",
      items: [
        {
          id: "fullstack",
          icon: "code",
          title: "Full Stack Web Applications",
          description:
            "End-to-end systems from scratch (admin dashboards, booking systems, inventory management, and customer portals) ready for production.",
          tags: ["PHP MVC", "Python", "React", "Tailwind"],
        },
        {
          id: "databases",
          icon: "database",
          title: "APIs & SQL / NoSQL Databases",
          description:
            "Relational and NoSQL modeling, query optimization, secure role-based authentication, and third-party API integrations.",
          tags: ["MySQL", "PostgreSQL", "MongoDB", "REST APIs"],
        },
        {
          id: "deploy",
          icon: "cloud",
          title: "Cloud Deployment & Modernization",
          description:
            "Cloud deployment (Wasmer, VPS, or hosting), performance tuning, responsive UI upgrades, and ongoing maintenance.",
          tags: ["Wasmer", "Git & GitHub", "SEO", "Responsive"],
        },
      ],
    },
    terminalSection: {
      eyebrow: "Developer Mode",
      heading: "Interactive terminal",
      subtitle:
        "Explore my profile like a developer: type a command or click any quick shortcut.",
      welcome: "Welcome to jhonny-os v2.0 — type 'help' to see available commands.",
      placeholder: "Type a command (e.g. help, stack, projects, cv)...",
      quickCommands: ["help", "about", "stack", "projects", "contact", "cv", "clear"],
    },
    processSection: {
      eyebrow: "Workflow",
      heading: "How I work",
      subtitle:
        "A clear 4-step engineering process to take an idea from requirements to live production.",
      steps: [
        {
          number: "01",
          title: "Analysis & Requirements",
          description:
            "I break down business goals, user roles, and edge cases before writing the first line of code.",
        },
        {
          number: "02",
          title: "Architecture & Database",
          description:
            "I design the data model (SQL or NoSQL), MVC/API structure, and UI flows so the system scales cleanly.",
        },
        {
          number: "03",
          title: "Full Stack Development",
          description:
            "I build backend and frontend with clean code, role-based security, validation, and responsive layouts.",
        },
        {
          number: "04",
          title: "Testing & Deployment",
          description:
            "I verify every module, deploy to the cloud, and leave clear documentation ready for future growth.",
        },
      ],
    },
    certificationsSection: {
      eyebrow: "Credentials",
      heading: "Certifications & achievements",
      subtitle:
        "Accredited education and real-world engineering milestones.",
      items: [
        {
          id: "sena-adso",
          badge: "SENA",
          title: "Technologist in Software Analysis & Development",
          issuer: "National Learning Service (SENA) — Colombia",
          status: "Completed",
          description:
            "Comprehensive training in requirements engineering, Full Stack development, SQL/NoSQL databases, and deployment.",
          url: "",
        },
        {
          id: "tecnico-dev",
          badge: "Technical",
          title: "Technical Degree in Software Development",
          issuer: "Specialized Technical Program",
          status: "Completed",
          description:
            "Strong foundations in algorithms, programming logic, web development, and database administration.",
          url: "",
        },
        {
          id: "prod-systems",
          badge: "Production",
          title: "Live Web Systems on Wasmer Edge",
          issuer: "Sistema La Tribu & SIGMAP Aqua",
          status: "Live",
          description:
            "Two complete Full Stack systems designed, built, and deployed publicly in production.",
          url: "https://la-tribu.wasmer.app/",
        },
      ],
    },
    faqSection: {
      eyebrow: "FAQ",
      heading: "Frequently asked questions",
      subtitle:
        "Quick answers about availability, workflow, and how we can work together.",
      items: [
        {
          q: "Are you available for remote, on-site, or freelance work?",
          a: "Yes. I'm based in Neiva, Huila (Colombia) and available for both full-time roles (remote or on-site) and custom freelance projects.",
        },
        {
          q: "What is your main tech stack?",
          a: "I build Full Stack systems with Python, PHP (MVC), SQL (MySQL/PostgreSQL), NoSQL (MongoDB), and modern frontends using React, JavaScript, and Tailwind CSS.",
        },
        {
          q: "Can you build and deploy a complete system from scratch?",
          a: "Yes. I handle the full lifecycle: requirements analysis, database modeling, backend, responsive UI, and cloud deployment (Wasmer, Vercel, VPS, or hosting).",
        },
        {
          q: "Do you also maintain or improve existing projects?",
          a: "Absolutely. I can audit existing codebases, fix bugs, optimize SQL queries, add new modules, or modernize legacy web interfaces.",
        },
        {
          q: "What is the fastest way to reach you?",
          a: "Message me directly on WhatsApp (+57 322 453 2789) or use the Contact form below — it delivers directly to jhonnyyunda86@gmail.com.",
        },
      ],
    },
    skillGroups: [
      {
        title: "Backend & Languages",
        items: [
          { name: "Python", level: "Advanced" },
          { name: "PHP", level: "Advanced" },
          { name: "MVC Architecture", level: "Advanced" },
          { name: "REST APIs", level: "Intermediate" },
        ],
      },
      {
        title: "Databases",
        items: [
          { name: "SQL (MySQL / PostgreSQL)", level: "Advanced" },
          { name: "NoSQL (MongoDB)", level: "Intermediate" },
          { name: "Relational modeling", level: "Advanced" },
          { name: "Queries & optimization", level: "Intermediate" },
        ],
      },
      {
        title: "Frontend & Tools",
        items: [
          { name: "React & Tailwind CSS", level: "Intermediate" },
          { name: "JavaScript, HTML5 & CSS3", level: "Advanced" },
          { name: "Git & GitHub", level: "Advanced" },
          { name: "Wasmer Deployment", level: "Intermediate" },
        ],
      },
    ],
    experienceSection: {
      eyebrow: "05. Background",
      heading: "Experience & education",
      workTitle: "Project experience",
      eduTitle: "Education & goals",
    },
    experience: [
      {
        id: 1,
        role: "Full Stack Developer — Sistema La Tribu",
        company: "Production project · la-tribu.wasmer.app",
        period: "Development experience",
        description:
          "Full analysis, design, and implementation of a restaurant management platform in PHP (MVC) with SQL database, role-based modules (Admin, Waiter, Customer), tables, orders, reservations, inventory, and Wasmer deployment.",
        tags: ["PHP", "MVC", "SQL", "Auth", "Wasmer"],
      },
      {
        id: 2,
        role: "Full Stack Developer — SIGMAP-AQUA",
        company: "Production project · sigmap-aqua.wasmer.app",
        period: "Development experience",
        description:
          "Built a smart aquaculture monitoring platform tracking real-time water temperature, pH, and turbidity in fish ponds with risk alerts, SQL database, and Wasmer deployment.",
        tags: ["Full Stack", "IoT & AI", "SQL", "Dashboard", "Wasmer"],
      },
    ],
    education: [
      {
        id: 1,
        degree: "Systems / Software Engineering",
        institution: "Next academic milestone (Planned)",
        period: "Upcoming Engineering",
        description:
          "Continuing my academic journey to deepen expertise in software architecture, distributed systems, and scalable engineering.",
      },
      {
        id: 2,
        degree: "Technologist in Software Analysis & Development",
        institution: "Technological Degree",
        period: "Completed",
        description:
          "Requirements analysis, system design, Full Stack development with Python, PHP, SQL & NoSQL databases, testing, and deployment.",
      },
      {
        id: 3,
        degree: "Technical Degree in Software Development",
        institution: "Technical Degree",
        period: "Completed",
        description:
          "Programming fundamentals, computational logic, web development, and database administration.",
      },
    ],
    contactSection: {
      eyebrow: "06. Contact",
      heading: "Have a project in mind?",
      subtitle:
        "Send a message directly to my email or reach out via WhatsApp for a quick reply.",
      emailLabel: "Email",
      phoneLabel: "Phone / WhatsApp",
      locationLabel: "Location",
      socialLabel: "Social",
      nameField: "Name",
      namePlaceholder: "Your name",
      emailField: "Email",
      emailPlaceholder: "you@example.com",
      messageField: "Message",
      messagePlaceholder: "Tell me about your project, role, or idea...",
      successMessage:
        "Message sent successfully! Thank you for reaching out — I'll get back to you soon.",
      errorMessage:
        "Could not send automatically right now. Please use the WhatsApp button or email me directly.",
    },
  },
};
