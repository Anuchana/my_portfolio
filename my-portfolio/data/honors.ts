export interface HonorItem {
  id: string;
  index: string; // e.g. "01", "02", "03"
  title: string;
  issuer: string;
  period: string;
  summary: string;
}

export const honors: HonorItem[] = [
  {
    id: "national-hackathon",
    index: "01",
    title: "1st Place — National Hackathon / Competition",
    issuer: "Organizing Body · Sri Lanka",
    period: "2026",
    summary:
      "Led a team of four to design and ship a working full-stack prototype within 24 hours, winning first place out of 40+ participating university teams.",
  },
  {
    id: "deans-list",
    index: "02",
    title: "Dean's List Recognition",
    issuer: "University of Moratuwa · Faculty of Engineering",
    period: "2024 – 2025",
    summary:
      "Recognized for maintaining top academic standing across consecutive semesters while actively contributing to open-source and campus tech initiatives.",
  },
  {
    id: "innovation-finalist",
    index: "03",
    title: "Finalist — Innovation & Engineering Challenge",
    issuer: "Institute / Sponsor Name",
    period: "2024",
    summary:
      "Selected as a top-10 finalist for building an accessible software solution focused on real-time analytics and community impact.",
  },
];
