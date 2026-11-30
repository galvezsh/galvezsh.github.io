'use strict';

/** The "omve" project's article, in English. */
export default {
    index: {
        what: "What it is",
        why: "Why",
        blocks: "What it does",
        spytower: "SpyTower",
        status: "Status"
    },
    titles: {
        why: "Why OMVE and not something else",
        blocks: "What it does, step by step"
    },
    content: {
        what: [
            "Setting up a home server properly takes days: updating, installing extras, preparing the disks, creating users with just the right permissions, hardening access, configuring Docker, virtual machines, backups and alerts… and if one day you have to reinstall it, **back to square one**.",
            "OMVE does all of that by itself. You write a **profile** (a short YAML file with whatever you want different from the defaults), run it on a freshly installed OpenMediaVault 8 and **always get the same server**, ready and hardened. It is safe to run again: every step checks first and only changes what is missing."
        ],
        why: [
            "The idea is simple: **a NAS first**, with services in containers and virtualisation as an extra, all in **a single system**:",
            [
                "**Compared with Proxmox VE**: there the NAS usually runs inside a virtual machine, with two systems to maintain. OMVE uses the disks directly.",
                "**Compared with TrueNAS SCALE**: more freedom to change the system, and standard Docker Compose on Debian.",
                "**Compared with Unraid**: free and open source, with ZFS at its core."
            ],
            "OMVE does not replace OpenMediaVault: it installs, configures and extends it with OpenMediaVault's own tools, so everything is still managed from its web interface."
        ],
        blocks: [
            "The work is split into seven blocks:",
            [
                "**Base system**: updates, omv-extras, the Proxmox kernel, built-in ZFS and tweaks so the system lasts on a USB stick.",
                "**Identity and access**: an administrator with key-only SSH, one unprivileged account per service and temporary lockouts after failed passwords.",
                "**Storage**: creates or imports the ZFS pools (mirrors, RAID-Z or combinations), the folders, their permissions and the shares. It never deletes data without asking.",
                "**Docker**: hardened, isolated, with ready-made templates for the most common services.",
                "**Virtualisation**: KVM ready to create machines from the web interface, with an orderly shutdown.",
                "**Health and backups**: SMART tests, a monthly scrub, snapshots and disks that spin down when idle.",
                "**SpyTower**: its own dashboard (below)."
            ]
        ],
        spytower: "An OpenMediaVault plugin of my own: a page that **watches the server** (disks, pools, containers, virtual machines, CPU and network), sends an email when something goes wrong and when it is fixed, and speaks six languages. Built with HTML, CSS and JavaScript with no dependencies, like this website.",
        status: "All seven blocks have been tested end to end in a virtual machine, including a full install from scratch. What is left is the final review before **version 1.0**, when the repository will be published."
    }
};
