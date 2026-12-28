export const portfolioData = {
    personalInfo: {
        name: import.meta.env.VITE_USER_NAME || "Angel Torija",
        role: import.meta.env.VITE_USER_ROLE || "Desarrollador de software · C#/.NET y Angular",
        location: {
            label: import.meta.env.VITE_LOCATION_LABEL || "Getafe, Madrid (España)",
            lat: parseFloat(import.meta.env.VITE_LOCATION_LAT) || 40.4168,
            lon: parseFloat(import.meta.env.VITE_LOCATION_LON) || -3.7038
        },
        aboutShort: import.meta.env.VITE_BIO_SHORT || "> Desarrollador de software en TXT (Getafe). Construyo productos completos con C#/.NET y Angular, apoyado en agentes de código. Ahora mismo estoy construyendo Poor Collector, Wau y Trnsprtr.",
        cvLink: "#",
        skills: ["C#", ".NET", "Angular", "TypeScript", "PostgreSQL", "SQL Server", "Web API", "Docker", "React", "Python", "Git", "Azure DevOps", "Agentes IA", "Clean Architecture", "CQRS", "SOLID", "Clean Code", "Agile", "Java", "Spring Boot", "Microservices", "TFS"],
        softSkills: ["Liderazgo Técnico", "Resolución de Problemas Críticos", "Visión de Negocio y Producto", "Metodologías Ágiles (Scrum/Kanban)", "Pensamiento Analítico", "Comunicación en Entornos Enterprise", "Optimización de Procesos", "Adaptabilidad Tecnológica"],
    },

    stats: [
        { label: "Proyectos en marcha", value: "3" },
        { label: "Proyectos destacados", value: "4" },
        { label: "Stack principal", value: ".NET·Angular" },
        { label: "Base", value: "Getafe" }
    ],

    education: [
        {
            degree: "Desarrollo de aplicaciones multiplataforma",
            institution: "I.E.S. Federica Montseny",
            period: "2021 - 2023",
            details: "Especialización en desarrollo de aplicaciones."
        }
    ],

    languages: [
        { name: "Español", level: "Nativo" },
        { name: "Inglés", level: "B1 - Intermedio, Profesional" }
    ],

    certifications: [],
    /* 
    certifications_data: [
        { name: "Azure Fundamentals (AZ-900)", issuer: "Microsoft", year: "2023" },
        { name: "Cisco CCNA", issuer: "Cisco", year: "2022" }
    ],
    */

    experience: [
        {
            company: "OriginPath Group",
            role: "Full Stack Developer",
            period: "Sep 2023 - Jun 2024",
            location: {
                label: "Leganés, Madrid (España)",
                lat: 40.3281,
                lon: -3.7636
            },
            description: "Liderazgo técnico en la arquitectura y desarrollo de soluciones Enterprise a medida. Implementación de microservicios robustos y sistemas altamente escalables bajo estándares de Arquitectura Limpia, optimizando flujos de trabajo en entornos distribuidos.",
            secrets: ["Java", "Spring Boot", ".NET", "C#", "Angular", "SQL Server", "PostgreSQL", "TFS", "Azure DevOps", "Microservicios", "Arquitectura Limpia"]
        },
        {
            company: "Malthus Darwin",
            role: "Full Stack Developer",
            period: "Sep 2024 - Dic 2025",
            location: {
                label: "Getafe, Madrid (España)",
                lat: 40.3167,
                lon: -3.7333
            },
            description: "Ingeniería de software de alta precisión para gigantes del sector aeroespacial (T-SYSTEMS y AIRBUS). Liderazgo en la migración crítica de sistemas legacy hacia arquitecturas modernas y despliegue de protocolos de seguridad avanzados en entornos cloud-ready.",
            secrets: ["C#", ".NET", "Angular", "SQL Server", "PostgreSQL", "TFS", "Azure DevOps", "Clean Code", "Arquitectura Limpia"]
        },
        {
            company: "Sotec Consulting",
            role: "Full Stack Developer",
            period: "Dic 2025 - Mar 2026",
            location: {
                label: "Arguelles, Madrid (España)",
                lat: 40.4236,
                lon: -3.7157
            },
            description: "Desarrollo y optimización de plataforma crítica de matriculación para la UNIVERSIDAD PONTIFICIA DE COMILLAS. Implementación de arquitecturas CQRS, integración de agentes de IA y optimización de flujos transaccionales de alta disponibilidad para el sector universitario.",
            secrets: ["C#", ".NET", "Angular", "SQL Server", "PostgreSQL", "TFS", "Azure DevOps", "Claude", "Agentes IA", "Estructura de negocio", "CQRS"]
        },
        {
            company: "TXT Logistics",
            role: "Arquitecto de Software",
            period: "Jun 2026 - Presente",
            location: {
                label: "Getafe, Madrid (España)",
                lat: 40.3057,
                lon: -3.7326
            },
            description: "Dirección y diseño de la arquitectura software en proyectos estratégicos. Liderazgo técnico de equipos multidisciplinares, estableciendo principios de Clean Architecture, escalabilidad y calidad. Implementación de soluciones .NET y Angular de alto rendimiento, fomentando la innovación y la solvencia creativa en la resolución de problemas complejos.",
            secrets: [".NET", "C#", "Angular", "Arquitectura de software", "Clean Architecture", "Liderazgo técnico", "Solvencia creativa"],
            isCurrent: true
        }
    ],

    navigation: [
        { label: 'Sobre Mí', href: '#about', icon: '👤' },
        { label: 'Experiencia', href: '#experience', icon: '💼' },
        { label: 'Formación', href: '#credentials', icon: '🎓' },
        { label: 'Proyectos', href: '#projects', icon: '💻' },
        { label: 'Contacto', href: '#contact', icon: '✉️' }
    ],

    projects: [
        {
            id: 1,
            name: 'Poor Collector',
            status: '_en_construcción',
            description: 'Tu colección Pokémon como una cartera de bolsa: valor en tiempo real, histórico de precios y comparación entre lo que pagaste y el mercado. En construcción, con roadmap público en issues.',
            link: 'https://github.com/AngelL1TR0/poor-collector',
            tags: ['.NET', 'Angular', 'PostgreSQL', 'TCGdex']
        },
        {
            id: 2,
            name: 'Wau',
            status: '_en_construcción',
            description: 'Paseos de mascotas con gente de confianza y profesionales: precios, reserva, mapa en directo y resumen del paseo con fotos. En construcción, con roadmap público en issues.',
            link: 'https://github.com/AngelL1TR0/wau',
            tags: ['.NET', 'Angular', 'Leaflet', 'OpenStreetMap']
        },
        {
            id: 3,
            name: 'Trnsprtr',
            status: '_en_construcción',
            description: 'Transporte público en tiempo real, empezando por Madrid y Getafe al 100 % antes de extenderse: llegadas, paradas, favoritos e incidencias. En construcción, con roadmap público en issues.',
            link: 'https://github.com/AngelL1TR0/trnsprtr',
            tags: ['.NET', 'Angular', 'Tiempo real', 'Madrid']
        },
        {
            id: 4,
            name: 'TerminalResult',
            status: '_publicado',
            description: 'Teletexto deportivo en tu terminal: resultados en directo con Python y Rich, como el teletexto de antes pero en consola.',
            link: 'https://github.com/AngelL1TR0/TerminalResult',
            tags: ['Python', 'Rich', 'Terminal', 'API REST']
        },
    ],

    socialLinks: [
        { name: 'GitHub', url: import.meta.env.VITE_GITHUB_URL || 'https://github.com/AngelL1TR0', icon: '→' },
        { name: 'LinkedIn', url: import.meta.env.VITE_LINKEDIN_URL || 'https://www.linkedin.com/in/angel-torija-sanchez-jara-84720a259/', icon: '→' },
    ],

};
