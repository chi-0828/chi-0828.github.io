import React from 'react';
import { Paper, PaperType, EducationItem, ExperienceItem, NewsItem, AwardGroup, PubTopic, VisitorConfig } from './types';

// A highlighted person's name in prose that links to their Google Scholar profile.
const ScholarName: React.FC<{ name: string; user: string }> = ({ name, user }) => (
    <a
        href={`https://scholar.google.com/citations?user=${user}`}
        target="_blank"
        rel="noreferrer"
        className="font-semibold text-ink underline decoration-line decoration-2 underline-offset-4 hover:text-accent hover:decoration-accent transition-colors"
    >
        {name}
    </a>
);

export const PROFILE = {
    name: "Liang-Chi Chen",
    role: "Ph.D. Candidate · National Taiwan University",
    bio: (
        <>
            I am currently a PhD Candidate at National Taiwan University, advised by{' '}
            <ScholarName name="Prof. Tei-Wei Kuo" user="gBuHlIQAAAAJ" /> and{' '}
            <ScholarName name="Prof. Yuan-Hao Chang" user="AhcrCPUAAAAJ" />, specializing in Embedded Systems and
            Memory/Storage Systems/Devices. My PhD research focuses on Processing-in-Memory (PIM) and In-Storage
            Computing accelerators. I also work on optimizations for NAND flash, emerging NVM (e.g., ReRAM or
            persistent memory), and CXL systems. I received my M.S. from National Cheng Kung University under{' '}
            <ScholarName name="Prof. Chien-Chung Ho" user="ESi9A4EAAAAJ" />, with whom I continue to collaborate closely.
        </>
    ),
    avatarUrl: "/img/avatar.webp",
    email: "d12922012@csie.ntu.edu.tw",
    cvLink: "https://drive.google.com/file/d/1HLpfbAtE2ratXp0CD2LWCkjgkydYV4ii/view?usp=sharing",
    links: {
        github: "https://github.com/chi-0828",
        scholar: "https://scholar.google.com.tw/citations?user=SoyMWUsAAAAJ",
        linkedin: "https://www.linkedin.com/in/liang-chi-chen-882a531b9",
    },
};

// Official references for the 2026 Google PhD Fellowship (announced 2026-11-12).
export const FELLOWSHIP = {
    year: "2026",
    area: "Silicon Research (Algorithms, Architecture, Open Source Tooling)",
    region: "East Asia",
    cardImage: "/img/google-phd-fellow-2026.webp",
    blog: "https://blog.google/company-news/outreach-and-initiatives/google-org/phd-fellows-2026/",
    recipients: "https://research.google/programs-and-events/phd-fellowship/recipients/",
    cohort: { fellows: 148, countries: 38, funding: "$13M" },
    research: {
        title: "Breaking the Memory Wall via Emerging Non-von Neumann Architectures for Large-Scale AI",
        overview: [
            "As large-scale AI, data-intensive analytics, and cloud services grow, moving massive datasets across the memory and storage hierarchy dominates both execution latency and energy consumption. Traditional von Neumann systems separate computation from storage, hitting a critical data-movement wall that compute scaling alone cannot solve—motivating a fundamental shift from compute-centric to memory-centric architectures that perform computation closer to where data resides.",
            "Building on real-system experience across Processing-in-Memory and computational storage for data-intensive workloads, my doctoral research investigates how emerging non-von Neumann architectures—spanning near-memory, in-storage, and deeper memory/storage-centric computing—can scale efficiently across the computing hierarchy.",
        ],
        challenges: [
            {
                label: "01",
                title: "Device-Level Constraints",
                detail: "PIM systems face limited logic resources, restricted capacity, and non-uniform placement, while NAND flash and storage controllers introduce latency asymmetry, error behavior, endurance limits, and tight power/area budgets.",
            },
            {
                label: "02",
                title: "Full-Stack System Integration",
                detail: "Emerging AI workloads span storage devices, host memory, CPUs, and GPUs; computation must be partitioned across layers so near-data processing reduces data movement without excessive coordination overhead.",
            },
            {
                label: "03",
                title: "Hardware-Software Co-Design",
                detail: "Architectural features alone are insufficient unless software frameworks, runtime systems, and data layouts adapt to device constraints—turning narrow point solutions into practical, programmable design principles.",
            },
        ],
        impact: "By designing memory-centric architectures around realistic device and system constraints, this research bridges hardware innovation and full-stack software—improving both performance and energy sustainability across large-scale AI and data-intensive computing infrastructure.",
    },
};

