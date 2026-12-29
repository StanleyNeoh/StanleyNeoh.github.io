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
  { segment: null, label: "Home", href: "/" },
  { segment: "experience", label: "Experience", href: "/experience/" },
  { segment: "projects", label: "Projects", href: "/projects/" },
  { segment: "writeups", label: "Write-ups", href: "/writeups/" },
] as const;

export const experience = [
  {
    company: "Citadel Securities",
    logo: "citadel-securities.png",
    period: "Starting 2027",
    title: "C++ HFT Quant Developer, D1 Asia",
    summary: "I’ll join D1 Asia in 2027 to work on high-frequency trading systems in C++.",
  },
  {
    company: "WorldQuant",
    logo: "worldquant.png",
    period: "Jan 2025 – Jun 2026",
    title: "Quant Research Intern → Quantitative Researcher",
    summary: "I researched signals in financial text and built C++ tools for testing trading ideas.",
  },
  {
    company: "TikTok",
    logo: "tiktok.png",
    period: "Aug – Dec 2024",
    title: "Backend Software Engineer Intern",
    summary: "I worked on TikTok Shop safeguards and account health reports for US creators.",
  },
  {
    company: "SemiAnalysis",
    logo: "semianalysis.png",
    period: "May – Sep 2024",
    title: "Machine Learning Engineer, Contract",
    summary: "I trained a model to find data centres in satellite images and estimate their size.",
  },
  {
    company: "GIC",
    logo: "gic.png",
    period: "Jan – Aug 2024",
    title: "Software Engineer Intern",
    summary: "I automated order reconciliation and built real-time dashboards for investment operations.",
  },
  {
    company: "Koru Partners",
    logo: "koru-partners.png",
    period: "May – Aug 2023",
    title: "Software Developer Intern",
    summary: "I built tools for fund reconciliation and recruiting workflows.",
  },
];
