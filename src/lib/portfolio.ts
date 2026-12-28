import { publicPath } from "./public-path";

export const profile = {
  name: "Stanley Neoh",
  fullName: "Stanley Neoh Jia Jun",
  email: "neohstanley@gmail.com",
  github: "https://github.com/StanleyNeoh",
  linkedin: "https://www.linkedin.com/in/stanleyneoh/",
  resume: publicPath("/Stanley_Neoh_Resume.pdf"),
};

export const navigation = [
  { id: "home", label: "Home" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "education", label: "Education" },
  { id: "contact", label: "Contact" },
];

export type Company = "citadel" | "worldquant" | "tiktok" | "semianalysis" | "gic" | "koru";

type Role = {
  title: string;
  period?: string;
  details: string[];
};

export type Experience = {
  id: Company;
  company: string;
  period: string;
  summary?: string;
  incoming?: boolean;
  roles: Role[];
};

export const experience: Experience[] = [
  {
    id: "citadel",
    company: "Citadel Securities",
    period: "Starting 2027",
    incoming: true,
    roles: [
      {
        title: "C++ HFT Quant Developer, D1 Asia",
        details: [
          "I’ll join the D1 Asia team in 2027 to work on high-frequency trading systems in C++.",
        ],
      },
    ],
  },
  {
    id: "worldquant",
    company: "WorldQuant",
    period: "Jan 2025 – Jun 2026",
    summary: "Quant Research Intern → Researcher",
    roles: [
      {
        title: "Quantitative Researcher",
        period: "May 2025 – Jun 2026",
        details: [
          "I investigated what FinBERT pays attention to in financial text. I used attention weights to extract keywords and studied Shapley values as a way to attribute sentiment to specific topics.",
          "I tested whether training models on several targets at once could make trading signals more stable on unseen data.",
          "I built a cache-efficient C++ time-series library for feature engineering and open-sourced GPSlurm, a job queue that runs research tasks in dependency order.",
        ],
      },
      {
        title: "Quantitative Research Intern",
        period: "Jan 2025 – Apr 2025",
        details: [
          "I connected Python research scripts to a C++ backtester using interprocess communication, so experiments could run in parallel. I also explored LSTMs for finding market signals.",
        ],
      },
    ],
  },
  {
    id: "tiktok",
    company: "TikTok",
    period: "Aug 2024 – Dec 2024",
    roles: [
      {
        title: "Backend Software Engineer Intern",
        details: [
          "I built Go and Apache Thrift services for TikTok Shop, including safeguards against misuse of livestream promotions.",
          "I helped launch personalised account health reports and enabled weekly notifications for over 2.2 million US creators.",
        ],
      },
    ],
  },
  {
    id: "semianalysis",
    company: "SemiAnalysis",
    period: "May 2024 – Sep 2024",
    roles: [
      {
        title: "Machine Learning Engineer, Contract",
        details: [
          "I led image annotation in CVAT and trained a YOLOv10 model to identify data centres in satellite imagery. An OpenCV pipeline turned the detections into counts and size estimates.",
        ],
      },
    ],
  },
  {
    id: "gic",
    company: "GIC",
    period: "Jan 2024 – Aug 2024",
    roles: [
      {
        title: "Software Engineer Intern",
        details: [
          "I automated order reconciliation for portfolio managers, built React dashboards and added real-time notifications to internal tools with Django Channels.",
          "I also designed an algorithm that cut the number of IPv4 CIDR blocks used in Zscaler by 60%.",
        ],
      },
    ],
  },
  {
    id: "koru",
    company: "Koru Partners",
    period: "May 2023 – Aug 2023",
    roles: [
      {
        title: "Software Developer Intern",
        details: [
          "I automated recruiting tasks in Asana, saving 12.5 hours per job posting each month. Parallel requests reduced the time to duplicate task templates by 66%.",
          "I built a fund reconciliation workflow using Interactive Brokers Flex Queries, pandas and Django.",
        ],
      },
    ],
  },
];

export const projects = [
  {
    id: "orderbook",
    title: "C++ Order Book",
    headline: "Concurrent order matching",
    period: "Feb – Mar 2025",
    repo: "cpp-orderbook",
    description:
      "A limit order book that matches orders across multiple instruments in parallel. I used POSIX threads to keep independent books moving while preserving price–time priority within each one.",
    tools: ["C++", "POSIX threads", "Concurrency"],
  },
  {
    id: "alwayspcn",
    title: "AlwaysPCN",
    headline: "Cycling through Singapore",
    period: "Jun 2026",
    repo: "alwayspcn",
    description:
      "A cycling route planner for Singapore that favours park connectors over busy roads. I combined OpenStreetMap with park connector data and used a quadtree to merge nearby nodes before routing.",
    tools: ["OpenStreetMap", "Overpass API", "Pathfinding"],
  },
  {
    id: "sdl",
    title: "SDL Mini Projects",
    headline: "Real-time C++ experiments",
    period: "Dec 2025 – May 2026",
    repo: "sdl-minis",
    description:
      "A collection of experiments in real-time C++. I built a multithreaded ray tracer, a networked Pong game, a Connect Four search engine and a particle simulator with quadtree collision detection.",
    tools: ["C++17", "SDL", "OpenMP"],
  },
  {
    id: "chip8",
    title: "CHIP-8 Emulator",
    headline: "Inside a virtual machine",
    period: "Nov 2025",
    repo: "chip8",
    description:
      "A CHIP-8 virtual machine with SDL3 graphics, keypad input and timers. I also wrote a disassembler so I could read ROMs as assembly and trace the execution of each instruction.",
    tools: ["C++", "SDL3", "Emulation"],
  },
  {
    id: "cuda",
    title: "Cu-Dna",
    headline: "Parallel sequence matching",
    period: "Oct 2024",
    repo: "cu-dna",
    description:
      "A parallel pattern matcher for DNA sequences with single-character wildcards. On benchmark datasets the CUDA version ran up to 13 times faster than my sequential implementation.",
    tools: ["CUDA", "GPU computing", "Pattern matching"],
  },
] as const;

export type ProjectId = (typeof projects)[number]["id"];
