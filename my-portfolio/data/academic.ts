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
    badge: "GPA: 3.XX / 4.00",
    logo: "/images/academic/uni.png",
    placeholderLabel: "Uni",
  },
  {
    id: "al-physical-science",
    title: "G.C.E. Advanced Level — Physical Science Stream",
    institution: "College / High School Name",
    period: "2019 – 2021",
    summary:
      "Completed core studies in Combined Mathematics, Physics, and Chemistry with a strong analytical foundation.",
    badge: "Z-Score: X.XXXX",
    logo: "/images/academic/school.png",
    placeholderLabel: "School",
  },
];

export const certifications: CertificationEntry[] = [
  {
    id: "az-900",
    title: "Microsoft Azure Fundamentals (AZ-900)",
    issuer: "Microsoft",
    year: "2026",
    credentialId: "AZ-900-XXXX",
    credentialUrl: "#",
    logo: "/images/academic/azure.png",
    placeholderLabel: "Azure",
  },
  {
    id: "cncf-essentials",
    title: "Docker & Kubernetes Essentials",
    issuer: "Cloud Native Computing",
    year: "2025",
    credentialId: "CNCF-XXXX",
    credentialUrl: "#",
    logo: "/images/academic/cncf.png",
    placeholderLabel: "CNCF",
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
