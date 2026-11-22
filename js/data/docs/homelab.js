'use strict';

/**
 * "Intel-based home server": the structure of the document (generated from 2.x's page, same order).
 * Texts are `docs.homelab.<key>`: `index.*` label the index, `subtitles.*` title the sections,
 * `content.*` are the paragraphs and `alt.*` describe the pictures. External pictures are linked as
 * they were in 2.x.
 */
export default {
    id: 'homelab',
    href: '/documents/homelab/',
    sections: [
        {
            id: 'introduction',
            index: 'index.i1',
            title: 'index.i1',
            blocks: [{ text: 'content.c1' }]
        },
        {
            id: 'requirements',
            index: 'index.i2',
            title: 'subtitles.s2',
            blocks: [
                { text: 'content.c2' },
                { image: 'https://9to5toys.com/wp-content/uploads/sites/5/2019/04/Qnap-2-Bay-NAS-TS-251.jpg?quality=82&strip=all', alt: 'alt.qnap' },
                { text: 'content.c3' }
            ]
        },
        {
            id: 'recommendations',
            index: 'index.i3',
            title: 'subtitles.s3',
            blocks: [{ text: 'content.c4' }]
        },
        {
            id: 'whyintel',
            index: 'index.i4',
            title: 'subtitles.s4',
            blocks: [{ text: 'content.c5' }]
        },
        {
            id: 'whatyouneedtoknow',
            index: 'index.i5',
            title: 'subtitles.s5',
            blocks: [{ text: 'content.c6' }],
            sections: [
                {
                    id: 'mechanicaldrives',
                    index: 'index.i5_1',
                    title: 'subtitles.s5_1',
                    blocks: [
                        { text: 'content.c7' },
                        { image: 'https://www.buffalotech.com/images/uploads/Traditional-HD-vs-SMR-HD.jpg', alt: 'alt.cmrSmr' },
                        { text: 'content.c8' }
                    ]
                },
                {
                    id: 'soliddrives',
                    index: 'index.i5_2',
                    title: 'subtitles.s5_2',
                    blocks: [
                        { text: 'content.c9' },
                        { video: '4NAxa6s4LdA' },
                        { video: '47y121lly9k' }
                    ]
                },
                {
                    id: 'adapters',
                    index: 'index.i5_3',
                    title: 'subtitles.s5_3',
                    blocks: [
                        { text: 'content.c10' },
                        { image: 'https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Fsc01.alicdn.com%2Fkf%2FHc62641b2fbc94737b3c6355f35305aadJ%2F230060621%2FHc62641b2fbc94737b3c6355f35305aadJ.jpg&f=1&nofb=1&ipt=5e8c5332da0868f5e6cbed2f5aa0b6a567967799246b825aea4e96990de85f1d', alt: 'alt.adapter' },
                        { text: 'content.c11' }
                    ]
                },
                {
                    id: 'motherboards',
                    index: 'index.i5_4',
                    title: 'subtitles.s5_4',
                    blocks: [
                        { text: 'content.c12' },
                        { image: 'https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Fwww.gamersnexus.net%2Fimages%2Fmedia%2F2020%2Famd-chipsets-b550%2Famd-b550-chipset-block-diagram.png&f=1&nofb=1&ipt=cccba050ab3ef6473dad6f1a35922edf36643d82d05dfc4455ec0a70041c7832', alt: 'alt.chipset' },
                        { image: 'https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Fwww.build-gaming-computers.com%2Fimages%2Fx570-chipset-vs-b550.jpg&f=1&nofb=1&ipt=7aa023998e17483e0bca0f42428bb41b43b034b4524a253df36623b03d917614', alt: 'alt.chipset' },
                        { text: 'content.c13' }
                    ]
                }
            ]
        },
        {
            id: 'hardware',
            index: 'index.i6',
            title: 'subtitles.s6',
            blocks: [{ text: 'content.c14' }],
            sections: [
                {
                    id: 'motherboard',
                    index: 'index.i6_1',
                    title: 'subtitles.s6_1',
                    blocks: [
                        { text: 'content.c15' },
                        { image: '/resources/images/homelab/motherboard_80.webp', alt: 'alt.motherboard' }
                    ]
                },
                {
                    id: 'cpu',
                    index: 'index.i6_2',
                    title: 'subtitles.s6_2',
                    blocks: [
                        { text: 'content.c16' },
                        { image: '/resources/images/homelab/cpu_90.webp', alt: 'alt.cpu' },
                        { text: 'content.c17' },
                        { image: 'https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Fi.pcmag.com%2Fimagery%2Farticles%2F00pFcBd5Oh7XFo7rV30jPxY-7.jpg&f=1&nofb=1&ipt=ed1670f70c1ba2d2da3244eda49945485ae6ca908a07dbd79d6f36b673d148b9', alt: 'alt.cpuExtra' },
                        { text: 'content.c18' },
                        { image: 'https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Fwww.kitguru.net%2Fwp-content%2Fuploads%2F2018%2F01%2FDark-Rock-Pro-4-Side-2.jpg&f=1&nofb=1&ipt=6e0bb1d1045622d29863d870b613cda58e9491be000752715d2d8436da0affbf', alt: 'alt.cooler' }
                    ]
                },
                {
                    id: 'ram',
                    index: 'index.i6_3',
                    title: 'subtitles.s6_3',
                    blocks: [{ text: 'content.c19' }]
                },
                {
                    id: 'powersupply',
                    index: 'index.i6_4',
                    title: 'subtitles.s6_4',
                    blocks: [{ text: 'content.c20' }]
                },
                {
                    id: 'storage',
                    index: 'index.i6_5',
                    title: 'subtitles.s6_5',
                    blocks: [{ text: 'content.c21' }]
                },
                {
                    id: 'case',
                    index: 'index.i6_6',
                    title: 'subtitles.s6_6',
                    blocks: [{ text: 'content.c22' }]
                }
            ]
        },
        {
            id: 'software',
            index: 'index.i7',
            title: 'subtitles.s7',
            blocks: [{ text: 'content.c23' }],
            sections: [
                {
                    id: 'whyomv',
                    index: 'index.i7_1',
                    title: 'subtitles.s7_1',
                    blocks: [{ text: 'content.c24' }]
                },
                {
                    id: 'omvsetup',
                    index: 'index.i7_2',
                    title: 'subtitles.s7_2',
                    blocks: [{ text: 'content.c25' }]
                },
                {
                    id: 'plugins',
                    index: 'index.i7_3',
                    title: 'subtitles.s7_3',
                    blocks: [
                        { text: 'content.c26' },
                        { image: '/resources/images/homelab/omv_1.webp', alt: 'alt.omvPlugins' },
                        { text: 'content.c27' },
                        { image: '/resources/images/homelab/omv_2.webp', alt: 'alt.omvPlugins' },
                        { text: 'content.c28' }
                    ]
                },
                {
                    id: 'zfs',
                    index: 'index.i7_4',
                    title: 'subtitles.s7_4',
                    blocks: [
                        { text: 'content.c29' },
                        { image: '/resources/images/homelab/omv_3.webp', alt: 'alt.zfs' },
                        { text: 'content.c30' },
                        { image: 'https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Fthf.bing.com%2Fth%2Fid%2FOIP.XY_tYxomjcMXdcAGvyQRZwHaDd%3Fcb%3Dthfc1%26pid%3DApi&f=1&ipt=12fc2fb3c04a29f0dd0bc9ab6f727fea870be94dcaf91316a778d434683a1087&ipo=images', alt: 'alt.zfs' },
                        { image: '/resources/images/homelab/omv_4.webp', alt: 'alt.zfs' },
                        { text: 'content.c31' }
                    ]
                },
                {
                    id: 'acl-users',
                    index: 'index.i7_5',
                    title: 'subtitles.s7_5',
                    blocks: [
                        { text: 'content.c32' },
                        { image: '/resources/images/homelab/omv_5.webp', alt: 'alt.acl' },
                        { text: 'content.c33' }
                    ]
                },
                {
                    id: 'docker',
                    index: 'index.i7_6',
                    title: 'subtitles.s7_6',
                    blocks: [
                        { text: 'content.c34' },
                        { image: '/resources/images/homelab/omv_6.webp', alt: 'alt.docker' },
                        { text: 'content.c35' },
                        { image: '/resources/images/homelab/omv_7.webp', alt: 'alt.kvm' },
                        { text: 'content.c36' }
                    ]
                },
                {
                    id: 'kvm',
                    index: 'index.i7_7',
                    title: 'subtitles.s7_7',
                    blocks: [
                        { text: 'content.c37' },
                        { image: '/resources/images/homelab/omv_8.webp', alt: 'alt.kvm' },
                        { text: 'content.c38' },
                        { image: '/resources/images/homelab/omv_9.webp', alt: 'alt.kvm' },
                        { text: 'content.c39' },
                        { image: '/resources/images/homelab/omv_10.webp', alt: 'alt.kvm' },
                        { image: '/resources/images/homelab/omv_11.webp', alt: 'alt.kvm' },
                        { text: 'content.c40' },
                        { image: '/resources/images/homelab/omv_12.webp', alt: 'alt.kvm' },
                        { image: '/resources/images/homelab/omv_13.webp', alt: 'alt.kvm' },
                        { image: '/resources/images/homelab/omv_14.webp', alt: 'alt.kvm' },
                        { text: 'content.c41' },
                        { image: '/resources/images/homelab/omv_15.webp', alt: 'alt.kvm' },
                        { image: '/resources/images/homelab/omv_16.webp', alt: 'alt.kvm' },
                        { text: 'content.c42' }
                    ]
                }
            ]
        },
        {
            id: 'conclusion',
            index: 'index.i8',
            title: 'subtitles.s8',
            blocks: [{ text: 'content.c43' }]
        }
    ]
};