// MapMyVisitors configuration (https://mapmyvisitors.com).
// Register https://chi-0828.github.io, then paste the generated <script> src URL below.
// Supports both 2D map ("map.js", id="mapmyvisitors") and 3D globe ("clstr_globe.js", id="clstr_globe").
export const VISITORS: VisitorConfig = {
    scriptSrc: "https://mapmyvisitors.com/map.js?d=Cv8tLWk-fc-7F72WfHCtjl3C02fHJP3qqDnKrWmCmt0&cl=ffffff&w=a",
    // Optional: override auto-detected script id ("mapmyvisitors" | "clstr_globe")
    // scriptId: "mapmyvisitors",
    // Optional: public MapMyVisitors stats page URL (e.g. "https://mapmyvisitors.com/web/...")
    statsUrl: "https://mapmyvisitors.com/web/1c9n4",
};

export const EDUCATION: EducationItem[] = [
    {
        id: '1',
        school: "National Taiwan University (NTU)",
        degree: "Ph.D. in Computer Science and Information Engineering",
        period: "2023 — Present",
        status: "Ph.D. Candidate (Advanced in Spring 2025)",
        logo: "/img/ntu.jpg"
    },
    {
        id: '2',
        school: "National Cheng Kung University (NCKU)",
        degree: "M.S. in Computer Science and Information Engineering",
        period: "2022 — 2023",
        logo: "/img/ncku.png"
    },
    {
        id: '3',
        school: "National Chung Cheng University (CCU)",
        degree: "B.S. in Computer Science and Information Engineering",
        period: "2018 — 2022",
        logo: "/img/ccu.png"
    }
];

export const EXPERIENCE: ExperienceItem[] = [
    {
        id: '1',
        role: "Software Engineering Intern, PhD",
        company: "Google, Taiwan", 
        period: "Summer 2026",
        description: "Worked in Platform Infrastructure Engineering / TPU / ASIC Software.",
        logo: '/img/google.jpg'
    },
    {
        id: '2',
        role: "Research Intern",
        company: "Institute of Information Science, Academia Sinica, Taipei",
        period: "Summer 2022",
        description: "Worked on processing-in-memory systems.",
        logo: '/img/iislogo.png'
    },
    {
        id: '3',
        role: "Software Engineering Intern",
        company: "Patere Co., Hsinchu",
        period: "Summer 2021",
        description: "Object detection and computer vision implementation.",
        logo: '/img/patere.png'
    }
];

export const NEWS: NewsItem[] = [
    {
        id: '1',
        date: "2026-10",
        content: <span>Paper accepted by <strong className="text-red-700">IEEE TC 2026</strong> (Processing-in-Memory)</span>
    },
    {
        id: '2',
        date: "2026-09",
        content: (
            <span>
                Honored to receive the <strong className="text-red-700">2026 Google PhD Fellowship</strong> in Silicon Research (East Asia).{' '}
                <a href={FELLOWSHIP.blog} target="_blank" rel="noreferrer" className="text-accent hover:underline underline-offset-4 whitespace-nowrap">
                    Official announcement ↗
                </a>
            </span>
        )
    },
    {
        id: '3',
        date: "2026-01",
        content: <span>Offer accepted: <strong className="text-red-700">Google</strong> PhD Summer Intern (2026)</span>
    },
    {
        id: '4',
        date: "2025-11",
        content: <span>Paper accepted by <strong className="text-red-700">DATE 2026</strong> (Processing-in-Memory)</span>
    },
    {
        id: '5',
        date: "2025-05",
        content: <span>Paper accepted by <strong className="text-red-700">ISLPED 2025</strong> (In-Storage Computing)</span>
    },
    {
        id: '6',
        date: "2025-04",
        content: <span>Paper accepted by <strong className="text-red-700">IEEE TC</strong></span>
    }
];

