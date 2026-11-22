'use strict';

/**
 * English texts (the reference and the fallback: every key must exist here).
 * Inline markup: `**bold**`, `*italic*`, `` `code` `` and `[text](url)`. A list is several
 * paragraphs; a list inside it is a bullet list. Never HTML: components build the elements.
 */
export default {
    site: {
        name: "Digital Void"
    },
    common: {
        info: "Information",
        warning: "Warning",
        error: "Error",
        accept: "Accept",
        cancel: "Cancel",
        close: "Close"
    },
    notFound: {
        title: "Page Not Found",
        text: [
            "The page you're looking for doesn't exist or has been removed.",
            "Check the URL or use the menu to navigate.",
            "Return to the [home page](/)."
        ]
    },
    header: {
        home: "Home",
        documents: "Documents",
        about: "About",
        language: "Change language",
        skip: "Skip to content",
        nav: "Navigation",
        toLight: "Switch to light mode",
        toDark: "Switch to dark mode"
    },
    home: {
        hello: "Hi, I'm Alberto Gálvez",
        readyToWork: "Available for work",
        alreadyWorking: "Currently employed",
        description: "Over 5 years developing software. **Multiplatform Developer | Android - KMP - SpringBoot**. Based in Seville, Spain. Specialized in mobile and backend API Rest solutions.",
        experience: {
            title: "Work Experience",
            items: {
                e6: {
                    date: "January 2026 - Present",
                    name: "Multiplatform Software Developer",
                    content: [
                        "Developing multiplatform applications using Java in environments such as Spring Boot, Quarkus and technologies such as qRPC for asynchronous communications using good development practices such as SOLID, DRY and CleanCode principles, among others."
                    ]
                },
                e5: {
                    date: "March 2025 - January 2026",
                    name: "Freelance Mobile Developer",
                    content: [
                        "Self-directed learning focused on cross-platform development using Kotlin Multiplatform and Compose Multiplatform, transferring the essence of native Android development to an environment capable of scaling to multiple devices, including iOS, desktop and web.",
                        "I also include in-depth study of backend ecosystems with Spring Boot, applying robust architectures such as layered and hexagonal architectures combined with Domain-Driven Design (DDD) principles. Furthermore, I have incorporated essential practices such as JWT authentication, Spring Security, BCrypt encryption, paging, and SOLID principles along with Clean Code guidelines to ensure maintainability, scalability, and good software engineering practices."
                    ]
                },
                e4: {
                    date: "September 2024 - March 2025",
                    name: "Logistics Assistant ( Netherlands )",
                    content: "Warehouse work in the Netherlands, including logistics tasks, sorting, and handling goods. Operation of heavy equipment such as pallet jacks and forklifts. Improved English proficiency in an international environment. Provided IT support for computers and mobile devices thanks to technical knowledge."
                },
                e3: {
                    date: "November 2022 - August 2023",
                    name: "Food Delivery Rider",
                    content: "Delivered orders using 50-125cc motorcycles. Time management and ability to work under pressure to ensure fast and safe deliveries. Direct customer interaction with friendly service and effective communication to ensure a positive experience."
                },
                e2: {
                    date: "March 2023 - June 2023",
                    name: "Multiplatform Software Developer ( Internship )",
                    content: "Backend development in PHP with CakePHP, PhpStorm, and MariaDB. Conversion of PDF documents to HTML and CSS for web applications. Mobile application development using Java and XML, extending the company's multiplatform solutions."
                },
                e1: {
                    date: "March 2021 - June 2021",
                    name: "Systems Technician and SysAdmin ( Internship )",
                    content: "System administration and comprehensive infrastructure support. Assembly and configuration of equipment, design and management of local networks with preventive and corrective maintenance. Management of critical servers, IT security with anti-malware solutions, and helpdesk support for critical endpoints."
                }
            }
        },
        stack: {
            title: "Tech Stack",
            groups: {
                g1: {
                    title: "Languages",
                    items: {
                        i1: "Object-oriented cross-platform language",
                        i2: "Modern language for Android and multiplatform",
                        i3: "Versatile language for scripts, AI and backend",
                        i4: "Basic structure of web pages",
                        i5: "Styles and visual design for interfaces",
                        i6: "Interactive logic in web applications",
                        i7: "Language for web backend development",
                        i8: "Languages for queries and data management",
                        i9: "Automation and system administration"
                    }
                },
                g2: {
                    title: "Mobile",
                    items: {
                        i1: "Shared code across platforms",
                        i2: "Declarative multiplatform UI",
                        i3: "Modern UI framework for Android",
                        i4: "Dependency injection in Android",
                        i5: "Multiplatform dependency injection",
                        i6: "Patterns for scalable and maintainable apps",
                        i7: "Programming best practices",
                        i8: "Declarative navigation in Android",
                        i9: "ORM for local databases in Android"
                    }
                },
                g3: {
                    title: "Tools",
                    items: {
                        i1: "Distributed version control",
                        i2: "Lightweight and extensible code editor",
                        i3: "Official IDE for Android development",
                        i4: "Advanced IDE for Java and Kotlin",
                        i5: "IDE specialized in Python",
                        i6: "IDE optimized for PHP",
                        i7: "Containers for portable apps",
                        i8: "Tool for UI/UX design and prototyping"
                    }
                },
                g4: {
                    title: "IA Tools",
                    items: {
                        i1: "Advanced code agent with specialized sub-agents integration",
                        i2: "Advanced model for reasoning and natural text generation",
                        i3: "Programming assistant, autocompletion and code generation",
                        i4: "UI/UX generator for mobile and web"
                    }
                },
                g5: {
                    title: "Frameworks",
                    items: {
                        i1: "Cloud-based service platform",
                        i2: "Framework for microservices in Java",
                        i3: "ORM for databases in Java",
                        i4: "Library for dynamic web interfaces",
                        i5: "PHP framework for web applications",
                        i6: "Python framework for web development"
                    }
                },
                g6: {
                    title: "Databases",
                    items: {
                        i1: "Relational database management system",
                        i2: "MySQL fork with performance improvements",
                        i3: "NoSQL document-oriented database",
                        i4: "Advanced relational database"
                    }
                }
            }
        },
        knowledge: {
            title: "Additional skills",
            items: {
                microinformatics: {
                    title: "Computer Hardware",
                    summary: "Extensive knowledge in IT hardware: computers, servers, operating systems, etc. I’ve always been drawn to electronics and computing since I was a kid.",
                    detail: [
                        "- **Computer assembly**: building and maintaining home PCs and servers.",
                        "- **Operating systems**: managing, optimizing, and configuring home, enterprise, and custom OS setups.",
                        "- **Network design**: topology, schematics, analysis, and optimization. Familiar with routers, switches, hubs, access points, etc."
                    ]
                },
                cybersecurity: {
                    title: "Cybersecurity",
                    summary: "Knowledge in modern cybersecurity fundamentals: system hardening, SIEM analysis, forensic analysis, ethical hacking, and incident response. I can also give cybersecurity awareness talks.",
                    detail: [
                        "- **SIEM analyst**: endpoint monitoring with Elastic Stack (Elasticsearch, Kibana, Beats, and Logstash), Wazuh, and Suricata.",
                        "- **Ethical hacking**: penetration testing to uncover vulnerabilities in apps and systems.",
                        "- **System hardening**: securing critical systems using least privilege principles.",
                        "- **Forensic analysis**: investigating causes of failures or cyberattacks."
                    ]
                }
            },
            more: "Learn more..."
        },
        education: {
            title: "Education",
            items: {
                e3: {
                    date: "October 2023 - May 2024",
                    name: "Specialization Course in Cybersecurity",
                    content: "Advanced training in cybersecurity, including system hardening, SIEM analysis, forensic analysis, ethical hacking, and incident management. Use of tools such as Elastic Stack (Elasticsearch, Kibana, Beats, and Logstash), Wazuh, and Suricata for security monitoring and analysis."
                },
                e2: {
                    date: "September 2021 - May 2023",
                    name: "Higher Vocational Training in Multiplatform Application Development",
                    content: "Training in multiplatform software development for web, mobile, and desktop applications. Foundations in object-oriented programming, data structures, databases, and networks. Practical projects in Java, Kotlin, Python, PHP, SQL, and PL/SQL."
                },
                e1: {
                    date: "September 2019 - May 2021",
                    name: "Intermediate Vocational Training in Computer Systems and Networks",
                    content: "Training in assembly, configuration, and maintenance of computer equipment and local networks. Basic system administration, IT security, and technical support. Practical projects in hardware, software, and networking."
                }
            }
        },
        certifications: {
            title: "Certifications",
            linkText: "View certificate",
            items: {
                c4: {
                    title: "Introductory course on AI development",
                    subtitle: "BigSchool - October 2025",
                    content: "Comprehensive training in AI-assisted software development, exploring the most advanced tools in the AI ecosystem. Hands-on learning with ChatGPT and Claude for code generation, debugging, and optimization. Using Firebase Studio for real-time backend service integration. Implementing NotebookLM for research and technical documentation analysis. Workflow automation with n8n to create efficient development pipelines. Introduction to GitHub Copilot and other code assistance tools. Application of prompt engineering techniques to maximize productivity in real-world projects."
                },
                c3: {
                    title: "WordPress course: Website Construction",
                    subtitle: "OpenWebinars - April 2024",
                    content: "Advanced training in building and designing professional websites using WordPress. Mastery of the admin interface and Gutenberg block editor. Creating and managing static and dynamic pages, posts, and category systems for content organization. Implementation of custom navigation menus and sidebar widgets. Managing the media library for optimizing images and multimedia resources. Theme configuration and visual customization through custom CSS. Installation and configuration of essential plugins for SEO, performance, and additional functionality. Application of best practices in content structure and usability."
                },
                c2: {
                    title: "WordPress course: Installation and configuration",
                    subtitle: "OpenWebinars - April 2024",
                    content: "Technical training in installation, configuration, and administration of WordPress from scratch. Preparing the hosting environment, configuring domains and SSL certificates. Manual and automated installation of WordPress in different environments (local, shared hosting, VPS). Configuring MySQL/MariaDB databases, managing users and permissions. Optimizing parameters in wp-config.php for security and performance. Configuring permalinks, general settings, and writing/reading options. Implementing automated backups and disaster recovery strategies. WordPress hardening: protection against attacks, security updates, and administration best practices."
                },
                c1: {
                    title: "Arduino course: Programming and electronics",
                    subtitle: "OpenWebinars - April 2020",
                    content: "Hands-on training in Arduino microcontroller programming and applied electronics fundamentals. Mastery of the Arduino IDE development environment and C/C++-based programming language. Understanding fundamental concepts: digital and analog inputs/outputs, PWM, serial communication, and I2C/SPI protocols. Design and assembly of electronic circuits on breadboards: using resistors, LEDs, temperature, humidity, and motion sensors. Programming actuators: servomotors, DC motors, and LCD displays. Implementation of comprehensive projects: alarm systems, weather stations, and home automation. Application of best practices in wiring, circuit power supply, and hardware/software debugging."
                }
            }
        },
        projects: {
            title: "Professional Projects",
            items: {
                p2: {
                    name: "Digital Void",
                    date: "January 2022 - Present",
                    content: "My personal website (this one), fully developed with HTML, CSS, and JavaScript. Features multilingual support and reusable components inspired by Jetpack Compose and React."
                },
                p1: {
                    name: "Rick and Morty DB",
                    date: "May 2025 - June 2025",
                    content: "Mobile app about the 'Rick and Morty' series. Includes a database with characters, episodes, and locations, all interconnected. Built with modern technologies and Google’s recommended architecture."
                }
            },
            github: "View project on GitHub"
        }
    },
    documents: {
        title: "Personal documents",
        intro: "Here are my personal documents that are worth highlighting. I’ve dedicated a lot of time to them and want to share what I’ve learned with the world.",
        see: "View full document",
        items: {
            homelab: {
                title: "DIY Homelab Server",
                date: "October 2022 - August 2025",
                content: "In this document I explain how to build a powerful, affordable, and scalable homelab server step by step — ideal for various projects. Based on Intel, but I also include AMD alternatives. If you’re thinking of building your dream server, click the button to see it."
            },
            kinobu: {
                title: "Kinobu",
                date: "November 2026 - Present (in development)",
                content: "Kinobu is the project I am working on now: **the agentic Ubuntu desktop**. A script that turns a fresh Ubuntu into a computer ready to work with AI, with truly integrated agents, a voice assistant and a familiar, good-looking desktop. It comes from Omarchy and from my previous project, Orkestr OS. If you are interested, click the button to view the document."
            }
        }
    },
    about: {
        title: "About the Website",
        version: "Website version:",
        developers: "Developers:",
        config: {
            title: "Website Settings",
            label: "To clear the **preferences saved in your browser** (language and mode) and reset the site to its original state, click the button below:",
            button: "🔧 Restore Settings 🔨",
            confirmTitle: "Restore default settings",
            confirmText: "Do you want to reset the website settings as if it were your first visit? This will reload the page and discard all current settings."
        },
        history: {
            title: "Version history",
            items: {
                h5: {
                    title: "Digital Void - Version 3.0.0",
                    date: "November 2026 - Present",
                    content: "A full rebuild of the engine without changing its essence: components that build the elements with `h()` (no `innerHTML`), preferences saved in the browser instead of cookies, language and mode detected from the browser, texts and documents as data, stacking notifications, WebP images and no external dependencies (own icons and font)."
                },
                h3: {
                    title: "Gálvez's studio - Version 0.3.1",
                    content: "Full UI redesign and code rebuild, dropped Bootstrap and AnimateCSS, and renamed to 'El estudio de Gálvez'.",
                    date: "October 2024 - July 2025"
                },
                h2: {
                    title: "GSSR Web - Version 0.2.11",
                    content: "Full development of GSSR Web, object-oriented, function-based JavaScript engine, local integration of Bootstrap 5.2.3 and AnimateCSS 4.1.1.",
                    date: "January 2023 - October 2024"
                },
                h11: {
                    title: "GSSR Web - Version 0.1.1",
                    content: "Interface update and premature development of the custom JavaScript engine.",
                    date: "September 2022 - January 2023"
                },
                h1: {
                    title: "GSSR Web - Version 0.1.0",
                    content: "Birth of GSSR Web, basic structure design and development.",
                    date: "August 2022 - September 2022"
                },
                h4: {
                    title: "Digital Void - Version 2.0.4",
                    date: "September 2025 - November 2026",
                    content: "Own component-based rendering engine with JavaScript classes, pages in folders with clean URLs, multi-language (Spanish and English), light and dark mode saved in cookies, and personal documents."
                }
            },
            seeImage: "See image"
        }
    },
    docs: {
        index: "Index",
        incomplete: "This document is a work in progress and is not yet finished, but you can read it anyway. It will be completed in future updates. 🚧🔧🔨",
        homelab: {
            pageTitle: "Homelab",
            title: "💾 Intel-based Homelab Server; affordable, scalable, and powerful 💽",
            index: {
                i1: "Introduction",
                i2: "What do you need?",
                i3: "I recommend...",
                i4: "Why Intel?",
                i5: "Nobody told you",
                i5_1: "HDDs",
                i5_2: "SSDs",
                i5_3: "Adapters",
                i5_4: "Motherboard",
                i6: "Choose the hardware",
                i6_1: "Motherboard",
                i6_2: "CPU",
                i6_3: "RAM",
                i6_4: "Power Supply",
                i6_5: "Storage",
                i6_6: "PC Case",
                i7: "Choose the software",
                i7_1: "Why OpenMediaVault?",
                i7_2: "Initial configuration",
                i7_3: "Recommended plugins",
                i7_4: "ZFS configuration",
                i7_5: "Permissions and users",
                i7_6: "Microservices with Docker",
                i7_7: "Virtual machines",
                i8: "Conclusion"
            },
            subtitles: {
                s2: "What do you actually need?",
                s3: "My personal recommendation",
                s4: "Why I recommend Intel over AMD",
                s5: "What nobody tells you about hardware",
                s5_1: "Mechanical hard drives (HDDs)",
                s5_2: "Solid state drives (SSDs)",
                s5_3: "PCI-Express to SATA adapters",
                s5_4: "Know your motherboard, the backbone of your server",
                s6: "Time to build: choose the hardware",
                s6_1: "Motherboard",
                s6_2: "Processor (CPU)",
                s6_3: "Memory RAM",
                s6_4: "Power Supply",
                s6_5: "Storage (Disks)",
                s6_6: "PC Case (Tower)",
                s7: "Time to build: choose the software",
                s7_1: "Why OpenMediaVault first that Truenas or Unraid?",
                s7_2: "Configuración inicial de OpenMediaVault",
                s7_3: "Recommended plugins",
                s7_4: "ZFS configuration",
                s7_5: "Permissions and users",
                s7_6: "Microservices with Docker",
                s7_7: "Virtual machines with KVM",
                s8: "Conclusion and final recommendations"
            },
            content: {
                c1: [
                    "If you are here, it is because you are interested in **building your own home server**, mainly with **Intel processors**, although I will also mention alternatives using **AMD** to set up your domestic server.",
                    "In the following sections, we will explore **what options and alternatives exist**, and most importantly: **understand from scratch** the fundamentals and knowledge required to achieve it, since **I did it knowing almost nothing about the subject** and made plenty of mistakes. Now I am here to inform you and help you **avoid those same mistakes**.",
                    "Keep in mind that this is a **very long document**, with an estimated reading duration of **over one hour**. If you really want to learn how to set up your server and know everything you need to know, **make yourself comfortable**, because this document is going to take some time. So, without further ado, let's get started."
                ],
                c2: [
                    "Now that we know what this is about, let’s start with the basics: **what do you need?** You should be aware that **setting up a home server can be costly**, with prices ranging from **€300 to over €1000**, so it’s important to **define your needs clearly**.",
                    "There are two ways to set up your own server: you can choose a **prebuilt brand NAS**, such as **Synology, QNAP, or Asustor**, or **build a custom one** by assembling the parts yourself. Both options have **advantages and disadvantages**, and the choice will depend on your specific needs.",
                    "If you’re looking for **simplicity** and have a **tight budget**, the most recommended option is to go with a **brand NAS**. These NAS devices are designed for those who want a **small home server** for **occasional movie watching**, **storing photos, videos, and documents** without dealing with the physical assembly. Although **they’re not the cheapest option**, they are *plug and play*: **just power them on**, and in less than half an hour you’ll have a **fully functional server**, even with **redundancy options for extra safety**."
                ],
                c3: [
                    "If you're someone who likes to **tinker** or need something more **personalized**, a **custom server is for you**; it's ideal if you have a **large movie library**, need **power to handle heavy files**, want to **run virtual machines**, set up a **game server**, or deploy **specific services for personal projects**.",
                    "Although a custom server **requires more initial work**, it is usually **more economical in the long run** than a pre-built one, and it is also **more scalable**, as you can **add or upgrade components** as needed, something not so easy with **brand servers**, whose **upgrade capacity is limited**."
                ],
                c4: [
                    "As a personal recommendation, I want to clarify that it is **difficult to define exactly how much you should invest in your server**, since this mainly depends on the **amount and type of data** you want to store.",
                    "In fact, the **basic hardware (CPU, motherboard, and RAM)** can be quite affordable, especially if you know **where to look for second-hand equipment**. This way, you can build a **powerful and long-lasting** system with little initial investment.",
                    "When it comes to choosing the processor, my recommendation is to go for Intel **11th Gen or 12th Gen**, as they offer a good balance between performance and stability. Although **13th Gen and 14th Gen** are also viable, I don’t recommend them as much for a 24/7 server due to issues with *chip degradation* caused by extreme voltage usage, which can shorten their lifespan and lead to long-term failures. For AMD, I especially recommend the **3000 and 5000 series**, avoiding the versions with *integrated graphics* in the latter, as they have limitations in PCI-Express and lower cache. If your budget allows or you find good deals, the **7000 and 9000 series** are even better options, since in addition to being built on more modern architectures, they feature **28 PCIe lanes instead of 24** and support **PCIe 5.0** instead of 4.0, making them a much more future-proof alternative for a server. However, they are also more expensive, so the upgrade only makes sense if your budget allows it.",
                    "The most expensive component, without a doubt, will be the **hard drives**. My recommendation is to buy them **new**, or if **second-hand**, carefully check their condition by reviewing the **SMART** status to ensure they have **very few hours of use**. Remember that drives are the most critical part of a NAS, and a failure in them could mean **losing valuable data**.",
                    "As for capacity, the ideal is to invest in **4 TB or larger units**. This way, you **make better use of space** and need **fewer drives to store the same amount of data**. This not only simplifies **RAID configurations**, but also **reduces power consumption** by having fewer drives running, which in the long run is both more efficient and cost-effective.",
                    "Another very important aspect to consider is the **power supply**. A low-quality PSU can **deliver unstable voltages**, lack protection against surges, and even **fail to provide the real rated power**. This not only puts your hardware at risk but can also result in **serious failures or irreversible damage**. That’s why it is essential to invest in a high-quality, certified power supply.",
                    "In conclusion, you shouldn’t worry too much about the **CPU, motherboard, or RAM**, since these components can be easily found at a good price. What truly matters is having a **reliable power supply** and **quality hard drives**, because in the end **hardware can always be replaced, but your data cannot**."
                ],
                c5: [
                    "In my personal experience, I usually recommend **Intel processors over AMD for servers**. This doesn’t mean that AMD is not a good option —in fact, it has improved tremendously in recent years—, but there are several reasons why I believe **Intel offers important advantages**, especially in home environments.",
                    "The first reason is **extended support on Linux**. Since the beginning, Intel has been the dominant standard and has always had **better compatibility and stability** on Linux systems, both from large companies and the community. Although AMD has made great progress in this area, Intel still maintains a certain edge.",
                    "The second reason is **power efficiency at idle**. Intel processors have more **C-States** than AMD, which allows them to enter much deeper low-power modes. On my own server, the CPU can consume **less than 1 watt at idle**, which is spectacular for a machine that will be running **24/7**.",
                    "The third reason is **connectivity through PCI Express**. In my case, I use a **12th Gen (Alder Lake)** processor, which offers **20 PCIe 5.0 lanes**. This is key because each new PCIe version not only increases speed but also allows you to **double the lane equivalence**. For example, **a single PCIe 3.0 lane equals the bandwidth of two PCIe 2.0 lanes**. That’s why it is recommended to have **many available lanes** or a **higher PCIe version**, as that translates into **more devices and greater flexibility** without limiting performance. However, if you plan to get an **AMD 7000 series or newer processor**, these offer **28 PCIe 5.0 lanes**, which is **8 more lanes than Intel’s 12th, 13th, and 14th Gen**. In practice, this means even greater connectivity and available bandwidth for graphics cards, storage controllers, or high-performance network cards, surpassing Intel in this regard.",
                    "The fourth reason is the **integrated graphics**. Intel processors include **Intel Quick Sync**, a video transcoding technology that makes a huge difference in **media servers**. Thanks to it, movie playback and conversion are **much more efficient** compared to AMD’s integrated solutions. However, this **does not apply to Intel models with the “F” suffix** (nor to AMD processors without integrated graphics), since in those cases **you won’t be able to output video through the motherboard ports**. That means you’ll need to manage everything **remotely** or temporarily add a dedicated graphics card if you require local video output.",
                    "In short, my recommendation is based on these four reasons: **better Linux support, lower idle consumption, solid PCIe connectivity (though today AMD 7000+ is superior), and the advantage of Quick Sync**. That said, the choice will always depend on your needs and preferences, and AMD can also be a very good alternative in many scenarios."
                ],
                c6: [
                    "Now that you more or less know what you want or need, let's see what you should know before you start buying your server components; this mainly applies to custom servers, but is also useful for pre-built servers."
                ],
                c7: [
                    "**Let’s start with hard drives**. Beyond the technical details, what really matters is understanding the **recording technologies** they use to store data. In **mechanical drives**, information is stored **magnetically**, and there are two main methods.",
                    "The most common ones are **CMR** (*Conventional Magnetic Recording*) and **SMR** (*Shingled Magnetic Recording*). There is also **PMR**, but it’s basically the same as CMR. The difference is simple: **CMR** writes on **separate tracks**, while **SMR** writes on **partially overlapping tracks**.",
                    "In SMR, the tracks are arranged like **roof shingles**. This means that if you want to modify data, the drive must **erase and rewrite multiple tracks**, unlike CMR where the head accesses each track directly."
                ],
                c8: [
                    "This difference makes **CMR** much more **fast and efficient**, since it allows writing and rewriting without extra steps. In contrast, **SMR** is **slower** in random write tasks because it needs to **erase and rewrite overlapping tracks** before recording new data.",
                    "Therefore, the **main drawback of SMR** is its lower performance in intensive write workloads. However, for **sequential workloads** —such as **storing movies, backups, or rarely modified data**— it can be a **cheaper option**. For instance, I bought **4 SMR 4 TB drives** for **€100 each**, while the equivalent **CMR** drives cost around **€150–160 each**.",
                    "My **personal recommendation** is to always choose **CMR** for its **better performance and versatility**. Still, if you find **SMR at a very good price** and you know you’ll use them for **mostly static storage** (multimedia, backups, etc.), they can be a **valid alternative**.",
                    "Besides the recording technology, the **internal medium** also matters: some drives are sealed with **air** (the same mix we breathe), while others are filled with **helium**. Helium is used in high-capacity drives (usually 8 TB or more) because it **reduces friction, allows more platters in the same space, and improves cooling**. The problem is that **helium eventually leaks**, since it’s the second smallest element in the periodic table. In practice, helium drives often **fail after just a few years**, typically right after the warranty expires (3–5 years). Therefore, unless you specifically need very high capacity and can manage replacements carefully, I **do not recommend helium-filled drives** for a home server."
                ],
                c9: [
                    "**SSDs (solid-state drives)** are a **relatively new technology** compared to traditional mechanical hard drives; although most people only focus on the **sequential read and write speeds** manufacturers advertise, there are **many other factors that influence the real performance and quality** of an SSD.",
                    "Besides sequential speeds, you must consider the **random read and write speeds**, which are especially important for the **daily use of the operating system and applications**; it is also essential to know if the SSD includes **cache memory (DRAM or HMB)**, its **durability (TBW, terabytes written)**, the type of **controller** it integrates, and of course, the **type of memory chip** it uses to store data.",
                    "In this regard, the **type of chip greatly influences the performance, reliability, and lifespan** of the SSD: there are technologies such as **SLC** (faster and more durable), **MLC**, **TLC**, and **QLC** (more economical but less resistant); also, **the company that manufactures these chips also matters**, and a notable case is **YMTC**, a Chinese manufacturer that has surpassed leading brands using a patented technology called **Xtacking 3.0**, which allows **higher speeds and efficiency** thanks to an innovative architecture that **separates logic and memory into two independent layers**; currently, the **most recommended option for value-for-money** are **TLC chips**, especially the **232-layer YMTC models**, which in my tests have not only outperformed much of the competition but also **run at lower temperatures** and offer **surprising durability**, **tripling the manufacturer’s estimated lifespan** and remaining fully operational, **something crucial in servers where reliability is an absolute priority**.",
                    "I leave here a couple of **videos** where all the points I mentioned earlier are explained. The video is exclusively in **Spanish**, although you can **activate subtitles** if you need them:"
                ],
                c10: [
                    "In many setups, especially home servers or PCs intended for storage, you may need to connect more SATA drives than your motherboard allows by default; for these cases there are **PCI-Express to SATA adapters** that allow you to add more SATA ports by using a free PCIe slot.",
                    "These adapters generally connect to a **PCI-Express 3.0 x1** port, which has an important bandwidth limitation: this type of connection offers a **maximum theoretical speed of about 985 MB/s (8 Gbps)**, which must be shared among all the SATA ports the card has."
                ],
                c11: [
                    "To put it into perspective, a drive connected to a **SATA III port (6 Gbps)** can reach speeds of up to **550–600 MB/s**; therefore, if you use a **PCIe 3.0 x1 adapter with 4 SATA ports**, those theoretical 985 MB/s will be shared among all drives, meaning that if you access all four at once, **each could be limited to just over 240 MB/s**, or even less under real conditions.",
                    "On the other hand, the **SATA connectors integrated into the motherboard** are usually better optimized: manufacturers connect them directly to the chipset or the processor’s controller, ensuring that **each port has its full bandwidth**, which is crucial for demanding setups or fast drives.",
                    "That’s why, although PCIe to SATA adapters are useful, it’s essential to keep in mind **their speed limitation**, especially if you plan to use them with multiple SSDs or need **high sustained performance**; for less demanding tasks —such as backups or multimedia storage— **they can be a perfectly valid solution**.",
                    "So, if you were considering buying one of these adapters, make sure to check both the **PCIe interface** it uses and the **controller chip** it incorporates; most use **ASMedia controllers**, and knowing the exact model (for example, **ASM1061 or ASM1166**) will help you anticipate performance. There are also versions with **PCIe x4 connectors** that allow greater bandwidth, although these are less common and more expensive."
                ],
                c12: [
                    "The **motherboard** is, without a doubt, the **backbone of any server**; knowing it well is the most important thing you can do, since absolutely everything connects to it. If for some reason the motherboard is poorly designed or has connectivity or performance shortcomings, **it will be the first and biggest bottleneck** in your server.",
                    "The best advice before buying a motherboard is to **carefully read the manual provided by the manufacturer**; it details how the **internal bandwidth** is distributed and transmitted, which ports connect to the chipset, which go directly to the processor, and what physical or technical limitations the motherboard has.",
                    "In a server, **connectivity and expandability are key**. If the motherboard’s **chipset** does not provide enough bandwidth for all available ports, a quite common phenomenon occurs in budget boards: **some connections are disabled or their speed reduced when others are in use**, causing performance or compatibility issues.",
                    "A typical example of this happens with **M.2 ports** for SSDs: many motherboards include two M.2 connectors, but only one —usually the upper one— **runs at full speed**, while the second shares bandwidth with **SATA ports**; in these setups, **if you use the second M.2, you may lose one or more SATA ports**, since the system disables one to enable the other automatically.",
                    "This type of situation usually occurs on **more affordable motherboards** that use chipsets limited in PCIe lanes and other interfaces. Although at first glance they seem to have many connections, **not all work simultaneously at maximum performance**. This can go unnoticed at first but becomes a serious problem when you need to expand your server."
                ],
                c13: [
                    "In these two images, you can see how the PCI-Express lanes are distributed from the processor to the chipset, how the configurations change between different chipset tiers, and how manufacturers play with the options the processor allows. **Usually, a higher-end chipset includes more connectivity**, making it ideal for a server where you want to connect many devices.",
                    "For all these reasons, choosing an **appropriate motherboard is probably the most critical decision when building a server**. It’s better to invest a little more in a board with a **better chipset, greater connectivity, and more expansion support** that allows you to grow without having to replace the entire system in the future."
                ],
                c14: [
                    "Now that we’ve gone through all the previous concepts, let’s move on to the **hardware selection**. In this section, I want to share my own experience, showing the **components I currently have in my server** and explaining the **reason behind each choice**. The idea is that, beyond the technical aspects, you’ll be able to see how everything **interconnects, is organized on the motherboard**, and what **potential limitations** may arise in the future.",
                    "I’ll gradually break down the capabilities of my server and the reasoning behind each hardware decision. My goal is to show you the **balance I aimed for between performance, power consumption, cost, and flexibility**, so that you can take inspiration if you’re planning to build your own.",
                    "So let’s start with the essentials: **the motherboard**."
                ],
                c15: [
                    "The **motherboard** is, without a doubt, the **most important component** when building a server. As mentioned earlier, it’s the piece that **interconnects all the hardware** and provides the necessary **connectivity**. In other words, it determines which devices you can or cannot connect to the system. That’s why the selection of this component is **crucial** in defining how **customizable or versatile** you want your server to be.",
                    "In my opinion, for a **NAS server** it is essential to choose a motherboard that offers the **highest possible connectivity**. That said, the choice will always depend on your **budget** and **specific needs**. If the budget is tight, it’s perfectly valid to go for lower-tier options, but if you can afford it, I recommend at least a **mid-range or upper mid-range** board. This ensures a **good VRM** to power the processor stably, as well as a **solid chipset** that prevents future issues.",
                    "As for specific recommendations: on the **Intel** side, I find the **Z690** or **Q670** chipsets very solid for **12th Gen processors**. For **Ryzen**, I would recommend the **X570**, and if that’s not possible, a **B550**. It’s important to make sure the board belongs to the **500 series on AMD**, because if you choose a lower one, you’d lose **PCIe 4.0**, which is key to improving connectivity and system flexibility. That said, while ideally you should stick to the 500 series, if you find a **second-hand or discounted board** at a much lower price and in good condition, don’t hesitate to grab it, even if it’s not from the 500 series. At the end of the day, everything comes down to **price**: what really makes a product interesting is the balance between what it offers and what it costs.",
                    "In my case, I use a **Gigabyte Z690 DDR4 Gaming X**, a mid-to-high-end board I got **second-hand** in pristine condition for just **€80 (compared to €250 new)**. Everything works perfectly and so far I haven’t had a single issue.",
                    "The main reason I chose this motherboard is its **incredible connectivity**. The **Z690 chipset** offers a lot of possibilities without excessive power draw. For example, this board comes with **6 SATA3 ports**, ideal for connecting multiple drives, and it also supports up to **4 PCIe 4.0 NVMe SSDs** running without limitations. That means I can have 4 NVMe drives along with 6 HDDs simultaneously without compromising stability. On top of that, it includes a **PCIe 5.0 x16** as the main slot and **2 PCIe 3.0 x4 (in x16 format)**, allowing me to add expansion cards such as a **10 Gb network card**, more NVMe drives through adapters, or even an **x16 to NVMe x4/x4/x4/x4 adapter** (with the proper BIOS configuration). All these options make this board a **fantastic foundation** for a highly flexible home server."
                ],
                c16: [
                    "Having a good **processor** is essential to ensure the server’s **optimal performance**. The choice will depend on your needs, but in my case, I was looking for a balance between **power, energy efficiency, and cost**. And I believe I found what, for me, is the perfect option.",
                    "The processor I use is an **Intel i5-12600K**. Just like with the motherboard, I got it **second-hand**, practically brand new, for around **€90 (compared to €180 new)**. The original owner had only opened it to check that everything was in order, but in practice, it was still sealed. At that price, getting a **mid-range processor** like this is an absolute bargain."
                ],
                c17: [
                    "The choice of the i5-12600K was not accidental. It belongs to **Intel’s 12th generation (Alder Lake)**, which offers slightly better performance, and in some cases more efficiency, than the **Ryzen 5000**. But what really made the difference for me was the **integrated Intel UHD 770 graphics**. This GPU includes **two video engines**, which is key for a function I absolutely needed: **video transcoding with Jellyfin**. Thanks to these two engines, the iGPU can handle **two simultaneous transcodes** reliably, something essential for my media server.",
                    "As for the CPU itself, the i5-12600K comes with **6 performance cores** and **4 efficiency cores**. However, I chose to **disable the efficiency cores in the BIOS**. The reason is **Linux compatibility**: when deploying virtual machines, I could run into issues with thread allocation between P-cores and E-cores, so I preferred to avoid complications and stick only to the **6 performance cores and 12 threads**, which are more than enough for this type of server.",
                    "An especially interesting aspect of the i5-12600K is its **PCI Express lane configuration**. This processor provides **20 lanes in total**, combining **PCIe 5.0 and 4.0**. On chipsets like the Z690, the setup is somewhat peculiar: of those 20 lanes, **16 are PCIe 5.0** dedicated to the primary x16 slot (usually for the GPU), while the **remaining 4 effectively turn into 8 PCIe 4.0 lanes** that connect directly to the chipset. From there, those lanes are redistributed as **additional connections**: more SATA ports, NVMe drives linked to the chipset, and even derivations into **16 PCIe 3.0 lanes**. This design explains why the connectivity of this platform is so broad and flexible."
                ],
                c18: [
                    "If you’re looking for alternatives to the **Intel i5-12600K**, a very popular and highly recommended option is the **i5-12400** in its non-F version (with integrated graphics), which in my case would be ideal. However, if you find an **i5-12400F** at a very good price, it’s also an excellent choice, since integrated graphics aren’t always necessary. Lastly, another very interesting alternative is the **i3-12100** or its **12100F** variant, which despite having only **4 cores and 8 threads**, features cores that are very powerful, fast, and efficient. It’s basically an **i5 with 2 fewer cores**, making it a very balanced option that’s still quite affordable today.",
                    "On the **AMD** side, excellent alternatives include the **Ryzen 5 5600** or its **5600X** version, both offering **24 PCIe 4.0 lanes**. When paired with a chipset like the **X570**, they provide full connectivity with complete PCIe 4.0 support, multiple SATA ports, and M.2 slots. **B550 chipsets** are also a more affordable and well-balanced option. Other interesting processors are the **Ryzen 5 3600X**, which was very popular in its time and can now be found cheaply on the second-hand market, and the **Ryzen 5 3500X**, which is available on AliExpress for under €50 brand-new (originally only for the Chinese market), offering **6 cores and 6 threads** with PCIe 4.0 connectivity at a bargain price.",
                    "In addition, I applied an **undervolt of -90 mV** to the processor and **limited it to 100 W peak**. By properly configuring **C-states**, idle consumption drops to just **1 W**, while under full load it reaches around **100 W**. This makes it not only powerful but also very efficient.",
                    "Finally, to keep it running at ideal temperatures, I paired it with a **Be Quiet! Dark Rock Pro 4 cooler**, which I got together with the motherboard for an extra **€40 (compared to €80–90 new)**. Thanks to this cooler, the processor **does not exceed 60 ºC** even under maximum load, ensuring stable and silent operation. An outstanding combination of **performance, efficiency, and cooling**."
                ],
                c19: [
                    "After the processor, the next most important component is the **RAM memory**, since it is the medium in which the processor works directly. In a NAS server, the amount of memory you need will depend on the intended use. Unlike a gaming-oriented PC, where **frequencies and latencies** play a big role, in a server what really matters is the **available capacity**. XMP profiles or high-speed memory do not make a significant difference in this context.",
                    "In my particular case, I use **ZFS** as the main file system, and this has the peculiarity that the more RAM you have, the better performance you’ll get. ZFS uses memory to cache read and write data, so having more RAM translates into a faster and more efficient system. It is not strictly necessary to have a lot, but it is true that **ZFS greatly benefits from higher memory capacity**.",
                    "We can give some reference figures. If the server will only be used for basic storage with a file system like **EXT4** and a simple RAID, just **8 GB of RAM** will be more than enough, since the system will probably only use between 1 and 2 GB. If you also want to **create virtual machines** for small projects, then **16 GB** would be recommended, as each machine (Windows or Linux) may require at least 4 GB assigned. And if, like me, you want to go a step further, with **32 GB of RAM** you will have the margin to run multiple virtual machines, numerous microservices with Docker or Kubernetes, take full advantage of the ZFS cache, and even use plugins like **Folder2RAM**, which store temporary data in memory to reduce writes on the main storage medium. That said, 32 GB significantly increases the budget, and in most cases they are not really necessary."
                ],
                c20: [
                    "One of the components that people talk about the least when building a PC or server is the **Power Supply Unit (PSU)**, yet it is more important than it seems. After all, it provides power to all the hardware, and if it fails it can **not only damage the components, but even pose a risk to us**. A **poor-quality PSU**, without proper protections or with weak build quality, can **overheat, fail prematurely, and even explode**.",
                    "This is why I consider it critical to use a **certified PSU**, at least with **80 Plus Bronze**. The reason? A server will be running *24/7*, so the more efficient the PSU, the less energy will be wasted as heat. In addition, with a certified PSU you have the guarantee that **the watts it promises are the watts it can actually deliver**, unlike many generic models that claim 500W but barely handle 300W before running into problems. Here, without a doubt, I recommend **investing in a good PSU**.",
                    "That said, you can save money by buying a second-hand one as long as it is high quality and hasn’t been excessively used. For example, models like the **Corsair RM850X** come with up to 7 years of warranty and can easily last 10, which means you buy once and forget about it. Also, choosing a PSU with **power headroom** will give you peace of mind for future upgrades.",
                    "In my case, I went with a new unit: a **Nox Urano VX650** with 80 Plus Bronze certification, which I got on Amazon for around €50. So far, it works perfectly, doesn’t overheat, and hasn’t given me a single issue. And to wrap this up, I want to stress something: a lot of people think a modular PSU is essential, but **it’s not really worth paying extra for it**. If you are on a tight budget, it’s better to skip it, since with **good cable management** and a **spacious case** you can organize everything just fine. In the end, we almost never unplug more than the GPU cable anyway, so **paying the extra for modularity is not always worth it**."
                ],
                c21: [
                    "The **storage** of a NAS server is without a doubt one of its most important parts, as it directly determines the **total capacity** and the **practical use** we can get out of it. It’s worth remembering that a NAS is not just a computer with drives connected to the network; its storage must be designed for **redundancy**, **reliability**, and **access speed**.",
                    "In my personal case, I have four Western Digital Red 4TB hard drives, but of the **SMR** type, which I bought by mistake without realizing it. To make safe use of them, I configured them in ZFS using an equivalent to RAID10. Although the four drives total 16TB raw, in practice the operating system only sees 8TB, since two are striped and the other two mirrored. This gives me the balance I need between **performance** and **full redundancy**. Why not RAID5 (or its ZFS equivalent, RAIDZ1)? The answer lies in the limitations of SMR drives. They perform very poorly in random writes, and during a parity rebuild the system forces the drives to run at **100% read and write**. The process is so slow that in many cases the system interprets the healthy drives as faulty and cancels the recovery. In fact, many users have reported **total data loss** when attempting RAID5 with SMR. That’s why I chose RAID10: although I lose capacity, I gain **safety** and **stability**, avoiding the **risk of losing everything** in case of failure.",
                    "In addition to this main storage, I also have a mirrored setup of **2 SATA SSDs of 2TB** each in the server, which are used to store **user data** for those who connect to the NAS. Each user has their own personal folder, similar to services like Google Drive, so any private or personal files are stored here. The use of SSDs is key because they are faster than mechanical drives, and since this area typically handles **small files**, having SSDs ensures much more agile and efficient access.",
                    "Finally, I have a third storage pool made up of **2 NVMe PCI Express 4.0 SSDs of 1TB** each, also mirrored. This pool is dedicated to **virtual machines** and **Docker microservices**, where speed is critical: VMs boot quickly and responsively, while microservices can be deployed and shut down very fast. Thanks to the mirror, I maintain **full redundancy**, meaning that even if one drive fails, the system keeps running without issues. These SSDs, from Kingspec, use **YMTC X-Tacking 3.0** chips, which are reliable and efficient, giving me solid performance without risk of short- or mid-term failures.",
                    "As for the cost, the **4 hard drives** cost me around **€400** new, the **SATA SSDs** about **€120**, and the **NVMe SSDs** around **€100**."
                ],
                c22: [
                    "Finally, let’s talk about the **case** or **tower**, which varies in name depending on the country. This component is also quite important in a NAS server, as it allows us to properly manage **airflow**, the **correct placement of drives**, and a **good cable organization**. In a NAS we usually have several drives, and nowadays it’s not so common to find cases with many large bays, although there are still some options available with good **features** and **reasonable prices**.",
                    "In my personal case, I use an **Antec P101 Silent**, a large and somewhat heavy case, but very complete and cheaper than other alternatives. It includes dust filters both in the power supply area and in the front, along with **4 built-in fans**. These fans cannot be controlled via PWM or software; they only offer three modes (off, low, and high) managed with a switch next to the power button. It also has **8 x 3.5” bays** placed in front of three of the fans, ensuring direct and efficient cooling of the drives. Additionally, it supports full ATX motherboards (though not E-ATX, which in this context is irrelevant) and features **acoustic insulation** thanks to foam padding on the side panels, helping absorb vibrations and reduce noise. This results in a much quieter operation, ideal for a server running 24/7.",
                    "As alternatives, I also considered the **Fractal Design Define R5**, practically identical to the Antec but with better build quality and a higher price. Its successors, the Define R6 and Define 7, are equally valid options. Since a case does not suffer wear and tear except for accidental damage or missing parts, I recommend **looking on the second-hand market** to save costs. However, in my case I couldn’t find one available, so I ended up buying the Antec P101 Silent new for around **€100**. I’m satisfied with the purchase: it’s sturdy, well-built, and offers plenty of space to manage cabling comfortably.",
                    "Another interesting option is the **Fractal Design Node**, which takes a more compact approach and resembles branded NAS units like Synology, QNAP, or Asustor. These cases are designed for **micro ATX** motherboards and provide solid drive support, being specifically built for custom NAS setups in a smaller form factor. However, they tend to be a bit more expensive, so I wouldn’t recommend them if you’re on a tight budget—unless you find a good deal."
                ],
                c23: [
                    "Well, we’re almost at the end of this guide. After getting all the **hardware** ready, it’s time for the **software**—probably the least exciting part, but just as essential. For this project, I’ll be using **OpenMediaVault 7**, which provides a very user-friendly graphical interface for server management. However, it’s important to note that, although this interface makes things much easier, it will still be necessary to use the **terminal** to configure more specific aspects, such as managing **ZFS** or installing additional services like **Docker**. In short, even if this may seem like the laziest part of the process, this is where we truly bring the hardware to life and turn it into a **powerful and flexible** home server."
                ],
                c24: [
                    "You’re probably wondering why I chose **OpenMediaVault** instead of other popular solutions like **TrueNAS Core**, its successor **TrueNAS Scale**, or even **Unraid**. The main reason is simple: I was looking for an **open-source**, stable alternative without the need to pay for licenses. Unraid, for example, is a very interesting and easy-to-use system, but it’s paid software, and in my case, I prefer to avoid additional software costs whenever possible. Moreover, its most distinctive feature—the management of disks without RAID, with completely independent volumes that can even be used outside the system—is also available today in OpenMediaVault, which eliminates much of the exclusive advantage it once had.",
                    "As for **TrueNAS Core**, I used it for over a year and I must admit it’s **very robust**, especially in environments where you need absolute reliability with **ZFS**. However, its biggest limitation is that it’s based on **FreeBSD**, a powerful system but with less support and compatibility compared to Linux. That’s precisely why **TrueNAS Scale** was created—to replace Core and built on **Debian**. This new approach has gained a lot of popularity thanks to the huge Linux community and the active support from iXsystems, but personally, I still wouldn’t recommend it for a home environment: some users have reported serious issues with ZFS that even resulted in data loss, and on top of that, the way they handle containers—recently switching from Kubernetes to Docker at the community’s request—doesn’t fully convince me. I prefer a more flexible and **customized approach with Docker Compose**, rather than relying on a prebuilt app store that limits configuration possibilities.",
                    "Another important aspect is that **TrueNAS Scale** is not as customizable as I would like. Its system is designed to protect itself from deep modifications, to the point of blocking commands like `apt update` from the terminal, arguing that they might destabilize the system. This may be good for those seeking simplicity, but for me it’s an unnecessary limitation. I prefer to have full control, even if that implies greater responsibility. For all these reasons, I ended up moving to **OpenMediaVault**, which lets me use **ZFS** just like in TrueNAS, but with the advantage of flexibility, customization, and without the downsides of paid licenses or operating system restrictions."
                ],
                c25: [
                    "Now that we know which operating system we’re going to use, it’s time to move on to the **initial configuration of OpenMediaVault**. Personally, I highly recommend it: it’s a very open, configurable, and customizable operating system, and part of its strength comes from being based on **Debian**, the most widely used Linux distribution worldwide. If you didn’t know about it yet, it’s definitely worth checking out.",
                    "At this point, we’re not going to stop and explain its **installation**, since that would be too extensive and there’s plenty of documentation and video tutorials online to guide you through that process. Here we’ll start directly after installation, once the system has booted and you have access to the terminal as `root`.",
                    "The first step would normally be updating the system with `apt update`, but to simplify this process I’ve created a **script on my GitHub** that automates all the initial setup. With a single command you’ll be able to:",
                    [
                        "Update the operating system, install required packages, and remove obsolete ones.",
                        "Install **Docker** directly from the official repository.",
                        "Install **fastfetch**, a small tool to monitor the system from the terminal.",
                        "Install **OMV-Extras**, essential for extending OpenMediaVault’s functionalities.",
                        "Create two initial groups (*Administrators* and *Users*) that you can later keep or remove depending on your needs."
                    ],
                    "To run it, simply launch the following command in the terminal:",
                    "`wget -O - https://raw.githubusercontent.com/galvezsh/omvsetup/master/configure.sh | bash`",
                    "Once the process is complete, it’s recommended to **reboot the system**. With that, the foundation will be ready, and we’ll be able to continue with the configuration in the next step."
                ],
                c26: [
                    "Once we’ve updated the operating system and rebooted the machine, you might think the system is now completely up to date, but there’s still a crucial step left. When installing **OpenMediaVault-Extras**, the option to add more packages is enabled, which means that when you run `apt update` again, new updates may appear. If you don’t see anything new right away, don’t worry, sometimes it takes a little while to refresh the repositories.",
                    "Before moving on, it’s necessary to update the **kernel**, the most important piece of the operating system. The most recent kernel versions (such as 6.12 or higher) are not yet fully compatible with **ZFS** or **KVM**. To manage this, we install the **openmediavault-kernel** plugin. From *System → Kernel* you’ll be able to manage the available versions. You’ll probably see **6.1** (the original) and a newer 6.12 or higher. What we do is **remove** this newer kernel and then install the **Proxmox kernel 6.8**, setting it as the **default kernel**. We specifically use kernel 6.8 because it was the last kernel offered in Proxmox 8 and, although version 6.11 exists, I haven’t tested it personally. To avoid potential compatibility issues with ZFS and KVM, I stick with 6.8, which I have personally tested, hasn’t given me any errors, and doesn’t lack any critical updates that would force upgrading to a newer kernel. If everything went well, after rebooting your system it will already be running with kernel 6.8, ensuring full compatibility with ZFS and KVM."
                ],
                c27: [
                    "We can check the system’s current kernel through *Diagnostics → System Information.*"
                ],
                c28: [
                    "With the kernel ready, it’s time to install the recommended plugins. Personally, I suggest the following:",
                    [
                        "**openmediavault-kvm**: to manage virtual machines natively.",
                        "**openmediavault-zfs**: essential for working with ZFS.",
                        "**openmediavault-sharerootfs**: allows you to share the root filesystem if needed.",
                        "*(Optional)* **openmediavault-diskstats**: useful for monitoring disk statistics.",
                        "*(Optional)* **openmediavault-hosts**: to directly edit the `/etc/hosts` file from the interface."
                    ],
                    "Once the installation of these plugins is complete and the 6.8 kernel is properly configured, the system will be ready to move on to the next step: **ZFS configuration**."
                ],
                c29: [
                    "Once we have the ZFS plugin installed, the next step will be to configure the *pools*. A *pool* is simply a group of disks managed by ZFS, where the data is organized and distributed internally.",
                    "To create a *pool*, we need to go to the **Storage** section, where a new category called **ZFS** will appear. Inside this section, click on **Add → Add pool**, which will open a window with different fields to configure: **name**, **pool type**, **devices**, **mount point**, **device alias**, and some additional options such as forcing pool creation, forcing an ashift, and using compression."
                ],
                c30: [
                    "If, for example, we want to create a *pool* with two disks in mirror mode (each disk acts as a copy of the other), we first fill in the **name**, then select the **pool type → Mirror**, and then choose the **devices**. **Important**: the disks must be empty to appear as available; otherwise, we need to go to **Storage → Disks**, select the disk, and wipe it (I recommend **quick wipe** to speed up the process).",
                    "After that, we configure the **mount point**, which is the path where the *pool* will be mounted. I personally recommend something like: /mnt/pool_name, to keep everything well organized. As for the **device alias**, it’s best not to touch it and leave it set by ID, since it is more reliable.",
                    "I also don’t recommend forcing the creation of the *pool*, but I do suggest using **ashift=12** (optimal for modern drives) and enabling **LZ4 compression**, which is lightweight, efficient, and consumes almost no resources, allowing you to save space intelligently. With this, we already have our first functional and redundant *pool*.",
                    "If we want to configure something more advanced, such as a *pool* equivalent to RAID5, in ZFS we use **RAIDZ1**. Simply, in the **pool type** field, select RAIDZ1. Here it’s important to know that the letter Z refers to the number of disks used for parity, so we have **RAIDZ1**, **RAIDZ2**, and **RAIDZ3**, depending on the level of redundancy we need.",
                    "Finally, how could we create a **RAID10** or its equivalent in ZFS? It turns out that it is indeed possible and fairly simple, though with a slightly different approach. A *pool* in ZFS is composed of multiple **VDEVs** (Virtual Devices). When we select disks to create a pool, we are actually defining a single VDEV, and the *pool* becomes a set of VDEVs. If we create only one VDEV, that’s fine, but if we want to simulate a RAID10 we need to create multiple mirrored VDEVs. For example, to build a RAID10 with four disks like in my case with Western Digital SMR drives, we first create a mirrored *pool* with two disks, **and then extend it by adding another set of two mirrored disks**. The result is a *pool* with two mirrored VDEVs combined, thus achieving a RAID10 with redundancy and higher speed, since the data is distributed across disks and the total capacity increases."
                ],
                c31: [
                    "The great advantage of this system compared to a traditional RAID10 is the **expansion flexibility**. In a conventional RAID10, once it is created, you cannot add or remove disks; only in RAID5-type configurations is it possible to extend, just like with RAIDZ1 in ZFS. However, in ZFS we can keep adding new mirrored VDEVs to the *pool* indefinitely, allowing us to scale our storage infrastructure easily and without the rigid limitations of a classic RAID10."
                ],
                c32: [
                    "Once we have the file system up and running and our *pools* properly configured, we can start creating folders and assigning permissions, as well as creating users for their personal directories. The first thing we’ll look at is how to assign permissions to these folders—something extremely simple but at the same time critical in terms of security.",
                    "The most efficient way to assign restrictive permissions in OpenMediaVault is by using **ACLs** (*Access Control Lists*). These ACLs are a very intuitive way to define how permissions are managed over folders or files, determining which users or groups of users can read, execute, or modify them.",
                    "I bring up the topic of permissions because it is **vital** to limit the access of all non-privileged or unwanted users. The first rule of cybersecurity is clear: prevent an attacker from having more access than they should. That’s why creating and properly configuring permissions and users is essential.",
                    "The recommended approach is to create specific users for certain tasks. For example, a **dedicated Docker user** with explicit permissions only over the folders where the containers will be deployed. Then, when assigning that user to Docker, we make sure it only has access to those specific folders. This way, if by some rare chance an attacker managed to compromise a container, they wouldn’t be able to escalate privileges or modify anything else on the system, since that container would not run as *root* but with a low-privilege user.",
                    "In OpenMediaVault, permission management is done through **Storage → Shared Folders**. Here we can create new directories and decide in which ZFS *pool* they will be mounted. Then, each shared folder has an administration icon called **ACL**, from where we can assign permissions very precisely. For example: the owner (root user) may have read, write, and execute permissions, while the **users** group has no access, and neither do other users. Afterwards, we can manually grant access only to specific users, such as the Docker user, with read and write permissions in that folder.",
                    "This way, we achieve granular and highly secure control, limiting access strictly to those who really need it and greatly reducing the attack surface of our system."
                ],
                c33: [
                    "This, at the end of the day, is done for one simple reason: **security**. After all, no one would like an attacker to one day gain more access to our most beloved server—the one we’ve invested so much time and effort into. To prevent this, what we do is establish access and permission limitations.",
                    "It’s normal that, when applying these restrictions, certain **problems** may arise. For example, other services during their configuration might throw permission errors, since by removing general permissions we may also be removing permissions needed for the service itself. In my case, for a while I had issues deploying **KVM**, because when I tried to launch virtual machines, I got an access denied error as I wasn’t sure which user needed the correct permissions to run them properly.",
                    "However, thanks to these obstacles, we are overcoming a security barrier that very few people mention, but which is much more important than we might think. Misconfigurations like these can always lead to a potential **security breach**, especially when services such as **Samba** are later deployed, allowing folder sharing among users.",
                    "That’s why we don’t want a common server user to have excessive privileges. For example, they should not have **superuser** permissions or the ability to execute *sudo*, since they don’t need it and it represents a risk. Likewise, they should not have permissions to write into Docker microservices, as this could allow them to modify a website, disrupt the VPN, or even compromise the entire system."
                ],
                c34: [
                    "Once we understand that we cannot simply assign any permission to a folder, we’re ready to deploy **microservices** with Docker. Why do I say microservices? Because Docker is not just a system to run containers—it also allows us to deploy services or small additional programs in isolated environments that contain only what’s essential.",
                    "When I refer to a microservice, I mean a service deployed with only the minimum required to function correctly. This could be a **website**, a **media server**, a **VPN** that lets us connect remotely to our home, among many other examples. Therefore, understanding the previous step is vital, since when deploying microservices we’ll be assigning an **unprivileged user** with limited access to the system, but full access to the directory where it needs to operate.",
                    "This way we ensure that the microservice can run smoothly in its isolated environment, but without elevated privileges that could pose a risk if it ever managed to escape the container. This is crucial because by default, Docker uses the system’s **root user** as the user inside the container, which is not a good security practice. Even though Docker provides fairly robust isolation, the possibility of a container compromising the host always exists.",
                    "This is why the **LinuxServer** initiative is so interesting: a community that maintains containers specifically prepared to run directly with unprivileged users. These containers allow you to specify a working user other than root and are designed so that everything works seamlessly without needing to change anything internally.",
                    "On the other hand, many traditional containers expect to run as root, and if you try to change the user you may encounter permission errors or failures because the container does not recognize the configured user. This becomes a real headache. However, LinuxServer containers are already ready for this type of setup, which is why I personally use and **highly recommend** them without hesitation.",
                    "You can explore all of their containers at the following link: [https://www.linuxserver.io/our-images](https://www.linuxserver.io/our-images)"
                ],
                c35: [
                    "In this image we can see the configuration file of one of my microservices. In this case, it’s a **Jellyfin media server**, which I have set up on my server and running perfectly without any issues. What we see here is a **modern Docker Compose file** (version 3+), where several essential configuration parameters are defined.",
                    "Among them, we find the **image** we want to use, the **container name**, the **restart policy** (so that the container restarts if an error occurs), as well as the **volumes**, which are the mount points where data and configuration will be stored.",
                    "The first volume corresponds to the `/config` folder, which contains Jellyfin’s own configuration: its databases, image thumbnails, server settings, etc. The next three volumes reference my folders for **TV shows**, **movies**, and **cartoons**. As you can see, these end with `:ro`, which means they are mounted in **read-only mode**. This is a fundamental security measure: the container needs to read the files, but it should not have write permissions in order to avoid unnecessary risks.",
                    "If we omitted `:ro`, Docker would automatically interpret the volume as **read and write**. This would pose a danger, because if the container were ever compromised, an attacker could delete or modify our movies and shows. Thanks to the read-only configuration, we mitigate this risk. And even more, if we also restrict the **ACL** permissions of the *docker user* on the system so that they can only read those folders (TV shows, movies, and cartoons), security is further reinforced.",
                    "The file also defines the **ports** through which Jellyfin will be available, as well as the **environment variables**. In this case, I set the timezone to `Europe/Madrid`, so that the server has the correct Spanish time. In addition, you’ll see `PUID` and `PGID`, which indicate the **user ID** and **group ID** that will run the container. This corresponds to the unprivileged user we created earlier (for example, *docker user*).",
                    "To know which IDs to set here, simply run the command `id <username>` in the terminal, which will show both the user ID and the group ID."
                ],
                c36: [
                    "Finally, we find additional options, such as the ability to map `/dev/dri` to enable **hardware video transcoding** using the integrated GPU drivers, or to limit the **resources** assigned to the container, in this case memory. All of this makes the configuration **robust, stable, and secure**, following best practices."
                ],
                c37: [
                    "After understanding how to configure microservices in **Docker**, the next step is to see how to **set up and configure KVM** to deploy full virtual machines. Docker is ideal for running small services in a lightweight way, consuming as few resources as possible. However, there are situations where we need a **fully virtualized environment**, where we can emulate entire operating systems. This allows us, for example, to **test software**, **verify suspicious applications**, run **Windows** programs on a **Linux** system, or simply experiment with other operating systems in a safe and isolated manner.",
                    "Virtualization with KVM is based on exactly the same technology used by **Proxmox VE**. The difference is that Proxmox provides a more user-friendly and automated management layer, while in our case we will do it more manually, but with the same underlying engine: **KVM**.",
                    "To configure it correctly, the first step is to create the **pools**. Just as in **ZFS** we talk about disk pools, in KVM we talk about **storage pools**. These do not manage physical disks directly, but rather define *where the disk images* and *virtual machine files* will be located.",
                    "To do this, we access the panel at **Services → KVM → Pools**. Once inside, we can create the pools we need. In my case, I have both Linux and Windows images stored in different folders, so I created the following: one pool dedicated to **Linux images**, another pool for **Windows images**, and a third pool called **machines**, which will store the files of the virtual machines we create.",
                    "The creation process is very simple: we only need to **assign a name to the pool** and **specify the folder path** where the data will be stored. Once created, these pools initially appear as *inactive*. For KVM to use them, we must mark them as **active**. In my case, I activated all three, and from that moment on they were ready to be used in the creation of virtual machines."
                ],
                c38: [
                    "Perfect, now that we have the **pools** created and ready to use, the next thing we must do before creating the first virtual machine is to **configure the network**. In KVM, there are mainly two ways to configure the network of our virtual machines. The first is the default option: a type of **NAT**. This option works in a very simple way, as it maps the connections coming to the server and forwards them directly to the internal virtual machine. With this configuration, the VM does not get its own IP, but instead everything is simplified, since all incoming requests to the server can be automatically redirected to the VM. It’s a very *transparent* and practical solution for most cases.",
                    "The second option is to use **macvtap**. Unlike NAT mode, here the virtual machine receives its own **IP address** within the local network. This way, the VM is completely separated from the server at the network level, functioning as if it were an independent device within the same LAN. This can be very useful in scenarios where we need the virtual machine to be directly accessible on the network with its own IP address.",
                    "In any case, the only thing that really matters is that our virtual machine has access to a network. The default one in KVM is usually disabled, so all we need to do is **enable it** to start working with it.",
                    "To do this, we must go to the section **KVM → Networks**, and from there we can activate the default network. Once enabled, we will already have the basic connectivity solved and can move on to the next step: creating our first virtual machine."
                ],
                c39: [
                    "We’re almost there, just one step away from deploying our first virtual machine. However, before that, there is a **crucial** detail we must address, because if you’ve followed all the recommendations to the letter, it’s likely that KVM won’t be able to create the machine directly. Why does this happen? Very simple: in the *Permissions and Users* section, we strictly configured access to the folders, and that prevents KVM from having the necessary permissions to work.",
                    "Let’s remember that we created two **pools**: one for the machines and another for the images. In the case of the *machines* pool, KVM needs **read and write** permissions, since that’s where the files of each VM will be stored. On the other hand, for the *images* pool, **read** access is enough, as it doesn’t need to modify anything in that folder. In fact, it’s better to restrict it to read-only, since this reduces security risks and prevents potential problems in the future.",
                    "So, what needs to be done? We must grant permissions to the **libvirt-qemu** user/group, which is responsible for managing virtual machines in KVM. To do this, we go to the **Storage → Shared Folders** section, select the folders we’re interested in (for example, the machines folder), and there we add the **libvirt-qemu** user with read and write permissions. Then we do the same for the images folder, but in this case granting only read permissions.",
                    "One very important detail: if you already have files inside those folders, you must check the **recursive** option. Otherwise, the permissions will only apply to the root folder and not to its subdirectories or files. With recursive enabled, you ensure that all internal elements inherit the permissions correctly. If the folder is empty, it doesn’t matter if you check it anyway—it won’t affect anything.",
                    "Once this is done, now yes, we have all the permissions in order and are ready to create our first virtual machine without any issues."
                ],
                c40: [
                    "Now we’re ready to create our first virtual machine! If you’ve followed all the previous steps to the letter, you shouldn’t encounter any issues. And if something does go wrong, don’t worry: KVM will always display an error indicating exactly what’s happening, so don’t be afraid to investigate if an unexpected message appears.",
                    "To start, go to **KVM → VMs → Create VM**. Once inside, you’ll find a small icon that allows you to enable advanced options. It’s up to you whether to activate it or not; personally, I always enable it because I like having full control over what I’m configuring.",
                    "The basic configurations include the **VM name**, the **architecture**, and even the option to specify your CPU name or customize it. You also need to indicate the type of operating system you’re going to install: it could be Debian, Red Hat, Windows, etc. If your system is modern (any current Linux or Windows 10 and above), I recommend enabling the **UEFI** option for better compatibility and convenience.",
                    "Next, configure the **hardware resources**: number of CPUs and RAM. A good practice is to allocate between a quarter and half of the available resources. For example, if your server has 6 cores and 12 threads (12 virtual CPUs), you can comfortably assign 6 CPUs to the VM. As for RAM, it depends on the expected performance and intended use.",
                    "Optionally, you can add **sound** or even a **TPM 2.0** if you plan to install Windows 11. Regarding the virtual display, you’ll see two options: *VNC* and *SPICE*. VNC is more user-friendly and widely supported, though slightly slower. SPICE, on the other hand, is faster and lighter, but a bit rougher. My recommendation is to start with VNC, and if you want to experiment, try SPICE later.",
                    "The next step is **storage**. Here you define the VM’s disk. Normally, you create a new disk, selecting the *machines* pool (remember that *images* is read-only). You can give the file a name and choose the storage format:",
                    [
                        "**RAW:** the simplest option, a bit-by-bit disk dump. It offers the best performance because it doesn’t apply compression or encryption, but it occupies exactly the specified size. If you create a 40 GB disk, it will always occupy 40 GB, whether used or not.",
                        "**QCOW2:** more flexible and advanced. Supports compression, encryption, snapshots, and more efficient space management. For example, if you create a 20 GB disk but only use 8 GB, only those 8 GB are stored on the actual disk. Ideal for testing environments, security, and scenarios where you want to revert to previous states using snapshots."
                    ],
                    "The choice between RAW or QCOW2 depends on your needs: *RAW* if you seek maximum performance with higher space usage, *QCOW2* if you prefer flexibility, storage efficiency, and security.",
                    "Once the size in GB and the bus type are defined, you can continue. For Linux, you can leave *VirtIO* by default, while for Windows it’s necessary to use *SATA* if VirtIO drivers are not installed.",
                    "Next, select the **optical drive** from which the system will boot, usually an ISO located in your images pool. Finally, choose the **network**. If you haven’t created any, the *default* will be selected. In Linux, VirtIO works fine, but for Windows it’s recommended to use a driver like *E1000* to avoid incompatibilities.",
                    "With all this configured, simply click **Save**. And that’s it! Your first virtual machine is ready to start and begin working with it."
                ],
                c41: [
                    "With everything ready, we can now start our first virtual machine! The process is very simple: just select the VM we’ve just created, go to the *Status* option, and click **Start/Power On** (the text may vary depending on the interface language). If everything is fine, a message will appear at the bottom confirming that the VM has started successfully. Otherwise, an error will appear indicating the cause, which we can review and fix without any problem.",
                    "Once it’s powered on, we need to connect to it. To do this, we must enable the graphical console via **VNC** or **SPICE**. The procedure is simple: click the *Console* button and then the *Start/Power On* button. There may be a small issue here: due to a bug in OpenMediaVault, sometimes the confirmation button is not available. The solution is very simple: in the final section where the *SPICE Host Port* field appears, delete a digit and re-enter it. This will enable the confirmation button and allow us to continue.",
                    "After doing this, the console will open, and on the right side, we’ll see a **link** that allows us to open the VM directly from the web browser. If everything was configured correctly, upon connecting we’ll see the machine booting, and if an ISO was mounted, the operating system installer will launch automatically."
                ],
                c42: [
                    "With this, we can see that creating and deploying a virtual machine is not an overly complicated task, although it does require following the steps correctly. In my case, the most confusing part at the beginning was understanding how folder permissions worked and why they were necessary for KVM to function properly. These small details can cause issues at first, but once you understand them, everything becomes much easier.",
                    "One thing to keep in mind is that sometimes the console load via the browser (whether using **VNC** or **SPICE**) can be slow or even fail. If this happens, try replacing the *hostname* of your server in the browser URL with its local IP address. For example, in my case, the server is named `bhs.local`, but if it fails, I simply change it to its direct IP, such as `192.168.0.5`, and access works without issues.",
                    "Additionally, you may see a browser warning indicating that the certificate is self-signed or untrusted. There is no need to worry: this is completely normal, as OpenMediaVault uses self-signed certificates by default. Just accept it, and you can connect without any real security risk."
                ],
                c43: [
                    "And with this, we have reached the end of this documentation. As a conclusion, it is important to note that, of course, these are not all the capabilities of OpenMediaVault or a home server; there are countless additional ways to add, customize, and deploy other services. In the end, it all depends on each person finding the best way to make the most of it, spending some time exploring, and discovering what this ecosystem is truly capable of.",
                    "That said, we can deduce that building a home server is not a trivial task, as it has key points and, at times, can be quite challenging. Personally, this project took me more than six months of continuous work, writing, planning, and, above all, overcoming many headaches. Since I built the first version of my server in early 2023, I have no regrets. Today I can say it is in its best state and has undoubtedly been one of the most enjoyable and rewarding projects I have ever undertaken in my life.",
                    "If you are also considering building your own, go for it. This document was created precisely to help others avoid the issues I faced along the way so they don’t have to stumble over the same obstacles. I hope it has been useful and that you enjoyed it as much as I enjoyed creating it.",
                    "This work has required a great deal of effort and many hours of dedication, so I would greatly appreciate it if you could give it a rating or show your support on social media. I am even considering adapting this guide to YouTube, splitting it into several videos where I can explain each topic calmly and separately to make it more engaging and accessible.",
                    "There is not much more to add. Simply, thank you for taking the time to read this document and for stopping by this little digital void. I sign off: my name is Alberto Galvez, and it has been a pleasure to accompany you on this journey. Best regards!"
                ]
            },
            alt: {
                qnap: "A QNAP server",
                cmrSmr: "Comparison between CMR and SMR",
                adapter: "An adapter",
                chipset: "Diagram of a motherboard chipset",
                motherboard: "The motherboard",
                cpu: "The processor",
                cpuExtra: "A processor",
                cooler: "A CPU cooler",
                omvPlugins: "OMV plugins",
                zfs: "ZFS explained",
                acl: "ACL and users explained",
                docker: "Docker explained",
                kvm: "KVM explained"
            }
        },
        kinobu: {
            pageTitle: "Kinobu",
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
                    "Kinobu is the project I am working on right now: **a script that turns a fresh Ubuntu 26.04 LTS into a computer ready to work with AI**. The apps, the development tools, AI agents truly integrated into the system, a voice assistant and a familiar, good-looking desktop where everything works together from the first minute.",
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
                    "It can run as many times as you like: **it only does what is missing**, saves the GNOME settings first and logs every run. It is tested in a simulated environment (a fake home folder and a separate GNOME settings database), and the project also has its own website, built with the same dependency-free engine as this one."
                ],
                c7: [
                    "**Version 0.3.1** is released and **0.4** is in development. Next: `kinobu --update` updating itself from the published releases, new users starting with Kinobu’s desktop at once, the project’s website and full checks on a clean computer.",
                    "Kinobu is still in development: it works on my computer, but I do not recommend it yet for one you care about. This document will be completed with each version."
                ]
            }
        }
    }
};
