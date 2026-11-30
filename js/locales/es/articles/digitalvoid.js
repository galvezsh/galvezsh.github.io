'use strict';

/** The "digitalvoid" project's article, in Spanish. */
export default {
    index: {
        idea: "La idea",
        engine: "El motor",
        efficient: "Todo dentro",
        add: "Añadir un proyecto"
    },
    content: {
        idea: [
            "Quería una web que fuese mía de verdad: que pudiera entender línea a línea, que cargase al instante y que pudiera crecer sin depender de nadie. Por eso no usa React, ni Bootstrap, ni ningún framework: **solo lo que el navegador ya sabe hacer**.",
            "Cada versión ha reescrito la anterior con lo aprendido. La 4.0 conserva el motor de la 3.0, reescrito para que cualquier persona pueda leerlo, y cambia la cara: una interfaz nueva, más moderna, y una web pensada como portfolio."
        ],
        engine: [
            "El motor cabe en unos pocos archivos de `js/core/`:",
            [
                "**`createElement()`** (`dom.js`) crea cada elemento con `document.createElement`; el texto siempre entra como texto, nunca como HTML, así que nada puede inyectar código.",
                "**Un store observable** (`store.js`) guarda el idioma y el modo en el navegador (sin cookies) y avisa a quien lo necesite cuando cambian.",
                "**Idiomas bajo demanda** (`i18n.js`): cada idioma es un archivo que solo se descarga si se usa, el artículo de cada proyecto se carga solo en su página y los componentes leen los textos con `translate( 'clave' )`.",
                "**Temas de siete colores** (`theme.js`): pasar a modo claro u oscuro solo reescribe unas variables CSS, sin volver a pintar la página.",
                "**Componentes como funciones** `createX( context )`: `createProjectCard`, `createTimeline` u `openPictureViewer` se escriben una vez y se reutilizan en todas las páginas; el `context` les da los textos, las preferencias y los avisos.",
                "**Código para personas**: nombres que dicen lo que hacen, funciones pequeñas y bloques separados, con el mismo estilo de la 2.x. La guía `GUIDE.md` del repositorio explica cómo funciona todo por dentro."
            ]
        ],
        efficient: [
            "Todo lo que necesita está dentro: la fuente (Onest) se sirve desde la propia web, los iconos se dibujan en SVG desde el código y las imágenes están en WebP.",
            "**Cero dependencias y ninguna petición a otros sitios**, salvo un vídeo de YouTube en la guía del servidor casero. Sin paso de compilación: lo que hay en el repositorio es exactamente lo que se sirve."
        ],
        add: "Añadir un proyecto no toca ningún componente: un archivo de datos en `js/data/projects/`, sus textos y sus imágenes en `assets/projects/`. Las tarjetas, los filtros y la ficha salen solos."
    },
    history: {
        v4: {
            name: "Digital Void",
            date: "Noviembre 2026 - Actualidad",
            content: "Rediseño completo de la interfaz y la web convertida en portfolio: proyectos con filtros y ficha propia, espacio para los datos de GitHub, experiencia en el inicio, página de contacto, inglés, visor de imágenes y ventanas nativas. El motor de la 3.0 se mantiene, reescrito para que se lea fácilmente."
        },
        v3: {
            name: "Vacío Digital",
            date: "Noviembre 2026",
            content: "Reconstrucción completa del motor sin cambiar su esencia: componentes que crean los elementos con `h()` (sin `innerHTML`), preferencias guardadas en el navegador en lugar de cookies, idioma y modo detectados del navegador, textos y documentos como datos, avisos que se apilan, imágenes en WebP y ninguna dependencia externa (iconos y fuente propios)."
        },
        v2: {
            name: "Vacío Digital",
            date: "Septiembre 2025 - Noviembre 2026",
            content: "Motor propio de renderizado por componentes con clases de JavaScript, páginas en carpetas con URL limpias, multilenguaje (español e inglés), modo claro y oscuro guardado en cookies, y documentos personales."
        },
        v031: {
            name: "El estudio de Gálvez",
            date: "Octubre 2024 - Julio 2025",
            content: "Rediseño completo de la interfaz y reconstrucción del código, abandono de Bootstrap y AnimateCSS, y renombrado a 'El estudio de Gálvez'."
        },
        v0211: {
            name: "GSSR Web",
            date: "Enero 2023 - Octubre 2024",
            content: "Desarrollo completo de GSSR Web, orientación a objetos, motor JavaScript customizado basado en funciones, integración local de Bootstrap 5.2.3 y AnimateCSS 4.1.1."
        },
        v011: {
            name: "GSSR Web",
            date: "Septiembre 2022 - Enero 2023",
            content: "Actualización de la interfaz y desarrollo prematuro del motor JavaScript customizado."
        },
        v010: {
            name: "GSSR Web",
            date: "Agosto 2022 - Septiembre 2022",
            content: "Nacimiento de GSSR Web, diseño y desarrollo de la estructura básica."
        }
    }
};