export const AWARD_GROUPS: AwardGroup[] = [
    {
        key: 'academic',
        title: 'Fellowships & Research Awards',
        awards: [
            {
                id: 1,
                title: 'Google PhD Fellowship',
                description: 'East Asia · Silicon Research (Algorithms, Architecture, Open Source Tooling)',
                year: '2026',
                issuer: 'Google',
                featured: true,
                page: '/fellowship',
                links: [
                    { label: 'Google blog', href: FELLOWSHIP.blog },
                    { label: 'Recipient list', href: FELLOWSHIP.recipients },
                ],
            },
            {
                id: 4,
                title: 'NTU Doctoral Royal Palm Elite Scholarship',
                description: '4-year full fellowship (Highly competitive; top incoming Ph.D. students)',
                year: '2023',
                issuer: 'National Taiwan University',
            },
            {
                id: 5,
                title: 'Best Master Thesis Award',
                description: 'For thesis on PIM system optimization',
                year: '2023',
                issuer: 'IEEE Tainan Section',
            },
            {
                id: 6,
                title: 'Outstanding Student Thesis Award (Master’s Level)',
                description: 'For thesis on PIM system optimization',
                year: '2023',
                issuer: 'Taiwan Information Storage Association (TISA)',
            },
        ],
    },
    {
        key: 'travel',
        title: 'Conference Travel Grants',
        awards: [
            {
                id: 3,
                title: 'Google Conference Scholarship',
                description: 'APAC Student Travel Grant (ISLPED 2025, DAC 2023)',
                year: '2025, 2023',
                issuer: 'Google',
                count: 2,
            },
            {
                id: 2,
                title: 'Outstanding Students Conference Travel Grant',
                description: 'DATE 2026, DAC 2023',
                year: '2026, 2023',
                issuer: 'Foundation for the Advancement of Outstanding Scholarship (FAOS)',
                count: 2,
            },
            {
                id: 11,
                title: 'Graduate Student Conference Travel Grant',
                description: 'ISLPED 2025, SAC 2023',
                year: '2025, 2023',
                issuer: 'National Science and Technology Council (NSTC)',
                count: 2,
            },
        ],
    },
    {
        key: 'other',
        title: 'Teaching & Academic Honors',
        awards: [
            {
                id: 10,
                title: 'Outstanding Teaching Assistant Award',
                description: 'Memory and Storage Systems · Fall 2025',
                year: '2025',
                issuer: 'Dept. of CSIE, National Taiwan University',
            },
            {
                id: 9,
                title: 'President’s Award',
                description: 'Semester-top academic performance (Top 2 in department)',
                year: '2020',
                issuer: 'National Chung Cheng University',
            },
        ],
    },
];

