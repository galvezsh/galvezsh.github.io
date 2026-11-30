'use strict';

/** The "clean11" project's article, in English. */
export default {
    index: {
        what: "What it is",
        blocks: "Blocks",
        results: "Results",
        safety: "Safety",
        usage: "How to use it",
        lessons: "Lessons learned"
    },
    titles: {
        blocks: "One block for each thing",
        results: "Before and after",
        safety: "Made not to break anything",
        usage: "How to use it",
        lessons: "What I learned along the way"
    },
    simulation: {
        title: "It only simulates by default",
        text: "Without `-Apply` it changes nothing: it shows a table with the current state of every service, task or setting and what it would do with it. That way everything can be reviewed before it is applied."
    },
    content: {
        what: [
            "Windows 11, even in its LTSC edition (the cleanest one), starts with dozens of services, scheduled tasks and apps that are not needed: telemetry, AI features, the Edge browser, the manufacturer's tools... Clean11 disables or removes them **with a single PowerShell script**.",
            "I made it for my work laptop, a *Copilot+ PC* running Windows 11 IoT Enterprise LTSC 2024, but it checks the machine before every change, so it also works on other computers with Windows 11 LTSC. It reuses some methods from Chris Titus Tech's **WinUtil**, such as the one for removing Edge."
        ],
        blocks: [
            "All the configuration is at the top of the script, as data: each block is a list of services, tasks, registry keys and apps, and they can be applied all together or only some of them. These are applied by default:"
        ],
        results: [
            "Measured on the same laptop, before applying it and after rebooting:",
            [
                "**Processes**: from 229 to 131.",
                "**svchost processes**: from 89 to 41.",
                "**Running services**: from 129 to 92.",
                "**RAM in use**: from 9.4 to 6.8 GB."
            ],
            "What freed the most memory: the AI models (almost 1.5 GB of RAM and almost 4 GB of disk), Edge (almost 1 GB), grouping the `svchost` processes (0.8 GB) and HP's services (0.5 GB). About 2.9 GB of leftovers were also deleted from the disk."
        ],
        safety: "Touching Windows services can leave the computer half broken, so the script is built with care:",
        usage: "It runs with Windows PowerShell 5.1. Listing the blocks and simulating need no administrator rights; applying the changes does:",
        lessons: [
            "Windows does not let itself be cleaned easily, and every obstacle was solved in the script:",
            [
                "The AI models are not installed for the user but for a system account: they have to be removed naming that account.",
                "Some AI tasks belong to SYSTEM and not even an administrator can touch them: the script creates a temporary task that runs as SYSTEM to do it.",
                "Defender's Tamper Protection blocks any change made by a script: Defender can only be turned off by hand, in Safe Mode.",
                "Intel graphics driver updates turn some services back on: that is why it is worth running the script again now and then."
            ]
        ]
    },
    blocks: {
        telemetry: {
            title: "Telemetry",
            text: "Diagnostics, error reports, suggestions and ads: services, tasks and policies."
        },
        ai: {
            title: "Artificial intelligence",
            text: "Recall, Click to Do, Copilot and the local AI models, such as Phi Silica."
        },
        oem: {
            title: "Manufacturer",
            text: "HP and Intel telemetry and diagnostic services, HP One Agent and Intel Arc Software."
        },
        edge: {
            title: "Edge and WebView2",
            text: "Uninstalls Edge, Edge Update and WebView2, and stops Edge from coming back."
        },
        secondary: {
            title: "Features nobody uses",
            text: "Maps, location, Xbox, SMS, printing, apps such as Paint and the cross-device features, such as Phone Link."
        },
        performance: {
            title: "Performance",
            text: "SysMain, the Windows Search indexer and AutoPlay. It also groups services into fewer `svchost` processes."
        },
        shell: {
            title: "Look and feel",
            text: "Dark theme, search as an icon, a taskbar that hides itself, visible file extensions and no Bing results."
        },
        cleanup: {
            title: "Cleanup",
            text: "Leftovers of the removed apps, telemetry logs, the Windows Update cache and temporary files."
        }
    },
    safety: [
        "**Simulates by default**: without `-Apply` it changes nothing.",
        "**Can be run again**: what is already right is marked as correct and what does not exist is skipped. After a big Windows update, just run it again.",
        "**Protected list**: it never disables smart cards (the Spanish DNIe), Windows Hello, Wi-Fi, Bluetooth, audio, Windows Update, the firewall or Remote Desktop.",
        "**Looks at the hardware**: if the computer has a touchscreen, a pen or a mobile modem, it keeps what they need.",
        "**Backup and undo**: it creates a restore point and saves the previous state, which `-Restore` brings back."
    ],
    parametersTitle: "Options",
    parameters: {
        list: "Shows the blocks and what each one does",
        apply: "Applies the changes (as administrator)",
        blocks: "Processes only the named blocks",
        measure: "Measures processes, services and RAM in use",
        restore: "Undoes the changes of one run"
    }
};
