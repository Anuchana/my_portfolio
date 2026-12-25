export interface ProjectShot {
  src: string;
  alt: string;
  caption?: string;
}

export interface ProjectFeature {
  title: string;
  text: string;
  image?: string;
}

export interface Project {
  slug: string;
  title: string;
  description: string;
  image: string; // Cover image in /public/projects/<slug>/
  /** Italic serif wordmark shown on the project card cover panel. */
  wordmark?: string;
  /** Short subtitle shown under the wordmark on the project card. */
  subtitle?: string;
  screenshots?: ProjectShot[];
  year?: number | string;
  tags: string[];
  role?: string;
  team?: string;
  live?: string;
  github?: string;
  problem?: string;
  features?: ProjectFeature[];
  architecture?: string[];
  challenge?: string;
  learned?: string;
}

export const projects: Project[] = [
  {
    slug: "medsync",
    title: "MedSync – Healthcare Management System",
    description:
      "A healthcare management platform designed to streamline clinic operations, patient management, consultations, treatments, and billing.",
    image: "/projects/medsync/cover.webp",
    wordmark: "MedSync",
    subtitle: "Clinic Operations & Patient Management",
    year: 2026,
    tags: ["React", "FastAPI", "PostgreSQL", "Docker", "Azure"],
    role: "Backend Developer",
    screenshots: [
      {
        src: "/projects/medsync/cover.webp",
        alt: "MedSync healthcare management dashboard",
      },
      {
        src: "/projects/medsync/shot-1.webp",
        alt: "Patient management interface",
      },
      {
        src: "/projects/medsync/shot-2.webp",
        alt: "Consultation and treatment management",
      },
      {
        src: "/projects/medsync/shot-3.webp",
        alt: "Billing and administration interface",
      },
    ],
    problem:
      "Clinic operations involve managing interconnected workflows such as patient records, appointments, consultations, treatments, and billing. Handling these processes across disconnected systems can lead to inefficiencies and data inconsistencies.",
    architecture: [
      "React frontend for an interactive healthcare management interface",
      "FastAPI backend providing RESTful APIs",
      "PostgreSQL relational database with asyncpg and raw SQL",
      "JWT authentication and role-based access control",
      "Docker containerization for consistent deployment",
      "Microsoft Azure for cloud hosting and deployment",
    ],
    challenge:
      "Designing reliable database relationships and maintaining data consistency across interconnected healthcare workflows while enforcing role-based access control.",
    learned:
      "Developed practical experience in full-stack application development, relational database design, API architecture, authentication, Docker containerization, cloud deployment, and collaborative software engineering.",
  },
];
