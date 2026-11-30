'use strict';

/** The "kinobu" project's article (Kinobu's website inside the portfolio), in Spanish. */
export default {
    index: {
        what: "Qué es",
        why: "Por qué existe",
        name: "El nombre",
        origin: "Origen",
        features: "Lo que obtienes",
        apps: "Apps propias",
        customisation: "Personalización",
        install: "Instalación",
        releases: "Novedades",
        inside: "Cómo funciona"
    },
    titles: {
        what: "¿Qué es Kinobu?",
        origin: "De Orkestr OS a Kinobu",
        features: "Todo listo desde el primer minuto",
        apps: "Pequeñas apps que lo unen todo",
        customisation: "Personalízalo con Seasons",
        install: "Tres líneas y listo",
        releases: "Cómo va creciendo",
        inside: "Cómo funciona por dentro"
    },
    what: {
        motto: "**Raíces estables, crecimiento sin fin.**",
        lead: "Un solo script convierte un **Ubuntu 26.04 LTS** recién instalado en un ordenador listo para trabajar con IA: las apps, las herramientas de desarrollo, agentes de IA integrados de verdad en el sistema, un asistente de voz y un escritorio conocido y bonito donde todo funciona junto desde el primer minuto."
    },
    why: [
        "Kinobu está basado en [Omarchy](https://omarchy.org), el sistema de DHH (el creador de Ruby on Rails): un Linux bonito y con personalidad donde todo viene listo. Instalar un agente de IA es fácil; **integrarlo de verdad en el sistema** no lo es, y Omarchy demuestra que se puede hacer bien.",
        "Pero Omarchy está hecho sobre Arch Linux e Hyprland: una base que se actualiza cada día, donde la actualización de mañana puede romper parte de tu equipo, y un escritorio que tienes que aprender desde cero. Kinobu nace de la necesidad de llevar esa idea a una base **estable durante años** (Ubuntu LTS) y a un escritorio **que ya conoces** (GNOME), pensado para el trabajo real y la programación."
    ],
    name: [
        "*Ki* + g**no**me + u**bu**ntu = **Kinobu**",
        "Como Omarchy, el nombre dice de qué está hecho: **GNOME** y **Ubuntu** son la base. *Ki* significa «árbol» en japonés y *nobu*, «crecer»: **el árbol crece**.",
        "Un árbol no se sustituye: conserva sus raíces y su tronco y crece sobre ellos. Kinobu no reinventa Ubuntu ni GNOME; mejora lo que ya funciona. El logo es un tronco visto desde arriba, y cada versión mayor será un anillo nuevo con nombre de fruta."
    ],
    origin: {
        lead: "Kinobu no empezó de cero: es la segunda vida de un proyecto anterior.",
        orkestr: {
            period: "Noviembre de 2026 · 0.1 → 0.5",
            text: "El primer intento: un script que preparaba Ubuntu 26.04 para la IA con varios agentes a la vez (Claude Code, Codex, Cursor, Antigravity…), avisos, una ventana de aprobación, un tour de bienvenida y Axis, el asistente de voz que hoy vive como Willow. Funcionaba, y enseñó qué había que cambiar."
        },
        kinobu: {
            period: "Desde el 16 de noviembre de 2026",
            text: "Rehecho desde cero con todo lo que enseñó Orkestr: el mismo trabajo, hecho con más cuidado, mejor integrado y más fácil para quien llega nuevo a Linux."
        },
        reasonsTitle: "Por qué empezar de nuevo",
        reasons: [
            "**Un nombre que dice lo que es**: Kinobu está hecho de GNOME y Ubuntu, y crece como un árbol.",
            "**Un interior más ordenado**: una parte común para todo el sistema y otra personal para cada usuario.",
            "**Un agente completo** antes que el siguiente, en lugar de muchos a la vez.",
            "**Más fácil de seguir**: un instalador visual en la terminal, pensado para quien empieza en Linux."
        ]
    },
    features: {
        lead: "Kinobu instala, configura y une las piezas para que no tengas que hacerlo tú.",
        desktop: {
            title: "Un escritorio que ya conoces",
            text: "Un dock abajo, cuatro áreas de trabajo, atajos fáciles de adivinar y **Trail**, la chuleta de atajos en **Super+K**."
        },
        agents: {
            title: "Agentes de IA, integrados",
            text: "Claude Code se abre con **Super+Shift+Enter**, conoce este sistema gracias a la skill de Kinobu, programa con buenas prácticas y te avisa cuando termina o necesita permiso."
        },
        voice: {
            title: "Habla con tu ordenador",
            text: "**Willow** escucha y responde en voz alta con voces que funcionan en tu equipo: cambia el volumen, el tema o la música, crea recordatorios y pasa el trabajo de verdad a tu agente."
        },
        look: {
            title: "Tu estilo, a tu manera",
            text: "**Seasons** cambia todo el aspecto de una vez con ocho temas, cada uno con paletas oscuras y claras: colores, iconos, cursor, terminal y fondos por área de trabajo."
        },
        guided: {
            title: "Fácil de seguir",
            text: "Una revisión rápida del equipo, menús para elegir tu software y una pantalla limpia que muestra cada paso, pensada para quien empieza con la terminal."
        },
        safe: {
            title: "Bien hecho y luego tranquilo",
            text: "Ejecútalo cuando quieras: solo hace lo que falta. Guarda antes tus ajustes de GNOME, registra cada ejecución, sirve para todos los usuarios y nunca toca discos ni particiones."
        }
    },
    apps: {
        lead: "Kinobu trae sus propias apps, hechas para este escritorio y con el mismo aspecto que el resto.",
        sprout: {
            role: "Bienvenida",
            text: "Te recibe en tu primer inicio y te enseña lo esencial."
        },
        trail: {
            role: "Chuleta de atajos",
            text: "Todos los atajos del escritorio, a una tecla de distancia."
        },
        willow: {
            role: "Asistente de voz",
            text: "Escucha, responde en voz alta y delega en tu agente."
        },
        seasons: {
            role: "Temas",
            text: "Temas, paletas, iconos, cursores y fondos, y tus propios temas."
        },
        echo: {
            role: "Notificaciones",
            text: "Te avisa cuando el agente termina o te necesita."
        },
        gate: {
            role: "Aprobaciones",
            text: "Nada importante se hace sin que tú lo apruebes."
        }
    },
    customisation: {
        lead: "Kinobu trae **ocho temas**, cada uno con paletas oscuras y claras, y **Seasons** los cambia todos de una vez: colores, iconos, cursor, terminal y fondos. Elige uno y mira cómo cambia este apartado, igual que cambiaría tu escritorio.",
        note: "En Kinobu cada tema trae al menos dos paletas oscuras y dos claras; aquí se muestra una de cada, según el modo claro u oscuro de la web.",
        picker: "Temas de Kinobu",
        basedOn: "basado en {origin}"
    },
    install: {
        lead: "Ejecútalo **como tu usuario normal** (sin `sudo`) desde una terminal del escritorio GNOME. Revisa el equipo, te deja elegir el software, te dice qué va a hacer y pregunta antes de cambiar nada.",
        requirementsTitle: "Necesitas",
        requirements: [
            "**Ubuntu 26.04 LTS** (amd64), recién instalado",
            "Unos **25 GB** libres",
            "Conexión a internet"
        ],
        warning: {
            title: "Un proyecto en desarrollo",
            text: "Kinobu todavía no ha salido oficialmente y aún no tiene una versión estable. Funciona en el ordenador de su autor y se prueba en simulación, pero todavía no en un ordenador limpio: no lo uses aún en uno que te importe."
        },
        commandsTitle: "Comandos",
        commands: {
            check: "Solo revisa el equipo; no cambia nada",
            install: "Prepara este ordenador",
            update: "Tras `git pull`: lo actualiza todo y mantiene tu estilo",
            manual: "Te deja elegir qué partes ejecutar",
            user: "Prepara Kinobu para otro usuario (se ejecuta solo en su primer inicio)"
        }
    },
    releases: {
        lead: "Cada versión en pocas palabras, desde Orkestr OS hasta hoy.",
        kinobuTitle: "Kinobu",
        orkestrTitle: "Orkestr OS, el origen",
        latest: "Última",
        next: "En desarrollo",
        unreleased: "Sin publicar",
        items: {
            v04: "Lo que viene: `kinobu --update` se actualiza solo desde las versiones publicadas (comprobadas con SHA-256 y firma), los usuarios nuevos empiezan con el escritorio de Kinobu desde el primer momento y pruebas completas en un ordenador limpio.",
            v033: "El agente acuerda contigo una especificación antes de programar, un consejo de asesores para tus decisiones, sonidos de inicio y cierre de sesión en Seasons, una foto de cuenta desde el principio, Willow deja los enlaces en la ventana en lugar de leerlos, carpetas de Papirus del color del tema y descargas que ya no se cuelgan.",
            v031: "Cada área de trabajo vuelve a tener su propio fondo al cambiar de tema, y las instrucciones de los agentes se rehacen: una skill del sistema corta y otra para programar. Los agentes hablan en tu idioma y Willow sabe dónde estás.",
            v03: "Tus propios temas en Seasons, terminales legibles, el acento del tema en fastfetch, los anillos de Kinobu en el arranque bajo el logo del fabricante y una pantalla de inicio de sesión sin el logo de Ubuntu.",
            v02: "El aspecto de Kinobu y sus apps: temas con paletas y Seasons para elegirlos, fondos de Wallhaven, Willow con acciones seguras, Kinobu Agent y la primera instalación real.",
            v01: "El sucesor de Orkestr OS, rehecho desde cero: el mismo trabajo, con un nombre nuevo, un interior más ordenado y una instalación más fácil de seguir.",
            o05: "Axis, el asistente de voz, la licencia AGPL, todos los textos traducidos en un solo sitio y una espera tranquila de apt. Aquí tomó el relevo Kinobu.",
            o04: "Nada de volver a versiones antiguas, el subagente orkestr-system para investigar el equipo y una nueva ventana de aprobación para los agentes.",
            o03: "Un tour de bienvenida, una cuadrícula de apps ordenada, los ajustes de Handy, Geary y Cursor CLI.",
            o02: "Cinco menús de software, máquinas virtuales, avisos de los agentes, `--update` y los colores de las apps GTK.",
            o01: "La primera beta: la reescritura completa de un script de configuración anterior, con apps, agentes de IA, drivers y una terminal afinada."
        }
    },
    inside: [
        "Kinobu son unas 2.700 líneas de **Bash** (`kinobu.sh` y `lib/`) más los archivos que instala: apps propias (Sprout, Trail, Echo, Gate, Willow y Seasons), temas, skills para los agentes y servicios. Se instala en dos capas: una parte común en `/usr/local/share/kinobu` y otra personal en la carpeta de cada usuario.",
        "Se puede ejecutar tantas veces como se quiera: **solo hace lo que falta**, guarda antes los ajustes de GNOME y registra cada ejecución. Las pruebas se hacen en un entorno simulado (una carpeta personal falsa y una base de ajustes de GNOME aparte)."
    ]
};
