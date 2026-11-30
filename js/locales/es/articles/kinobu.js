'use strict';

/** The "kinobu" project's article, in Spanish (ported from DigitalVoid 3.0). */
export default {
    "title": "🌳 Kinobu: el escritorio Ubuntu agéntico 🌳",
    "index": {
        "i1": "Introducción",
        "i2": "¿Qué es Kinobu?",
        "i3": "Por qué existe",
        "i4": "El nombre",
        "i5": "De Orkestr OS a Kinobu",
        "i6": "Cómo funciona",
        "i7": "Estado actual"
    },
    "subtitles": {
        "s2": "¿Qué es Kinobu?",
        "s3": "Por qué existe",
        "s4": "El nombre",
        "s5": "De Orkestr OS a Kinobu",
        "s6": "Cómo funciona",
        "s7": "Estado actual"
    },
    "content": {
        "c1": [
            "Kinobu es **un script que convierte un Ubuntu 26.04 LTS recién instalado en un ordenador listo para trabajar con IA**. Las apps, las herramientas de desarrollo, agentes de IA integrados de verdad en el sistema, un asistente de voz y un escritorio conocido y bonito, donde todo funciona junto desde el primer minuto.",
            "En este documento cuento qué es, de dónde viene y cómo va creciendo. Se irá ampliando con cada versión."
        ],
        "c2": [
            "Kinobu no es una distribución nueva ni una ISO: es **un script de Bash** que se ejecuta sobre Ubuntu y GNOME, revisa el equipo, te deja elegir el software y lo prepara todo, preguntando antes de cambiar nada.",
            [
                "**Un escritorio que ya conoces**: un dock abajo, cuatro áreas de trabajo y atajos fáciles de adivinar, con **Trail**, la chuleta de atajos, en Super+K.",
                "**Agentes de IA integrados**: Claude Code se abre con Super+Shift+Enter, conoce el sistema gracias a la skill de Kinobu y avisa cuando termina o necesita permiso.",
                "**Willow**, un asistente de voz que escucha, responde en voz alta con voces que funcionan en el propio equipo y pasa el trabajo de verdad al agente.",
                "**Seasons**, que cambia todo el aspecto de una vez con ocho temas, cada uno con paletas oscuras y claras.",
                "**Pensado para todos los usuarios** del equipo, y sin tocar nunca discos ni particiones."
            ]
        ],
        "c3": [
            "Kinobu está basado en [Omarchy](https://omarchy.org), el sistema de DHH (el creador de Ruby on Rails): un Linux bonito y con personalidad donde todo viene listo. Instalar un agente de IA es fácil; **integrarlo de verdad en el sistema** no lo es, y Omarchy demuestra que se puede hacer bien.",
            "Pero Omarchy está hecho sobre Arch Linux e Hyprland: una base que se actualiza cada día, donde la actualización de mañana puede romper parte de tu equipo, y un escritorio que hay que aprender desde cero. Kinobu nace de la necesidad de llevar esa idea a una base **estable durante años** (Ubuntu LTS) y a un escritorio **que ya conoces** (GNOME)."
        ],
        "c4": [
            "**Ki** + g**no**me + u**bu**ntu = **Kinobu**. Como Omarchy, el nombre dice de qué está hecho: GNOME y Ubuntu son la base. *Ki* significa «árbol» en japonés y *nobu*, «crecer»: **el árbol crece**.",
            "Un árbol no se sustituye: conserva sus raíces y su tronco y crece sobre ellos. Kinobu no reinventa Ubuntu ni GNOME; mejora lo que ya funciona. El logo es un tronco visto desde arriba, y cada versión mayor será un anillo nuevo con nombre de fruta."
        ],
        "c5": [
            "Kinobu no empezó de cero. Su primera vida fue **Orkestr OS** (noviembre de 2026, versiones 0.1 a 0.5): un script que preparaba Ubuntu para la IA con varios agentes a la vez, avisos, una ventana de aprobación, un tour de bienvenida y Axis, el asistente de voz que hoy vive como Willow.",
            "Funcionaba, y enseñó qué había que cambiar. El 16 de noviembre de 2026 empecé Kinobu desde cero con todo lo aprendido:",
            [
                "**Un nombre que dice lo que es**, hecho de GNOME y Ubuntu.",
                "**Un interior más ordenado**: una parte común para todo el sistema y otra personal para cada usuario.",
                "**Un agente completo** antes que el siguiente, en lugar de muchos a la vez.",
                "**Más fácil de seguir**: un instalador visual en la terminal, pensado para quien empieza en Linux."
            ]
        ],
        "c6": [
            "Kinobu son unas 2.700 líneas de **Bash** (`kinobu.sh` y `lib/`) más los archivos que instala: apps propias (Sprout, Trail, Echo, Gate, Willow y Seasons), temas, skills para los agentes y servicios. Se instala en dos capas: una parte común en `/usr/local/share/kinobu` y otra personal en la carpeta de cada usuario.",
            "Se puede ejecutar tantas veces como se quiera: **solo hace lo que falta**, guarda antes los ajustes de GNOME y registra cada ejecución. Las pruebas se hacen en un entorno simulado (una carpeta personal falsa y una base de ajustes de GNOME aparte)."
        ],
        "c7": [
            "La **versión 0.3.3** ya está publicada y la **0.4** está en desarrollo. Lo siguiente: que `kinobu --update` se actualice solo desde las versiones publicadas, que los usuarios nuevos empiecen directamente con el escritorio de Kinobu y pruebas completas en un ordenador limpio.",
            "Kinobu sigue en desarrollo: funciona en mi ordenador, pero todavía no lo recomiendo para uno que te importe. Este documento se irá completando con cada versión."
        ]
    }
};
