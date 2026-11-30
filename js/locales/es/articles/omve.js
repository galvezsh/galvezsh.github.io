'use strict';

/** The "omve" project's article, in Spanish. */
export default {
    index: {
        what: 'Qué es',
        why: 'Por qué',
        blocks: 'Qué hace',
        spytower: 'SpyTower',
        status: 'Estado'
    },
    titles: {
        why: 'Por qué OMVE y no otra cosa',
        blocks: 'Qué hace, paso a paso'
    },
    content: {
        what: [
            'Montar un servidor casero bien hecho lleva días: actualizar, instalar extras, preparar los discos, crear usuarios con los permisos justos, endurecer el acceso, configurar Docker, las máquinas virtuales, las copias y los avisos… y, si algún día hay que reinstalarlo, **vuelta a empezar**.',
            'OMVE hace todo eso solo. Escribes un **perfil** (un archivo YAML corto con lo que quieres distinto de lo normal), lo ejecutas sobre un OpenMediaVault 8 recién instalado y obtienes **siempre el mismo servidor**, listo y reforzado. Se puede repetir sin miedo: cada paso comprueba antes y solo cambia lo que falta.'
        ],
        why: [
            'La idea es sencilla: **un NAS primero**, con los servicios en contenedores y la virtualización como complemento, todo en **un solo sistema**:',
            [
                '**Frente a Proxmox VE**: allí el NAS suele ir dentro de una máquina virtual, con dos sistemas que mantener. OMVE usa los discos directamente.',
                '**Frente a TrueNAS SCALE**: más libertad para cambiar el sistema y Docker Compose estándar sobre Debian.',
                '**Frente a Unraid**: libre y gratuito, y con ZFS de base.'
            ],
            'OMVE no sustituye a OpenMediaVault: lo instala, lo configura y lo amplía con sus propias herramientas, así que todo se sigue gestionando desde su web.'
        ],
        blocks: [
            'El trabajo está dividido en siete bloques:',
            [
                '**Sistema base**: actualizaciones, omv-extras, el kernel de Proxmox, ZFS integrado y ajustes para que el sistema dure en un USB.',
                '**Identidad y acceso**: un administrador con SSH solo por clave, una cuenta por servicio sin privilegios y bloqueo temporal ante contraseñas fallidas.',
                '**Almacenamiento**: crea o importa los pools de ZFS (espejos, RAID-Z o combinaciones), las carpetas, sus permisos y los recursos compartidos. Nunca borra datos sin preguntar.',
                '**Docker**: endurecido, aislado y con plantillas listas para los servicios más habituales.',
                '**Virtualización**: KVM listo para crear máquinas desde la web, con un apagado ordenado.',
                '**Salud y copias**: pruebas SMART, scrub mensual, snapshots y discos que se paran cuando no se usan.',
                '**SpyTower**: el panel propio (abajo).'
            ]
        ],
        spytower: 'Un plugin propio para OpenMediaVault: una página que **vigila el servidor** (discos, pools, contenedores, máquinas virtuales, CPU y red), avisa por correo cuando algo va mal y cuando se resuelve, y está en seis idiomas. Hecho con HTML, CSS y JavaScript sin dependencias, como esta web.',
        status: 'Los siete bloques están probados de principio a fin en una máquina virtual, incluida una instalación completa desde cero. Queda la última revisión antes de la **versión 1.0**, cuando se publicará el repositorio.'
    }
};
