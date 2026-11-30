'use strict';

/** The "kinobu" project's article (Kinobu's website inside the portfolio), in English. */
export default {
    index: {
        what: "What it is",
        why: "Why it exists",
        name: "The name",
        origin: "Origin",
        features: "What you get",
        apps: "Its apps",
        customisation: "Customisation",
        install: "Installation",
        releases: "Releases",
        inside: "How it works"
    },
    titles: {
        what: "What is Kinobu?",
        origin: "From Orkestr OS to Kinobu",
        features: "Ready from the very first minute",
        apps: "Small apps that tie it all together",
        customisation: "Make it yours with Seasons",
        install: "Three lines and done",
        releases: "How it grows",
        inside: "How it works inside"
    },
    what: {
        motto: "**Stable roots, endless growth.**",
        lead: "One script turns a fresh **Ubuntu 26.04 LTS** into a computer ready to work with AI: the apps, the development tools, AI agents truly integrated into the system, a voice assistant and a familiar, good-looking desktop where everything works together from the first minute."
    },
    why: [
        "Kinobu is based on [Omarchy](https://omarchy.org), the system made by DHH (the creator of Ruby on Rails): a beautiful, opinionated Linux where everything comes ready. Installing an AI agent is easy; **truly integrating it into the system** is not, and Omarchy proves it can be done well.",
        "But Omarchy is built on Arch Linux and Hyprland: a base that updates every day, where tomorrow’s update can break part of your computer, and a desktop you have to learn from scratch. Kinobu was born from the need to bring that idea to a base that is **stable for years** (Ubuntu LTS) and a desktop **you already know** (GNOME), made for real work and programming."
    ],
    name: [
        "*Ki* + g**no**me + u**bu**ntu = **Kinobu**",
        "Like Omarchy, the name says what it is made of: **GNOME** and **Ubuntu** are the base. *Ki* means “tree” in Japanese and *nobu*, “to grow”: **the tree grows**.",
        "A tree is not replaced: it keeps its roots and its trunk and grows on them. Kinobu does not reinvent Ubuntu or GNOME; it improves what already works. The logo is a trunk seen from above, and each major version will be a new ring, named after a fruit."
    ],
    origin: {
        lead: "Kinobu did not start from zero: it is the second life of an earlier project.",
        orkestr: {
            period: "November 2026 · 0.1 → 0.5",
            text: "The first attempt: a script that set Ubuntu 26.04 up for AI with several agents at once (Claude Code, Codex, Cursor, Antigravity…), notifications, an approval window, a welcome tour and Axis, the voice assistant that lives on today as Willow. It worked, and it showed what had to change."
        },
        kinobu: {
            period: "Since 16 November 2026",
            text: "Rebuilt from scratch with everything Orkestr taught: the same job, done more carefully, better integrated and easier for people who are new to Linux."
        },
        reasonsTitle: "Why start again",
        reasons: [
            "**A name that says what it is**: Kinobu is made of GNOME and Ubuntu, and it grows like a tree.",
            "**A tidier inside**: a shared part for the whole system and a personal part for each user.",
            "**One agent done completely** before the next, instead of many at once.",
            "**Easier to follow**: a visual installer in the terminal, made for people new to Linux."
        ]
    },
    features: {
        lead: "Kinobu installs, sets up and joins the pieces so you do not have to.",
        desktop: {
            title: "A desktop you already know",
            text: "A dock at the bottom, four workspaces, shortcuts that are easy to guess and **Trail**, the cheat sheet on **Super+K**."
        },
        agents: {
            title: "AI agents, integrated",
            text: "Claude Code opens with **Super+Shift+Enter**, knows this system through Kinobu’s skill, builds programs the right way and tells you when it finishes or needs your permission."
        },
        voice: {
            title: "Talk to your computer",
            text: "**Willow** listens and answers aloud with voices that run on your computer: it changes the volume, the theme or the music, sets reminders and hands real work to your agent."
        },
        look: {
            title: "Your look, your way",
            text: "**Seasons** changes the whole look at once with eight themes, each with dark and light palettes: app colours, icons, cursor, terminal and a wallpaper per workspace."
        },
        guided: {
            title: "Easy to follow",
            text: "A quick check of your computer, menus to choose your software and a clean screen that shows each step, made for people who are new to the terminal."
        },
        safe: {
            title: "Done right, then left alone",
            text: "Run it again at any time: it only does what is missing. It saves your GNOME settings first, logs every run, works for every user and never touches disks or partitions."
        }
    },
    apps: {
        lead: "Kinobu brings its own apps, made for this desktop and looking like the rest of it.",
        sprout: {
            role: "Welcome",
            text: "Greets you on your first login and shows you the essentials."
        },
        trail: {
            role: "Cheat sheet",
            text: "Every shortcut of the desktop, one key away."
        },
        willow: {
            role: "Voice assistant",
            text: "Listens, answers aloud and hands work to your agent."
        },
        seasons: {
            role: "Themes",
            text: "Themes, palettes, icons, cursors and wallpapers, and themes of your own."
        },
        echo: {
            role: "Notifications",
            text: "Tells you when the agent finishes or needs you."
        },
        gate: {
            role: "Approvals",
            text: "Nothing important happens without your approval."
        }
    },
    customisation: {
        lead: "Kinobu comes with **eight themes**, each with dark and light palettes, and **Seasons** switches everything at once: colours, icons, cursor, terminal and wallpapers. Pick one and watch this section change, just as your desktop would.",
        note: "In Kinobu every theme brings at least two dark and two light palettes; here you see one of each, following the website's light or dark mode.",
        picker: "Kinobu's themes",
        basedOn: "based on {origin}"
    },
    install: {
        lead: "Run it **as your normal user** (not with `sudo`) from a terminal in the GNOME desktop. It checks the computer, lets you choose your software, tells you what it is going to do and asks before changing anything.",
        requirementsTitle: "You need",
        requirements: [
            "**Ubuntu 26.04 LTS** (amd64), freshly installed",
            "About **25 GB** free",
            "An internet connection"
        ],
        warning: {
            title: "A project in development",
            text: "Kinobu has not been officially released yet and has no stable version. It runs on its author's computer and is tested in simulation, but not yet on a clean computer: do not use it on one you care about yet."
        },
        commandsTitle: "Commands",
        commands: {
            check: "Only checks this computer; nothing is changed",
            install: "Sets this computer up",
            update: "After `git pull`: updates everything and keeps your look",
            manual: "Lets you choose which parts to run",
            user: "Sets Kinobu up for another user (runs by itself at their first login)"
        }
    },
    releases: {
        lead: "Every release in a few words, from Orkestr OS to today.",
        kinobuTitle: "Kinobu",
        orkestrTitle: "Orkestr OS, the origin",
        latest: "Latest",
        next: "In development",
        unreleased: "Not released",
        items: {
            v04: "Coming next: `kinobu --update` updates itself from the published releases (checked with SHA-256 and a signature), new users start with Kinobu’s desktop at once and full checks on a clean computer.",
            v033: "The agent agrees a spec with you before it programs, a council of advisors for your decisions, login and logout sounds in Seasons, an account picture from the start, Willow leaves links in the window instead of reading them, Papirus folders in the theme's colour and downloads that no longer hang.",
            v031: "Every workspace keeps its own wallpaper again when the theme changes, and the agents’ instructions are redone: a short system skill and one for programming. Agents talk in your language and Willow knows where you are.",
            v03: "Your own themes in Seasons, legible terminals, the theme’s accent in fastfetch, Kinobu’s rings on the boot screen under the maker’s logo and a login screen without Ubuntu’s logo.",
            v02: "Kinobu’s look and its own apps: themes with palettes and Seasons to choose them, wallpapers from Wallhaven, Willow with safe actions, Kinobu Agent and the first real install.",
            v01: "The successor of Orkestr OS, rebuilt from scratch: the same job, with a new name, a tidier inside and a setup that is easier to follow.",
            o05: "Axis, the voice assistant, the AGPL licence, every text translated in one place and a calm wait for apt. Kinobu took over from here.",
            o04: "No downgrades, the orkestr-system subagent to investigate the computer and a new approval window for the agents.",
            o03: "A welcome tour, a tidy app grid, Handy’s settings, Geary and Cursor CLI.",
            o02: "Five software menus, virtual machines, agent notifications, `--update` and app colours in GTK.",
            o01: "The first beta: a full rewrite of an earlier setup script, with apps, AI agents, drivers and a tuned terminal."
        }
    },
    inside: [
        "Kinobu is about 2,700 lines of **Bash** (`kinobu.sh` and `lib/`) plus the files it installs: its own apps (Sprout, Trail, Echo, Gate, Willow and Seasons), themes, skills for the agents and services. It installs in two layers: a shared part in `/usr/local/share/kinobu` and a personal part in each user’s home folder.",
        "It can run as many times as you like: **it only does what is missing**, saves the GNOME settings first and logs every run. It is tested in a simulated environment (a fake home folder and a separate GNOME settings database)."
    ]
};