export const PAPERS: Paper[] = [
    // --- Journal Papers ---
    {
        id: 'j1',
        title: "Compute-Efficient Content-Defined Chunking for Deduplication on a Real Processing-in-Memory System",
        authors: ["Liang-Chi Chen", "Xing-Yu Chen", "Chien-Chung Ho", "Chun-Le Yeh", "Da-Wei Chang", "Yu-Ming Chang"],
        venue: "IEEE Transactions on Computers (TC)",
        year: "2026",
        type: PaperType.JOURNAL,
        links: {
            pdf: "https://ieeexplore.ieee.org/abstract/document/11735224"
        }
    },
    {
        id: 'j2',
        title: "HFLSM: A Hybrid Flattened LSM-tree for Write-Efficient Key-Value Stores",
        authors: ["Kun-Chi Chiang", "Chih-Yi Lyu", "Liang-Chi Chen", "Yu-Ming Chang", "Chien-Chung Ho", "Wei-Kuan Shih"],
        venue: "IEEE Embedded Systems Letters (ESL), Integrated with CODES+ISSS",
        year: "2026",
        type: PaperType.JOURNAL,
        links: {
            pdf: "https://ieeexplore.ieee.org/abstract/document/11741118",
            slides: "https://drive.google.com/file/d/15-XTrj4zLj9AEED0wmc335i8oRT9tWy3/view?usp=drive_link",
            poster: "https://drive.google.com/file/d/1c8pYnzBtF5mktbmd8qul1hgEBsQcakI9/view?usp=drive_link"
        }
    },
    {
        id: 'j3',
        title: "GraphISC: Enabling Out-of-Core Graph Processing with Distributed Computational Storage",
        authors: ["Ssu-Hao Tsai", "Wen Sheng Lim", "Liang-Chi Chen", "Tei-Wei Kuo", "Yuan-Hao Chang"],
        venue: "IEEE Transactions on Computer-Aided Design of Integrated Circuits and Systems (TCAD), Integrated with CASES",
        year: "2026",
        type: PaperType.JOURNAL,
        links: {
            pdf: "https://ieeexplore.ieee.org/document/11825527/"
        }
    },
    {
        id: 'j4',
        title: "Accelerating RNA-seq Quantification on a Real Processing-in-Memory System",
        authors: ["Liang-Chi Chen", "Chien-Chung Ho", "Yuan-Hao Chang"],
        venue: "IEEE Transactions on Computers (TC)",
        year: "2025",
        type: PaperType.JOURNAL,
        links: {
            pdf: "https://ieeexplore.ieee.org/abstract/document/10955404"
        }
    },
    {
        id: 'j5',
        title: "A Survey on Flash-Memory Storage Systems: A Host-Side Perspective",
        authors: ["Jalil Boukhobza", "Pierre Oliver", "Wen Sheng Lim", "Liang-Chi Chen", "Yun-Shan Hsieh", "Shin-Ting Wu", "Chien-Chung Ho", "Po-Chun Huang", "Yuan-Hao Chang"],
        venue: "ACM Transactions on Storage (TOS)",
        year: "2025",
        type: PaperType.JOURNAL,
        links: {
            pdf: "https://dl.acm.org/doi/abs/10.1145/3723167"
        }
    },
    {
        id: 'j6',
        title: "WARM-tree: Making Quadtrees Write-efficient and Space-economic on Persistent Memories",
        authors: ["Shin-Ting Wu", "Liang-Chi Chen", "Po-Chun Huang", "Yuan-Hao Chang", "Chien-Chung Ho", "Wei-Kuan Shih"],
        venue: "ACM Transactions on Embedded Computing Systems (TECS), Integrated with CODES+ISSS",
        year: "2023",
        type: PaperType.JOURNAL,
        links: {
            pdf: "https://doi.org/10.1145/3608033"
        }
    },
    {
        id: 'j7',
        title: "Reaping Both Latency and Reliability Benefits With Elaborate Sanitization Design for 3D TLC NAND Flash",
        authors: ["Wei-Chen Wang", "Chien-Chung Ho", "Yung-Chun Li", "Liang-Chi Chen", "Yu-Ming Chang"],
        venue: "IEEE Transactions on Computers (TC)",
        year: "2023",
        type: PaperType.JOURNAL,
        links: {
            pdf: "https://ieeexplore.ieee.org/document/10113786/"
        }
    },
    {
        id: 'j8',
        title: "LongPhase: an ultra-fast chromosome-scale phasing algorithm for small and large variants",
        authors: ["Jyun-Hong Lin", "Liang-Chi Chen", "Shu-Chi Yu", "Yao-Ting Huang"],
        venue: "Bioinformatics",
        year: "2022",
        type: PaperType.JOURNAL,
        links: {
            pdf: "https://doi.org/10.1093/bioinformatics/btac058"
        }
    },

    // --- Conference Papers ---
    {
        id: 'c3',
        title: "LAMP: An Adaptive Near-Memory Processing System for High-Performance Long-Read Mapping",
        authors: ["Jo-Ling Huang", "Liang-Chi Chen", "Chien-Chung Ho", "Yuan-Hao Chang"],
        venue: "Design, Automation and Test in Europe (DATE)",
        year: "2026",
        type: PaperType.CONFERENCE,
        tags: ["Top Conf.", "Acceptance rate: 24.8%"],
        links: {
            pdf: "https://ieeexplore.ieee.org/abstract/document/11539580",
            slides: "https://drive.google.com/file/d/1HlwKhfcKTwX7-7xESkC2Vsj2gXJfvR8c/view?usp=drive_link",
            poster: "https://drive.google.com/file/d/1_-tJAuOUfRshf94N6iteibGWzEMT07i0/view?usp=sharing"
        }
    },
    {
        id: 'c4',
        title: "Accelerating RNA-Seq Pseudoalignment via NAND Flash-based In-Memory-Searching Architecture",
        authors: ["Guan-De Jiang", "Ying-Sheng Huang", "Liang-Chi Chen", "Chien-Chung Ho"],
        venue: "ACM/SIGAPP Symposium On Applied Computing (SAC)",
        year: "2026",
        type: PaperType.CONFERENCE,
        links: {
            pdf: "https://doi.org/10.1145/3748522.3779728"
        }
    },
    {
        id: 'c5',
        title: "AridWalk: Efficient Graph Random Walks on a Resource-Limited Computational Storage Device",
        authors: ["Liang-Chi Chen", "Chien-Chung Ho", "Tei-Wei Kuo", "Yuan-Hao Chang"],
        venue: "ACM/IEEE International Symposium on Low Power Electronics and Design (ISLPED)",
        year: "2025",
        type: PaperType.CONFERENCE,
        tags: ["Top Conf."],
        links: {
            pdf: "https://ieeexplore.ieee.org/document/11261766/",
            slides: "https://drive.google.com/file/d/1v73jESazLJCI0EyNty_qxQH0z1Wpqhi0/view?usp=drive_link"
        }
    },
    {
        id: 'c6',
        title: "PIMDup: An Optimized Deduplication Design on a Real Processing-in-Memory System",
        authors: ["Chun-Le Yeh", "Liang-Chi Chen", "Chien-Chung Ho", "Yu-Ming Chang", "Da-Wei Chang"],
        venue: "ACM/IEEE Design Automation Conference (DAC)",
        year: "2025",
        type: PaperType.CONFERENCE,
        tags: ["Top Conf.", "Acceptance rate: 22.6%"],
        links: {
            pdf: "https://ieeexplore.ieee.org/abstract/document/11133045",
            slides: "https://drive.google.com/file/d/1Jf_BP1C35IZJ7l8iFXcV-Or8CgQNvT7V/view?usp=drive_link",
            poster: "https://drive.google.com/file/d/13P8nd0FF5BuSrkGdvRTd3N8lbBNC1Yv1/view?usp=drive_link"
        }
    },
    {
        id: 'c7',
        title: "LifeSqueezer: Increase the Tolerability of Weak Pages for Lifetime Improvement on TLC-based SSDs",
        authors: ["Liang-Chi Chen", "Kun-Chi Chiang", "Chien-Chung Ho", "Yu-Ming Chang", "Chin-Chiang Pan", "Yuan-Hao Chang"],
        venue: "ACM International Conference on Research in Adaptive and Convergent Systems (RACS)",
        year: "2024",
        type: PaperType.CONFERENCE,
        links: {
            pdf: "https://dl.acm.org/doi/abs/10.1145/3649601.3698723",
            slides: "https://drive.google.com/file/d/1_0BeCuYjl1HhHdIRkAOeLEKhQp7Ln9ek/view?usp=sharing"
        }
    },
    {
        id: 'c9',
        title: "UpPipe: A Novel Pipeline Management on In-Memory Processors for RNA-seq Quantification",
        authors: ["Liang-Chi Chen", "Chien-Chung Ho", "Yuan-Hao Chang"],
        venue: "ACM/IEEE Design Automation Conference (DAC)",
        year: "2023",
        type: PaperType.CONFERENCE,
        tags: ["Top Conf.", "Acceptance rate: 23%"],
        links: {
            pdf: "http://ieeexplore.ieee.org/abstract/document/10247915/",
            slides: "https://drive.google.com/file/d/1XaUErirVkLod5UZwsReGUwLDN2Af026Q/view?usp=drive_link",
            poster: "https://drive.google.com/file/d/1OGtMobOE1xZWm_qes1gTFDT9nAnk1r31/view?usp=drive_link",
            code: "https://github.com/chi-0828/UpPipe"
        }
    },
    {
        id: 'c10',
        title: "Efficient Sanitization Design for LSM-based Key-Value Store over 3D MLC NAND Flash",
        authors: ["Liang-Chi Chen", "Shu-Qi Yu", "Chien-Chung Ho", "Wei-Chen Wang", "Yung-Chun Li"],
        venue: "ACM/SIGAPP Symposium on Applied Computing (SAC)",
        year: "2023",
        type: PaperType.CONFERENCE,
        links: {
            pdf: "https://dl.acm.org/doi/abs/10.1145/3555776.3577780",
            slides: "https://drive.google.com/file/d/19bH_Trm85HtkHarAajefpxZoKSd5CQV3/view?usp=drive_link",
            poster: "https://drive.google.com/file/d/1rnKlQvyG6Q5AiBKUgZVQMs12DnCjlJQO/view?usp=drive_link"
        }
    },
    {
        id: 'c11',
        title: "RNA-seq Quantification on Processing in memory Architecture: Observation and Characterization",
        authors: ["Liang-Chi Chen", "Shu-Qi Yu", "Chien-Chung Ho", "Yuan-Hao Chang", "Da-Wei Chang", "Wei-Chen Wang", "Yu-Ming Chang"],
        venue: "IEEE Non-Volatile Memory Systems and Applications Symposium (NVMSA)",
        year: "2022",
        type: PaperType.CONFERENCE,
        links: {
            pdf: "https://ieeexplore.ieee.org/abstract/document/9898625/",
            slides: "https://drive.google.com/file/d/1BBApsF9JVOiIAwc3cDyd31qJUWnrnZls/view?usp=drive_link",
            code: "https://github.com/chi-0828/RNA-Abundance-Quantification-on-UPMEM"
        }
    },

    // --- Preprints ---
    {
        id: 'p1',
        title: "PIM or CXL-PIM? Understanding Architectural Trade-offs Through Large-Scale Benchmarking",
        authors: ["I-Ting Lee", "Bao-Kai Wang", "Liang-Chi Chen", "Wen Sheng Lim", "Da-Wei Chang", "Yu-Ming Chang", "Chien-Chung Ho"],
        venue: "arXiv preprint",
        year: "2025",
        type: PaperType.PREPRINT,
        links: {
            pdf: "https://arxiv.org/pdf/2511.14400"
        }
    }
];

// Curated selection shown on the Publications page. Papers not listed here stay in PAPERS
// (and remain reachable through the Google Scholar profile).
export const PUB_TOPICS: PubTopic[] = [
    {
        key: 'pim',
        title: 'Processing-in-Memory (PIM)',
        description: 'PIM architectures and accelerators for data-intensive workloads',
        conference: ['c3', 'c6', 'c9'],   // DATE'26, DAC'25, DAC'23
        journal: ['j1', 'j4'],            // TC'26, TC'25
    },
    {
        key: 'in-storage',
        title: 'In-Storage Computing',
        description: 'Computation offloaded into computational storage devices',
        conference: ['c5'],               // ISLPED'25
        journal: ['j3'],                  // TCAD (CASES'26)
    },
    {
        key: 'storage-nvm',
        title: 'Storage & NVM Systems',
        description: 'Flash, emerging non-volatile memory, and key-value storage',
        conference: [],
        journal: ['j2', 'j5', 'j6', 'j7'], // ESL (CODES+ISSS'26), TOS'25, TECS (CODES+ISSS'23), TC'23
    },
];
