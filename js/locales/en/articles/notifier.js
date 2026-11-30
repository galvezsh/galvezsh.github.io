'use strict';

/** The "notifier" project's article, in English. */
export default {
    index: {
        what: "What it is",
        architecture: "Architecture",
        api: "The API"
    },
    titles: {
        architecture: "Hexagonal architecture and DDD",
        api: "The API at a glance"
    },
    demo: {
        title: "A demonstration project",
        text: "It started as a **challenge**: a friend was building this same project to learn, and I built it to show him a way to do it and to put everything I know into a test application. It is not meant for production: it is a **small, complete** example that can be read from start to finish."
    },
    content: {
        what: "Notifier manages reminders: they can be created, read, changed, marked as done and deleted. The interesting part is not what it does but **how it is built**: with the same structure a large, serious backend would have, in just a few classes.",
        architecture: [
            "The code is split into three layers, like a hexagon: the **domain** in the centre and everything else around it, connected through \"ports\":",
            [
                "**Domain**: the reminder and its rules. The title, the description and the due date are *value objects* that validate themselves, so a reminder can never be malformed.",
                "**Application**: the use cases (create, read, change, change the status, delete) and the ports they need, knowing nothing about the web or the database.",
                "**Infrastructure**: the adapters. An incoming one, the REST controller with its DTOs and validation, and an outgoing one, the JPA repository that stores in MySQL."
            ],
            "That way, changing the database or the kind of API does not touch the business rules. It is built with **Java 21**, **Jakarta EE 10** and **MicroProfile 7** on **OpenLiberty**, JPA with EclipseLink, Bean Validation, CDI for dependency injection and Maven."
        ],
        api: "Six calls cover a reminder's whole life cycle:"
    },
    endpoints: {
        list: "Lists every reminder",
        get: "Returns one reminder",
        create: "Creates a new reminder",
        replace: "Replaces a whole reminder",
        status: "Changes only its status (for example, to done)",
        delete: "Deletes a reminder"
    }
};
