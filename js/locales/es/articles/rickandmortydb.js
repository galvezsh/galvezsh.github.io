'use strict';

/** The "rickandmortydb" project's article, in Spanish. */
export default {
    index: {
        what: "Qué hace",
        architecture: "Arquitectura"
    },
    demo: {
        title: "Una app de demostración",
        text: "Funciona perfectamente, pero no es una app pensada para el día a día: fue mi **campo de pruebas** para poner en práctica todo lo que iba aprendiendo de Android (Jetpack Compose, arquitectura limpia, inyección de dependencias, paginación…)."
    },
    content: {
        what: "La app usa la API pública de Rick and Morty para mostrar personajes, episodios y localizaciones, enlazados entre sí: de un personaje se llega a sus episodios y a su localización, y al revés.",
        architecture: [
            "Está hecha con las tecnologías actuales y la arquitectura que recomienda Google para Android:",
            [
                "**Jetpack Compose** para la interfaz y **MVVM + Clean Architecture** para separar las capas.",
                "**Dagger Hilt** para la inyección de dependencias.",
                "**Retrofit** para las llamadas a la API y **Paging 3** para cargar las listas por páginas."
            ]
        ]
    }
};
