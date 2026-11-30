'use strict';

/** The "kinobu" project's article, in English. */
export default {
    title: "🌳 Kinobu: the agentic Ubuntu desktop 🌳",
    index: {
        i1: "Introduction",
        i2: "What is Kinobu?",
        i3: "Why it exists",
        i4: "The name",
        i5: "From Orkestr OS to Kinobu",
        i6: "How it works",
        i7: "Current status"
    },
    subtitles: {
        s2: "What is Kinobu?",
        s3: "Why it exists",
        s4: "The name",
        s5: "From Orkestr OS to Kinobu",
        s6: "How it works",
        s7: "Current status"
    },
    content: {
        c1: [
            "Kinobu is **a script that turns a fresh Ubuntu 26.04 LTS into a computer ready to work with AI**. The apps, the development tools, AI agents truly integrated into the system, a voice assistant and a familiar, good-looking desktop where everything works together from the first minute.",
            "This document tells what it is, where it comes from and how it grows. It will be extended with each version."
        ],
        c2: [
            "Kinobu is not a new distribution or an ISO: it is **a Bash script** that runs on Ubuntu and GNOME, checks the computer, lets you choose your software and sets everything up, asking before changing anything.",
            [
                "**A desktop you already know**: a dock at the bottom, four workspaces and shortcuts that are easy to guess, with **Trail**, the shortcut cheat sheet, on Super+K.",
                "**AI agents, integrated**: Claude Code opens with Super+Shift+Enter, knows the system through Kinobu’s skill and tells you when it finishes or needs your permission.",
                "**Willow**, a voice assistant that listens, answers aloud with voices that run on the computer itself and hands real work to the agent.",
                "**Seasons**, which changes the whole look at once with eight themes, each with dark and light palettes.",
                "**Made for every user** of the computer, and it never touches disks or partitions."
            ]
        ],
        c3: [
            "Kinobu is based on [Omarchy](https://omarchy.org), the system made by DHH (the creator of Ruby on Rails): a beautiful, opinionated Linux where everything comes ready. Installing an AI agent is easy; **truly integrating it into the system** is not, and Omarchy proves it can be done well.",
            "But Omarchy is built on Arch Linux and Hyprland: a base that updates every day, where tomorrow’s update can break part of your computer, and a desktop you have to learn from scratch. Kinobu was born from the need to bring that idea to a base that is **stable for years** (Ubuntu LTS) and a desktop **you already know** (GNOME)."
        ],
        c4: [
            "**Ki** + g**no**me + u**bu**ntu = **Kinobu**. Like Omarchy, the name says what it is made of: GNOME and Ubuntu are the base. *Ki* means “tree” in Japanese and *nobu*, “to grow”: **the tree grows**.",
            "A tree is not replaced: it keeps its roots and its trunk and grows on them. Kinobu does not reinvent Ubuntu or GNOME; it improves what already works. The logo is a trunk seen from above, and each major version will be a new ring, named after a fruit."
        ],
        c5: [
            "Kinobu did not start from zero. Its first life was **Orkestr OS** (November 2026, versions 0.1 to 0.5): a script that set Ubuntu up for AI with several agents at once, notifications, an approval window, a welcome tour and Axis, the voice assistant that lives on today as Willow.",
            "It worked, and it showed what had to change. On 16 November 2026 I started Kinobu from scratch with everything it taught:",
            [
                "**A name that says what it is**, made of GNOME and Ubuntu.",
                "**A tidier inside**: a shared part for the whole system and a personal part for each user.",
                "**One agent done completely** before the next, instead of many at once.",
                "**Easier to follow**: a visual installer in the terminal, made for people new to Linux."
            ]
        ],
        c6: [
            "Kinobu is about 2,700 lines of **Bash** (`kinobu.sh` and `lib/`) plus the files it installs: its own apps (Sprout, Trail, Echo, Gate, Willow and Seasons), themes, skills for the agents and services. It installs in two layers: a shared part in `/usr/local/share/kinobu` and a personal part in each user’s home folder.",
            "It can run as many times as you like: **it only does what is missing**, saves the GNOME settings first and logs every run. It is tested in a simulated environment (a fake home folder and a separate GNOME settings database)."
        ],
        c7: [
            "**Version 0.3.3** is released and **0.4** is in development. Next: `kinobu --update` updating itself from the published releases, new users starting with Kinobu’s desktop at once and full checks on a clean computer.",
            "Kinobu is still in development: it works on my computer, but I do not recommend it yet for one you care about. This document will be completed with each version."
        ]
    }
};
