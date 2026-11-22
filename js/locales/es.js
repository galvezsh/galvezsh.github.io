'use strict';

/**
 * Spanish texts (same keys as `en.js`; a missing key falls back to English).
 * Inline markup: `**bold**`, `*italic*`, `` `code` `` and `[text](url)`. A list is several
 * paragraphs; a list inside it is a bullet list. Never HTML: components build the elements.
 */
export default {
    site: {
        name: "Vacio Digital"
    },
    common: {
        info: "Información",
        warning: "Advertencia",
        error: "Error",
        accept: "Aceptar",
        cancel: "Cancelar",
        close: "Cerrar"
    },
    notFound: {
        title: "Página no encontrada",
        text: [
            "La página que estás buscando no existe o ha sido eliminada.",
            "Comprueba la URL o usa el menú para navegar.",
            "Vuelve a la [página de inicio](/)."
        ]
    },
    header: {
        home: "Inicio",
        documents: "Documentos",
        about: "Acerca de",
        language: "Cambiar idioma",
        skip: "Saltar al contenido",
        nav: "Navegación",
        toLight: "Cambiar a modo claro",
        toDark: "Cambiar a modo oscuro"
    },
    home: {
        hello: "Hola, soy Alberto Gálvez",
        readyToWork: "Disponible para trabajar",
        alreadyWorking: "Actualmente trabajando",
        description: "+5 años desarrollando software. **Desarrollador multiplataforma | Android - KMP - SpringBoot**. Desde Sevilla, España. Especializado en soluciones móviles y backend API Rest.",
        experience: {
            title: "Experiencia laboral",
            items: {
                e6: {
                    date: "Enero 2026 - Actualidad",
                    name: "Desarrollador de software multiplataforma",
                    content: [
                        "Desarrollador de aplicaciones multiplataforma utilizando Java en entornos como Spring Boot, Quarkus y tecnologías como qRPC para comunicaciones asíncronas usando buenas practicas de desarrollo como los principios SOLID, DRY y CleanCode, entre otros."
                    ]
                },
                e5: {
                    date: "Marzo 2025 - Enero 2026",
                    name: "Freelancer en desarrollo multiplataforma",
                    content: [
                        "Aprendizaje autodidacta orientado al desarrollo multiplataforma mediante Kotlin Multiplatform y Compose Multiplatform, trasladando la esencia del desarrollo Android nativo hacia un entorno capaz de escalar a múltiples dispositivos, incluyendo iOS, desktop y web.",
                        "También incluyo la profundización en ecosistemas backend con Spring Boot, aplicando arquitecturas robustas como arquitectura por capas y arquitectura hexagonal combinada con principios de Domain-Driven Design (DDD). Asimismo, he incorporado prácticas esenciales como autenticación con JWT, sistema de seguridad con Spring Security, cifrado BCrypt, paginación (Paging), y principios SOLID junto con pautas de Clean Code para garantizar mantenibilidad, escalabilidad y buenas prácticas de ingeniería de software."
                    ]
                },
                e4: {
                    date: "Septiembre 2024 - Marzo 2025",
                    name: "Auxiliar de logística ( Países Bajos )",
                    content: "Trabajo en almacén en Países Bajos, con tareas de logística, clasificación y movimiento de mercancías. Manejo de maquinaria de carga como transpaletas y carretillas. Mejora del nivel de inglés en un entorno internacional. Soporte en informática y dispositivos móviles gracias a conocimientos técnicos previos."
                },
                e3: {
                    date: "Noviembre 2022 - Agosto 2023",
                    name: "Repartidor de comida a domicilio",
                    content: "Reparto de pedidos en motocicletas de 50-125cc. Gestión del tiempo y trabajo bajo presión para cumplir con entregas rápidas y seguras. Atención al cliente directa, trato amable y comunicación efectiva para garantizar una buena experiencia del consumidor."
                },
                e2: {
                    date: "Marzo 2023 - Junio 2023",
                    name: "Desarrollador de software multiplataforma ( Contrato de prácticas )",
                    content: "Desarrollo backend en PHP con CakePHP, PhpStorm y MariaDB. Maquetación de documentos PDF a HTML y CSS para aplicaciones web. Desarrollo de aplicaciones móviles en Java y XML, ampliando las soluciones multiplataforma ofrecidas por la empresa."
                },
                e1: {
                    date: "Marzo 2021 - Junio 2021",
                    name: "Técnico de sistemas y SysAdmin ( Contrato de prácticas )",
                    content: "Administración de sistemas y soporte integral de infraestructura. Montaje y configuración de equipos, diseño y administración de redes locales junto con su mantenimiento preventivo y correctivo. Gestión de servidores críticos, seguridad informática con soluciones anti-malware y soporte helpdesk para endpoints críticos."
                }
            }
        },
        stack: {
            title: "Stack tecnológico",
            groups: {
                g1: {
                    title: "Lenguajes",
                    items: {
                        i1: "Lenguaje orientado a objetos multiplataforma",
                        i2: "Lenguaje moderno para Android y multiplataforma",
                        i3: "Lenguaje versátil para scripts, IA y backend",
                        i4: "Estructura básica de páginas web",
                        i5: "Estilos y diseño visual de interfaces",
                        i6: "Lógica interactiva en aplicaciones web",
                        i7: "Lenguaje para desarrollo web backend",
                        i8: "Lenguajes para consultas y gestión de datos",
                        i9: "Automatización y administración de sistemas"
                    }
                },
                g2: {
                    title: "Móvil",
                    items: {
                        i1: "Código compartido entre plataformas",
                        i2: "UI declarativa multiplataforma",
                        i3: "Framework de UI moderno para Android",
                        i4: "Inyección de dependencias en Android",
                        i5: "Inyección de dependencias multiplataforma",
                        i6: "Patrones para apps escalables y mantenibles",
                        i7: "Buenas prácticas de programación",
                        i8: "Navegación declarativa en Android",
                        i9: "ORM para bases de datos locales en Android"
                    }
                },
                g3: {
                    title: "Herramientas",
                    items: {
                        i1: "Control de versiones distribuido",
                        i2: "Editor de código ligero y extensible",
                        i3: "IDE oficial para desarrollo Android",
                        i4: "IDE avanzado para Java y Kotlin",
                        i5: "IDE especializado en Python",
                        i6: "IDE optimizado para PHP",
                        i7: "Contenedores para apps portables",
                        i8: "Herramienta de diseño y prototipado UI/UX"
                    }
                },
                g4: {
                    title: "Herramientas IA",
                    items: {
                        i1: "Agente de codificación avanzado con integración de sub-agentes especializados",
                        i2: "Modelo avanzado de razonamiento y generación de texto natural",
                        i3: "Asistente de programación, autocompletado y generación de código",
                        i4: "Generador de interfaces UI/UX para móviles y web"
                    }
                },
                g5: {
                    title: "Frameworks",
                    items: {
                        i1: "Plataforma de servicios en la nube",
                        i2: "Framework para microservicios en Java",
                        i3: "ORM para bases de datos en Java",
                        i4: "Biblioteca para interfaces web dinámicas",
                        i5: "Framework PHP para aplicaciones web",
                        i6: "ramework Python para desarrollo web"
                    }
                },
                g6: {
                    title: "Bases de datos",
                    items: {
                        i1: "Sistema de base de datos relacional",
                        i2: "Fork de MySQL con mejoras de rendimiento",
                        i3: "Base de datos NoSQL orientada a documentos",
                        i4: "Base de datos relacional avanzada"
                    }
                }
            }
        },
        knowledge: {
            title: "Conocimientos adicionales",
            items: {
                microinformatics: {
                    title: "Microinformática",
                    summary: "Amplios conocimientos en microinformática: ordenadores, servidores, sistemas operativos, etc. Desde pequeño siempre me ha atraído todo lo relacionado con la electrónica y la informática.",
                    detail: [
                        "- **Montaje de equipos**: ordenadores domésticos y servidores; mantenimiento y reparación.",
                        "- **Sistemas operativos**: domésticos, empresariales y personalizados; gestión, optimización y configuración.",
                        "- **Diseño de redes**: topología, esquemas, análisis y optimización. Conocimientos sobre routers, switches, hubs, puntos de acceso, etc."
                    ]
                },
                cybersecurity: {
                    title: "Ciberseguridad",
                    summary: "Conocimientos en fundamentos de ciberseguridad moderna: hardening de sistemas, análisis SIEM, análisis forense, hacking ético y gestión de incidentes. También puedo impartir charlas de concienciación en ciberseguridad.",
                    detail: [
                        "- **Analista SIEM**: monitorización de endpoints con Elastic Stack (Elasticsearch, Kibana, Beats y Logstash), Wazuh y Suricata.",
                        "- **Hacking ético**: pentesting de aplicaciones y sistemas para descubrir vulnerabilidades.",
                        "- **Hardening**: refuerzo de sistemas críticos siguiendo el principio de mínimo privilegio.",
                        "- **Análisis forense**: detección de causas de fallos o ciberataques."
                    ]
                }
            },
            more: "Saber más..."
        },
        education: {
            title: "Formación académica",
            items: {
                e3: {
                    date: "Octubre 2023 - Mayo 2024",
                    name: "Curso de especialización en ciberseguridad",
                    content: "Formación avanzada en ciberseguridad, incluyendo hardening de sistemas, análisis SIEM, análisis forense, hacking ético y gestión de incidentes. Uso de herramientas como Elastic Stack (Elasticsearch, Kibana, Beats y Logstash), Wazuh y Suricata para monitorización y análisis de seguridad."
                },
                e2: {
                    date: "Septiembre 2021 - Mayo 2023",
                    name: "Grado Superior en Desarrollo de Aplicaciones Multiplataforma",
                    content: "Formación en desarrollo de software multiplataforma, tanto para aplicaciones web como móviles y de escritorio. Bases en la programación orientada a objetos, estructuras de datos, bases de datos y redes. Proyectos prácticos en Java, Kotlin, Python, PHP, SQL y PL/SQL."
                },
                e1: {
                    date: "Septiembre 2019 - Mayo 2021",
                    name: "Grado Medio en Sistemas Microinformáticos y Redes",
                    content: "Formación en montaje, configuración y mantenimiento de equipos informáticos y redes locales. Administración básica de sistemas operativos, seguridad informática y soporte técnico. Proyectos prácticos en hardware, software y redes."
                }
            }
        },
        certifications: {
            title: "Certificaciones",
            linkText: "Ver certificado",
            items: {
                c4: {
                    title: "Curso de iniciación al desarrollo con IA",
                    subtitle: "BigSchool - Octubre 2025",
                    content: "Formación integral en desarrollo asistido por inteligencia artificial, explorando las herramientas más avanzadas del ecosistema de IA. Aprendizaje práctico con ChatGPT y Claude para generación de código, debugging y optimización. Uso de Firebase Studio para integración de servicios backend en tiempo real. Implementación de NotebookLM para investigación y análisis de documentación técnica. Automatización de flujos de trabajo con n8n para crear pipelines de desarrollo eficientes. Introducción a GitHub Copilot y otras herramientas de asistencia al código. Aplicación de prompts engineering para maximizar la productividad en proyectos reales."
                },
                c3: {
                    title: "Curso de WordPress: Construcción de sitios web",
                    subtitle: "OpenWebinars - Abril 2024",
                    content: "Formación avanzada en construcción y diseño de sitios web profesionales utilizando WordPress. Dominio de la interfaz de administración y el editor de bloques Gutenberg. Creación y gestión de páginas estáticas y dinámicas, posts y sistema de categorías para organización de contenido. Implementación de menús de navegación personalizados y widgets para sidebars. Manejo de media library para optimización de imágenes y recursos multimedia. Configuración de temas y personalización visual mediante CSS personalizado. Instalación y configuración de plugins esenciales para SEO, rendimiento y funcionalidades adicionales. Aplicación de buenas prácticas en estructura de contenidos y usabilidad."
                },
                c2: {
                    title: "Curso de WordPress: Instalación y configuración",
                    subtitle: "OpenWebinars - Abril 2024",
                    content: "Formación técnica en instalación, configuración y administración de WordPress desde cero. Preparación del entorno de hosting, configuración de dominios y certificados SSL. Instalación manual y automatizada de WordPress en diferentes entornos (local, shared hosting, VPS). Configuración de bases de datos MySQL/MariaDB, gestión de usuarios y permisos. Optimización de parámetros en wp-config.php para seguridad y rendimiento. Configuración de permalinks, ajustes generales y opciones de escritura y lectura. Implementación de copias de seguridad automatizadas y estrategias de recuperación ante desastres. Hardening de WordPress: protección contra ataques, actualizaciones de seguridad y mejores prácticas de administración."
                },
                c1: {
                    title: "Curso de Arduino: Programación y electrónica",
                    subtitle: "OpenWebinars - Abril 2020",
                    content: "Formación práctica en programación de microcontroladores Arduino y fundamentos de electrónica aplicada. Dominio del entorno de desarrollo Arduino IDE y lenguaje de programación basado en C/C++. Comprensión de conceptos fundamentales: entradas/salidas digitales y analógicas, PWM, comunicación serial y protocolos I2C/SPI. Diseño y montaje de circuitos electrónicos en protoboard: uso de resistencias, LEDs, sensores de temperatura, humedad y movimiento. Programación de actuadores: servomotores, motores DC y displays LCD. Implementación de proyectos integrales: sistemas de alarma, estaciones meteorológicas y automatización del hogar. Aplicación de buenas prácticas en cableado, alimentación de circuitos y debugging de hardware y software."
                }
            }
        },
        projects: {
            title: "Proyectos profesionales",
            items: {
                p2: {
                    name: "Digital Void",
                    date: "Enero 2022 - Actualidad",
                    content: "Mi sitio web personal (este actual) desarrollado íntegramente con HTML, CSS y JavaScript, con soporte multidioma y componentes reutilizables al estilo de Jetpack Compose o React."
                },
                p1: {
                    name: "Rick and Morty DB",
                    date: "Mayo 2025 - Junio 2025",
                    content: "Aplicación móvil sobre la serie 'Rick y Morty'. Contiene base de datos con personajes, episodios y localizaciones, interconectados. Desarrollada con tecnologías actuales y arquitectura recomendada por Google."
                }
            },
            github: "Ver proyecto en GitHub"
        }
    },
    documents: {
        title: "Documentos personales",
        intro: "Aquí se presentan mis documentos personales que merecen ser mencionados. Son documentos a los que le he dedicado mucho tiempo y quiero compartir con el mundo lo que he aprendido con ellos.",
        see: "Ver documentación completa",
        items: {
            homelab: {
                title: "Servidor doméstico casero",
                date: "Octubre 2022 - Agosto 2025",
                content: "En este documento explico paso a paso cómo construir un servidor casero potente, económico y escalable, ideal para múltiples proyectos. Basado en Intel, aunque también incluyo alternativas con AMD. Si te interesa montar el servidor de tus sueños, pincha en el botón para verlo."
            },
            kinobu: {
                title: "Kinobu",
                date: "Noviembre 2026 - Actualidad (en desarrollo)",
                content: "Kinobu es el proyecto en el que trabajo ahora: **el escritorio Ubuntu agéntico**. Un script que convierte un Ubuntu recién instalado en un ordenador listo para trabajar con IA, con agentes integrados de verdad, un asistente de voz y un escritorio conocido y bonito. Nace de Omarchy y de mi proyecto anterior, Orkestr OS. Si te interesa, pincha en el botón para ver el documento."
            }
        }
    },
    about: {
        title: "Acerca del sitio web",
        version: "Versión del sitio web:",
        developers: "Desarrolladores:",
        config: {
            title: "Configuración del sitio web",
            label: "Para borrar las **preferencias guardadas en tu navegador** (idioma y modo) y dejar el sitio como la primera vez que lo visitó, pulse el siguiente botón:",
            button: "🔧 Restaurar configuración 🔨",
            confirmTitle: "Restaurar configuración por defecto",
            confirmText: "¿Desea restaurar la configuración de la página web como el primer día? Esta acción recargará la ventana y se perderá toda la configuración actual."
        },
        history: {
            title: "Historial de versiones",
            items: {
                h5: {
                    title: "Vacio Digital - Versión 3.0.0",
                    date: "Noviembre 2026 - Actualidad",
                    content: "Reconstrucción completa del motor sin cambiar su esencia: componentes que crean los elementos con `h()` (sin `innerHTML`), preferencias guardadas en el navegador en lugar de cookies, idioma y modo detectados del navegador, textos y documentos como datos, avisos que se apilan, imágenes en WebP y ninguna dependencia externa (iconos y fuente propios)."
                },
                h3: {
                    title: "El estudio de Gálvez - Versión 0.3.1",
                    content: "Rediseño completo de la interfaz y reconstrucción del código, abandono de Bootstrap y AnimateCSS, y renombrado a 'El estudio de Gálvez'.",
                    date: "Octubre 2024 - Julio 2025"
                },
                h2: {
                    title: "GSSR Web - Versión 0.2.11",
                    content: "Desarrollo completo de GSSR Web, orientación a objetos, motor JavaScript customizado basado en funciones, integración local de Bootstrap 5.2.3 y AnimateCSS 4.1.1.",
                    date: "Enero 2023 - Octubre 2024"
                },
                h11: {
                    title: "GSSR Web - Versión 0.1.1",
                    content: "Actualización de la interfaz y desarrollo prematuro del motor JavaScript customizado.",
                    date: "Septiembre 2022 - Enero 2023"
                },
                h1: {
                    title: "GSSR Web - Versión 0.1.0",
                    content: "Nacimiento de GSSR Web, diseño y desarrollo de la estructura básica.",
                    date: "Agosto 2022 - Septiembre 2022"
                },
                h4: {
                    title: "Vacio Digital - Versión 2.0.4",
                    date: "Septiembre 2025 - Noviembre 2026",
                    content: "Motor propio de renderizado por componentes con clases de JavaScript, páginas en carpetas con URL limpias, multilenguaje (español e inglés), modo claro y oscuro guardado en cookies, y documentos personales."
                }
            },
            seeImage: "Ver imagen"
        }
    },
    docs: {
        index: "Índice",
        incomplete: "Este documento esta en desarrollo y todavía no esta terminado, aunque puede leerlo igualmente. Se ira completando en futuras actualizaciones. 🚧🔧🔨",
        homelab: {
            pageTitle: "Homelab",
            title: "💾 Servidor doméstico Intel-based; económico, escalable y potente 💽",
            index: {
                i1: "Introducción",
                i2: "¿Que necesitas?",
                i3: "Recomiendo...",
                i4: "¿Por qué Intel?",
                i5: "Nadie te lo dijo",
                i5_1: "HDDs",
                i5_2: "SSDs",
                i5_3: "Adaptadores",
                i5_4: "Placa Base",
                i6: "Elige el hardware",
                i6_1: "Placa base",
                i6_2: "CPU",
                i6_3: "RAM",
                i6_4: "Alimentación",
                i6_5: "Almacenamiento",
                i6_6: "Gabinete",
                i7: "Elige el software",
                i7_1: "¿Por qué OpenMediaVault?",
                i7_2: "Configuración inicial",
                i7_3: "Plugins recomendados",
                i7_4: "Configuración ZFS",
                i7_5: "Permisos y usuarios",
                i7_6: "Microservicios con Docker",
                i7_7: "Máquinas virtuales",
                i8: "Conclusión"
            },
            subtitles: {
                s2: "¿Qué es lo que necesitas?",
                s3: "Mi recomendación personal",
                s4: "¿Por qué recomiendo Intel antes que AMD?",
                s5: "Lo que nadie te dice acerca del hardware",
                s5_1: "Discos duros mecanicos (HDDs)",
                s5_2: "Discos de estado sólido (SSDs)",
                s5_3: "Adaptadores PCI-Express a SATA",
                s5_4: "Conoce tu placa base, el esqueleto de tu servidor",
                s6: "Hora de construir, elige el hardware",
                s6_1: "Placa base",
                s6_2: "Procesador (CPU)",
                s6_3: "Memoria RAM",
                s6_4: "Fuente de alimentación",
                s6_5: "Almacenamiento (Discos)",
                s6_6: "Gabinete (Torre)",
                s7: "Hora de construir, elige el software",
                s7_1: "¿Por qué OpenMediaVault antes que Truenas o Unraid?",
                s7_2: "Configuración inicial de OpenMediaVault",
                s7_3: "Plugins recomendados",
                s7_4: "Configuración de ZFS",
                s7_5: "Permisos y usuarios",
                s7_6: "Microservicios con Docker",
                s7_7: "Máquinas virtuales con KVM",
                s8: "Conclusión y recomendaciones finales"
            },
            content: {
                c1: [
                    "Si estás aquí es porque te interesa **desarrollar tu propio servidor casero**, principalmente con **procesadores Intel**, aunque también mencionaré alternativas con **AMD** para montar tu servidor doméstico.",
                    "En los siguientes apartados veremos **qué opciones y alternativas existen**, y lo más importante: **comprender desde cero** la base y los conocimientos necesarios para lograrlo, ya que **yo lo hice sin saber prácticamente nada del tema**, cometiendo errores. Ahora estoy aquí para informarte y ayudarte a **evitar esos mismos errores**.",
                    "Ten en cuenta que este es un documento **muy extenso**, con una duración estimada de **más de una hora lectiva**. Si realmente quieres aprender cómo montar tu servidor y conocer todo lo que necesitas saber, **ponte cómodo**, porque este documento va para largo. Así que, sin más dilación, comencemos."
                ],
                c2: [
                    "Ahora que sabemos de qué trata el tema, empecemos por lo básico: **¿qué necesitas?** Debes tener claro que **montar un servidor casero puede ser costoso**, con precios que van desde los **300 € hasta más de 1000 €**, así que es importante **definir bien tus necesidades**.",
                    "Existen dos formas de montar tu propio servidor: puedes optar por uno **premontado de marca**, como **Synology, QNAP o Asustor**, o **construir uno personalizado** ensamblando tú mismo las piezas desde cero; ambas opciones tienen **ventajas e inconvenientes**, y la elección dependerá de tus necesidades específicas.",
                    "Si buscas **simplicidad** y cuentas con un **presupuesto ajustado**, lo más recomendable es elegir un **servidor de marca**. Este tipo de NAS está pensado para quienes quieren un **pequeño servidor doméstico** destinado a **ver películas ocasionalmente**, **almacenar fotos, vídeos y documentos** sin complicarse con el montaje físico. Aunque **no son la opción más barata**, son *plug and play*: **basta con encenderlos** y en menos de media hora tendrás un **servidor funcional**, incluso con **opciones de redundancia para mayor seguridad**."
                ],
                c3: [
                    "Si eres una persona a la que le gusta **“cacharrear”** o necesitas algo más **personalizado**, un **servidor customizado es para ti**; es ideal si tienes una **biblioteca de películas grande**, necesitas **potencia para manejar archivos pesados**, quieres **ejecutar máquinas virtuales**, montar un **servidor de juegos** o desplegar **servicios específicos para proyectos personales**.",
                    "Aunque un servidor customizado **requiere más trabajo inicial**, suele ser **más económico a largo plazo** que uno premontado, y además es **más escalable**, ya que puedes **añadir o mejorar componentes** según lo necesites, algo que no es tan fácil con los **servidores de marca**, cuya **capacidad de mejora es limitada**."
                ],
                c4: [
                    "Como recomendación personal, quiero aclarar que es **complicado definir exactamente cuánto deberías invertir en tu servidor**, ya que esto depende principalmente de la **cantidad y tipo de información** que quieras almacenar.",
                    "En realidad, el **hardware básico (procesador, placa base y RAM)** puede resultar bastante económico, sobre todo si sabes **dónde buscar equipos de segunda mano**. De esta forma puedes conseguir un sistema **potente y duradero** con poca inversión inicial.",
                    "En cuanto a la elección del procesador, mi recomendación es optar por Intel de la **11th Gen o 12th Gen**, que ofrecen un buen equilibrio entre rendimiento y estabilidad. Aunque las **13th Gen y 14th Gen** también son viables, no las recomiendo tanto para un servidor 24/7 debido a problemas de *degradación de los chips* ocasionados por un uso de voltajes extremos, lo cual puede reducir su vida útil y generar fallos a largo plazo. Para AMD, recomiendo especialmente las **series 3000 y 5000**, evitando en estas últimas las versiones con *gráficos integrados*, ya que presentan limitaciones en PCI-Express y menor caché. Si tu presupuesto lo permite o encuentras buenas ofertas, las **series 7000 y 9000** son todavía mejores opciones, ya que además de estar fabricadas en arquitecturas más modernas, cuentan con **28 líneas PCIe en lugar de 24** y con soporte para **PCIe 5.0** en vez de 4.0, lo que las convierte en una alternativa mucho más preparada para un servidor a futuro. Eso sí, también son más costosas, por lo que solo merece la pena dar el salto si tu presupuesto lo permite.",
                    "Lo más costoso, sin duda, van a ser los **discos duros**. Mi recomendación es adquirirlos **nuevos**, o si son de **segunda mano**, comprobar cuidadosamente su estado revisando el **SMART** para asegurarte de que tienen **muy pocas horas de uso**. Recuerda que los discos son la parte más crítica de un NAS, y un fallo en ellos puede significar **pérdida de datos valiosos**.",
                    "En cuanto a la capacidad, lo ideal es invertir en **unidades de 4 TB o más**. De esta forma **aprovechas mejor el espacio** y necesitas **menos discos para almacenar la misma cantidad de datos**. Esto no solo simplifica la configuración de **sistemas RAID**, sino que también **reduce el consumo eléctrico** al haber menos discos en funcionamiento, lo que a largo plazo resulta más eficiente y económico.",
                    "Otro aspecto muy importante a tener en cuenta es la **fuente de alimentación**. Una fuente de baja calidad puede **entregar voltajes inestables**, carecer de protecciones frente a subidas de tensión e incluso **no ofrecer la potencia real prometida**. Esto no solo pone en riesgo tu hardware, sino que también puede derivar en **fallos graves o daños irreversibles**. Por eso es fundamental invertir en una fuente de buena calidad y con certificación.",
                    "En conclusión, no deberías preocuparte tanto por el **procesador, la placa base o la RAM**, ya que estos componentes pueden conseguirse fácilmente y a buen precio. Lo realmente crítico es contar con una **fuente de alimentación fiable** y unos **discos duros de calidad**, porque al final **el hardware siempre se puede reemplazar, pero tus datos no**."
                ],
                c5: [
                    "En mi experiencia personal, suelo recomendar **procesadores Intel antes que AMD en servidores**. Esto no significa que AMD no sea una buena opción —de hecho, ha mejorado muchísimo en los últimos años—, pero hay varias razones por las que creo que **Intel ofrece ventajas importantes**, especialmente en entornos caseros.",
                    "La primera razón es el **soporte extendido en Linux**. Desde sus inicios, Intel ha sido el estándar dominante y siempre ha contado con **mejor compatibilidad y estabilidad** en sistemas Linux, tanto por parte de grandes empresas como de la comunidad. Aunque AMD ha avanzado mucho en este aspecto, Intel todavía mantiene cierta ventaja.",
                    "La segunda razón es la **eficiencia energética en reposo**. Los procesadores Intel cuentan con más **estados C** (C-States) que AMD, lo que les permite entrar en modos de bajo consumo mucho más profundos. En mi propio servidor, el procesador puede llegar a consumir **menos de 1 vatio en ralentí**, lo cual es espectacular para un equipo que estará **encendido 24/7**.",
                    "La tercera razón es la **conectividad gracias a PCI Express**. En mi caso utilizo un procesador de **12th Gen (Alder Lake)**, que ofrece **20 líneas PCIe 5.0**. Esto es clave porque cada nueva versión de PCIe no solo aumenta la velocidad, sino que también permite **duplicar la equivalencia de carriles**. Por ejemplo, **una sola línea PCIe 3.0 equivale al ancho de banda de dos líneas PCIe 2.0**. De ahí que sea recomendable contar con **muchos carriles disponibles** o con una **versión alta de PCIe**, ya que eso se traduce en **más dispositivos y mayor flexibilidad** sin limitar el rendimiento. Ahora bien, si piensas adquirir un procesador **AMD de la serie 7000 o superior**, estos ofrecen **28 líneas PCIe 5.0**, es decir, **8 líneas más que los Intel de 12th, 13th y 14th Gen**. En la práctica, esto significa incluso mayor conectividad y ancho de banda disponible para tarjetas gráficas, controladoras de almacenamiento o tarjetas de red de alto rendimiento, superando a Intel en este apartado.",
                    "La cuarta razón es la **gráfica integrada**. Los procesadores Intel incluyen **Intel Quick Sync**, una tecnología de transcodificación de vídeo que marca una enorme diferencia en **servidores multimedia**. Gracias a ella, la reproducción y conversión de películas es **mucho más eficiente** que con soluciones integradas de AMD. No obstante, esto **no aplica a modelos con sufijo “F” en Intel** (ni a procesadores AMD sin gráfica integrada), ya que en esos casos **no podrás sacar vídeo por los puertos de la placa base**. Eso significa que tendrás que gestionarlo todo **de manera remota** o añadir temporalmente una tarjeta gráfica dedicada si necesitas salida de vídeo local.",
                    "En definitiva, mi recomendación se basa en estas cuatro razones: **mejor soporte en Linux, menor consumo en reposo, buena conectividad con PCIe (aunque hoy AMD 7000+ es superior) y la ventaja de Quick Sync**. Dicho esto, la elección siempre dependerá de tus necesidades y preferencias, y AMD puede ser igualmente una buena alternativa en muchos escenarios."
                ],
                c6: [
                    "Ahora que más o menos tienes claro qué es lo que quieres o necesitas, veamos lo que debes saber antes de empezar a comprar los componentes de tu servidor; esto aplica principalmente a los servidores personalizados, aunque también es útil para los servidores premontados."
                ],
                c7: [
                    "**Empecemos por los discos duros**. Más allá de la parte técnica, lo importante es entender las **tecnologías de grabación** que usan para almacenar datos. En los **discos mecánicos** la información se guarda de forma **magnética**, y existen dos métodos principales.",
                    "Los más comunes son **CMR** (*Conventional Magnetic Recording*) y **SMR** (*Shingled Magnetic Recording*). También está **PMR**, pero es básicamente lo mismo que CMR. La diferencia es sencilla: **CMR** escribe en **pistas separadas**, mientras que **SMR** lo hace en **pistas parcialmente superpuestas**.",
                    "En SMR, las pistas se colocan como **tejas de un tejado**. Esto implica que, si quieres modificar datos, el disco debe **borrar y reescribir varias pistas**, a diferencia de CMR donde se accede directamente a cada una."
                ],
                c8: [
                    "Esta diferencia hace que **CMR** sea mucho más **rápido y eficiente**, ya que permite escribir y reescribir sin pasos adicionales. En cambio, **SMR** resulta **más lento** en tareas con escritura aleatoria porque necesita **borrar y reescribir pistas superpuestas** antes de grabar la nueva información.",
                    "Por eso, la **desventaja principal de SMR** es su bajo rendimiento en escrituras intensivas. Sin embargo, en usos **secuenciales** —como **almacenar películas, copias de seguridad o datos poco modificables**— puede ser una **opción más económica**. Yo mismo llegué a comprar **4 discos SMR de 4 TB** por **100 € cada uno**, cuando los **CMR** equivalentes costaban unos **150 €–160 €** cada uno.",
                    "Mi **recomendación personal** es elegir siempre **CMR** por su **mejor rendimiento y versatilidad**. Aun así, si encuentras **SMR a muy buen precio** y tienes claro que los usarás para **almacenamiento que apenas cambia** (multimedia, backups, etc.), también pueden ser una **alternativa válida**.",
                    "Además de la tecnología de grabación, también influye el **medio interno** del disco: algunos modelos están sellados con **aire** (la misma mezcla que respiramos), mientras que otros se llenan con **helio**. El helio se utiliza en discos de gran capacidad (a partir de 8 TB) porque al ser más ligero **reduce la fricción, permite añadir más platos en el mismo espacio y mejora la refrigeración**. El problema es que el **helio acaba filtrándose**, ya que es el segundo elemento más pequeño de la tabla periódica. Esto significa que, en la práctica, los discos de helio suelen **fallar al cabo de pocos años**, normalmente justo después de expirar la garantía (3–5 años). Por eso, salvo que necesites expresamente mucha capacidad y controles bien los reemplazos, **no recomiendo usar discos con helio en un servidor doméstico**."
                ],
                c9: [
                    "Los **SSD (unidades de estado sólido)** son una **tecnología relativamente nueva** si los comparamos con los discos duros mecánicos tradicionales; aunque la mayoría de la gente se fija únicamente en las **velocidades de lectura y escritura secuenciales** que anuncian los fabricantes, existen **muchos otros factores que influyen en el rendimiento y la calidad real** de un SSD.",
                    "Además de las velocidades secuenciales, hay que tener en cuenta las **velocidades de lectura y escritura aleatoria (random)**, que son especialmente importantes para el **uso diario del sistema operativo y las aplicaciones**; también es fundamental saber si el SSD incluye **memoria caché (DRAM o HMB)**, cuál es su **durabilidad (TBW, terabytes escritos)**, el tipo de **controlador** que integra, y por supuesto, el **tipo de chip de memoria** que utiliza para almacenar los datos.",
                    "En este sentido, el **tipo de chip influye enormemente en el rendimiento, la fiabilidad y la vida útil** del SSD: existen tecnologías como **SLC** (más rápida y duradera), **MLC**, **TLC** y **QLC** (más económicas pero menos resistentes); además, **la empresa que fabrica estos chips también importa**, y un caso destacado es el de **YMTC**, un fabricante chino que ha superado a marcas líderes utilizando una tecnología patentada llamada **Xtacking 3.0**, que permite **velocidades y eficiencia superiores** gracias a una arquitectura innovadora que **separa la lógica y la memoria en dos capas independientes**; actualmente, la **opción más recomendada en relación calidad-precio** son los **chips TLC**, especialmente los modelos de **232 capas de YMTC**, que en mis pruebas no solo han superado en rendimiento a gran parte de la competencia, sino que además **funcionan a temperaturas más bajas** y ofrecen una **durabilidad sorprendente**, **triplicando la vida útil estimada** por el fabricante y manteniéndose totalmente operativos, **algo crucial en servidores donde la fiabilidad es una prioridad absoluta**.",
                    "Dejo aquí un par de **videos** donde se dictan todos los puntos que he mencionado anteriormente. El video está exclusivamente en **español**, aunque se pueden **activar los subtítulos** si llegas a necesitarlo:"
                ],
                c10: [
                    "En muchas configuraciones, especialmente en servidores caseros o PCs destinados al almacenamiento, puede que necesites conectar más unidades SATA de las que tu placa base permite por defecto; para estos casos existen los **adaptadores PCI-Express a SATA**, que te permiten añadir más puertos SATA aprovechando una ranura PCIe libre.",
                    "Estos adaptadores se conectan generalmente a un puerto **PCI-Express 3.0 x1**, lo cual tiene una limitación importante de ancho de banda: este tipo de conexión ofrece un **máximo teórico de unos 985 MB/s (8 Gbps)**, que debe repartirse entre todos los puertos SATA que tenga la tarjeta."
                ],
                c11: [
                    "Para ponerlo en perspectiva, una unidad conectada a un **puerto SATA III (6 Gbps)** puede alcanzar velocidades de hasta **550–600 MB/s**; por lo tanto, si usas un **adaptador PCIe 3.0 x1 con 4 puertos SATA**, esos 985 MB/s teóricos se compartirán entre todas las unidades, lo que significa que si accedes a las cuatro a la vez, **cada una podría estar limitada a poco más de 240 MB/s**, o incluso menos en condiciones reales.",
                    "En cambio, los **conectores SATA integrados en la placa base** suelen estar mejor optimizados: los fabricantes los conectan directamente al chipset o al controlador del procesador, asegurando que **cada puerto tenga su ancho de banda completo**, algo crucial para configuraciones exigentes o con unidades rápidas.",
                    "Por eso, aunque los adaptadores PCIe a SATA son útiles, es fundamental tener en cuenta **su limitación de velocidad**, especialmente si planeas usarlos con varias unidades SSD o necesitas **alto rendimiento sostenido**; para tareas menos exigentes —como backups o almacenamiento multimedia— **pueden ser una solución perfectamente válida**.",
                    "Entonces, si tenías en mente comprar uno de estos adaptadores, asegúrate de revisar tanto **la interfaz PCIe** que usa como **el chip controlador** que incorpora; la mayoría utilizan **controladores ASMedia** y conocer el modelo exacto (por ejemplo, **ASM1061 o ASM1166**) te ayudará a prever el rendimiento. También existen versiones con **conectores PCIe x4** que permiten mayor ancho de banda, aunque son menos comunes y más costosas."
                ],
                c12: [
                    "La **placa base** es, sin duda, el **esqueleto de cualquier servidor**; conocerla bien es lo más importante que puedes hacer, ya que absolutamente todo se conecta a ella. Si por algún motivo la placa no está bien diseñada o presenta carencias de conectividad o rendimiento, **será el primer y mayor cuello de botella que tendrás** en tu servidor.",
                    "Lo más recomendable antes de comprar una placa base es **leer detenidamente el manual que proporciona el fabricante**; ahí se detalla cómo se distribuye y transmite el **ancho de banda interno**, qué puertos se conectan al chipset, cuáles van directamente al procesador, y qué limitaciones físicas o técnicas tiene la placa base.",
                    "En un servidor, **la conectividad y la capacidad de expansión son clave**. Si el **chipset** de la placa base no proporciona suficiente ancho de banda para todos los puertos disponibles, se produce un fenómeno bastante común en placas económicas: **algunas conexiones se anulan o reducen su velocidad cuando otras están en uso**, lo que genera problemas de rendimiento o compatibilidad.",
                    "Un ejemplo típico de esto se da con los **puertos M.2** para SSD: muchas placas base incluyen dos conectores M.2, pero sólo uno de ellos —generalmente el superior— **funciona a velocidad completa**, mientras que el segundo comparte ancho de banda con **puertos SATA**; en estas configuraciones, **si usas el segundo M.2, puedes perder uno o varios puertos SATA**, ya que el sistema desactiva uno para habilitar el otro automáticamente.",
                    "Este tipo de situaciones suele ocurrir en **placas base más económicas** que utilizan chipsets limitados en líneas PCIe y otras interfaces. Aunque a primera vista parezca que tienen muchas conexiones, **no todas funcionan simultáneamente al máximo rendimiento**. Esto puede pasar desapercibido al principio, pero se convierte en un problema serio cuando necesitas ampliar tu servidor."
                ],
                c13: [
                    "En estas 2 imagenes se puede observar como se reparten las lineas PCI-Express desde el procesador hasta el chipset, como entre diferentes gamas de chipsets cambian las configuraciones y los fabricantes juegan con las opciones que el procesador les permite. **Normalmente un chipset de gama superior suele incluir mas conectividad**, por lo que es lo idoneo para un servidor donde querremos conectar muchos dispositivos.",
                    "Por todo esto, elegir una **placa base adecuada es probablemente la decisión más crítica al montar un servidor**. Es preferible invertir un poco más en una placa con **mejor chipset, mayor conectividad y mayor soporte de expansión**, que te permita crecer sin tener que reemplazar todo el sistema en el futuro."
                ],
                c14: [
                    "Ya habiendo entendido todo lo anterior, pasemos ahora a la **selección del hardware**. En este apartado quiero hablaros desde mi propia experiencia, mostrando los **componentes que tengo actualmente en mi servidor** y explicando el **porqué de cada elección**. La idea es que, más allá de los aspectos técnicos, podáis ver cómo todo se **interconecta, se organiza en la placa base** y qué **limitaciones potenciales** pueden surgir en el futuro.",
                    "Iré desglosando poco a poco las capacidades de mi servidor y las razones detrás de cada decisión de hardware. Mi objetivo es enseñaros el **equilibrio que busqué entre rendimiento, consumo, coste y flexibilidad**, para que podáis tomar ideas si estáis pensando en montar el vuestro.",
                    "Así que comencemos por lo esencial: **la placa base**."
                ],
                c15: [
                    "La **placa base** es, sin duda, el **componente más importante** a la hora de montar un servidor. Como comentamos anteriormente, es la pieza que **interconecta todo el hardware** y proporciona la **conectividad** necesaria. En otras palabras, es lo que determina qué dispositivos puedes o no conectar al equipo. Por eso, la selección de este componente es **crucial** para definir hasta qué punto queremos un servidor más **personalizado o versátil**.",
                    "En mi opinión, para un **servidor NAS** es fundamental contar con una placa base que ofrezca la **mayor conectividad posible**. Aun así, la elección siempre dependerá de vuestro **presupuesto** y **necesidades específicas**. Si el presupuesto es ajustado, es perfectamente válido optar por gamas inferiores, pero si os lo podéis permitir, recomiendo como mínimo una placa de **gama media o media-alta**. Esto asegura un **buen VRM** para alimentar al procesador de forma estable, además de un **chipset sólido** que evite futuros problemas.",
                    "En cuanto a recomendaciones concretas: en **Intel** me parecen muy acertados los chipsets **Z690** o **Q670** para procesadores de **12ª generación**. En **Ryzen**, recomendaría el **X570** y, si no es posible, un **B550**. Es importante asegurarse de que la placa sea de la **serie 500 en AMD**, ya que si elegimos una inferior perderíamos el **PCIe 4.0**, que resulta clave para mejorar la conectividad y la flexibilidad del sistema. Dicho esto, aunque lo ideal sea mantenerse en la serie 500, si encontramos una placa base de **segunda mano o en oferta** que esté a un precio muy inferior y en buen estado, tampoco hay que dudar en aprovecharla, incluso si no es serie 500. Al final, todo depende del **precio**: lo que realmente hace interesante un producto es la relación entre lo que ofrece y lo que cuesta.",
                    "En mi caso, utilizo una **Gigabyte Z690 DDR4 Gaming X**, una placa de gama media-alta que conseguí de **segunda mano** en un estado impecable por apenas **80 € (250 € nueva)**. Todo funciona perfectamente y hasta ahora no he tenido ningún problema.",
                    "La razón principal por la que escogí esta placa base es su **increíble conectividad**. El chipset **Z690** ofrece muchas posibilidades sin un consumo excesivo. Por ejemplo, esta placa cuenta con **6 puertos SATA3**, ideales para conectar múltiples discos, y además admite hasta **4 SSDs NVMe PCIe 4.0** funcionando sin limitaciones. Eso significa que puedo tener 4 NVMe junto con 6 discos duros a la vez sin comprometer la estabilidad. A esto se suman un **PCIe 5.0 x16** como ranura principal y **2 PCIe 3.0 x4 (en formato x16)**, lo que me permite añadir tarjetas de expansión como una **tarjeta de red 10 Gb**, más NVMe mediante adaptadores o incluso un **adaptador x16 a NVMe x4/x4/x4/x4** (con la debida configuración en BIOS). Todas estas opciones convierten a esta placa en una **base espectacular** para un servidor doméstico muy flexible."
                ],
                c16: [
                    "Contar con un buen **procesador** es fundamental para garantizar el **rendimiento óptimo** de un servidor. La elección dependerá de tus necesidades, pero en mi caso buscaba un equilibrio entre **potencia, eficiencia energética y coste**. Y creo haber encontrado lo que para mí es la opción perfecta.",
                    "El procesador que utilizo es un **Intel i5-12600K**. Al igual que con la placa base, lo conseguí de **segunda mano**, prácticamente nuevo, por unos **90 € (180 € nuevo)**. El dueño original únicamente lo había abierto para verificar que todo estuviera correcto, pero en la práctica estaba precintado. Por ese precio, hacerse con un procesador de **gama media** como este es una auténtica ganga."
                ],
                c17: [
                    "La elección del i5-12600K no fue casual. Pertenece a la **12ª generación de Intel (Alder Lake)**, que ofrece un rendimiento ligeramente superior, y en algunos casos más eficiente, que los **Ryzen 5000**. Pero lo realmente determinante para mí fue la **gráfica integrada Intel UHD 770**. Este chip gráfico cuenta con **dos motores de vídeo**, lo que resulta clave para una función que necesitaba sí o sí: la **transcodificación de vídeo con Jellyfin**. Gracias a estos dos motores, la iGPU es capaz de manejar **dos transcodificaciones simultáneas** con solvencia, algo esencial para mi servidor de películas.",
                    "En cuanto a la CPU en sí, el i5-12600K incluye **6 núcleos de alto rendimiento** y **4 núcleos eficientes**. Sin embargo, yo he optado por **deshabilitar los núcleos eficientes en BIOS**. La razón es la **compatibilidad con Linux**: al desplegar máquinas virtuales, podía encontrar problemas en la asignación de hilos entre núcleos P y E, así que preferí evitar complicaciones y quedarme únicamente con los **6 núcleos y 12 hilos de rendimiento**, que son más que suficientes para un servidor de este tipo.",
                    "Un aspecto muy interesante del i5-12600K es su **configuración de líneas PCI Express**. Este procesador ofrece **20 líneas en total**, combinando **PCIe 5.0 y 4.0**. En chipsets como el Z690, la configuración es peculiar: de esas 20 líneas, **16 son PCIe 5.0** dedicadas al primer conector x16 (generalmente para la GPU), mientras que las **4 restantes se degradan** en la práctica a **8 líneas PCIe 4.0** que van directamente al chipset. Desde ahí, esas líneas se redistribuyen en forma de **conexiones adicionales**: más puertos SATA, NVMe conectados al chipset, e incluso derivaciones a **16 líneas PCIe 3.0**. Este diseño explica por qué la conectividad de esta plataforma es tan amplia y flexible."
                ],
                c18: [
                    "Si buscas alternativas al **Intel i5-12600K**, una opción muy popular y que recomiendo bastante es el **i5-12400** en su versión no F (con gráficos integrados), que en mi caso sería ideal. Sin embargo, si encuentras un **i5-12400F** a muy buen precio, también es una compra excelente, ya que no siempre es necesaria la gráfica integrada. Por último, otra alternativa muy interesante es el **i3-12100** o su versión **12100F**, que a pesar de tener únicamente **4 núcleos y 8 hilos**, son núcleos muy potentes, rápidos y eficientes. Básicamente se trata de un **i5 con 2 núcleos menos**, lo que lo convierte en una opción muy equilibrada y a día de hoy bastante económica.",
                    "En cuanto a AMD, alternativas muy buenas son el **Ryzen 5 5600** o su versión **5600X**, que ofrecen **24 líneas PCIe 4.0** y, combinados con un chipset como el **X570**, proporcionan una conectividad completa con soporte total para PCIe 4.0, múltiples puertos SATA y ranuras M.2. También los chipsets **B550** son una opción equilibrada y más económica. Otros procesadores interesantes son el **Ryzen 5 3600X**, muy vendido en su momento y barato de segunda mano, y el **Ryzen 5 3500X**, que se consigue en AliExpress por menos de 50 € nuevo (originalmente solo para el mercado chino), ofreciendo **6 núcleos y 6 hilos** con conectividad PCIe 4.0 a precio de ganga.",
                    "Además, he hecho un **undervolt de -90 mV** al procesador y lo he **limitado a 100 W de pico**. Configurando correctamente los **estados C**, el consumo en reposo se reduce a apenas **1 W**, mientras que a máxima carga llega a unos **100 W**. Esto lo convierte en una opción no solo potente, sino también muy eficiente.",
                    "Por último, para mantenerlo en temperaturas ideales, lo acompaño con un **disipador Be Quiet! Dark Rock Pro 4**, que conseguí junto con la placa base por **40 € adicionales (80-90 € nuevo)**. Gracias a este disipador, el procesador **no supera los 60 ºC** incluso bajo carga máxima, lo que garantiza un funcionamiento estable y silencioso. Una combinación espectacular de **rendimiento, eficiencia y refrigeración**."
                ],
                c19: [
                    "Después del procesador, lo siguiente más importante es la **memoria RAM**, ya que es el medio en el que el procesador trabaja directamente. En un servidor NAS, la cantidad de memoria que necesites dependerá del uso que quieras darle. A diferencia de un PC orientado a gaming, donde influyen mucho las **frecuencias y latencias**, en un servidor lo que realmente importa es la **capacidad disponible**. Los perfiles XMP o memorias de alta velocidad no marcan una gran diferencia en este contexto.",
                    "En mi caso particular, utilizo **ZFS** como sistema de archivos principal, y este tiene la particularidad de que cuanto más RAM tengas, mejor rendimiento obtendrás. ZFS utiliza la memoria para cachear datos de lectura y escritura, por lo que disponer de más RAM se traduce en un sistema más ágil y eficiente. No es estrictamente necesario tener mucha, pero sí es cierto que **ZFS se beneficia enormemente de una mayor capacidad de memoria**.",
                    "Podemos dar algunas cifras de referencia. Si el servidor solo se usará para un almacenamiento básico con un sistema de archivos como **EXT4** y un RAID sencillo, con apenas **8 GB de RAM** será más que suficiente, ya que el sistema probablemente solo consuma entre 1 y 2 GB. Si además quieres **crear máquinas virtuales** para pequeños proyectos, entonces lo recomendable serían **16 GB**, ya que cada máquina (Windows o Linux) puede requerir al menos 4 GB asignados. Y si, como yo, quieres ir un paso más allá, con **32 GB de RAM** tendrás margen para ejecutar múltiples máquinas virtuales, numerosos microservicios con Docker o Kubernetes, aprovechar al máximo la caché de ZFS, e incluso utilizar plugins como **Folder2RAM**, que almacenan en memoria datos temporales para reducir escrituras en el medio principal. Eso sí, los 32 GB encarecen bastante el presupuesto, y en la mayoría de casos no son realmente necesarios."
                ],
                c20: [
                    "Uno de los componentes de los que menos se suele hablar al montar un PC o servidor es la **Fuente de Alimentación**, y sin embargo es más importante de lo que parece. Al fin y al cabo, es la que da energía a todo el hardware, y si falla puede **no solo dañar los componentes, sino incluso suponer un riesgo para nosotros**. Una **fuente de mala calidad**, sin protecciones adecuadas o de construcción pobre, puede **sobrecalentarse, fallar prematuramente e incluso llegar a explotar**.",
                    "Por eso considero crítico montar una **fuente certificada**, al menos con **80 Plus Bronce**. ¿La razón? Un servidor va a estar encendido *24/7*, así que cuanto más eficiente sea la fuente, menos energía desperdiciará en forma de calor. Además, con una fuente certificada tienes la garantía de que **los vatios que promete son los que realmente puede entregar**, a diferencia de muchas genéricas que anuncian 500W y apenas aguantan 300W antes de dar problemas. Aquí, sin duda, recomiendo **invertir en una buena fuente**.",
                    "Eso sí, se puede ahorrar comprando una de segunda mano siempre que sea de calidad y no tenga un uso excesivo. Por ejemplo, modelos como la **Corsair RM850X** vienen con hasta 7 años de garantía y pueden durar fácilmente 10, lo que significa que compras una vez y te olvidas. Además, elegir una fuente con **margen de potencia** te dará tranquilidad de cara a futuras ampliaciones.",
                    "En mi caso, opté por una fuente nueva: una **Nox Urano VX650** certificada 80 Plus Bronce, que conseguí en Amazon por unos 50€. Hasta ahora funciona perfectamente, no se calienta y no me ha dado un solo fallo. Y para cerrar este punto, quiero recalcar algo: mucha gente piensa que la fuente modular es imprescindible, pero **no es realmente necesario pagar más por ello**. Si tienes un presupuesto ajustado, mejor evitarlo, ya que con una **buena gestión del cableado** y una **caja amplia** puedes organizar los cables sin problemas. Al final, casi nunca quitamos más que el de la gráfica, así que **pagar el extra por modularidad no siempre merece la pena**."
                ],
                c21: [
                    "El **almacenamiento** de un servidor NAS es sin duda una de sus piezas más importantes, ya que será lo que limite directamente la **capacidad total** y el **uso real** que podamos darle. Conviene recordar que un NAS no es simplemente un ordenador con discos conectados a la red, sino que su almacenamiento debe estar pensado para la **redundancia**, la **fiabilidad** y la **velocidad de acceso**.",
                    "En mi caso personal, dispongo de cuatro discos duros Western Digital Red de 4TB cada uno, pero del tipo **SMR**, que los adquirí por error sin saberlo. Para poder aprovecharlos de forma segura los configuré en ZFS en un esquema equivalente a RAID10. Aunque los cuatro discos suman 16TB brutos, en la práctica el sistema operativo solo ve 8TB, ya que dos trabajan en striping y otros dos en espejo. Esto me da el equilibrio que necesito entre **rendimiento** y **redundancia completa**. ¿Y por qué no utilizo un RAID5 (o su equivalente en ZFS, RAIDZ1)? La respuesta está en las limitaciones de los discos SMR. Estos tienen un rendimiento muy pobre en escrituras aleatorias, y durante una reconstrucción con paridad el sistema obliga a los discos a trabajar al **100% en lectura y escritura**. El proceso es tan lento que en muchos casos el sistema interpreta que los discos en buen estado están dañados y cancela la recuperación. De hecho, no son pocos los usuarios que han reportado **pérdidas totales de datos** por intentar RAID5 con SMR. Por eso opté por RAID10: aunque pierda capacidad, gano en **seguridad** y **estabilidad**, evitando el **riesgo de quedarme sin nada** en caso de fallo.",
                    "Aparte de este almacenamiento principal, también tengo en el servidor una configuración en espejo de **2 SSD SATA de 2TB** cada uno, cuya función es almacenar los **datos de los usuarios** que se conectan al NAS. Cada usuario dispone de su carpeta personal, algo similar a lo que ocurre con servicios como Google Drive, de modo que cualquier archivo privado o personal se guarda aquí. El uso de SSD es clave porque son más rápidos que los discos mecánicos, y dado que normalmente aquí se gestionan **pequeños archivos**, contar con SSD asegura accesos mucho más ágiles y eficientes.",
                    "Finalmente, dispongo de un tercer conjunto de almacenamiento formado por **2 SSD NVMe PCI Express 4.0 de 1TB** cada uno, también en espejo. Este conjunto está dedicado a **máquinas virtuales** y a **microservicios Docker**, por lo que la velocidad es crítica: las máquinas virtuales arrancan de forma rápida y responsiva, mientras que los microservicios pueden desplegarse y apagarse con gran rapidez. Además, gracias al espejo, mantengo **redundancia total**, lo que significa que aunque uno de los discos falle el sistema seguirá funcionando sin problemas. Estos SSD, de la marca Kingspec, montan chips **YMTC X-Tacking 3.0**, muy fiables y eficientes, que me aseguran un buen rendimiento sin riesgo de fallos a corto o medio plazo.",
                    "En cuanto al coste, los **4 discos duros** me costaron nuevos **400€** en total, los **SSD SATA** unos **120€**, y los **SSD NVMe** alrededor de **100€**."
                ],
                c22: [
                    "Por último, hablemos del **gabinete** o **torre**, que según el país recibe uno u otro nombre. Esta pieza también es bastante importante en un servidor NAS, ya que nos permite gestionar adecuadamente el **airflow**, la **colocación correcta de los discos** y una **buena organización del cableado**. En un NAS solemos disponer de varios discos, y hoy en día no es tan común encontrar cajas con muchas bahías grandes, aunque aún existen algunas opciones con buenos **accesorios** y **precios razonables**.",
                    "En mi caso personal, utilizo una **Antec P101 Silent**, una caja grande y algo pesada, pero muy completa y más económica que otras alternativas. Cuenta con filtros antipolvo tanto en la zona de la fuente de alimentación como en el frontal, además de **4 ventiladores integrados**. Estos ventiladores no pueden controlarse por PWM ni por software, solo ofrecen tres modos (apagado, lento y rápido) que se gestionan con un interruptor junto al botón de encendido. Dispone también de **8 bahías de 3.5”** situadas frente a tres de los ventiladores, lo que asegura una refrigeración directa y eficiente de los discos. Adicionalmente, soporta placas base ATX completas (aunque no E-ATX, algo que en este contexto no es relevante) y cuenta con **aislamiento acústico** gracias a un acolchado de espuma en los paneles laterales, lo que ayuda a absorber vibraciones y reducir el ruido. Esto se traduce en un funcionamiento mucho más silencioso, ideal para un servidor encendido 24/7.",
                    "Como alternativas, también consideré la **Fractal Design Define R5**, prácticamente idéntica a la Antec pero con mejor construcción y un precio más alto. Sus sucesoras, la Define R6 y la Define 7, son opciones igualmente válidas. Dado que un gabinete no sufre desgaste salvo golpes o faltas de piezas, recomiendo **buscar en el mercado de segunda mano** para ahorrar costes. Sin embargo, en mi caso no encontré disponibilidad y terminé comprando la Antec P101 Silent nueva por unos **100€**. Estoy satisfecho con la compra: es robusta, bien construida y ofrece mucho espacio para gestionar el cableado cómodamente.",
                    "Otra opción interesante es la **Fractal Design Node**, que representa un enfoque más compacto y se asemeja a los NAS de marca como Synology, QNAP o Asustor. Estas cajas están pensadas para placas base **micro ATX** y ofrecen un buen soporte para discos, estando específicamente diseñadas para montarte un NAS customizado en formato reducido. No obstante, suelen ser un poco más caras, por lo que personalmente no las recomiendo si tu presupuesto es ajustado, salvo que encuentres una buena oferta."
                ],
                c23: [
                    "Bien, ya casi hemos llegado al final de esta guía. Tras dejar todo el **hardware** preparado, llega el turno del **software**, probablemente la parte menos emocionante pero igualmente esencial. Para este proyecto voy a utilizar **OpenMediaVault 7**, que nos ofrece una interfaz gráfica bastante amigable para la gestión del servidor. Sin embargo, es importante señalar que, aunque esta interfaz facilita mucho las cosas, también será necesario recurrir a la **terminal** para configurar aspectos más específicos, como la gestión de **ZFS** o la instalación de servicios adicionales como **Docker**. En definitiva, aunque pueda parecer la parte más perezosa del proceso, aquí es donde realmente daremos vida al hardware y lo convertiremos en un servidor casero **potente y flexible**."
                ],
                c24: [
                    "Seguramente te estés preguntando por qué elegí **OpenMediaVault** en lugar de otras soluciones populares como **TrueNAS Core**, su sucesor **TrueNAS Scale** o incluso **Unraid**. La razón principal es sencilla: buscaba una alternativa **open source**, estable y sin necesidad de pagar licencias. Unraid, por ejemplo, es un sistema muy interesante y fácil de manejar, pero es de pago, y en mi caso prefiero evitar costes adicionales en software siempre que sea posible. Además, su característica más diferenciadora —la gestión de discos sin RAID, con volúmenes totalmente independientes que incluso pueden usarse fuera del sistema— también está disponible hoy en día en OpenMediaVault, lo que elimina gran parte de la ventaja exclusiva que ofrecía.",
                    "En cuanto a **TrueNAS Core**, lo utilicé durante más de un año y debo reconocer que es **muy robusto**, especialmente en entornos donde buscas fiabilidad absoluta con **ZFS**. Sin embargo, su mayor limitación es que está basado en **FreeBSD**, un sistema potente pero con menos soporte y compatibilidad que Linux. Precisamente por eso surgió **TrueNAS Scale**, pensado para sustituir a Core y construido sobre **Debian**. Este nuevo enfoque ha ganado mucha popularidad gracias a la enorme comunidad de Linux y al soporte activo de iXsystems, pero personalmente todavía no lo recomendaría para un entorno doméstico: algunos usuarios han reportado problemas graves con ZFS que incluso han derivado en pérdida de datos, y además la forma en que gestionan los contenedores —recientemente pasaron de Kubernetes a Docker por petición de la comunidad— no me convence. Yo prefiero un enfoque más flexible y **personalizado con Docker Compose**, en lugar de depender de una tienda de aplicaciones preconstruidas que limitan las posibilidades de configuración.",
                    "Otro aspecto importante es que **TrueNAS Scale** no es tan configurable como me gustaría. Su sistema está diseñado para protegerse de modificaciones profundas, hasta el punto de impedir comandos como `apt update` desde la terminal, argumentando que pueden desestabilizar el sistema. Esto puede ser positivo para quienes buscan simplicidad, pero en mi caso supone una limitación innecesaria. Prefiero tener control total, incluso si eso implica mayor responsabilidad. Por todas estas razones, terminé moviéndome a **OpenMediaVault**, que me permite usar **ZFS** igual que en TrueNAS, pero con la ventaja de la flexibilidad, la personalización y sin los inconvenientes de licencias de pago o restricciones a nivel de sistema operativo."
                ],
                c25: [
                    "Ahora que ya tenemos claro qué sistema operativo vamos a utilizar, es momento de pasar a la **configuración inicial de OpenMediaVault**. Personalmente lo recomiendo mucho: es un sistema operativo muy abierto, configurable y personalizable, y parte de su fortaleza viene de que está basado en **Debian**, la distribución de Linux más utilizada a nivel mundial. Si aún no lo conocías, merece la pena echarle un vistazo.",
                    "En este punto no vamos a detenernos en explicar su **instalación**, ya que sería demasiado extenso y existe abundante documentación y videotutoriales en Internet para guiarte en ese proceso. Aquí comenzamos directamente tras la instalación, cuando el sistema ya ha arrancado y tienes acceso a la terminal como `root`.",
                    "Lo primero sería actualizar el sistema con un `apt update`, pero para simplificar este paso he creado un **script en mi GitHub** que automatiza toda la preparación inicial. Con un solo comando podrás:",
                    [
                        "Actualizar el sistema operativo, instalar paquetes necesarios y eliminar los obsoletos.",
                        "Instalar **Docker** directamente desde el repositorio oficial.",
                        "Instalar **fastfetch**, una pequeña herramienta para monitorizar el sistema desde la terminal.",
                        "Instalar **OMV-Extras**, imprescindible para ampliar las funcionalidades de OpenMediaVault.",
                        "Crear dos grupos iniciales (*Administradores* y *Usuarios*) que luego puedes mantener o eliminar según tus necesidades."
                    ],
                    "Para ejecutarlo basta con lanzar el siguiente comando en la terminal:",
                    "`wget -O - https://raw.githubusercontent.com/galvezsh/omvsetup/master/configure.sh | bash`",
                    "Una vez finalizado el proceso, lo recomendable es **reiniciar el sistema**. Con eso, dejamos la base lista y podremos continuar con la configuración en el siguiente punto."
                ],
                c26: [
                    "Una vez hemos actualizado el sistema operativo y reiniciado la máquina, podrías pensar que ya tienes el sistema totalmente al día, pero aún falta un paso crucial. Al instalar **OpenMediaVault-Extras**, se habilita la posibilidad de añadir más paquetes, lo que hace que al volver a ejecutar `apt update` aparezcan nuevas actualizaciones. Si no ves nada nuevo de inmediato, no te preocupes, a veces tarda un poco en refrescar los repositorios.",
                    "Antes de seguir, es necesario actualizar el **kernel**, la pieza más importante del sistema operativo. Las versiones más modernas del kernel (como la 6.12 o superiores) aún no son totalmente compatibles con **ZFS** ni con **KVM**. Para controlarlo, instalamos el plugin **openmediavault-kernel**. Desde *Sistema → Kernel* podrás gestionar las versiones disponibles. Seguramente verás el **6.1** (el original) y un kernel más moderno 6.12 o superior. Lo que hacemos es **eliminar** este kernel más moderno y, a continuación, instalar el **Proxmox kernel 6.8**, marcándolo como **kernel por defecto**. Utilizamos específicamente el kernel 6.8 porque es el último kernel que se ofrecía en Proxmox 8 y, aunque existe el 6.11, no lo he probado personalmente. Para evitar posibles problemas de compatibilidad con ZFS y KVM, me quedo en 6.8, que he testeado personalmente, no me ha dado ningún fallo y, además, no hay cambios relevantes que obliguen a saltar a kernels más modernos. Si todo está bien, al reiniciar tu sistema ya funcionará con el kernel 6.8, garantizando compatibilidad total con ZFS y KVM."
                ],
                c27: [
                    "Podemos revisar el kernel actual del sistema a traves de *Diagnostico → Información del sistema.*"
                ],
                c28: [
                    "Con el kernel listo, es momento de instalar los plugins recomendados. Personalmente sugiero los siguientes:",
                    [
                        "**openmediavault-kvm**: para gestionar máquinas virtuales de forma nativa.",
                        "**openmediavault-zfs**: imprescindible para trabajar con ZFS.",
                        "**openmediavault-sharerootfs**: permite compartir el sistema de archivos raíz si lo necesitas.",
                        "*(Opcional)* **openmediavault-diskstats**: útil para monitorizar estadísticas de los discos.",
                        "*(Opcional)* **openmediavault-hosts**: para editar directamente el archivo `/etc/hosts` desde la interfaz."
                    ],
                    "Una vez completada la instalación de estos plugins y con el kernel 6.8 correctamente configurado, el sistema estará listo para pasar al siguiente punto: **la configuración de ZFS**."
                ],
                c29: [
                    "Una vez que tengamos instalado el plugin de ZFS, el siguiente paso será configurar las *pools*. Una *pool* no es más que una agrupación de discos gestionados por ZFS, donde los datos se organizan y distribuyen internamente.",
                    "Para crear una *pool*, debemos ir a la sección **Almacenamiento**, donde aparecerá una nueva categoría llamada **ZFS**. Dentro de esta sección, pulsamos en **Añadir → Añadir pool**, lo que abrirá una ventana con diferentes campos a configurar: **nombre**, **tipo de pool**, **dispositivos**, **punto de montaje**, **alias de dispositivo** y algunas opciones adicionales como forzar la creación de la pool, forzar un ashift y usar compresión."
                ],
                c30: [
                    "Si, por ejemplo, queremos crear una *pool* con dos discos en modo espejo (cada disco actúa como copia del otro), rellenamos primero el **nombre**, luego seleccionamos el **tipo de pool → Espejo**, y a continuación elegimos los **dispositivos**. **Importante**: los discos deben estar vacíos para aparecer como disponibles; en caso contrario, debemos ir a **Almacenamiento → Discos**, seleccionar el disco y borrarlo (recomiendo **borrado rápido** para agilizar el proceso).",
                    "Después de eso, configuramos el **punto de montaje**, que es la ruta donde se montará la *pool*. Personalmente recomiendo algo como: /mnt/nombre_de_pool, para mantener todo bien organizado. En cuanto al **alias del dispositivo**, lo ideal es no tocarlo y dejar que sea por ID, ya que es más fiable.",
                    "Tampoco recomiendo forzar la creación de la *pool*, pero sí sugiero usar un **ashift=12** (óptimo para discos modernos) y habilitar la **compresión LZ4**, que es muy ligera, eficiente y apenas consume recursos, logrando ahorrar espacio de manera inteligente. Con esto ya tendríamos nuestra primera *pool* funcional y redundante.",
                    "En el caso de que queramos configurar algo más avanzado, como una *pool* equivalente a RAID5, en ZFS se utiliza **RAIDZ1**. Simplemente, en el campo **tipo de pool**, elegimos RAIDZ1. Aquí es importante saber que la letra Z hace referencia a la cantidad de discos usados para paridad, de modo que tenemos **RAIDZ1**, **RAIDZ2** y **RAIDZ3**, en función del nivel de redundancia que necesitemos.",
                    "Por último, ¿cómo podríamos crear un **RAID10** o su equivalente en ZFS? Pues resulta que sí se puede hacer y de manera bastante simple, aunque con un enfoque ligeramente diferente. Una *pool* en ZFS está compuesta de varios **VDEVs** (Virtual Devices). Cuando seleccionamos discos al crear una pool, en realidad estamos definiendo un único VDEV, y la *pool* se convierte en un conjunto de VDEVs. Si creamos solo un VDEV no hay problema, pero si queremos simular un RAID10 debemos crear múltiples VDEVs en espejo. Por ejemplo, para montar un RAID10 con cuatro discos como en mi caso con discos Western Digital SMR, primero creamos una *pool* en espejo con dos discos, **y después la extendemos añadiendo otro conjunto de dos discos también en espejo**. El resultado es una *pool* con dos VDEVs en espejo que se combinan, logrando así un RAID10 con redundancia y mayor velocidad, ya que los datos se reparten entre discos y aumenta la capacidad total."
                ],
                c31: [
                    "La gran ventaja de este sistema frente a un RAID10 tradicional es la **flexibilidad de ampliación**. En un RAID10 convencional, una vez creado no se pueden añadir más discos ni quitarlos; solo en configuraciones tipo RAID5 es posible extender, igual que con RAIDZ1 en ZFS. Sin embargo, en ZFS podemos seguir añadiendo nuevos VDEVs en espejo a la *pool* de forma indefinida, lo que nos permite escalar nuestra infraestructura de almacenamiento de manera sencilla y sin las limitaciones rígidas de un RAID10 clásico."
                ],
                c32: [
                    "Una vez que tengamos el sistema de archivos funcionando y nuestras *pools* correctamente configuradas, podremos empezar a crear carpetas y asignar permisos, además de crear usuarios para sus carpetas personales. Lo primero que veremos es cómo asignar permisos a dichas carpetas, algo extremadamente simple pero a la vez crítico en términos de seguridad.",
                    "La manera más eficiente de asignar permisos de forma restrictiva en OpenMediaVault es mediante el uso de **ACLs** (*Access Control Lists* o Listas de Control de Acceso). Estas ACLs son una forma muy intuitiva de definir cómo se administran los permisos sobre carpetas o archivos, determinando qué usuarios o grupos de usuarios pueden leer, ejecutar o modificarlos.",
                    "Menciono el tema de los permisos porque es **vital** limitar el acceso de todos aquellos usuarios no privilegiados o no deseados. La primera regla de la ciberseguridad es clara: impedir que un atacante tenga más acceso del que debería. Por eso, crear y configurar correctamente permisos y usuarios es esencial.",
                    "Lo recomendable es crear usuarios específicos para determinadas tareas. Por ejemplo, un **usuario dedicado a Docker**, con permisos concretos únicamente sobre las carpetas donde se desplegarán los contenedores. Luego, al asignar ese usuario a Docker, nos aseguramos de que solo tenga acceso a esas carpetas específicas. De esta forma, si por algún extraño caso un atacante lograra comprometer un contenedor, no podría escalar permisos ni modificar nada más en el sistema, ya que ese contenedor no se ejecuta como *root*, sino con un usuario de bajos privilegios.",
                    "En OpenMediaVault, la gestión de permisos se hace desde **Almacenamiento → Carpetas compartidas**. Aquí podemos crear nuevos directorios y decidir en qué *pool* de ZFS se van a montar. Después, en cada carpeta compartida disponemos de un icono de administración llamado **ACL**, desde donde podemos asignar permisos de forma muy precisa. Por ejemplo: el propietario (usuario root) puede tener lectura, escritura y ejecución, mientras que el grupo **users** no tiene ningún acceso y otros usuarios tampoco. A continuación, manualmente podemos dar acceso solo a usuarios específicos, como el de Docker, con permisos de lectura y escritura en esa carpeta.",
                    "De esta manera logramos un control granular y altamente seguro, limitando el acceso únicamente a quienes realmente lo necesitan y reduciendo enormemente la superficie de ataque en nuestro sistema."
                ],
                c33: [
                    "Esto, a fin de cuentas, se realiza por una simple razón: **seguridad**. Y es que a nadie le gustaría que un día un atacante consiga más acceso a nuestro servidor más querido, ese en el que hemos invertido tanto tiempo y esfuerzo. Para evitarlo, lo que hacemos es establecer limitaciones de acceso y permisos.",
                    "Es normal que, al aplicar estas restricciones, puedan surgir **problemas**. Por ejemplo, otros servicios al configurarse podrían dar errores de permisos, ya que al quitar los permisos generales también podemos estar quitando permisos necesarios para el propio servicio. En mi caso, durante un tiempo tuve problemas al desplegar **KVM**, ya que al intentar lanzar máquinas virtuales aparecía un error de acceso denegado porque no tenía claro qué usuario necesitaba los permisos para ejecutarlas correctamente.",
                    "Sin embargo, gracias a estos obstáculos estamos superando una barrera de seguridad que muy poca gente menciona, pero que es mucho más importante de lo que creemos. Y es que estas malas configuraciones siempre pueden derivar en una potencial **brecha de seguridad**, sobre todo si luego se despliegan servicios como **Samba**, que permiten compartir carpetas entre usuarios.",
                    "Por ello no nos interesa que un usuario común del servidor tenga privilegios excesivos. Por ejemplo, no debería tener permisos de **superusuario** ni capacidad de ejecutar *sudo*, ya que no lo necesita y además representa un riesgo. Del mismo modo, tampoco debería tener permisos para escribir en microservicios de Docker, lo que podría permitirle modificar una página web, interrumpir la VPN o incluso comprometer todo el sistema."
                ],
                c34: [
                    "Una vez que hemos entendido que no podemos simplemente asignar cualquier permiso a una carpeta, ya estamos preparados para desplegar **microservicios** con Docker. ¿Por qué hablo de microservicios? Porque Docker no es únicamente un sistema para ejecutar contenedores, sino que nos permite desplegar servicios o pequeños programas adicionales en entornos aislados que contienen solo lo esencial.",
                    "Cuando me refiero a un microservicio, hablo de un servicio desplegado con lo mínimo indispensable para funcionar correctamente. Esto puede ser una **página web**, un **servidor de películas**, una **VPN** que nos permita conectarnos remotamente a casa, entre otros muchos ejemplos. Por lo tanto, entender el paso anterior es vital, ya que al desplegar microservicios lo haremos asignando un **usuario no privilegiado** con acceso limitado al sistema, pero con acceso total al directorio donde debe trabajar.",
                    "De esta manera garantizamos que el microservicio pueda funcionar sin problemas en su entorno aislado, pero que no tenga privilegios elevados que representen un riesgo si alguna vez logra escapar del contenedor. Esto es crucial, porque por defecto Docker utiliza el **usuario root** del sistema como usuario dentro del contenedor, lo cual no es una buena práctica de seguridad. Aunque Docker implementa un aislamiento bastante robusto, la posibilidad de que un contenedor pueda comprometer el host siempre existe.",
                    "Por ello es tan interesante la iniciativa de **LinuxServer**, una comunidad que mantiene contenedores preparados para ejecutarse directamente con usuarios sin privilegios. Estos contenedores permiten especificar un usuario de trabajo distinto del root, y están diseñados para que todo funcione de forma fluida sin necesidad de modificar nada internamente.",
                    "En cambio, muchos contenedores tradicionales esperan ejecutarse con root, y si se intenta cambiar el usuario pueden aparecer errores de permisos o fallos porque el contenedor no reconoce al usuario configurado. Esto se convierte en un verdadero dolor de cabeza. Sin embargo, los contenedores de LinuxServer ya están listos para este tipo de configuración y por ello son los que personalmente utilizo y **recomiendo** sin ninguna duda.",
                    "Puedes explorar todos sus contenedores a través del siguiente enlace: [https://www.linuxserver.io/our-images](https://www.linuxserver.io/our-images)"
                ],
                c35: [
                    "En esta imagen podemos ver el archivo de configuración de uno de mis microservicios. En este caso, se trata de un **servidor de películas Jellyfin**, que tengo configurado en mi servidor y funcionando perfectamente sin ningún problema. Lo que observamos aquí es un archivo **Docker Compose moderno** (superior a la versión 3), en el que se definen varios parámetros de configuración esenciales.",
                    "Entre ellos encontramos la **imagen** que queremos utilizar, el **nombre del contenedor**, la política de **reinicio automático** (para que el contenedor se reinicie si ocurre un error), así como los **volúmenes**, que son los puntos de montaje donde se van a ubicar los datos y la configuración.",
                    "El primer volumen corresponde a la carpeta `/config`, que contiene la configuración propia de Jellyfin: sus bases de datos, miniaturas de imágenes, ajustes del servidor, etc. Los tres volúmenes siguientes hacen referencia a mis carpetas de **series**, **películas** y **dibujos animados**. Como puede observarse, estos tienen al final `:ro`, lo cual significa que están montados en **modo solo lectura**. Esta es una medida fundamental de seguridad: el contenedor necesita poder leer los archivos, pero no debe tener permisos de escritura para evitar riesgos innecesarios.",
                    "Si omitiésemos `:ro`, Docker interpretaría automáticamente el volumen como **lectura y escritura**. Esto supondría un peligro, porque si el contenedor llegase a ser comprometido, un atacante podría borrar o modificar nuestras películas y series. Gracias a la configuración de solo lectura, mitigamos este riesgo. Y aún más, si además en el propio sistema limitamos con **ACL** los permisos del usuario *docker user* para que solo pueda leer en esas carpetas (series, películas y dibujos), la seguridad se refuerza todavía más.",
                    "El archivo también define los **puertos** por los que Jellyfin estará disponible, así como las **variables de entorno**. En este caso establezco la zona horaria como `Europe/Madrid`, para que el servidor tenga la hora correcta de España. Además, aparecen `PUID` y `PGID`, que indican el **ID de usuario** y el **ID de grupo** que ejecutarán el contenedor. Esto corresponde al usuario no privilegiado que hemos creado previamente (por ejemplo, *docker user*).",
                    "Para saber qué IDs poner aquí, basta con ejecutar en la terminal el comando `id <nombre_usuario>`, lo que nos mostrará tanto el identificador del usuario como el de su grupo."
                ],
                c36: [
                    "Por último, encontramos opciones adicionales, como la posibilidad de mapear `/dev/dri` para habilitar la **transcodificación de vídeo por hardware**, utilizando los drivers de la GPU integrada, o bien limitar los **recursos** asignados al contenedor, en este caso la memoria. Todo esto hace que la configuración sea **robusta, estable y segura**, cumpliendo con las mejores prácticas."
                ],
                c37: [
                    "Después de haber entendido cómo configurar microservicios en **Docker**, lo siguiente que vamos a ver es cómo **poner en marcha y configurar KVM** para desplegar máquinas virtuales completas. Docker es ideal para levantar pequeños servicios de manera ligera, consumiendo lo mínimo posible. Sin embargo, hay ocasiones en las que necesitamos un **entorno virtualizado completo**, donde podamos emular sistemas operativos enteros. Esto nos permite, por ejemplo, **testear software**, **verificar aplicaciones sospechosas**, ejecutar programas de **Windows** en un sistema **Linux**, o simplemente experimentar con otros sistemas operativos de forma segura y aislada.",
                    "La virtualización con KVM es exactamente la misma base tecnológica que utiliza **Proxmox VE**. La diferencia es que Proxmox ofrece una capa de gestión más amigable y automatizada, mientras que en nuestro caso lo haremos de manera más manual, pero con el mismo motor subyacente: **KVM**.",
                    "Para configurarlo correctamente, el primer paso es crear las **pools**. Al igual que en **ZFS** hablamos de pools de discos, en KVM hablamos de pools de **almacenamiento**. Estas no gestionan discos físicos directamente, sino que definen *dónde estarán ubicadas las imágenes de disco* y los *archivos de las máquinas virtuales*.",
                    "Para ello accedemos al panel de **Servicios → KVM → Pools**. Una vez dentro, podremos crear las pools que necesitemos. En mi caso, tengo imágenes tanto de Linux como de Windows almacenadas en diferentes carpetas, por lo que he creado lo siguiente: una pool dedicada a las **imágenes de Linux**, otra pool para las **imágenes de Windows**, y una tercera pool llamada **máquinas**, que será la que almacene los archivos de las máquinas virtuales que creemos.",
                    "El proceso de creación es muy sencillo: únicamente debemos **asignar un nombre a la pool** y **especificar la ruta de la carpeta** donde estarán los datos. Una vez creadas, estas pools aparecerán inicialmente como *no activas*. Para que KVM pueda utilizarlas, debemos marcarlas como **activas**. En mi caso, he activado las tres, y a partir de ese momento ya quedaron listas para empezar a utilizarlas en la creación de máquinas virtuales."
                ],
                c38: [
                    "Perfecto, ya teniendo creadas las **pools** y listas para usar, lo siguiente que debemos hacer antes de crear la primera máquina virtual es **configurar la red**. En KVM existen principalmente dos formas de configurar la red de nuestras máquinas virtuales. La primera es la que viene por defecto: una especie de **NAT**. Esta opción funciona de manera muy sencilla, ya que lo que hace es mapear las conexiones que llegan al servidor y redirigirlas directamente hacia la máquina virtual interna. Con esta configuración no se asigna una IP propia a la máquina, sino que se simplifica el trabajo, ya que automáticamente todas las peticiones hacia el servidor pueden ser redirigidas a la VM. Es una solución muy *transparente* y práctica para la mayoría de los casos.",
                    "La segunda opción es utilizar **macvtap**. A diferencia del modo NAT, aquí la máquina virtual recibe directamente una **IP propia** dentro de la red local. De esta forma, la VM queda totalmente separada del servidor a nivel de red, funcionando como si fuera un dispositivo independiente dentro de la misma LAN. Esto puede ser muy útil en escenarios donde necesitemos que la máquina virtual sea accesible directamente en la red con su propia dirección IP.",
                    "En cualquier caso, lo único realmente importante es que nuestra máquina virtual tenga acceso a una red. La que viene por defecto en KVM suele estar deshabilitada, así que lo único que tenemos que hacer es **habilitarla** para empezar a trabajar con ella.",
                    "Para hacerlo, debemos ir a la sección **KVM → Redes**, y desde ahí podremos activar la red predeterminada. Una vez activada, ya tendremos la conectividad básica resuelta y podremos pasar a la siguiente fase: crear nuestra primera máquina virtual."
                ],
                c39: [
                    "Ya casi lo tenemos, estamos a un paso de poder desplegar nuestra primera máquina virtual. Sin embargo, antes hay un detalle **crucial** que debemos resolver, porque si has seguido todas las recomendaciones al pie de la letra, es probable que KVM no pueda crear la máquina directamente. ¿Por qué ocurre esto? Muy sencillo: en el apartado de *Permisos y Usuarios*, configuramos de forma estricta los accesos a las carpetas, y eso hace que KVM no tenga los permisos necesarios para trabajar.",
                    "Recordemos que hemos creado dos **pools**: uno para las máquinas y otro para las imágenes. En el caso del pool de *máquinas*, KVM necesita tener permisos de **lectura y escritura**, ya que ahí es donde se guardarán los archivos de cada VM. En cambio, en el pool de *imágenes* con que tenga **lectura** es suficiente, ya que no es necesario que modifique nada en esa carpeta. De hecho, es mejor limitarlo a solo lectura, porque así reducimos riesgos de seguridad y evitamos posibles problemas en el futuro.",
                    "Entonces, ¿qué hay que hacer? Debemos darle permisos al usuario/grupo **libvirt-qemu**, que es el encargado de gestionar las máquinas virtuales en KVM. Para hacerlo, vamos a la sección de **Almacenamiento → Carpetas compartidas**, seleccionamos las carpetas que nos interesan (por ejemplo, la de máquinas) y allí añadimos el usuario **libvirt-qemu** con permisos de lectura y escritura. Después hacemos lo mismo en la carpeta de imágenes, pero en este caso otorgándole únicamente permisos de lectura.",
                    "Un detalle muy importante: si ya tienes archivos dentro de esas carpetas, debes marcar la opción de **recursivo**. De lo contrario, los permisos se aplicarán solo a la carpeta raíz y no a los subdirectorios ni archivos que contiene. Con recursivo te aseguras de que todos los elementos internos hereden los permisos correctamente. Si la carpeta está vacía, no pasa nada por marcarlo igualmente, no afectará a nada.",
                    "Una vez hecho esto, ahora sí, ya tenemos todos los permisos en orden y estamos listos para crear nuestra primera máquina virtual sin ningún problema."
                ],
                c40: [
                    "Ahora sí, ¡estamos listos para crear nuestra primera máquina virtual! Si has seguido todos los pasos anteriores al pie de la letra, no deberías tener ningún problema. Y en caso de que algo falle, no te preocupes: KVM mostrará siempre un error indicando exactamente qué es lo que está ocurriendo, así que no tengas miedo de investigar si en algún momento aparece algún mensaje inesperado.",
                    "Para comenzar, nos dirigimos a **KVM → VMs → Crear VM**. Una vez dentro, encontrarás un pequeño icono que permite habilitar opciones avanzadas. Depende de ti si quieres activarlo o no; personalmente siempre lo activo porque me gusta tener control total sobre lo que estoy configurando.",
                    "Entre las configuraciones básicas se encuentran el **nombre de la VM**, la **arquitectura**, e incluso la opción de pasarle directamente el nombre de tu CPU o personalizarlo. También debemos indicar el tipo de sistema operativo que vamos a instalar: puede ser Debian, Red Hat, Windows, etc. Si tu sistema es moderno (cualquier Linux actual o Windows 10 en adelante), te recomiendo habilitar la opción de **UEFI** para mayor compatibilidad y comodidad.",
                    "Después configuramos los **recursos de hardware**: número de CPUs y memoria RAM. Una buena práctica es asignar entre un cuarto y la mitad de los recursos disponibles. Por ejemplo, si tu servidor cuenta con 6 núcleos y 12 hilos (12 CPUs virtuales), puedes asignar cómodamente 6 CPUs a la VM. En cuanto a la RAM, dependerá del rendimiento que esperes y del uso que le vayas a dar.",
                    "Opcionalmente puedes añadir **sonido** o incluso un **TPM 2.0** si planeas instalar Windows 11. En cuanto a la pantalla virtual, verás dos opciones: *VNC* y *SPICE*. VNC es más amigable y con más soporte, aunque un poco más lenta. SPICE, en cambio, es más rápido y ligero, pero bastante más tosco. Mi recomendación es comenzar con VNC, y si quieres experimentar, probar SPICE más adelante.",
                    "El siguiente paso es el **almacenamiento**. Aquí se define el disco de la VM. Lo normal es crear un disco nuevo, eligiendo el pool *máquinas* (recuerda que *imágenes* es solo lectura). Puedes darle un nombre al archivo y elegir el formato de almacenamiento:",
                    [
                        "**RAW:** es la opción más simple, un volcado bit a bit del disco. Ofrece el mejor rendimiento porque no aplica compresión ni cifrado, pero ocupa exactamente el tamaño que le especifiques. Si creas un disco de 40 GB, siempre ocupará 40 GB, lo uses o no.",
                        "**QCOW2:** es más flexible y avanzado. Soporta compresión, encriptación, snapshots y gestión más eficiente del espacio. Por ejemplo, si creas un disco de 20 GB pero solo usas 8 GB, únicamente se almacenan esos 8 GB en disco real. Es ideal para entornos de pruebas, seguridad y escenarios donde quieras retroceder a estados anteriores con snapshots."
                    ],
                    "La elección entre RAW o QCOW2 depende de tus necesidades: *RAW* si buscas el máximo rendimiento con mayor consumo de espacio, *QCOW2* si prefieres flexibilidad, eficiencia de almacenamiento y seguridad.",
                    "Una vez definido el tamaño en GB y el tipo de bus, puedes continuar. Para Linux puedes dejar *VirtIO* por defecto, mientras que para Windows será necesario usar *SATA* si no tienes instalados los controladores VirtIO.",
                    "A continuación, seleccionas la **unidad óptica** desde donde arrancará el sistema, que normalmente será una ISO ubicada en tu pool de imágenes. Finalmente, eliges la **red**. Si no has creado ninguna, se seleccionará la *default*. En Linux puedes usar VirtIO sin problemas, pero en Windows es recomendable usar un controlador como *E1000* para evitar incompatibilidades.",
                    "Con todo esto configurado, solo queda darle a **Guardar**. ¡Y listo! Ya tienes tu primera máquina virtual lista para arrancar y comenzar a trabajar con ella."
                ],
                c41: [
                    "Con todo listo, ¡ya podemos arrancar nuestra primera máquina virtual! El proceso es muy sencillo: basta con seleccionar la máquina que acabamos de crear, ir a la opción de *Estado* y hacer clic en **Comenzar/Encender** (el texto puede variar según el idioma de la interfaz). Si todo está bien, en la parte inferior se mostrará un mensaje confirmando que la VM se ha iniciado correctamente. En caso contrario, aparecerá un error indicando la causa, el cual podremos revisar y corregir sin problema.",
                    "Una vez encendida, necesitamos conectarnos a ella. Para hacerlo, debemos habilitar la consola gráfica mediante **VNC** o **SPICE**. El procedimiento es simple: presionamos el botón de *Consola* y a continuación el de *Comenzar/Iniciar*. Aquí puede surgir un detalle: debido a un bug en OpenMediaVault, en ocasiones el botón de confirmar no aparece disponible. La solución es muy sencilla: en el apartado final donde aparece el campo *Puerto host SPICE*, borramos un dígito y lo volvemos a escribir. Con esta acción el botón de confirmar se habilitará y podremos continuar.",
                    "Hecho esto, se desplegará la consola y veremos en la parte derecha un **enlace** que nos permitirá abrir la VM directamente desde el navegador web. Si todo se configuró correctamente, al conectarnos veremos cómo la máquina inicia el proceso de arranque y, en caso de haber montado una ISO, se lanzará automáticamente el instalador del sistema operativo."
                ],
                c42: [
                    "Con esto ya podemos ver que crear y desplegar una máquina virtual no es una tarea demasiado complicada, aunque sí requiere seguir los pasos correctamente. En mi caso, lo más confuso al principio fue comprender cómo funcionaban los permisos de las carpetas y por qué eran necesarios para que KVM pudiera trabajar sin problemas. Son esos pequeños detalles los que pueden dar guerra al inicio, pero una vez los entiendes todo resulta mucho más sencillo.",
                    "Un detalle a tener en cuenta es que, en ocasiones, la carga de la consola vía navegador (ya sea con **VNC** o **SPICE**) puede tardar bastante o incluso fallar. Si os ocurre, probad a sustituir en la URL del navegador el *hostname* de vuestro servidor por su dirección IP local. Por ejemplo, en mi caso el servidor se llama `bhs.local`, pero si falla, simplemente lo cambio por su IP directa, como `192.168.0.5`, y el acceso funciona sin problemas.",
                    "Además, puede que aparezca un aviso del navegador indicando que el certificado es autofirmado o no es de confianza. No hay de qué preocuparse: esto es completamente normal, ya que OpenMediaVault utiliza certificados autofirmados por defecto. Basta con aceptarlo y podremos conectarnos sin ningún riesgo de seguridad real."
                ],
                c43: [
                    "Y con esto hemos llegado al final de esta documentación. Como conclusión, es importante remarcar que lógicamente estas no son todas las capacidades de OpenMediaVault ni de un servidor casero; existen mil y una formas adicionales de añadir, personalizar y desplegar otros servicios. Al final, todo depende de que cada uno busque la manera de sacarle el máximo provecho, dedique algo de tiempo a investigar y descubra de lo que realmente es capaz este ecosistema.",
                    "Dicho esto, podemos deducir que construirse un servidor casero no es una tarea trivial, ya que tiene sus puntos clave y, en ocasiones, puede ser bastante desafiante. Personalmente, este proyecto me ha llevado más de seis meses de trabajo continuo, de redactar, de pensar y, sobre todo, de superar muchos dolores de cabeza. Desde que monté la primera versión de mi servidor a principios de 2023, no me arrepiento en absoluto. Hoy puedo decir que está en su mejor estado y que ha sido, sin duda, uno de los proyectos más divertidos y enriquecedores que he llevado a cabo en mi vida.",
                    "Si tú también estás planteándote montar el tuyo, adelante. Precisamente este documento nació con la intención de ayudar a otras personas a evitar los problemas que yo mismo tuve en el camino y que no tengan que tropezar en las mismas piedras. Ojalá te haya sido útil y que lo hayas disfrutado tanto como yo al elaborarlo.",
                    "Este trabajo me ha supuesto un gran esfuerzo y muchas horas de dedicación, así que agradecería mucho que le dieses tu valoración o tu apoyo en redes sociales. Incluso estoy valorando portar esta guía a YouTube, dividiéndola en varios vídeos donde pueda explicar con calma cada tema por separado para hacerlo más ameno y accesible.",
                    "No me queda mucho más que añadir. Simplemente darte las gracias por haberte tomado el tiempo de leer este documento y por dejarte caer en este pequeño vacío digital. Me despido: mi nombre es Alberto Galvez y ha sido un placer acompañarte en este viaje. ¡Un saludo!"
                ]
            },
            alt: {
                qnap: "Imagen de un servidor QNAP",
                cmrSmr: "Imagen comparativa entre CMR y SMR",
                adapter: "Imagen de un adaptador",
                chipset: "Diagrama del chipset de una placa base",
                motherboard: "Imagen de la placa base",
                cpu: "Imagen del procesador",
                cpuExtra: "Imagen de un procesador",
                cooler: "Imagen de un disipador",
                omvPlugins: "Imagen de los plugins de OMV",
                zfs: "Imagen explicativa de ZFS",
                acl: "Imagen explicativa de ACL y usuarios",
                docker: "Imagen explicativa de Docker",
                kvm: "Imagen explicativa de KVM"
            }
        },
        kinobu: {
            pageTitle: "Kinobu",
            title: "🌳 Kinobu: el escritorio Ubuntu agéntico 🌳",
            index: {
                i1: "Introducción",
                i2: "¿Qué es Kinobu?",
                i3: "Por qué existe",
                i4: "El nombre",
                i5: "De Orkestr OS a Kinobu",
                i6: "Cómo funciona",
                i7: "Estado actual"
            },
            subtitles: {
                s2: "¿Qué es Kinobu?",
                s3: "Por qué existe",
                s4: "El nombre",
                s5: "De Orkestr OS a Kinobu",
                s6: "Cómo funciona",
                s7: "Estado actual"
            },
            content: {
                c1: [
                    "Kinobu es el proyecto en el que estoy trabajando ahora mismo: **un script que convierte un Ubuntu 26.04 LTS recién instalado en un ordenador listo para trabajar con IA**. Las apps, las herramientas de desarrollo, agentes de IA integrados de verdad en el sistema, un asistente de voz y un escritorio conocido y bonito, donde todo funciona junto desde el primer minuto.",
                    "En este documento cuento qué es, de dónde viene y cómo va creciendo. Se irá ampliando con cada versión."
                ],
                c2: [
                    "Kinobu no es una distribución nueva ni una ISO: es **un script de Bash** que se ejecuta sobre Ubuntu y GNOME, revisa el equipo, te deja elegir el software y lo prepara todo, preguntando antes de cambiar nada.",
                    [
                        "**Un escritorio que ya conoces**: un dock abajo, cuatro áreas de trabajo y atajos fáciles de adivinar, con **Trail**, la chuleta de atajos, en Super+K.",
                        "**Agentes de IA integrados**: Claude Code se abre con Super+Shift+Enter, conoce el sistema gracias a la skill de Kinobu y avisa cuando termina o necesita permiso.",
                        "**Willow**, un asistente de voz que escucha, responde en voz alta con voces que funcionan en el propio equipo y pasa el trabajo de verdad al agente.",
                        "**Seasons**, que cambia todo el aspecto de una vez con ocho temas, cada uno con paletas oscuras y claras.",
                        "**Pensado para todos los usuarios** del equipo, y sin tocar nunca discos ni particiones."
                    ]
                ],
                c3: [
                    "Kinobu está basado en [Omarchy](https://omarchy.org), el sistema de DHH (el creador de Ruby on Rails): un Linux bonito y con personalidad donde todo viene listo. Instalar un agente de IA es fácil; **integrarlo de verdad en el sistema** no lo es, y Omarchy demuestra que se puede hacer bien.",
                    "Pero Omarchy está hecho sobre Arch Linux e Hyprland: una base que se actualiza cada día, donde la actualización de mañana puede romper parte de tu equipo, y un escritorio que hay que aprender desde cero. Kinobu nace de la necesidad de llevar esa idea a una base **estable durante años** (Ubuntu LTS) y a un escritorio **que ya conoces** (GNOME)."
                ],
                c4: [
                    "**Ki** + g**no**me + u**bu**ntu = **Kinobu**. Como Omarchy, el nombre dice de qué está hecho: GNOME y Ubuntu son la base. *Ki* significa «árbol» en japonés y *nobu*, «crecer»: **el árbol crece**.",
                    "Un árbol no se sustituye: conserva sus raíces y su tronco y crece sobre ellos. Kinobu no reinventa Ubuntu ni GNOME; mejora lo que ya funciona. El logo es un tronco visto desde arriba, y cada versión mayor será un anillo nuevo con nombre de fruta."
                ],
                c5: [
                    "Kinobu no empezó de cero. Su primera vida fue **Orkestr OS** (noviembre de 2026, versiones 0.1 a 0.5): un script que preparaba Ubuntu para la IA con varios agentes a la vez, avisos, una ventana de aprobación, un tour de bienvenida y Axis, el asistente de voz que hoy vive como Willow.",
                    "Funcionaba, y enseñó qué había que cambiar. El 16 de noviembre de 2026 empecé Kinobu desde cero con todo lo aprendido:",
                    [
                        "**Un nombre que dice lo que es**, hecho de GNOME y Ubuntu.",
                        "**Un interior más ordenado**: una parte común para todo el sistema y otra personal para cada usuario.",
                        "**Un agente completo** antes que el siguiente, en lugar de muchos a la vez.",
                        "**Más fácil de seguir**: un instalador visual en la terminal, pensado para quien empieza en Linux."
                    ]
                ],
                c6: [
                    "Kinobu son unas 2.700 líneas de **Bash** (`kinobu.sh` y `lib/`) más los archivos que instala: apps propias (Sprout, Trail, Echo, Gate, Willow y Seasons), temas, skills para los agentes y servicios. Se instala en dos capas: una parte común en `/usr/local/share/kinobu` y otra personal en la carpeta de cada usuario.",
                    "Se puede ejecutar tantas veces como se quiera: **solo hace lo que falta**, guarda antes los ajustes de GNOME y registra cada ejecución. Las pruebas se hacen en un entorno simulado (una carpeta personal falsa y una base de ajustes de GNOME aparte), y el proyecto tiene además su propia web, hecha con el mismo motor sin dependencias que esta."
                ],
                c7: [
                    "La **versión 0.3.1** ya está publicada y la **0.4** está en desarrollo. Lo siguiente: que `kinobu --update` se actualice solo desde las versiones publicadas, que los usuarios nuevos empiecen directamente con el escritorio de Kinobu, la web del proyecto y pruebas completas en un ordenador limpio.",
                    "Kinobu sigue en desarrollo: funciona en mi ordenador, pero todavía no lo recomiendo para uno que te importe. Este documento se irá completando con cada versión."
                ]
            }
        }
    }
};
