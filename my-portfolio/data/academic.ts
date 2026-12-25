export interface AcademicEntry {
  id: string;
  title: string;
  institution: string;
  period: string;
  summary: string;
  badge?: string;
  /** Stored under public/images/academic/... */
  logo?: string;
  placeholderLabel: string;
}

export interface CertificationEntry {
  id: string;
  title: string;
  issuer: string;
  year: string;
  credentialId?: string;
  credentialUrl?: string;
  /** Stored under public/images/academic/... */
  logo?: string;
  placeholderLabel: string;
}

export const academicEntries: AcademicEntry[] = [
  {
    id: "bsc-cse",
    title: "B.Sc. (Hons) in Computer Science and Engineering",
    institution: "University of Moratuwa · Sri Lanka",
    period: "2024 – Present",
    summary:
      "Focused on systems engineering, operating systems, distributed backends, and software architecture with hands-on lab and capstone work.",
    badge: "GPA: 3.71 / 4.00",
    logo: "/images/academic/uni.png",
    placeholderLabel: "Uni",
  },
  {
    id: "al-physical-science",
    title: "G.C.E. Advanced Level — Physical Science Stream",
    institution: "Central college,Anuradhapura",
    period: "2020-2023",
    summary:
      "Completed core studies in Combined Mathematics, Physics, and Chemistry with a strong analytical foundation.",
    badge: "Z-Score: 2.5185",
    logo: "/images/academic/school.png",
    placeholderLabel: "School",
  },
];

export const certifications: CertificationEntry[] = [
  {
    id: "googlee",
    title: "Introduction to AI and Machine Learning on Google Cloud",
    issuer: "Google Cloud",
    year: "2025",
    credentialId: "CH0673AG2LZ7",
    credentialUrl: "https://coursera.org/verify/CH0673AG2LZ7",
    logo: "/images/academic/IntrotoAI.webp",
    placeholderLabel: "Google Cloud",
  },
  {
    id: "nvidia",
    title: "Fundamentals of Accelerated Data Science",
    issuer: "Nvidia DLI",
    year: "2025",
    credentialId: "6g3yFudoSq-WlRIBriNOMg",
    credentialUrl: "https://learn.nvidia.com/certificates?id=6g3yFudoSq-WlRIBriNOMg",
    logo: "/images/academic/nvidia.webp",
    placeholderLabel: "Nvidia",
  },
  {
    id: "postgres-db",
    title: "PostgreSQL & Database Design",
    issuer: "Coursera / Online Course",
    year: "2024",
    credentialId: "CRSA-XXXX",
    credentialUrl: "#",
    logo: "/images/academic/sql.png",
    placeholderLabel: "SQL",
  },
];
