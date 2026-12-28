// Traducciones de la interfaz de la página (el CV usa resumeTranslations.js).
// El español replica exactamente los textos actuales; el inglés los sustituye
// cuando el selector ES/EN está en EN.
export const uiTranslations = {
    es: {
        nav: {
            '#about': 'Sobre Mí',
            '#experience': 'Experiencia',
            '#credentials': 'Formación',
            '#projects': 'Proyectos',
            '#contact': 'Contacto'
        },
        hero: {
            role: null, // null = usar portfolioData
            aboutShort: null,
            locationLabel: null,
            downloadCv: 'Descargar CV',
            loading: 'Cargando...',
            statsLabels: null,
            skills: null
        },
        experience: {
            title: 'Experiencia Profesional',
            items: null
        },
        credentials: {
            title: 'Formación Académica',
            education: 'Educación',
            languages: 'Idiomas',
            level: 'Nivel',
            educationItems: null,
            languageItems: null
        },
        projects: {
            title: 'Proyectos Destacados',
            viewOnGitHub: 'Ver en GitHub',
            items: null
        },
        contact: {
            title: 'HUB_CONTACTO',
            namePlaceholder: 'Tu Nombre',
            emailPlaceholder: 'email@red.com',
            messagePlaceholder: 'Mensaje...',
            send: 'ENVIAR_DATOS',
            whatsappDesc: 'Direct Transmission',
            githubDesc: 'Source Code',
            linkedinDesc: 'Pro Layer'
        },
        footer: {
            builtWith: 'Built with',
            passion: 'React & Passion'
        }
    },
    en: {
        nav: {
            '#about': 'About Me',
            '#experience': 'Experience',
            '#credentials': 'Education',
            '#projects': 'Projects',
            '#contact': 'Contact'
        },
        hero: {
            role: 'Software Developer · C#/.NET and Angular',
            aboutShort: '> Software developer at TXT (Getafe). I build complete products with C#/.NET and Angular, backed by coding agents. Right now I am building Poor Collector, Wau and Trnsprtr.',
            locationLabel: 'Getafe, Madrid (Spain)',
            downloadCv: 'Download CV',
            loading: 'Loading...',
            statsLabels: ['Projects in progress', 'Featured projects', 'Main stack', 'Based in'],
            skills: {
                'Agentes IA': 'AI Agents'
            }
        },
        experience: {
            title: 'Professional Experience',
            items: {
                'OriginPath Group': {
                    period: 'Sep 2023 - Jun 2024',
                    locationLabel: 'Leganés, Madrid (Spain)',
                    description: 'Technical leadership in the architecture and development of custom enterprise solutions. Implementation of robust microservices and highly scalable systems under Clean Architecture standards, optimizing workflows in distributed environments.',
                    secrets: { 'Microservicios': 'Microservices', 'Arquitectura Limpia': 'Clean Architecture' }
                },
                'Malthus Darwin': {
                    period: 'Sep 2024 - Dec 2025',
                    locationLabel: 'Getafe, Madrid (Spain)',
                    description: 'High-precision software engineering for aerospace industry leaders (T-SYSTEMS and AIRBUS). Leading critical legacy system migrations toward modern architectures and deploying advanced security protocols in cloud-ready environments.',
                    secrets: { 'Arquitectura Limpia': 'Clean Architecture' }
                },
                'Sotec Consulting': {
                    period: 'Dec 2025 - Mar 2026',
                    locationLabel: 'Argüelles, Madrid (Spain)',
                    description: 'Development and optimization of the core enrollment platform for UNIVERSIDAD PONTIFICIA DE COMILLAS. Implementation of CQRS architectures, integration of AI agents, and optimization of high-availability transactional flows for the university sector.',
                    secrets: { 'Agentes IA': 'AI Agents', 'Estructura de negocio': 'Business structure' }
                },
                'TXT Logistics': {
                    role: 'Software Architect',
                    period: 'Jun 2026 - Present',
                    locationLabel: 'Getafe, Madrid (Spain)',
                    description: 'Architecture direction and design for strategic software projects. Technical leadership of multidisciplinary teams, establishing Clean Architecture, scalability and quality principles. Implementation of high-performance .NET and Angular solutions, fostering innovation and creative problem-solving.',
                    secrets: { 'Arquitectura de software': 'Software architecture', 'Liderazgo técnico': 'Technical leadership', 'Solvencia creativa': 'Creative problem-solving' }
                }
            }
        },
        credentials: {
            title: 'Academic Background',
            education: 'Education',
            languages: 'Languages',
            level: 'Level',
            educationItems: [
                {
                    degree: 'Multi-platform Application Development (DAM)',
                    details: 'Specialization in application development.'
                }
            ],
            languageItems: [
                { name: 'Spanish', level: 'Native' },
                { name: 'English', level: 'B1 - Intermediate, Professional' }
            ]
        },
        projects: {
            title: 'Featured Projects',
            viewOnGitHub: 'View on GitHub',
            items: {
                1: {
                    status: '_in_development',
                    description: 'Your Pokémon collection as a stock portfolio: real-time value, price history and a comparison between what you paid and the market. In development, with a public roadmap in issues.'
                },
                2: {
                    status: '_in_development',
                    description: 'Pet walks with trusted people and professionals: prices, booking, live map and a walk summary with photos. In development, with a public roadmap in issues.'
                },
                3: {
                    status: '_in_development',
                    description: 'Real-time public transport, starting with Madrid and Getafe at 100% before expanding: arrivals, stops, favorites and service alerts. In development, with a public roadmap in issues.',
                    tags: { 'Tiempo real': 'Real-time' }
                },
                4: {
                    status: '_published',
                    description: 'Sports teletext in your terminal: live results with Python and Rich, just like the old teletext but in the console.',
                    tags: { 'API REST': 'REST API' }
                }
            }
        },
        contact: {
            title: 'CONTACT_HUB',
            namePlaceholder: 'Your Name',
            emailPlaceholder: 'email@network.com',
            messagePlaceholder: 'Message...',
            send: 'SEND_DATA',
            whatsappDesc: 'Direct Transmission',
            githubDesc: 'Source Code',
            linkedinDesc: 'Pro Layer'
        },
        footer: {
            builtWith: 'Built with',
            passion: 'React & Passion'
        }
    }
};
