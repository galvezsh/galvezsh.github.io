'use strict';

/** Spanish, the reference language: every other language has the same keys (`node tools/check-locales.mjs`). */
export default {
    meta: {
        description: "Portfolio de Alberto Gálvez (agalvezsh): desarrollador multiplataforma, Android, Kotlin Multiplatform y Spring Boot. Proyectos, trayectoria y stack.",
        homeTitle: "Alberto Gálvez · {name}",
        projectsTitle: "Proyectos · {name}",
        contactTitle: "Contacto · {name}"
    },
    common: {
        close: "Cerrar",
        cancel: "Cancelar",
        now: "actualidad",
        copy: "Copiar",
        copied: "Copiado al portapapeles",
        copyFailed: "No se ha podido copiar: selecciónalo a mano"
    },
    header: {
        home: "Inicio",
        projects: "Proyectos",
        homeLabel: "{name}: ir al inicio",
        nav: "Principal",
        menu: "Menú",
        skip: "Saltar al contenido",
        toLight: "Cambiar a modo claro",
        toDark: "Cambiar a modo oscuro",
        language: "Idioma: {current}",
        languages: "Idiomas",
        contact: "Contacto"
    },
    footer: {
        tagline: "El portfolio de Alberto Gálvez.",
        pages: "Páginas",
        source: "Código de la web",
        social: "Redes sociales",
        by: "© {year} {author} · {handle}",
        prefs: "Esta web solo guarda en tu navegador tu idioma, tu modo y, durante una hora, los datos de GitHub.",
        reset: {
            button: "Restablecer",
            title: "Restablecer preferencias",
            text: "Se borrarán el idioma, el modo y los datos de GitHub guardados en este navegador, y la web se recargará como en tu primera visita.",
            confirm: "Restablecer"
        },
        version: "Versión {version} · hecha a mano, sin dependencias"
    },
    viewer: {
        label: "Visor de imágenes",
        previous: "Imagen anterior",
        next: "Imagen siguiente",
        open: "Ampliar imagen",
        openNumber: "Ampliar imagen {number}",
        alt: "{name}, imagen {number}"
    },
    home: {
        hero: {
            working: "Trabajando actualmente",
            available: "Disponible para trabajar",
            hello: "Hola, soy",
            name: "Alberto Gálvez",
            role: "Desarrollador multiplataforma · Android · KMP · Spring Boot",
            lead: "Más de 5 años desarrollando software desde Sevilla. Me especializo en **apps móviles** y **backends API REST**, y en mi tiempo libre construyo herramientas, webs y sistemas que publico en GitHub.",
            projects: "Ver proyectos ({count})",
            cv: {
                multiplatform: "CV · Android - KMP",
                backend: "CV · Spring Boot"
            },
            contacts: "Contacto",
            photo: "Foto de Alberto Gálvez",
            terminal: {
                beginning: "construyendo cosas en el vacío de",
                endings: [
                    "mi mente",
                    "mi cabeza",
                    "mis ideas",
                    "mis pensamientos"
                ]
            }
        },
        featured: {
            eyebrow: "Proyectos destacados",
            title: "De los que más orgulloso estoy",
            lead: "Los proyectos en los que más horas he puesto. Todo lo demás, con filtros por categoría y tecnología, está en la página de proyectos.",
            all: "Ver los {count} proyectos"
        },
        stack: {
            groups: {
                development: "Lenguajes y frameworks",
                data: "Bases de datos y herramientas",
                ai: "Inteligencia artificial"
            }
        },
        knowledge: {
            items: {
                microinformatics: {
                    title: "Microinformática",
                    summary: "Amplios conocimientos en microinformática: ordenadores, servidores, sistemas operativos, etc. Desde pequeño siempre me ha atraído todo lo relacionado con la electrónica y la informática.",
                    detail: [
                        "**Montaje de equipos**: ordenadores domésticos y servidores; mantenimiento y reparación.",
                        "**Sistemas operativos**: domésticos, empresariales y personalizados; gestión, optimización y configuración.",
                        "**Diseño de redes**: topología, esquemas, análisis y optimización. Conocimientos sobre routers, switches, hubs, puntos de acceso, etc."
                    ]
                },
                cybersecurity: {
                    title: "Ciberseguridad",
                    summary: "Conocimientos en fundamentos de ciberseguridad moderna: hardening de sistemas, análisis SIEM, análisis forense, hacking ético y gestión de incidentes. También puedo impartir charlas de concienciación en ciberseguridad.",
                    detail: [
                        "**Analista SIEM**: monitorización de endpoints con Elastic Stack (Elasticsearch, Kibana, Beats y Logstash), Wazuh y Suricata.",
                        "**Hacking ético**: pentesting de aplicaciones y sistemas para descubrir vulnerabilidades.",
                        "**Hardening**: refuerzo de sistemas críticos siguiendo el principio de mínimo privilegio.",
                        "**Análisis forense**: detección de causas de fallos o ciberataques."
                    ]
                }
            }
        },
        contact: {
            title: "¿Hablamos?",
            lead: "Estoy abierto a ofertas, proyectos y colaboraciones. **Respondo siempre.**",
            more: "Cómo contactar",
            email: "Escríbeme"
        },
        facts: {
            years: {
                value: "+5",
                label: "años desarrollando software"
            },
            english: {
                value: "B2",
                label: "nivel de inglés"
            },
            projects: {
                value: "",
                label: "proyectos en el portfolio"
            },
            place: {
                value: "Sevilla",
                label: "España"
            }
        },
        experience: {
            eyebrow: "Experiencia",
            title: "Dónde he trabajado",
            now: "Actual",
            more: "Ver más",
            others: "Otros trabajos",
            items: {
                e6: {
                    role: "Desarrollador de software multiplataforma",
                    date: "Enero 2026 - Actualidad",
                    summary: "Backend en Java con Spring Boot y Quarkus, y gRPC para la comunicación entre servicios, con principios SOLID, DRY y Clean Code.",
                    details: [
                        "Desarrollador de aplicaciones multiplataforma utilizando Java en entornos como Spring Boot, Quarkus y tecnologías como gRPC para comunicaciones asíncronas usando buenas practicas de desarrollo como los principios SOLID, DRY y CleanCode, entre otros."
                    ]
                },
                e5: {
                    role: "Desarrollador independiente",
                    place: "Proyectos propios",
                    date: "Marzo 2025 - Enero 2026",
                    summary: "Apps Android y multiplataforma con Kotlin y Compose, y APIs REST con Spring Boot, arquitectura hexagonal y DDD.",
                    details: [
                        "Aprendizaje autodidacta orientado al desarrollo multiplataforma mediante Kotlin Multiplatform y Compose Multiplatform, trasladando la esencia del desarrollo Android nativo hacia un entorno capaz de escalar a múltiples dispositivos, incluyendo iOS, desktop y web.",
                        "También incluyo la profundización en ecosistemas backend con Spring Boot, aplicando arquitecturas robustas como arquitectura por capas y arquitectura hexagonal combinada con principios de Domain-Driven Design (DDD). Asimismo, he incorporado prácticas esenciales como autenticación con JWT, sistema de seguridad con Spring Security, cifrado BCrypt, paginación (Paging), y principios SOLID junto con pautas de Clean Code para garantizar mantenibilidad, escalabilidad y buenas prácticas de ingeniería de software."
                    ]
                },
                e2: {
                    role: "Desarrollador multiplataforma (prácticas)",
                    date: "Marzo 2023 - Junio 2023",
                    summary: "Web con PHP y CakePHP, maquetación de documentos PDF a HTML y CSS, y apps móviles en Java.",
                    details: "Desarrollo backend en PHP con CakePHP, PhpStorm y MariaDB. Maquetación de documentos PDF a HTML y CSS para aplicaciones web. Desarrollo de aplicaciones móviles en Java y XML, ampliando las soluciones multiplataforma ofrecidas por la empresa."
                },
                e1: {
                    role: "Técnico de sistemas (prácticas)",
                    date: "Marzo 2021 - Junio 2021",
                    summary: "Montaje y mantenimiento de equipos, soporte técnico, Active Directory y administración de redes.",
                    details: "Administración de sistemas y soporte integral de infraestructura. Montaje y configuración de equipos, diseño y administración de redes locales junto con su mantenimiento preventivo y correctivo. Gestión de servidores críticos, seguridad informática con soluciones anti-malware y soporte helpdesk para endpoints críticos."
                },
                e4: {
                    role: "Auxiliar de logística",
                    place: "Países Bajos",
                    date: "Sep 2024 - Mar 2025"
                },
                e3: {
                    role: "Repartidor a domicilio",
                    place: "Sevilla",
                    date: "Nov 2022 - Ago 2023"
                }
            }
        },
        skills: {
            eyebrow: "Qué sé hacer",
            title: "Stack y conocimientos",
            lead: "Las tecnologías con las que trabajo y lo que sé más allá del código."
        },
        education: {
            eyebrow: "Formación",
            title: "Estudios y certificaciones",
            studies: "Formación académica",
            certs: "Certificaciones",
            see: "Ver certificado",
            items: {
                e3: {
                    name: "Curso de especialización en ciberseguridad",
                    date: "Octubre 2023 - Mayo 2024",
                    summary: "Hardening, análisis SIEM, análisis forense, hacking ético y gestión de incidentes."
                },
                e2: {
                    name: "Grado Superior en Desarrollo de Aplicaciones Multiplataforma",
                    date: "Septiembre 2021 - Mayo 2023",
                    summary: "Programación orientada a objetos, bases de datos y apps web, móviles y de escritorio."
                },
                e1: {
                    name: "Grado Medio en Sistemas Microinformáticos y Redes",
                    date: "Septiembre 2019 - Mayo 2021",
                    summary: "Montaje y mantenimiento de equipos, redes locales y soporte técnico."
                }
            },
            certItems: {
                c4: {
                    title: "Curso de iniciación al desarrollo con IA",
                    subtitle: "BigSchool - Octubre 2025"
                },
                c3: {
                    title: "Curso de WordPress: Construcción de sitios web",
                    subtitle: "OpenWebinars - Abril 2024"
                },
                c2: {
                    title: "Curso de WordPress: Instalación y configuración",
                    subtitle: "OpenWebinars - Abril 2024"
                },
                c1: {
                    title: "Curso de Arduino: Programación y electrónica",
                    subtitle: "OpenWebinars - Abril 2020"
                }
            }
        }
    },
    projects: {
        eyebrow: "Proyectos",
        title: "Todo lo que he construido",
        lead: "Webs, apps, scripts y sistemas: lo que voy haciendo, casi todo publicado en GitHub. Filtra por categoría, tecnología o estado.",
        categories: {
            web: "Web",
            android: "Android",
            backend: "Backend",
            systems: "Sistemas",
            scripts: "Scripts"
        },
        statuses: {
            active: "En desarrollo",
            done: "Terminado",
            paused: "En pausa",
            archived: "Archivado"
        },
        sort: {
            newest: "Más recientes",
            oldest: "Más antiguos",
            name: "Nombre (A-Z)",
            stars: "Más estrellas"
        },
        links: {
            site: "Ver la web"
        },
        filters: {
            search: "Buscar",
            searchPlaceholder: "Nombre o tecnología…",
            category: "Categoría",
            allCategories: "Todas",
            tech: "Tecnología",
            allTechs: "Todas",
            status: "Estado",
            allStatuses: "Todos",
            sort: "Ordenar",
            count: "{shown} de {total} proyectos",
            clear: "Quitar filtros",
            empty: "Ningún proyecto coincide con estos filtros."
        },
        items: {
            digitalvoid: {
                name: "Digital Void",
                tagline: "Mi web personal y portfolio: un motor propio sin dependencias, multilenguaje y por componentes.",
                summary: [
                    "Esta misma web. Empezó en 2022 como *GSSR Web*, pasó por *El estudio de Gálvez* y *Vacío Digital*, y hoy es mi portfolio: el sitio donde presento quién soy y todo lo que voy construyendo.",
                    "Por dentro es un **motor propio escrito a mano** con HTML, CSS y módulos de JavaScript: sin frameworks, sin librerías, sin paso de compilación y sin descargar nada de otros sitios."
                ]
            },
            kinobu: {
                name: "Kinobu",
                tagline: "El escritorio Ubuntu agéntico: un script que convierte un Ubuntu recién instalado en un ordenador listo para trabajar con IA.",
                summary: [
                    "Kinobu es un script de Bash que prepara Ubuntu 26.04 LTS y GNOME con las apps, las herramientas de desarrollo, **agentes de IA integrados de verdad**, un asistente de voz y ocho temas, preguntando antes de cambiar nada.",
                    "Nace de Omarchy y de mi proyecto anterior, Orkestr OS."
                ]
            },
            homelab: {
                name: "Servidor doméstico casero",
                tagline: "Guía paso a paso para montar un servidor casero potente, económico y escalable con OpenMediaVault.",
                summary: [
                    "Una guía paso a paso para construir un servidor casero potente, económico y escalable, ideal para muchos proyectos: desde elegir el hardware (basado en Intel, con alternativas AMD) hasta los discos, OpenMediaVault, ZFS, Docker y las máquinas virtuales.",
                    "Es el resultado de casi tres años montando y manteniendo mi propio servidor."
                ]
            },
            rickandmortydb: {
                name: "Rick and Morty DB",
                tagline: "App Android de demostración sobre la serie: personajes, episodios y localizaciones conectados entre sí.",
                summary: "Aplicación móvil sobre la serie 'Rick y Morty'. Contiene base de datos con personajes, episodios y localizaciones, interconectados. Desarrollada con tecnologías actuales y arquitectura recomendada por Google."
            },
            omve: {
                name: "OMVE",
                tagline: "Convierte una instalación limpia de OpenMediaVault en un servidor doméstico completo y reforzado, a partir de un solo archivo.",
                summary: [
                    "**OMVE** (*Open Media Virtual Environment*) es la evolución natural de mi guía del servidor casero: en lugar de explicar cómo configurarlo paso a paso, **lo hace él solo**. Partiendo de un OpenMediaVault 8 recién instalado y de un archivo de perfil, deja listo un servidor con **NAS, Docker y máquinas virtuales sobre ZFS**, endurecido y con el mismo resultado cada vez.",
                    "Incluye **SpyTower**, un panel propio dentro de la web de OpenMediaVault que vigila el servidor y avisa por correo. Su código ya está publicado en GitHub."
                ]
            },
            notifier: {
                name: "Notifier",
                tagline: "API REST de recordatorios en Java con OpenLiberty y MicroProfile, hecha con arquitectura hexagonal y DDD.",
                summary: [
                    "Una pequeña API REST para gestionar recordatorios: crearlos, consultarlos, modificarlos, cambiar su estado y borrarlos.",
                    "La hice como **reto y demostración**: un amigo estaba trabajando en este mismo proyecto para aprender, y yo lo desarrollé por mi cuenta para enseñarle una forma de hacerlo y aplicar todo lo que sé en una aplicación de prueba: un backend en Java con **arquitectura hexagonal** y **Domain-Driven Design**, sobre Jakarta EE, MicroProfile y OpenLiberty."
                ]
            },
            htw10: {
                name: "HTW10",
                tagline: "Convierte un Windows 10 Enterprise en un centro multimedia tipo Smart TV, que se maneja con un mando y se administra por SSH.",
                summary: [
                    "**HTW10** (*Home Theater Windows 10*) es un script de PowerShell que transforma un portátil viejo con Windows 10 Enterprise en un **HTPC**: un ordenador para la tele que arranca directamente en un menú de apps (YouTube, Plex, Twitch, navegador y VPN) y se maneja con un **mando Bluetooth**, sin ver nunca el escritorio de Windows.",
                    "Instala las apps, genera el lanzador, quita lo que sobra (unos **120 servicios**, la telemetría y Defender) y deja el equipo listo para administrarlo por **SSH**. En un portátil antiguo de gama básica se queda en **49 procesos y menos de 1 GB de RAM en uso**."
                ]
            },
            clean11: {
                name: "Clean11",
                tagline: "Limpia y ajusta Windows 11 LTSC por bloques: telemetría, IA, Edge, servicios del fabricante y restos. Antes de tocar nada, simula.",
                summary: [
                    "**Clean11** es un script de PowerShell que deja un Windows 11 IoT Enterprise LTSC 2024 **solo con lo necesario**: quita la telemetría, Recall, Copilot y los modelos de IA locales, Edge y WebView2, los servicios de HP e Intel y las apps que no se usan, y ajusta el aspecto de Windows.",
                    "Funciona por **bloques** que se pueden elegir, **solo simula** hasta que se le pide aplicar y guarda el estado anterior para **deshacerlo**. En mi portátil de trabajo bajó de **229 a 131 procesos** y de **9,4 a 6,8 GB de RAM** en uso."
                ]
            }
        }
    },
    project: {
        back: "Todos los proyectos",
        repository: "Ver en GitHub",
        read: "Leer el artículo",
        summary: "De qué va",
        gallery: "Imágenes",
        techs: "Tecnologías",
        index: "Índice",
        history: "Historial de versiones",
        current: "Actual",
        seeVersion: "Ver la versión {version}",
        more: "Otros proyectos",
        missing: {
            title: "Proyecto no encontrado",
            text: "Este proyecto no existe o ha cambiado de nombre. Echa un vistazo a la lista completa."
        }
    },
    github: {
        title: "GitHub",
        private: "Privado",
        privateLong: "El repositorio es privado por ahora.",
        none: "Este proyecto no tiene repositorio.",
        noData: "Todavía no hay datos de este repositorio.",
        stars: "Estrellas",
        forks: "Forks",
        commits: "Commits",
        language: "Lenguaje",
        updated: "Actualizado",
        sample: "Datos de ejemplo: todavía no se leen de GitHub."
    },
    notFound: {
        title: "Aquí no hay nada",
        text: "Esta página se ha perdido en el vacío. Puede que el enlace esté mal o que la página ya no exista.",
        home: "Volver al inicio",
        projects: "Ver proyectos"
    },
    contact: {
        statusWorking: "Trabajando actualmente · abierto a propuestas",
        statusAvailable: "Disponible para trabajar",
        title: "¿Hablamos?",
        lead: "Estoy **abierto a todo**: una oferta de trabajo, un proyecto freelance, una colaboración o simplemente una charla sobre algo de lo que hago. Escríbeme y **te respondo siempre**.",
        emailLabel: "Escríbeme a",
        copy: "Copiar el correo",
        copied: "Correo copiado",
        channels: {
            linkedin: "Mi trayectoria profesional",
            github: "Mis proyectos y su código"
        },
        open: {
            title: "Abierto a",
            lead: "Aunque ahora estoy trabajando, siempre me interesa escuchar:",
            items: {
                jobs: {
                    title: "Ofertas de trabajo",
                    text: "Android, Kotlin Multiplatform o backend con Spring Boot."
                },
                freelance: {
                    title: "Proyectos freelance",
                    text: "Apps, APIs, webs o servidores a medida."
                },
                collab: {
                    title: "Colaboraciones",
                    text: "Proyectos de código abierto e ideas con ganas."
                },
                talks: {
                    title: "Charlas",
                    text: "Concienciación en ciberseguridad y sistemas."
                }
            }
        },
        strengthsEyebrow: "Lo que mejor hago",
        strengthsTitle: "Por qué trabajar conmigo",
        strengths: {
            endToEnd: {
                title: "De principio a fin",
                text: "Entiendo todo el recorrido: del **hardware y Linux** al **backend** y la **app**. Monto el servidor, despliego los servicios y construyo lo que corre encima."
            },
            clean: {
                title: "Código que dura",
                text: "Arquitecturas limpias (**MVVM, Clean Architecture, hexagonal con DDD**) y principios **SOLID**: código que otros pueden entender, probar y ampliar."
            },
            explain: {
                title: "Lo explico para que se entienda",
                text: "Documento lo que hago para que cualquiera pueda seguirlo, aunque no sepa de informática: **guías, READMEs y charlas**."
            },
            learn: {
                title: "Aprendo rápido",
                text: "Soy **autodidacta**: Kotlin Multiplatform, Spring Boot o la IA como herramienta de trabajo los aprendí por mi cuenta, y sigo aprendiendo cada día."
            }
        },
        workEyebrow: "Cómo trabajo",
        workTitle: "Habilidades personales",
        workLead: "Lo que aporto a un equipo, más allá de la técnica.",
        skills: {
            teamwork: "Trabajo en equipo",
            communication: "Comunicación",
            problemSolving: "Resolutivo",
            creativity: "Creatividad",
            adaptability: "Adaptabilidad",
            proactivity: "Proactividad",
            timeManagement: "Gestión del tiempo",
            learning: "Aprendizaje continuo"
        }
    },
    covers: {
        kinobu: {
            label: "Ilustración del escritorio de Kinobu",
            date: "lun 30 nov  16:08",
            terminal: "Terminal",
            os: "SO",
            desktop: "Escritorio",
            theme: "Tema",
            agent: "Agente",
            notice: "Claude Code ha terminado",
            noticeText: "Los cambios están listos para revisar.",
            applications: "Aplicaciones",
            places: "Lugares"
        }
    }
};
