'use strict';

/** The "notifier" project's article, in Spanish. */
export default {
    index: {
        what: "Qué es",
        architecture: "Arquitectura",
        api: "La API"
    },
    titles: {
        architecture: "Arquitectura hexagonal y DDD",
        api: "La API, de un vistazo"
    },
    demo: {
        title: "Un proyecto de demostración",
        text: "Nació como un **reto**: un amigo estaba haciendo este mismo proyecto para aprender, y yo lo desarrollé para enseñarle una forma de hacerlo y aplicar todo lo que sé en una aplicación de prueba. No está pensado para usarse en producción: es un ejemplo **pequeño y completo** que se puede leer de principio a fin."
    },
    content: {
        what: "Notifier gestiona recordatorios: se pueden crear, consultar, modificar, marcar como hechos y borrar. Lo interesante no es lo que hace, sino **cómo está construido**: con la misma estructura que tendría un backend grande y serio, pero en pocas clases.",
        architecture: [
            "El código está separado en tres capas, como un hexágono: el **dominio** en el centro y todo lo demás alrededor, conectado por «puertos»:",
            [
                "**Dominio**: el recordatorio y sus reglas. El título, la descripción y la fecha límite son *objetos de valor* que se validan a sí mismos, así que un recordatorio nunca puede estar mal formado.",
                "**Aplicación**: los casos de uso (crear, consultar, modificar, cambiar el estado, borrar) y los puertos que necesitan, sin saber nada de la web ni de la base de datos.",
                "**Infraestructura**: los adaptadores. Uno de entrada, el controlador REST con sus DTO y su validación, y otro de salida, el repositorio JPA que guarda en MySQL."
            ],
            "Así, cambiar la base de datos o el tipo de API no obliga a tocar las reglas del negocio. Está hecho con **Java 21**, **Jakarta EE 10** y **MicroProfile 7** sobre **OpenLiberty**, JPA con EclipseLink, Bean Validation, CDI para la inyección de dependencias y Maven."
        ],
        api: "Seis llamadas cubren todo el ciclo de vida de un recordatorio:"
    },
    endpoints: {
        list: "Lista todos los recordatorios",
        get: "Devuelve un recordatorio concreto",
        create: "Crea un recordatorio nuevo",
        replace: "Sustituye un recordatorio entero",
        status: "Cambia solo su estado (por ejemplo, a hecho)",
        delete: "Borra un recordatorio"
    }
};
