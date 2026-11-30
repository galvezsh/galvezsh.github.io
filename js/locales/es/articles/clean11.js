'use strict';

/** The "clean11" project's article, in Spanish. */
export default {
    index: {
        what: "Qué es",
        blocks: "Bloques",
        results: "Resultados",
        safety: "Seguridad",
        usage: "Cómo se usa",
        lessons: "Lo aprendido"
    },
    titles: {
        blocks: "Un bloque para cada cosa",
        results: "Antes y después",
        safety: "Pensado para no romper nada",
        usage: "Cómo se usa",
        lessons: "Lo que aprendí por el camino"
    },
    simulation: {
        title: "Por defecto, solo simula",
        text: "Sin `-Apply` no cambia nada: muestra una tabla con el estado actual de cada servicio, tarea o ajuste y lo que haría con él. Así se puede revisar todo antes de aplicarlo."
    },
    content: {
        what: [
            "Windows 11, incluso en su versión LTSC (la más limpia), arranca con decenas de servicios, tareas programadas y apps que no hacen falta: telemetría, funciones de IA, el navegador Edge, herramientas del fabricante... Clean11 los desactiva o los quita **con un solo script de PowerShell**.",
            "Lo hice para mi portátil de trabajo, un *Copilot+ PC* con Windows 11 IoT Enterprise LTSC 2024, pero comprueba el equipo antes de cada cambio, así que sirve también en otros ordenadores con Windows 11 LTSC. Reutiliza algunos métodos de **WinUtil**, de Chris Titus Tech, como el de quitar Edge."
        ],
        blocks: [
            "Toda la configuración está al principio del script, como datos: cada bloque es una lista de servicios, tareas, claves del registro y apps, y se pueden aplicar todos o solo algunos. Estos se aplican por defecto:"
        ],
        results: [
            "Medido en el mismo portátil, antes de aplicarlo y después de reiniciar:",
            [
                "**Procesos**: de 229 a 131.",
                "**Procesos svchost**: de 89 a 41.",
                "**Servicios en marcha**: de 129 a 92.",
                "**RAM en uso**: de 9,4 a 6,8 GB."
            ],
            "Lo que más memoria liberó: los modelos de IA (casi 1,5 GB de RAM y casi 4 GB de disco), Edge (casi 1 GB), agrupar los procesos `svchost` (0,8 GB) y los servicios de HP (0,5 GB). Además se borraron unos 2,9 GB de restos del disco."
        ],
        safety: "Tocar los servicios de Windows puede dejar el equipo a medias, así que el script está hecho con cuidado:",
        usage: "Se ejecuta con Windows PowerShell 5.1. Para ver los bloques y simular no hace falta ser administrador; para aplicar los cambios, sí:",
        lessons: [
            "Windows no se deja limpiar fácilmente, y cada obstáculo quedó resuelto en el script:",
            [
                "Los modelos de IA no están instalados para el usuario, sino para una cuenta del sistema: hay que quitarlos indicando esa cuenta.",
                "Algunas tareas de IA pertenecen a SYSTEM y ni un administrador puede tocarlas: el script crea una tarea temporal que se ejecuta como SYSTEM para hacerlo.",
                "La protección contra alteraciones de Defender bloquea cualquier cambio por script: Defender solo se puede desactivar a mano, en modo seguro.",
                "Las actualizaciones del driver gráfico de Intel vuelven a activar algunos servicios: por eso conviene volver a lanzar el script de vez en cuando."
            ]
        ]
    },
    blocks: {
        telemetry: {
            title: "Telemetría",
            text: "Diagnóstico, informes de errores, sugerencias y anuncios: servicios, tareas y directivas."
        },
        ai: {
            title: "Inteligencia artificial",
            text: "Recall, Click to Do, Copilot y los modelos de IA locales, como Phi Silica."
        },
        oem: {
            title: "Fabricante",
            text: "Servicios de telemetría y diagnóstico de HP e Intel, HP One Agent e Intel Arc Software."
        },
        edge: {
            title: "Edge y WebView2",
            text: "Desinstala Edge, Edge Update y WebView2, e impide que Edge vuelva a instalarse."
        },
        secondary: {
            title: "Funciones que sobran",
            text: "Mapas, ubicación, Xbox, SMS, la impresión, apps como Paint y las funciones entre dispositivos, como Phone Link."
        },
        performance: {
            title: "Rendimiento",
            text: "SysMain, el indexador de Windows Search y la reproducción automática. Además, agrupa los servicios en menos procesos `svchost`."
        },
        shell: {
            title: "Apariencia",
            text: "Tema oscuro, búsqueda como icono, barra de tareas que se oculta, extensiones de archivo visibles y sin resultados de Bing."
        },
        cleanup: {
            title: "Limpieza",
            text: "Restos de las apps quitadas, registros de telemetría, la caché de Windows Update y archivos temporales."
        }
    },
    safety: [
        "**Simula por defecto**: sin `-Apply` no cambia nada.",
        "**Se puede repetir**: lo que ya está bien se marca como correcto y lo que no existe se salta. Tras una actualización grande de Windows basta con volver a lanzarlo.",
        "**Lista de protegidos**: nunca desactiva el DNIe, Windows Hello, el Wi-Fi, el Bluetooth, el audio, Windows Update, el firewall ni el escritorio remoto.",
        "**Mira el hardware**: si el equipo tiene pantalla táctil, lápiz o módem móvil, no quita lo que necesitan.",
        "**Copia y vuelta atrás**: crea un punto de restauración y guarda el estado anterior, que se recupera con `-Restore`."
    ],
    parametersTitle: "Opciones",
    parameters: {
        list: "Muestra los bloques y qué hace cada uno",
        apply: "Aplica los cambios (como administrador)",
        blocks: "Procesa solo los bloques indicados",
        measure: "Mide los procesos, los servicios y la RAM en uso",
        restore: "Deshace los cambios de una ejecución"
    }
};
