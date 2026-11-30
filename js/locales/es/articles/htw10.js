'use strict';

/** The "htw10" project's article, in Spanish. */
export default {
    index: {
        what: "Qué es",
        launcher: "El lanzador",
        blocks: "Qué hace",
        results: "Resultados",
        usage: "Cómo se usa",
        next: "Lo siguiente"
    },
    titles: {
        launcher: "Un menú para la tele",
        blocks: "Paso a paso, de arriba abajo",
        results: "Un Windows 10 en menos de 1 GB",
        usage: "Cómo se usa",
        next: "Lo que queda por hacer"
    },
    requirements: {
        title: "Solo Windows 10 Enterprise",
        text: "Funciona en Windows 10 Enterprise, LTSC e IoT Enterprise. Con cualquier otra edición, o con Windows 11, se detiene sin tocar nada."
    },
    content: {
        what: [
            "La idea era darle una segunda vida a un portátil viejo de gama básica, con poca memoria, convirtiéndolo en un **HTPC**: un ordenador conectado a la tele que se comporta como una Smart TV. Se enciende, entra solo y muestra un menú con las apps; todo se maneja con un **mando Bluetooth** y el sonido sale por HDMI.",
            "Todo lo que fui haciendo quedó en **un solo script de PowerShell**, genérico y que se puede repetir, para montar otro igual en cualquier Windows 10 Enterprise. Lo que no existe en el equipo se omite, y lo que depende del hardware (AMD, Realtek, Synaptics) solo se aplica si está presente."
        ],
        launcher: "En lugar del escritorio de Windows arranca **Flex Launcher**, un lanzador libre pensado para la tele. El script genera su configuración completa, con entradas solo para las apps instaladas y sus iconos, descargados de los repositorios oficiales o sacados del propio programa:",
        blocks: "El script va de arriba abajo en bloques numerados y comentados, y se puede lanzar las veces que haga falta: lo que ya está hecho se respeta.",
        results: [
            "Medido en mi HTPC después de reiniciar:",
            [
                "**56 servicios** y **49 procesos** en marcha.",
                "Unos **963 MB de RAM en uso**, con 2,6 GB libres para las apps."
            ],
            "Por el camino hubo que resolver varios problemas: la interfaz de WireGuard se cuelga sin el escritorio de Windows (por eso se usa solo su túnel), winget no puede actualizar su índice por SSH (el script lo hace con una tarea en la sesión del usuario) y Windows se reserva el atajo Win+Enter, así que el programa propio lo captura con un gancho de teclado."
        ],
        usage: "Se ejecuta en una PowerShell de administrador, en el propio equipo o por SSH. Pide el usuario de la tele y su contraseña, que comprueba antes de activar el inicio automático. Tarda unos 4 minutos y hay que reiniciar al terminar.",
        next: [
            "Ya funciona en la tele, pero quedan cosas en la lista:",
            [
                "Un **teclado en pantalla** para escribir con el mando.",
                "Salir de **SmartTwitchTV** con el mando.",
                "Usar el **móvil como mando** y comprobar si puede despertar el equipo.",
                "**Netflix y Prime Video**, que necesitan un navegador con DRM.",
                "Probar una **instalación desde cero** en un equipo limpio y añadir un modo para actualizar las apps."
            ]
        ]
    },
    launcher: {
        youtube: {
            text: "**VacuumTube**: la interfaz de YouTube para televisores, en el ordenador."
        },
        plex: {
            text: "**Plex HTPC**, conectado al servidor multimedia de casa."
        },
        twitch: {
            text: "**SmartTwitchTV** a pantalla completa, manejado con las flechas."
        },
        browser: {
            title: "Navegador",
            text: "**Helium**, un navegador ligero, con bloqueador de anuncios y sin telemetría."
        },
        vpn: {
            text: "Un interruptor de **WireGuard** que conecta o desconecta el túnel y lo avisa en pantalla."
        },
        system: {
            title: "Sistema",
            text: "Suspender, apagar, reiniciar, el administrador de tareas y la configuración."
        }
    },
    blocks: {
        boot: {
            title: "Arranque",
            text: "Sin reparación automática ni inicio rápido, pero conservando el logo y la rueda de carga."
        },
        login: {
            title: "Inicio de sesión",
            text: "Entra solo, sin pantalla de bloqueo ni la pantalla de «Bienvenido»."
        },
        apps: {
            title: "Aplicaciones",
            text: "Primero con **winget**; si no está ahí, desde la versión oficial en GitHub, y solo si es software libre."
        },
        shell: {
            title: "Lanzador",
            text: "Flex Launcher sustituye al escritorio, solo para el usuario de la tele."
        },
        hotkey: {
            title: "Programa propio en C#",
            text: "El script compila `htpc-hotkey.exe`: Win+Enter abre una PowerShell de administrador y el lanzador abre tareas con permisos sin el aviso de UAC."
        },
        services: {
            title: "Servicios",
            text: "Unos **120 servicios** desactivados, sin tocar nunca el Wi-Fi ni el Bluetooth del mando."
        },
        updates: {
            title: "Windows Update",
            text: "Totalmente manual: nada se actualiza ni se reinicia por su cuenta."
        },
        privacy: {
            title: "Privacidad",
            text: "Telemetría a cero, efectos visuales al mínimo, 31 tareas de diagnóstico desactivadas y Defender apagado con una pasada automática en modo seguro."
        },
        ssh: {
            title: "SSH",
            text: "Instala y activa OpenSSH Server para administrar el equipo desde otro ordenador."
        }
    },
    optionsTitle: "Opciones",
    options: {
        flex: "Usa Flex Launcher desde otra carpeta",
        handsFree: "Mantiene el manos libres Bluetooth",
        noSsh: "No instala ni activa SSH",
        noDefender: "No toca Defender"
    }
};
