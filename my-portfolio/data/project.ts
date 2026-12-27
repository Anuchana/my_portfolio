export interface ProjectScreenshot {
  src: string;
  alt: string;
  caption?: string;
}

export interface ProjectItem {
  slug: string;
  title: string;
  role: string;
  /** Project kind shown on the card: "Semester", "Client", or "Private". */
  kind?: string;
  description: string;
  fullDescription: string;
  /** Cover image used by timeline cards & case study header */
  image: string;
  wordmark?: string;
  /** Gallery screenshots used inside ProjectModal & /projects/[slug] */
  screenshots: ProjectScreenshot[];
  tags: string[];
  keyFeatures: string[];
  contributions: string[];
  challenges: string[];
  whatILearned: string[];
  live?: string;
  github?: string;
}


export const projects: ProjectItem[] = [
  {
    slug: "medsync",
    title: "MedSync – Healthcare Management System",
    role: "Full-Stack Developer",
    kind: "Semester 3 Group Project",
    description:
      "A healthcare management platform designed to streamline patient management, clinical workflows, and administrative operations.",
    fullDescription:
      "MedSync is a collaborative healthcare management platform developed to centralize clinic operations through a unified system. It supports patient registration, medical records, consultations, appointment management, billing, and role-based access control. Built with React, FastAPI, and PostgreSQL, the platform emphasizes reliable data management, secure access, and maintainable system architecture.",
    image: "/projects/medsync/cover.webp",
    wordmark: "MedSync",
    screenshots: [
      {
        src: "/projects/medsync/shot-1.webp",
        alt: "MedSync clinic operations overview",
        caption: "Administrator Operations Dashboard",
      },
      {
        src: "/projects/medsync/shot-2.webp",
        alt: "Payment Portal",
        caption: "Payment Portal",
      },
      {
        src: "/projects/medsync/shot-3.webp",
        alt: "Weekly time slot scheduling",
        caption: "Weekly Time Slot Scheduling",
      },
      {
        src: "/projects/medsync/shot-4.webp",
        alt: "Payment request portal",
        caption: "Payment Request Portal",
      },
    ],
    tags: ["React", "FastAPI", "PostgreSQL", "Docker", "Azure"],
    keyFeatures: [
      "Centralized patient records and consultation management.",
      "Role-based access control for administrators, branch managers, doctors, receptionists, and patients.",
      "Billing workflows with partial payments, outstanding balances, and administrative approval processes.",
      "Containerized application architecture for consistent deployment.",
    ],
    contributions: [
      "Contributed to database design, data validation, and maintaining consistency across healthcare workflows.",
      "Performed frontend quality assurance to identify and resolve interface issues.",
      "Implemented the administrative earnings approval request workflow.",
      "Worked on Docker-based containerization and application deployment.",
      "Collaborated with team members to integrate frontend, backend, and database components.",
    ],
    challenges: [
      "Maintaining database consistency across interconnected healthcare workflows.",
      "Implementing role-specific access control and resolving permission-related issues.",
      "Coordinating frontend, backend, and database components within a multi-member development team.",
    ],
    whatILearned: [
      "Database design, validation, and data consistency in a full-stack application.",
      "Frontend quality assurance and systematic issue identification.",
      "Docker-based containerization and CI/CD workflows.",
      "Integrating React with FastAPI and working with PostgreSQL.",
      "Collaborative software development, deployment, and team coordination.",
    ],
    live: "https://med-sync-beta-seven.vercel.app/",
    github: "https://github.com/MedSync1990/MedSync",
  },
  {
    slug: "travel-with-praneeth",
    title: "Travel with Praneeth – Tourism Website",
    role: "UI/UX Design, Frontend Development & SEO",
    kind: "Client",
    description:
      "A Sri Lankan tourism website showcasing private tours, popular destinations, and travel experiences for international visitors.",
    fullDescription:
      "Travel with Praneeth is a tourism website developed to promote personalized travel experiences across Sri Lanka. It brings together curated tour packages, destination guides, and travel articles in a responsive platform that helps international travellers explore Sri Lanka and make enquiries. The website emphasizes intuitive navigation, engaging visuals, search visibility, and accessible travel information.",
    image: "/projects/travelwithpraneeth/cover.webp",
    wordmark: "Travel with Praneeth",
    screenshots: [
      {
        src: "/projects/travelwithpraneeth/shot-1.webp",
        alt: "Travel with Praneeth homepage",
        caption: "Homepage and Travel Experiences",
      },
      {
        src: "/projects/travelwithpraneeth/shot-2.webp",
        alt: "Sri Lankan destination listings",
        caption: "Destination Discovery",
      },
      {
        src: "/projects/travelwithpraneeth/shot-3.webp",
        alt: "Destination detail page",
        caption: "Destination Details",
      },
      {
        src: "/projects/travelwithpraneeth/shot-4.webp",
        alt: "Individual tour details page",
        caption: "Tour Details",
      },
    ],
    tags: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
    keyFeatures: [
      "Dedicated destination and tour pages showcasing Sri Lankan travel experiences.",
      "Responsive layouts with interactive animations and engaging visual elements.",
      "Curated website imagery to maintain visual consistency and showcase Sri Lankan destinations.",
      "Travel blog featuring destination guides and tourism-related content.",
      "SEO-friendly page structure and metadata to improve organic discoverability.",
      "Enquiry-focused navigation and contact options to connect travellers with the guide.",
    ],
    contributions: [
      "Designed the Home, About, and Contact page layouts using Figma.",
      "Translated Figma designs into responsive web interfaces.",
      "Developed reusable frontend components using React and Tailwind CSS.",
      "Managed website imagery and visual content for consistent presentation.",
      "Worked on SEO-friendly page structures and metadata.",
    ],
    challenges: [
      "Translating Figma design concepts into consistent, responsive interfaces across devices.",
      "Selecting and managing visual content to create an appealing tourism experience.",
      "Structuring destination and tour content for usability and search visibility.",
      "Balancing animations, website performance, and intuitive navigation.",
    ],
    whatILearned: [
      "Designing website layouts and user journeys using Figma.",
      "Translating UI/UX designs into functional web interfaces.",
      "Building reusable components and responsive layouts with React and Tailwind CSS.",
      "Developing and deploying a real-world website using Next.js and TypeScript.",
      "Managing website imagery and applying SEO principles.",
      "Balancing animations, visual presentation, and website performance.",
    ],
    live: "https://travelwithpraneeth.com",
  },
];

