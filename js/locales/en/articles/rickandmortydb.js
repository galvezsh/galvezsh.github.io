'use strict';

/** The "rickandmortydb" project's article, in English. */
export default {
    index: {
        what: "What it does",
        architecture: "Architecture"
    },
    demo: {
        title: "A demo app",
        text: "It works perfectly, but it is not an app meant for everyday use: it was my **testing ground** to put into practice everything I was learning about Android (Jetpack Compose, clean architecture, dependency injection, paging…)."
    },
    content: {
        what: "The app uses the public Rick and Morty API to show characters, episodes and locations, all linked together: from a character you reach their episodes and their location, and the other way round.",
        architecture: [
            "It is built with today's technologies and the architecture Google recommends for Android:",
            [
                "**Jetpack Compose** for the interface and **MVVM + Clean Architecture** to keep the layers apart.",
                "**Dagger Hilt** for dependency injection.",
                "**Retrofit** for the API calls and **Paging 3** to load the lists page by page."
            ]
        ]
    }
};
