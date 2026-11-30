'use strict';

/** The "htw10" project's article, in English. */
export default {
    index: {
        what: "What it is",
        launcher: "The launcher",
        blocks: "What it does",
        results: "Results",
        usage: "How to use it",
        next: "What is next"
    },
    titles: {
        launcher: "A menu for the TV",
        blocks: "Step by step, top to bottom",
        results: "Windows 10 in under 1 GB",
        usage: "How to use it",
        next: "What is left to do"
    },
    requirements: {
        title: "Windows 10 Enterprise only",
        text: "It works on Windows 10 Enterprise, LTSC and IoT Enterprise. On any other edition, or on Windows 11, it stops without touching anything."
    },
    content: {
        what: [
            "The idea was to give an old entry-level laptop with little memory a second life by turning it into an **HTPC**: a computer plugged into the TV that behaves like a Smart TV. It turns on, signs in by itself and shows a menu with the apps; everything is driven with a **Bluetooth remote** and the sound goes over HDMI.",
            "Everything I did ended up in **a single PowerShell script**, generic and safe to run again, to build another one just like it on any Windows 10 Enterprise. What the machine does not have is skipped, and what depends on the hardware (AMD, Realtek, Synaptics) is only applied when it is there."
        ],
        launcher: "Instead of the Windows desktop, **Flex Launcher** starts: a free launcher made for the TV. The script writes its whole configuration, with entries only for the installed apps and their icons, downloaded from the official repositories or taken from the program itself:",
        blocks: "The script runs top to bottom in numbered, commented blocks, and it can be run as many times as needed: what is already done is left as it is.",
        results: [
            "Measured on my HTPC after rebooting:",
            [
                "**56 services** and **49 processes** running.",
                "About **963 MB of RAM in use**, with 2.6 GB free for the apps."
            ],
            "Along the way several problems had to be solved: WireGuard's interface hangs without the Windows desktop (so only its tunnel is used), winget cannot refresh its index over SSH (the script does it with a task in the user's session) and Windows keeps the Win+Enter shortcut for itself, so the custom program catches it with a keyboard hook."
        ],
        usage: "It runs in an administrator PowerShell, on the machine itself or over SSH. It asks for the TV user and their password, which it checks before turning on automatic sign-in. It takes about 4 minutes, and the machine must be restarted afterwards.",
        next: [
            "It already works on the TV, but there are things left on the list:",
            [
                "An **on-screen keyboard** to type with the remote.",
                "Leaving **SmartTwitchTV** with the remote.",
                "Using the **phone as a remote** and checking whether it can wake the machine up.",
                "**Netflix and Prime Video**, which need a browser with DRM.",
                "Testing a **from-scratch install** on a clean machine and adding a mode to update the apps."
            ]
        ]
    },
    launcher: {
        youtube: {
            text: "**VacuumTube**: YouTube's TV interface, on the computer."
        },
        plex: {
            text: "**Plex HTPC**, connected to the home media server."
        },
        twitch: {
            text: "**SmartTwitchTV** in full screen, driven with the arrow keys."
        },
        browser: {
            title: "Browser",
            text: "**Helium**, a light browser with a built-in ad blocker and no telemetry."
        },
        vpn: {
            text: "A **WireGuard** switch that connects or disconnects the tunnel and says so on screen."
        },
        system: {
            title: "System",
            text: "Sleep, shut down, restart, the Task Manager and the settings."
        }
    },
    blocks: {
        boot: {
            title: "Boot",
            text: "No automatic repair and no fast startup, but the logo and the loading spinner stay."
        },
        login: {
            title: "Sign-in",
            text: "Signs in by itself, with no lock screen and no \"Welcome\" screen."
        },
        apps: {
            title: "Apps",
            text: "With **winget** first; if an app is not there, from its official release on GitHub, and only if it is free software."
        },
        shell: {
            title: "Launcher",
            text: "Flex Launcher replaces the desktop, only for the TV user."
        },
        hotkey: {
            title: "A custom C# program",
            text: "The script compiles `htpc-hotkey.exe`: Win+Enter opens an administrator PowerShell, and the launcher opens elevated tasks without the UAC prompt."
        },
        services: {
            title: "Services",
            text: "About **120 services** disabled, never touching the Wi-Fi or the remote's Bluetooth."
        },
        updates: {
            title: "Windows Update",
            text: "Fully manual: nothing updates or restarts on its own."
        },
        privacy: {
            title: "Privacy",
            text: "Telemetry off, visual effects at a minimum, 31 diagnostic tasks disabled and Defender turned off with an automatic pass in Safe Mode."
        },
        ssh: {
            title: "SSH",
            text: "Installs and turns on OpenSSH Server to manage the machine from another computer."
        }
    },
    optionsTitle: "Options",
    options: {
        flex: "Uses Flex Launcher from another folder",
        handsFree: "Keeps Bluetooth hands-free",
        noSsh: "Does not install or turn on SSH",
        noDefender: "Leaves Defender alone"
    }
};
