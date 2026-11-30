'use strict';

/** English (the reference is Spanish: `node tools/check-locales.mjs`). */
export default {
    meta: {
        description: "Portfolio of Alberto Gálvez (agalvezsh): multiplatform developer, Android, Kotlin Multiplatform and Spring Boot. Projects, experience and stack.",
        homeTitle: "Alberto Gálvez · {name}",
        projectsTitle: "Projects · {name}",
        contactTitle: "Contact · {name}"
    },
    common: {
        close: "Close",
        cancel: "Cancel",
        now: "present",
        copy: "Copy",
        copied: "Copied to the clipboard",
        copyFailed: "Could not copy: select it by hand"
    },
    header: {
        home: "Home",
        projects: "Projects",
        homeLabel: "{name}: go to the home page",
        nav: "Main",
        menu: "Menu",
        skip: "Skip to content",
        toLight: "Switch to light mode",
        toDark: "Switch to dark mode",
        language: "Language: {current}",
        languages: "Languages",
        contact: "Contact"
    },
    footer: {
        tagline: "Alberto Gálvez's portfolio.",
        pages: "Pages",
        source: "Website's code",
        social: "Social media",
        by: "© {year} {author} · {handle}",
        prefs: "This website only keeps your language, your mode and, for an hour, the GitHub data, in your browser.",
        reset: {
            button: "Reset",
            title: "Reset preferences",
            text: "The language, the mode and the GitHub data saved in this browser will be deleted, and the website will reload as on your first visit.",
            confirm: "Reset"
        },
        version: "Version {version} · handmade, no dependencies"
    },
    viewer: {
        label: "Picture viewer",
        previous: "Previous picture",
        next: "Next picture",
        open: "Enlarge picture",
        openNumber: "Enlarge picture {number}",
        alt: "{name}, picture {number}"
    },
    home: {
        hero: {
            working: "Currently working",
            available: "Available for work",
            hello: "Hi, I'm",
            name: "Alberto Gálvez",
            role: "Multiplatform developer · Android · KMP · Spring Boot",
            lead: "Over 5 years building software from Seville, Spain. I specialise in **mobile apps** and **REST API backends**, and in my free time I build tools, websites and systems that I publish on GitHub.",
            projects: "See projects ({count})",
            cv: {
                multiplatform: "CV · Android - KMP",
                backend: "CV · Spring Boot"
            },
            contacts: "Contact",
            photo: "Photo of Alberto Gálvez",
            terminal: {
                beginning: "building things in the void of",
                endings: [
                    "my mind",
                    "my head",
                    "my ideas",
                    "my thoughts"
                ]
            }
        },
        featured: {
            eyebrow: "Featured projects",
            title: "The ones I'm proudest of",
            lead: "The projects I've put the most hours into. Everything else, with filters by category and technology, is on the projects page.",
            all: "See all {count} projects"
        },
        stack: {
            groups: {
                development: "Languages and frameworks",
                data: "Databases and tools",
                ai: "Artificial intelligence"
            }
        },
        knowledge: {
            items: {
                microinformatics: {
                    title: "Computer Hardware",
                    summary: "Extensive knowledge in IT hardware: computers, servers, operating systems, etc. I’ve always been drawn to electronics and computing since I was a kid.",
                    detail: [
                        "**Computer assembly**: building and maintaining home PCs and servers.",
                        "**Operating systems**: managing, optimizing, and configuring home, enterprise, and custom OS setups.",
                        "**Network design**: topology, schematics, analysis, and optimization. Familiar with routers, switches, hubs, access points, etc."
                    ]
                },
                cybersecurity: {
                    title: "Cybersecurity",
                    summary: "Knowledge in modern cybersecurity fundamentals: system hardening, SIEM analysis, forensic analysis, ethical hacking, and incident response. I can also give cybersecurity awareness talks.",
                    detail: [
                        "**SIEM analyst**: endpoint monitoring with Elastic Stack (Elasticsearch, Kibana, Beats, and Logstash), Wazuh, and Suricata.",
                        "**Ethical hacking**: penetration testing to uncover vulnerabilities in apps and systems.",
                        "**System hardening**: securing critical systems using least privilege principles.",
                        "**Forensic analysis**: investigating causes of failures or cyberattacks."
                    ]
                }
            }
        },
        contact: {
            title: "Let's talk",
            lead: "I'm open to offers, projects and collaborations. **I always reply.**",
            more: "How to reach me",
            email: "Write to me"
        },
        facts: {
            years: {
                value: "+5",
                label: "years building software"
            },
            english: {
                value: "B2",
                label: "English level"
            },
            projects: {
                value: "",
                label: "projects in the portfolio"
            },
            place: {
                value: "Seville",
                label: "Spain"
            }
        },
        experience: {
            eyebrow: "Experience",
            title: "Where I've worked",
            now: "Current",
            more: "See more",
            others: "Other jobs",
            items: {
                e6: {
                    role: "Multiplatform software developer",
                    date: "January 2026 - Present",
                    summary: "Java backend with Spring Boot and Quarkus, and gRPC between services, following SOLID, DRY and Clean Code.",
                    details: [
                        "Developing multiplatform applications using Java in environments such as Spring Boot, Quarkus and technologies such as gRPC for asynchronous communications using good development practices such as SOLID, DRY and CleanCode principles, among others."
                    ]
                },
                e5: {
                    role: "Independent developer",
                    place: "Own projects",
                    date: "March 2025 - January 2026",
                    summary: "Android and multiplatform apps with Kotlin and Compose, and REST APIs with Spring Boot, hexagonal architecture and DDD.",
                    details: [
                        "Self-directed learning focused on cross-platform development using Kotlin Multiplatform and Compose Multiplatform, transferring the essence of native Android development to an environment capable of scaling to multiple devices, including iOS, desktop and web.",
                        "I also include in-depth study of backend ecosystems with Spring Boot, applying robust architectures such as layered and hexagonal architectures combined with Domain-Driven Design (DDD) principles. Furthermore, I have incorporated essential practices such as JWT authentication, Spring Security, BCrypt encryption, paging, and SOLID principles along with Clean Code guidelines to ensure maintainability, scalability, and good software engineering practices."
                    ]
                },
                e2: {
                    role: "Multiplatform developer (internship)",
                    date: "March 2023 - June 2023",
                    summary: "Web with PHP and CakePHP, PDF documents laid out in HTML and CSS, and mobile apps in Java.",
                    details: "Backend development in PHP with CakePHP, PhpStorm, and MariaDB. Conversion of PDF documents to HTML and CSS for web applications. Mobile application development using Java and XML, extending the company's multiplatform solutions."
                },
                e1: {
                    role: "Systems technician (internship)",
                    date: "March 2021 - June 2021",
                    summary: "Building and maintaining computers, technical support, Active Directory and network administration.",
                    details: "System administration and comprehensive infrastructure support. Assembly and configuration of equipment, design and management of local networks with preventive and corrective maintenance. Management of critical servers, IT security with anti-malware solutions, and helpdesk support for critical endpoints."
                },
                e4: {
                    role: "Logistics assistant",
                    place: "Netherlands",
                    date: "Sep 2024 - Mar 2025"
                },
                e3: {
                    role: "Delivery rider",
                    place: "Seville",
                    date: "Nov 2022 - Aug 2023"
                }
            }
        },
        skills: {
            eyebrow: "What I can do",
            title: "Stack and knowledge",
            lead: "The technologies I work with and what I know beyond code."
        },
        education: {
            eyebrow: "Education",
            title: "Studies and certifications",
            studies: "Education",
            certs: "Certifications",
            see: "See certificate",
            items: {
                e3: {
                    name: "Specialization Course in Cybersecurity",
                    date: "October 2023 - May 2024",
                    summary: "Hardening, SIEM analysis, forensic analysis, ethical hacking and incident response."
                },
                e2: {
                    name: "Higher Vocational Training in Multiplatform Application Development",
                    date: "September 2021 - May 2023",
                    summary: "Object-oriented programming, databases, and web, mobile and desktop apps."
                },
                e1: {
                    name: "Intermediate Vocational Training in Computer Systems and Networks",
                    date: "September 2019 - May 2021",
                    summary: "Building and maintaining computers, local networks and technical support."
                }
            },
            certItems: {
                c4: {
                    title: "Introductory course on AI development",
                    subtitle: "BigSchool - October 2025"
                },
                c3: {
                    title: "WordPress course: Website Construction",
                    subtitle: "OpenWebinars - April 2024"
                },
                c2: {
                    title: "WordPress course: Installation and configuration",
                    subtitle: "OpenWebinars - April 2024"
                },
                c1: {
                    title: "Arduino course: Programming and electronics",
                    subtitle: "OpenWebinars - April 2020"
                }
            }
        }
    },
    projects: {
        eyebrow: "Projects",
        title: "Everything I've built",
        lead: "Websites, apps, scripts and systems: what I've been making, almost all of it on GitHub. Filter by category, technology or status.",
        categories: {
            web: "Web",
            android: "Android",
            backend: "Backend",
            systems: "Systems",
            scripts: "Scripts"
        },
        statuses: {
            active: "In progress",
            done: "Finished",
            paused: "Paused",
            archived: "Archived"
        },
        sort: {
            newest: "Newest",
            oldest: "Oldest",
            name: "Name (A-Z)",
            stars: "Most stars"
        },
        links: {
            site: "See the website"
        },
        filters: {
            search: "Search",
            searchPlaceholder: "Name or technology…",
            category: "Category",
            allCategories: "All",
            tech: "Technology",
            allTechs: "All",
            status: "Status",
            allStatuses: "All",
            sort: "Sort by",
            count: "{shown} of {total} projects",
            clear: "Clear filters",
            empty: "No project matches these filters."
        },
        items: {
            digitalvoid: {
                name: "Digital Void",
                tagline: "My personal website and portfolio: a handmade engine with no dependencies, multilingual and built from components.",
                summary: [
                    "This very website. It started in 2022 as *GSSR Web*, became *El estudio de Gálvez* and then *Digital Void*, and today it is my portfolio: where I show who I am and everything I build.",
                    "Inside, it is a **handmade engine** in HTML, CSS and JavaScript modules: no frameworks, no libraries, no build step and nothing downloaded from other sites."
                ]
            },
            kinobu: {
                name: "Kinobu",
                tagline: "The agentic Ubuntu desktop: a script that turns a fresh Ubuntu into a computer ready to work with AI.",
                summary: [
                    "Kinobu is a Bash script that sets up Ubuntu 26.04 LTS and GNOME with apps, developer tools, **AI agents truly built into the system**, a voice assistant and eight themes, asking before it changes anything.",
                    "It grew from Omarchy and from my previous project, Orkestr OS."
                ]
            },
            homelab: {
                name: "Home server",
                tagline: "A step-by-step guide to building a powerful, affordable and scalable home server with OpenMediaVault.",
                summary: [
                    "A step-by-step guide to building a powerful, affordable and scalable home server, ready for many projects: from choosing the hardware (Intel-based, with AMD alternatives) to the disks, OpenMediaVault, ZFS, Docker and virtual machines.",
                    "It is the result of almost three years building and running my own server."
                ]
            },
            rickandmortydb: {
                name: "Rick and Morty DB",
                tagline: "A demo Android app about the show: characters, episodes and locations, all linked together.",
                summary: "Mobile app about the 'Rick and Morty' series. Includes a database with characters, episodes, and locations, all interconnected. Built with modern technologies and Google’s recommended architecture."
            },
            omve: {
                name: "OMVE",
                tagline: "Turns a clean OpenMediaVault install into a complete, hardened home server, from a single file.",
                summary: [
                    "**OMVE** (*Open Media Virtual Environment*) is the natural next step after my home server guide: instead of explaining how to set it up step by step, **it does it by itself**. From a fresh OpenMediaVault 8 and a profile file, it builds a server with **NAS, Docker and virtual machines on ZFS**, hardened and identical every time.",
                    "It includes **SpyTower**, its own dashboard inside the OpenMediaVault web interface that watches the server and sends alerts by email. Its code is already published on GitHub."
                ]
            },
            notifier: {
                name: "Notifier",
                tagline: "A REST API for reminders in Java with OpenLiberty and MicroProfile, built with hexagonal architecture and DDD.",
                summary: [
                    "A small REST API to manage reminders: create them, read them, change them, change their status and delete them.",
                    "I made it as a **challenge and a demonstration**: a friend was working on this same project to learn, and I built it on my own to show him a way to do it and to put everything I know into a test application: a Java backend with **hexagonal architecture** and **Domain-Driven Design**, on Jakarta EE, MicroProfile and OpenLiberty."
                ]
            },
            htw10: {
                name: "HTW10",
                tagline: "Turns Windows 10 Enterprise into a Smart TV style media centre, driven with a remote and managed over SSH.",
                summary: [
                    "**HTW10** (*Home Theater Windows 10*) is a PowerShell script that turns an old laptop running Windows 10 Enterprise into an **HTPC**: a computer for the TV that starts straight into a menu of apps (YouTube, Plex, Twitch, a browser and a VPN) and is driven with a **Bluetooth remote**, never showing the Windows desktop.",
                    "It installs the apps, writes the launcher, removes what is not needed (about **120 services**, telemetry and Defender) and leaves the machine ready to be managed over **SSH**. On an old entry-level laptop it runs **49 processes and under 1 GB of RAM in use**."
                ]
            },
            clean11: {
                name: "Clean11",
                tagline: "Cleans and tunes Windows 11 LTSC block by block: telemetry, AI, Edge, the manufacturer's services and leftovers. It simulates before touching anything.",
                summary: [
                    "**Clean11** is a PowerShell script that leaves Windows 11 IoT Enterprise LTSC 2024 with **only what is needed**: it removes telemetry, Recall, Copilot and the local AI models, Edge and WebView2, HP and Intel services and unused apps, and tunes the Windows look and feel.",
                    "It works in **blocks** that can be picked, **only simulates** until told to apply, and saves the previous state so it can be **undone**. On my work laptop it went from **229 to 131 processes** and from **9.4 to 6.8 GB of RAM** in use."
                ]
            }
        }
    },
    project: {
        back: "All projects",
        repository: "See on GitHub",
        read: "Read the article",
        summary: "What it's about",
        gallery: "Pictures",
        techs: "Technologies",
        index: "Contents",
        history: "Version history",
        current: "Current",
        seeVersion: "See version {version}",
        more: "Other projects",
        missing: {
            title: "Project not found",
            text: "This project does not exist or has been renamed. Have a look at the full list."
        }
    },
    github: {
        title: "GitHub",
        private: "Private",
        privateLong: "The repository is private for now.",
        none: "This project has no repository.",
        noData: "No data for this repository yet.",
        stars: "Stars",
        forks: "Forks",
        commits: "Commits",
        language: "Language",
        updated: "Updated",
        sample: "Sample data: not read from GitHub yet."
    },
    notFound: {
        title: "Nothing here",
        text: "This page got lost in the void. The link may be wrong or the page may no longer exist.",
        home: "Back to the home page",
        projects: "See projects"
    },
    contact: {
        statusWorking: "Currently working · open to proposals",
        statusAvailable: "Available for work",
        title: "Let's talk",
        lead: "I'm **open to anything**: a job offer, a freelance project, a collaboration or just a chat about something I do. Write to me and **I'll always reply**.",
        emailLabel: "Write to me at",
        copy: "Copy the email address",
        copied: "Email address copied",
        channels: {
            linkedin: "My professional background",
            github: "My projects and their code"
        },
        open: {
            title: "Open to",
            lead: "Although I'm working now, I'm always happy to listen:",
            items: {
                jobs: {
                    title: "Job offers",
                    text: "Android, Kotlin Multiplatform or Spring Boot backend."
                },
                freelance: {
                    title: "Freelance projects",
                    text: "Custom apps, APIs, websites or servers."
                },
                collab: {
                    title: "Collaborations",
                    text: "Open source projects and ideas worth building."
                },
                talks: {
                    title: "Talks",
                    text: "Cybersecurity awareness and systems."
                }
            }
        },
        strengthsEyebrow: "What I do best",
        strengthsTitle: "Why work with me",
        strengths: {
            endToEnd: {
                title: "From start to finish",
                text: "I understand the whole journey: from **hardware and Linux** to the **backend** and the **app**. I build the server, deploy the services and make what runs on top."
            },
            clean: {
                title: "Code that lasts",
                text: "Clean architectures (**MVVM, Clean Architecture, hexagonal with DDD**) and **SOLID** principles: code others can understand, test and extend."
            },
            explain: {
                title: "I explain it so it makes sense",
                text: "I document what I do so anyone can follow it, even without a computing background: **guides, READMEs and talks**."
            },
            learn: {
                title: "I learn fast",
                text: "I'm **self-taught**: I learned Kotlin Multiplatform, Spring Boot and AI as a working tool on my own, and I keep learning every day."
            }
        },
        workEyebrow: "How I work",
        workTitle: "Soft skills",
        workLead: "What I bring to a team, beyond the technical side.",
        skills: {
            teamwork: "Teamwork",
            communication: "Communication",
            problemSolving: "Problem solving",
            creativity: "Creativity",
            adaptability: "Adaptability",
            proactivity: "Proactivity",
            timeManagement: "Time management",
            learning: "Continuous learning"
        }
    },
    covers: {
        kinobu: {
            label: "Illustration of Kinobu's desktop",
            date: "Mon 30 Nov  16:08",
            terminal: "Terminal",
            os: "OS",
            desktop: "Desktop",
            theme: "Theme",
            agent: "Agent",
            notice: "Claude Code has finished",
            noticeText: "The changes are ready for review.",
            applications: "Applications",
            places: "Places"
        }
    }
};
