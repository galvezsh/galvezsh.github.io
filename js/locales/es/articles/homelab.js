'use strict';

/**
 * The "homelab" project's article, in Spanish: a shorter rewrite (2026-11-30) of DigitalVoid's
 * home server guide, for readers who know nothing about hardware.
 */
export default {
    index: {
        intro: 'Introducción',
        buyOrBuild: '¿Comprar o montar?',
        money: 'Dónde gastar el dinero',
        nobody: 'Lo que nadie te cuenta',
        drives: 'Discos duros',
        ssd: 'SSD',
        lanes: 'La placa base',
        myServer: 'Mi servidor, pieza a pieza',
        boardCpu: 'Placa y procesador',
        ramPower: 'Memoria y fuente',
        storage: 'Los discos',
        case: 'La caja',
        software: 'El software',
        setup: 'Primeros pasos',
        zfs: 'ZFS: datos a salvo',
        permissions: 'Usuarios y permisos',
        docker: 'Servicios con Docker',
        vms: 'Máquinas virtuales',
        conclusion: 'Conclusión'
    },
    titles: {
        buyOrBuild: '¿Comprar uno hecho o montarlo tú?',
        money: 'Dónde gastar el dinero (y dónde no)',
        nobody: 'Lo que nadie te cuenta del hardware',
        drives: 'Discos duros: no todos graban igual',
        ssd: 'SSD: la velocidad no lo es todo',
        lanes: 'La placa base, el esqueleto del servidor',
        myServer: 'Mi servidor, pieza a pieza',
        boardCpu: 'Placa base y procesador',
        ramPower: 'Memoria RAM y fuente de alimentación',
        storage: 'Los discos: tres grupos, tres usos',
        case: 'La caja',
        software: 'El software: OpenMediaVault',
        setup: 'Primeros pasos',
        zfs: 'ZFS: que un disco roto no sea un drama',
        permissions: 'Usuarios y permisos: cada uno, sus llaves',
        docker: 'Servicios con Docker',
        vms: 'Máquinas virtuales con KVM',
        conclusion: 'Conclusión'
    },
    content: {
        intro: [
            'Un **servidor casero** es un ordenador que se queda encendido en casa día y noche y trabaja para ti: guarda tus fotos y documentos, te sirve películas a la tele, hace copias de seguridad y puede alojar tus propios proyectos. Es tu propia «nube», pero en tu salón y sin pagar cuotas.',
            'Monté el mío **sin saber prácticamente nada del tema** y cometí muchos errores por el camino. Esta guía resume todo lo que aprendí en casi tres años para que **tú no tropieces con las mismas piedras**. No hace falta saber de hardware ni de programación: explico cada idea desde cero.'
        ],
        buyOrBuild: [
            'Hay dos caminos, y los dos son válidos:',
            [
                '**Comprar uno de marca** (Synology, QNAP, Asustor): lo enciendes y en media hora funciona. Ideal si solo quieres guardar fotos y documentos o ver alguna película. Es cómodo, pero no es lo más barato y apenas se puede mejorar.',
                '**Montarlo tú**, eligiendo cada pieza como en un PC: más trabajo al principio, pero **más barato a la larga**, más potente y ampliable. Es el camino si tienes una gran colección de películas, quieres máquinas virtuales o servicios propios, o simplemente te gusta cacharrear.'
            ],
            'Cuenta con un presupuesto de entre **300 € y más de 1000 €**, según lo que quieras guardar. Esta guía va del segundo camino, aunque casi todo sirve también para el primero.'
        ],
        money: [
            'La idea más importante de toda la guía: **el hardware siempre se puede reemplazar, pero tus datos no.**',
            [
                '**Procesador, placa base y memoria**: aquí se puede ahorrar mucho comprando de **segunda mano**. Son piezas que duran años y se encuentran a muy buen precio.',
                '**Los discos duros**: es lo más caro y lo más delicado. Mejor **nuevos**; si son de segunda mano, comprueba su salud (el informe **SMART**) y que tengan muy pocas horas de uso. Compensa que sean de **4 TB o más**: menos discos para el mismo espacio, menos consumo y menos piezas que puedan fallar.',
                '**La fuente de alimentación**: no escatimes. Una fuente mala da una corriente inestable, no entrega la potencia que promete y puede llevarse por delante todo lo demás.'
            ]
        ],
        nobody: 'Antes de comprar nada conviene entender tres cosas que casi nadie explica y que marcan la diferencia en un servidor que va a estar encendido años.',
        drives: [
            'Un disco duro guarda los datos en pistas magnéticas, como los surcos de un vinilo. Hay dos formas de colocarlas: **CMR**, con las pistas separadas, y **SMR**, con las pistas solapadas como las tejas de un tejado para que quepan más.',
            'El problema del SMR: para cambiar una pista hay que reescribir también sus vecinas, así que es **mucho más lento al escribir** y sufre cuando el sistema tiene que reconstruir datos tras un fallo.'
        ],
        drives2: [
            '**Mi consejo: elige siempre CMR.** El SMR solo merece la pena muy barato y para cosas que casi nunca cambian, como películas o copias de seguridad. Yo compré cuatro SMR sin saberlo (100 € cada uno frente a 150 € los CMR), y más abajo cuento cómo lo resolví.',
            'Un detalle más: los discos grandes (de 8 TB en adelante) suelen ir **rellenos de helio**. El helio acaba escapándose con los años y estos discos suelen fallar justo cuando acaba la garantía. Para casa, **mejor discos con aire**.'
        ],
        ssd: [
            'De un SSD casi todo el mundo mira solo la velocidad que anuncia la caja, pero lo que de verdad importa en un servidor es otra cosa: **cuánto aguanta** (los TBW, los terabytes que puede escribir en su vida), si tiene **memoria caché** y, sobre todo, **qué chips de memoria lleva**.',
            'Los chips **TLC** son hoy el mejor equilibrio entre precio y duración (los **QLC** son más baratos, pero se desgastan antes). En mis pruebas, los SSD con chips **YMTC de 232 capas** rindieron más que muchas marcas conocidas, se calentaron menos y aguantaron el triple de escritura de lo prometido.',
            'Por eso los SSD **no se comparan por marca, sino por gama**. Lo explica de maravilla y en muy pocos minutos [acaele](https://www.youtube.com/@acaele) en este vídeo (todo el mérito es suyo):'
        ],
        lanes: [
            'Todo se conecta a la placa base, así que es **el primer cuello de botella** si está mal elegida. Piensa en ella como una red de carreteras: el procesador reparte un número limitado de **carriles** (las líneas PCI Express) entre los discos, las tarjetas y los puertos.',
            'En placas baratas hay más conectores que carriles, y algunos se comparten: es típico que **al usar el segundo hueco M.2 se apaguen uno o dos puertos SATA**. Con las tarjetas que añaden puertos SATA pasa algo parecido: cuatro discos se reparten el ancho de un solo carril, y si los usas a la vez cada uno va a menos de la mitad de su velocidad.',
            '**Lee el manual de la placa antes de comprarla**: ahí se ve qué se comparte con qué. Si puedes, invierte un poco más en una placa de gama media con buen chipset; te permitirá crecer sin cambiarlo todo.'
        ],
        myServer: 'Así es el mío. Lo cuento con precios reales para que se vea que un servidor potente no tiene por qué ser caro si se compra con cabeza.',
        boardCpu: [
            [
                '**Placa base Gigabyte Z690 Gaming X DDR4**, de segunda mano por **80 €** (250 € nueva). La elegí por su conectividad: 6 puertos SATA y 4 huecos para SSD NVMe a la vez, sin que se anulen entre ellos, y ranuras para ampliar con una tarjeta de red de 10 Gb o más SSD.',
                '**Procesador Intel i5-12600K**, de segunda mano y prácticamente precintado, por **90 €** (180 € nuevo). Le bajé el voltaje y limité su potencia: en reposo consume **alrededor de 1 W** y a plena carga unos 100 W. Lo refrigera un disipador Be Quiet! Dark Rock Pro 4 (40 €), y no pasa de 60 ºC.'
            ]
        ],
        whyIntel: [
            '¿Por qué Intel y no AMD? AMD es una gran opción, pero para un servidor casero Intel tiene tres ventajas: **mejor soporte en Linux**, **consumo en reposo muy bajo** (importante en algo encendido 24 horas) y **Quick Sync**, la gráfica integrada que convierte vídeo en tiempo real para ver películas en cualquier dispositivo. Mi gráfica puede hacerlo con dos películas a la vez.',
            'Recomiendo Intel de **12.ª u 11.ª generación** (el i5-12400 o el i3-12100 son opciones estupendas y baratas). Las 13.ª y 14.ª tuvieron problemas de degradación con el uso continuo. En AMD, los **Ryzen 5000** (mejor sin gráfica integrada) o, si el presupuesto lo permite, los **7000 y 9000**, que hoy tienen incluso más conectividad que Intel.'
        ],
        ramPower: [
            [
                '**Memoria RAM**: en un servidor importa **la cantidad**, no la velocidad. Con **8 GB** basta para guardar archivos; con **16 GB** puedes tener alguna máquina virtual; yo uso **32 GB** porque ZFS (el sistema que protege mis datos, lo explico más abajo) aprovecha la memoria que sobre para ir más rápido.',
                '**Fuente de alimentación**: con certificado **80 Plus Bronce** como mínimo, para que no desperdicie energía y dé de verdad los vatios que promete. La mía es una Nox Urano VX650 (50 €). No hace falta pagar más por una fuente modular: con una caja amplia los cables se ordenan igual.'
            ]
        ],
        storage: [
            'Aquí está el corazón del servidor. Lo organicé en **tres grupos**, cada uno con el tipo de disco que mejor encaja con su uso, y **todos duplicados**: si un disco se rompe, su pareja tiene una copia exacta y el servidor sigue funcionando.',
            'Los cuatro discos duros eran los SMR que compré por error. Como sufren al reconstruir datos, en lugar de un RAID 5 (que con SMR ha hecho perder todo a mucha gente) los monté en **dos espejos**: pierdo la mitad del espacio, pero gano seguridad. En total: discos duros **400 €**, SSD SATA **120 €**, SSD NVMe **100 €**.'
        ],
        case: 'Una **Antec P101 Silent** (100 €): grande, con **8 huecos para discos** justo delante de los ventiladores y paneles con espuma que absorben el ruido, algo que se agradece en un equipo encendido día y noche. Buenas alternativas son las Fractal Design Define R5, R6 o 7, que se encuentran de segunda mano; la caja no se desgasta.',
        software: [
            'Con el hardware listo toca darle vida. Uso **OpenMediaVault 7**: gratuito, de código abierto y basado en **Debian**, la distribución de Linux más usada. Se maneja desde el navegador con una interfaz sencilla, aunque para algunas cosas toca abrir la terminal.',
            '¿Por qué no otros? **Unraid** es de pago. **TrueNAS Core**, que usé más de un año, es muy robusto pero se basa en FreeBSD, con menos soporte que Linux; y **TrueNAS Scale** limita mucho lo que puedes cambiar del sistema. OpenMediaVault me da lo mismo que ellos (incluido ZFS) con total libertad.'
        ],
        setup: [
            'No explico la instalación, que está muy bien documentada. Una vez instalado, preparé un **script en mi GitHub** que actualiza el sistema, instala Docker y OMV-Extras (las ampliaciones de OpenMediaVault) y crea los grupos de usuarios básicos con un solo comando:',
            '`wget -O - https://raw.githubusercontent.com/galvezsh/omvsetup/master/configure.sh | bash`',
            'Después, dos pasos importantes:',
            [
                '**Fijar el kernel 6.8 de Proxmox** (el núcleo del sistema) con el plugin *openmediavault-kernel*: los más nuevos todavía no se llevan bien con ZFS ni con las máquinas virtuales.',
                '**Instalar los plugins** *openmediavault-zfs* y *openmediavault-kvm* (y, si quieres, *diskstats* para ver estadísticas de los discos).'
            ]
        ],
        zfs: [
            '**ZFS** es el sistema que organiza los discos y protege los datos. Agrupa discos en una **pool** (un «almacén») y decide cómo repartir y duplicar la información. Se crea desde *Almacenamiento → ZFS → Añadir pool*, eligiendo el tipo:',
            [
                '**Espejo**: dos discos con lo mismo. Si uno muere, no pierdes nada.',
                '**RAIDZ1, Z2, Z3**: reparte los datos entre varios discos y reserva uno, dos o tres para poder reconstruir lo perdido. Aprovecha más el espacio (es el equivalente a RAID 5 y 6).',
                '**Varios espejos juntos** (el equivalente a RAID 10): lo que uso yo. Creas una pool en espejo con dos discos y luego la **amplías con otra pareja**.'
            ]
        ],
        zfs2: [
            'La gran ventaja frente a un RAID 10 clásico es que **puedo seguir añadiendo parejas de discos** cuando necesite más espacio, sin rehacer nada.',
            'Dos ajustes que recomiendo al crear la pool: **ashift=12** (el adecuado para discos modernos) y **compresión LZ4**, que ahorra espacio sin apenas gastar procesador.'
        ],
        permissions: [
            'Esta parte casi nadie la explica y es la más importante para la seguridad. La regla es sencilla: **cada usuario y cada servicio solo debe tener las llaves de las habitaciones que necesita.** Así, si alguien entra por una puerta, no puede pasearse por toda la casa.',
            'En OpenMediaVault se hace en *Almacenamiento → Carpetas compartidas*, con las **ACL**, que dicen quién puede leer y quién puede escribir en cada carpeta. Por ejemplo, creo un usuario solo para Docker que puede tocar únicamente las carpetas de sus servicios; y un usuario normal nunca debería poder administrar el sistema.',
            'Al principio esto da algún dolor de cabeza (a mí las máquinas virtuales no arrancaban por falta de permisos), pero cada error de este tipo es una puerta que habrías dejado abierta.'
        ],
        docker: [
            '**Docker** permite instalar programas en «cajas» aisladas del resto del sistema, cada una con lo mínimo para funcionar: un servidor de películas, una VPN para conectarte a casa desde fuera, una web… A estos pequeños servicios los llamo **microservicios**.',
            'Por defecto Docker ejecuta todo como administrador, lo cual no es buena idea. Por eso uso las imágenes de [LinuxServer](https://www.linuxserver.io/our-images), preparadas para funcionar con un **usuario sin privilegios**. En la imagen se ve mi servidor de películas **Jellyfin**: las carpetas de películas y series están montadas **en solo lectura** (`:ro`), así que aunque alguien lo atacara, no podría borrar nada.'
        ],
        vms: [
            'Docker es perfecto para servicios ligeros, pero a veces necesitas **un ordenador entero dentro del servidor**: para probar otro sistema operativo, usar un programa de Windows o abrir un archivo sospechoso sin riesgo. Para eso están las **máquinas virtuales**, con KVM (la misma tecnología que usa Proxmox).',
            'Los pasos, en *Servicios → KVM*:',
            [
                '**Pools**: una carpeta para las imágenes de instalación (solo lectura) y otra para los discos de las máquinas. Hay que marcarlas como activas.',
                '**Red**: activar la red por defecto (o *macvtap*, si quieres que la máquina tenga su propia IP en tu casa).',
                '**Permisos**: dar acceso al usuario **libvirt-qemu**, que es quien ejecuta las máquinas (lectura y escritura en la carpeta de máquinas, solo lectura en la de imágenes, con la opción *recursivo*). Este es el paso que más gente olvida.',
                '**Crear la máquina**: nombre, procesadores (entre un cuarto y la mitad de los del servidor), memoria y disco: **RAW** si quieres el máximo rendimiento, **QCOW2** si prefieres que ocupe solo lo que usa y poder hacer instantáneas.'
            ]
        ],
        vms2: 'Para verla se abre la **consola** (VNC o SPICE) en el navegador. Dos trucos: si el botón de confirmar no aparece, borra y vuelve a escribir un dígito del puerto; y si la consola no carga, cambia en la dirección el nombre del servidor por su IP.',
        conclusion: [
            'Esto no es todo lo que puede hacer un servidor casero, ni de lejos: es la base para que funcione bien, sea seguro y no te dé sustos. A partir de aquí, cada uno le saca el partido que quiera.',
            'Montarlo no es trivial: a mí me llevó más de seis meses entre pruebas, escritura y dolores de cabeza. Pero desde que monté la primera versión a principios de 2023 no me arrepiento: **es uno de los proyectos más divertidos y enriquecedores que he hecho**. Si estás pensando en montar el tuyo, adelante. Ojalá esta guía te ahorre algunos tropiezos.'
        ]
    },
    alt: {
        cmrSmr: 'Diagrama: en CMR las pistas están separadas; en SMR se solapan como tejas',
        storage: 'Diagrama: los tres grupos de discos del servidor y para qué sirve cada uno',
        plugins: 'Los plugins de OpenMediaVault',
        raid10: 'Diagrama: una pool de ZFS con dos espejos de dos discos cada uno',
        acl: 'Los permisos de una carpeta compartida en OpenMediaVault',
        docker: 'El archivo de Docker Compose de Jellyfin',
        kvm: 'Crear una máquina virtual en OpenMediaVault'
    }
};
