export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  period: string;
  summary: string;
  /** Stored under public/images/experience/... */
  logo?: string;
  placeholderLabel?: string;
}

export const experiences: ExperienceItem[] = [
  {
    id: "software-eng-intern",
    role: "Software Engineering Intern",
    organization: "Healthcare Systems",
    period: "2025 – Present",
    summary:
      "Contributed to full-stack development of clinical workflow modules, optimizing PostgreSQL queries and building responsive React interfaces for patient scheduling and billing.",
    logo: "/images/experience/intern.png",
    placeholderLabel: "Logo",
  },
  {
    id: "freelance-fullstack",
    role: "Freelance Full-Stack Developer",
    organization: "Independent",
    period: "2024 – 2025",
    summary:
      "Designed and shipped custom web applications, automated invoicing tools, and REST APIs for small studios and local businesses with a focus on clean UX and maintainable architecture.",
    logo: "/images/experience/freelance.png",
    placeholderLabel: "Logo",
  },
  {
    id: "tech-lead-oss",
    role: "Technical Lead & Open-Source Contributor",
    organization: "Campus Engineering",
    period: "2023 – 2024",
    summary:
      "Led backend architecture workshops, reviewed peer pull requests, and collaborated on student-built tools powering event registration and resource sharing across campus.",
    logo: "/images/experience/oss.png",
    placeholderLabel: "Logo",
  },
];
