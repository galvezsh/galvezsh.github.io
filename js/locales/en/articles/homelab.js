'use strict';

/** The "homelab" project's article, in English (from the Spanish rewrite of 2026-11-30). */
export default {
    index: {
        intro: 'Introduction',
        buyOrBuild: 'Buy or build?',
        money: 'Where to spend',
        nobody: 'What nobody tells you',
        drives: 'Hard drives',
        ssd: 'SSDs',
        lanes: 'The motherboard',
        myServer: 'My server, piece by piece',
        boardCpu: 'Board and processor',
        ramPower: 'Memory and power',
        storage: 'The disks',
        case: 'The case',
        software: 'The software',
        setup: 'First steps',
        zfs: 'ZFS: data kept safe',
        permissions: 'Users and permissions',
        docker: 'Services with Docker',
        vms: 'Virtual machines',
        conclusion: 'Conclusion'
    },
    titles: {
        buyOrBuild: 'Buy one ready-made or build it yourself?',
        money: 'Where to spend the money (and where not to)',
        nobody: 'What nobody tells you about the hardware',
        drives: "Hard drives: they don't all record the same way",
        ssd: "SSDs: speed isn't everything",
        lanes: "The motherboard, the server's skeleton",
        myServer: 'My server, piece by piece',
        boardCpu: 'Motherboard and processor',
        ramPower: 'Memory and power supply',
        storage: 'The disks: three groups, three uses',
        case: 'The case',
        software: 'The software: OpenMediaVault',
        setup: 'First steps',
        zfs: "ZFS: so a broken disk isn't a disaster",
        permissions: 'Users and permissions: everyone gets their own keys',
        docker: 'Services with Docker',
        vms: 'Virtual machines with KVM',
        conclusion: 'Conclusion'
    },
    content: {
        intro: [
            'A **home server** is a computer that stays on at home day and night and works for you: it keeps your photos and documents, streams films to your TV, makes backups and can host your own projects. It is your own "cloud", but in your living room and with no monthly fees.',
            'I built mine **knowing almost nothing about it** and made plenty of mistakes along the way. This guide sums up everything I learned in almost three years so that **you don\'t trip over the same stones**. You don\'t need to know about hardware or programming: I explain every idea from scratch.'
        ],
        buyOrBuild: [
            'There are two paths, and both are fine:',
            [
                '**Buy a branded one** (Synology, QNAP, Asustor): switch it on and it works in half an hour. Ideal if you only want to keep photos and documents or watch the odd film. Convenient, but not the cheapest, and it can hardly be upgraded.',
                '**Build it yourself**, choosing every part as for a PC: more work at first, but **cheaper in the long run**, more powerful and expandable. The path to take if you have a large film collection, want virtual machines or your own services, or simply enjoy tinkering.'
            ],
            'Expect a budget from **€300 to well over €1,000**, depending on what you want to store. This guide follows the second path, though almost everything applies to the first too.'
        ],
        money: [
            'The most important idea in the whole guide: **hardware can always be replaced, your data can\'t.**',
            [
                '**Processor, motherboard and memory**: you can save a lot here by buying **second-hand**. These parts last for years and are easy to find at a good price.',
                '**Hard drives**: the most expensive and most delicate part. Better **new**; if second-hand, check their health (the **SMART** report) and that they have very few hours of use. Drives of **4 TB or more** pay off: fewer disks for the same space, less power and fewer parts that can fail.',
                '**The power supply**: don\'t skimp. A bad one delivers unstable power, doesn\'t give the wattage it promises and can take everything else down with it.'
            ]
        ],
        nobody: 'Before buying anything, it is worth understanding three things almost nobody explains, which make all the difference in a server that will be running for years.',
        drives: [
            'A hard drive stores data in magnetic tracks, like the grooves of a vinyl record. There are two ways to lay them out: **CMR**, with the tracks apart, and **SMR**, with the tracks overlapping like roof tiles so more fit.',
            'The problem with SMR: changing one track means rewriting its neighbours too, so it is **much slower at writing** and struggles when the system has to rebuild data after a failure.'
        ],
        drives2: [
            '**My advice: always choose CMR.** SMR is only worth it when very cheap and for things that hardly ever change, such as films or backups. I bought four SMR drives without knowing (€100 each against €150 for CMR), and further down I explain how I dealt with it.',
            'One more detail: large drives (8 TB and up) are often **filled with helium**. Helium leaks out over the years, and these drives tend to fail right when the warranty ends. For home use, **better drives filled with air**.'
        ],
        ssd: [
            'With an SSD, almost everyone looks only at the speed on the box, but what really matters in a server is something else: **how long it lasts** (the TBW, the terabytes it can write in its lifetime), whether it has a **cache** and, above all, **which memory chips it uses**.',
            'Today **TLC** chips are the best balance between price and lifespan (**QLC** chips are cheaper, but wear out sooner). In my tests, SSDs with **232-layer YMTC** chips performed better than many well-known brands, ran cooler and withstood three times the writes they promised.',
            'That is why SSDs **are not compared by brand, but by range**. [acaele](https://www.youtube.com/@acaele) explains it brilliantly in just a few minutes in this video (in Spanish, with subtitles; all the credit is his):'
        ],
        lanes: [
            'Everything plugs into the motherboard, so it is **the first bottleneck** if it is badly chosen. Think of it as a road network: the processor shares out a limited number of **lanes** (the PCI Express lanes) between the disks, the cards and the ports.',
            'Cheap boards have more connectors than lanes, and some are shared: typically, **using the second M.2 slot switches off one or two SATA ports**. Cards that add SATA ports have a similar issue: four disks share the width of a single lane, and if you use them at once each runs at less than half its speed.',
            '**Read the motherboard manual before buying it**: it shows what is shared with what. If you can, spend a little more on a mid-range board with a good chipset; it will let you grow without replacing everything.'
        ],
        myServer: 'This is mine. I give real prices to show that a powerful server doesn\'t have to be expensive if you buy wisely.',
        boardCpu: [
            [
                '**Gigabyte Z690 Gaming X DDR4 motherboard**, second-hand for **€80** (€250 new). I chose it for its connectivity: 6 SATA ports and 4 NVMe SSD slots at the same time, without one disabling another, and slots to expand with a 10 Gb network card or more SSDs.',
                '**Intel i5-12600K processor**, second-hand and practically still sealed, for **€90** (€180 new). I lowered its voltage and capped its power: at idle it uses **around 1 W** and at full load about 100 W. A Be Quiet! Dark Rock Pro 4 cooler (€40) keeps it under 60 ºC.'
            ]
        ],
        whyIntel: [
            'Why Intel and not AMD? AMD is a great option, but for a home server Intel has three advantages: **better Linux support**, **very low idle power** (important for something on 24 hours a day) and **Quick Sync**, the built-in graphics that converts video on the fly so films play on any device. Mine can do it for two films at once.',
            'I recommend Intel **12th or 11th generation** (the i5-12400 or the i3-12100 are great, cheap options). The 13th and 14th generations had degradation problems under continuous use. For AMD, the **Ryzen 5000** series (better without integrated graphics) or, if the budget allows, the **7000 and 9000** series, which today offer even more connectivity than Intel.'
        ],
        ramPower: [
            [
                '**RAM**: in a server, **the amount** matters, not the speed. **8 GB** is enough for storing files; with **16 GB** you can run a virtual machine or two; I use **32 GB** because ZFS (the system that protects my data, explained below) uses any spare memory to go faster.',
                '**Power supply**: at least **80 Plus Bronze** certified, so it doesn\'t waste energy and really delivers the watts it promises. Mine is a Nox Urano VX650 (€50). There is no need to pay extra for a modular one: with a roomy case the cables can be tidied just the same.'
            ]
        ],
        storage: [
            'This is the heart of the server. I organised it into **three groups**, each with the type of disk that best fits its use, and **all of them doubled**: if a disk breaks, its partner has an exact copy and the server keeps working.',
            'The four hard drives were the SMR ones I bought by mistake. Since they struggle to rebuild data, instead of RAID 5 (which, with SMR, has cost many people everything) I set them up as **two mirrors**: I lose half the space, but gain safety. In total: hard drives **€400**, SATA SSDs **€120**, NVMe SSDs **€100**.'
        ],
        case: 'An **Antec P101 Silent** (€100): large, with **8 drive bays** right in front of the fans and foam-lined panels that soak up noise, something you appreciate in a machine that runs day and night. Good alternatives are the Fractal Design Define R5, R6 or 7, easy to find second-hand; a case doesn\'t wear out.',
        software: [
            'With the hardware ready, it is time to bring it to life. I use **OpenMediaVault 7**: free, open source and based on **Debian**, the most widely used Linux distribution. It is managed from the browser with a simple interface, although some things need the terminal.',
            'Why not the others? **Unraid** is paid. **TrueNAS Core**, which I used for over a year, is very robust but based on FreeBSD, with less support than Linux; and **TrueNAS Scale** limits a lot what you can change in the system. OpenMediaVault gives me the same as they do (ZFS included) with complete freedom.'
        ],
        setup: [
            'I don\'t cover the installation, which is very well documented. Once installed, I prepared a **script on my GitHub** that updates the system, installs Docker and OMV-Extras (OpenMediaVault\'s add-ons) and creates the basic user groups with a single command:',
            '`wget -O - https://raw.githubusercontent.com/galvezsh/omvsetup/master/configure.sh | bash`',
            'Then two important steps:',
            [
                '**Pin the Proxmox 6.8 kernel** (the core of the system) with the *openmediavault-kernel* plugin: newer ones don\'t yet get along with ZFS or virtual machines.',
                '**Install the plugins** *openmediavault-zfs* and *openmediavault-kvm* (and, if you like, *diskstats* to see disk statistics).'
            ]
        ],
        zfs: [
            '**ZFS** is the system that organises the disks and protects the data. It groups disks into a **pool** (a "storeroom") and decides how to spread and duplicate the information. It is created from *Storage → ZFS → Add pool*, choosing the type:',
            [
                '**Mirror**: two disks holding the same data. If one dies, you lose nothing.',
                '**RAIDZ1, Z2, Z3**: spreads the data over several disks and keeps one, two or three to rebuild what is lost. It uses space better (the equivalent of RAID 5 and 6).',
                '**Several mirrors together** (the equivalent of RAID 10): what I use. You create a mirrored pool with two disks and then **extend it with another pair**.'
            ]
        ],
        zfs2: [
            'The big advantage over a classic RAID 10 is that **I can keep adding pairs of disks** when I need more space, without redoing anything.',
            'Two settings I recommend when creating the pool: **ashift=12** (right for modern disks) and **LZ4 compression**, which saves space while barely using the processor.'
        ],
        permissions: [
            'Almost nobody explains this part, and it is the most important one for security. The rule is simple: **every user and every service should only hold the keys to the rooms it needs.** That way, if someone gets in through one door, they can\'t wander around the whole house.',
            'In OpenMediaVault this is done in *Storage → Shared folders*, with **ACLs**, which say who can read and who can write in each folder. For example, I create a user just for Docker that can only touch its services\' folders; and a normal user should never be able to administer the system.',
            'At first this causes the odd headache (my virtual machines wouldn\'t start because of missing permissions), but every error of this kind is a door you would otherwise have left open.'
        ],
        docker: [
            '**Docker** lets you install programs in "boxes" isolated from the rest of the system, each with the bare minimum to work: a film server, a VPN to connect home from outside, a website… I call these small services **microservices**.',
            'By default Docker runs everything as administrator, which is not a good idea. That is why I use the [LinuxServer](https://www.linuxserver.io/our-images) images, prepared to run with an **unprivileged user**. The picture shows my **Jellyfin** film server: the films and series folders are mounted **read-only** (`:ro`), so even if someone attacked it, they couldn\'t delete anything.'
        ],
        vms: [
            'Docker is perfect for light services, but sometimes you need **a whole computer inside the server**: to try another operating system, use a Windows program or open a suspicious file safely. That is what **virtual machines** are for, with KVM (the same technology Proxmox uses).',
            'The steps, in *Services → KVM*:',
            [
                '**Pools**: one folder for the installation images (read-only) and another for the machines\' disks. They have to be marked as active.',
                '**Network**: enable the default network (or *macvtap*, if you want the machine to have its own IP on your home network).',
                '**Permissions**: give access to the **libvirt-qemu** user, which runs the machines (read and write in the machines folder, read-only in the images folder, with the *recursive* option). This is the step most people forget.',
                '**Create the machine**: name, processors (between a quarter and half of the server\'s), memory and disk: **RAW** for maximum performance, **QCOW2** if you prefer it to take only the space it uses and to be able to take snapshots.'
            ]
        ],
        vms2: 'To see it, open the **console** (VNC or SPICE) in the browser. Two tricks: if the confirm button doesn\'t appear, delete and retype one digit of the port; and if the console won\'t load, replace the server\'s name in the address with its IP.',
        conclusion: [
            'This is not everything a home server can do, not by a long way: it is the foundation for one that works well, is secure and gives you no scares. From here, everyone gets as much out of it as they want.',
            'Building it is not trivial: it took me more than six months of testing, writing and headaches. But since I built the first version in early 2023 I haven\'t regretted it once: **it is one of the most fun and rewarding projects I have ever done**. If you are thinking of building yours, go for it. I hope this guide saves you a few stumbles.'
        ]
    },
    alt: {
        cmrSmr: 'Diagram: in CMR the tracks are apart; in SMR they overlap like roof tiles',
        storage: "Diagram: the server's three groups of disks and what each one is for",
        plugins: 'The OpenMediaVault plugins',
        raid10: 'Diagram: a ZFS pool with two mirrors of two disks each',
        acl: 'The permissions of a shared folder in OpenMediaVault',
        docker: "Jellyfin's Docker Compose file",
        kvm: 'Creating a virtual machine in OpenMediaVault'
    }
};
