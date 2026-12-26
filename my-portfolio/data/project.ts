export interface ProjectScreenshot {
  src: string;
  alt: string;
  caption?: string;
}

export interface ProjectItem {
  slug: string;
  title: string;
  role: string;
  description: string;
  fullDescription: string;
  /** Cover image used by timeline cards & case study header */
  image: string;
  wordmark?: string;
  /** Gallery screenshots used inside ProjectModal & /projects/[slug] */
  screenshots: ProjectScreenshot[];
  tags: string[];
  keyFeatures: string[];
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
        caption: "Main operations dashboard",
      },
      {
        src: "/projects/medsync/shot-2.webp",
        alt: "Patient records and management interface",
        caption: "Patient management",
      },
      {
        src: "/projects/medsync/shot-3.webp",
        alt: "MedSync billing interface",
        caption: "Billing and financial management",
      },
    ],
    tags: ["React", "FastAPI", "PostgreSQL", "Docker", "Azure"],
    keyFeatures: [
      "Centralized patient records and consultation management.",
      "Role-based access control for administrators, branch managers, doctors, receptionists, and patients.",
      "Billing workflows with partial payments, outstanding balances, and administrative approval processes.",
      "Containerized application architecture for consistent deployment.",
    ],
    challenges: [
      "Maintaining database consistency across interconnected healthcare workflows.",
      "Implementing role-specific access control and resolving permission-related issues.",
      "Coordinating frontend, backend, and database components within a multi-member development team.",
    ],
    whatILearned:[
      "Contributed to database design and validation",
      "frontend quality assurance", 
      "Docker-based containerization",
      "CI/CD workflows",
      "Gained practical experience in integrating React with FastAPI, working with PostgreSQL, and developing a collaborative full-stack application.",],
    live: "https://med-sync-beta-seven.vercel.app/",
    github: "https://github.com/MedSync1990/MedSync",
  },
  {
    slug: "travel-with-praneeth",
    title: "Travel with Praneeth – Tourism Website",
    role: "Frontend Development, Visual Content & SEO",
    description:
      "A Sri Lankan tourism website showcasing private tours, popular destinations, and travel experiences for international visitors.",
    fullDescription:
      "Travel with Praneeth is a tourism website developed to promote personalized travel experiences across Sri Lanka. It brings together curated tour packages, destination guides, and travel articles in a responsive platform designed to help international travellers discover Sri Lanka and make enquiries. The website focuses on intuitive navigation, engaging visuals, search visibility, and accessible travel information.",
    image: "/images/projects/travel-praneeth-cover.png",
    wordmark: "Travel with Praneeth",
    screenshots: [
      {
        src: "/images/projects/travel-praneeth-cover.png",
        alt: "Travel with Praneeth homepage",
        caption: "Homepage and travel experiences",
      },
      {
        src: "/images/projects/travel-praneeth-destinations.png",
        alt: "Sri Lankan destination listings",
        caption: "Destination discovery",
      },
      {
        src: "/images/projects/travel-praneeth-tours.png",
        alt: "Private Sri Lankan tour packages",
        caption: "Tour packages and itineraries",
      },
      {
        src: "/images/projects/travel-praneeth-blog.png",
        alt: "Travel blog and destination articles",
        caption: "Travel stories and guides",
      },
    ],
    tags: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
    keyFeatures: [
      "Dedicated destination and tour pages showcasing Sri Lankan travel experiences.",
      "Responsive layouts with interactive animations and engaging visual elements.",
      "Curated and managed website imagery to maintain visual consistency and showcase Sri Lankan destinations.",
      "Travel blog section featuring destination guides and tourism-related content.",
      "SEO-friendly page structure and metadata to improve organic discoverability.",
      "Enquiry-focused navigation and contact options to connect travellers with the guide.",
    ],
    challenges: [
      "Translating design concepts into a consistent, responsive interface across devices.",
      "Selecting and managing visual content to create an appealing and consistent tourism experience.",
      "Structuring destination and tour content for usability and search visibility.",
      "Balancing visual animations, website performance, and an intuitive browsing experience.",
    ],
    whatILearned: [
      "Building and deploying a real-world website using Next.js, React, and TypeScript.",
      "Developing responsive interfaces and reusable components with Tailwind CSS.",
      "Managing website imagery and visual content to maintain a consistent design.",
      "Applying SEO principles to improve content structure and search visibility.",
      "Balancing animations, visual presentation, and website performance.",
      "Translating business requirements into practical website features and user journeys.",
    ],
    live: "YOUR_DEPLOYED_WEBSITE_URL",

    },
  {
    slug: "cloudpulse",
    title: "CloudPulse – DevOps Monitor",
    role: "Systems & DevOps",
    description:
      "Lightweight infrastructure monitoring tool with instant webhook alerts and container log streaming.",
    fullDescription:
      "CloudPulse provides engineering teams with a minimal, zero-bloat observability dashboard. A Go-based collector streams container health metrics and logs over WebSockets, backed by Redis for ultra-low-latency alerting.",
    image: "/images/projects/cloudpulse-cover.png",
    wordmark: "CloudPulse",
    screenshots: [
      {
        src: "/images/projects/cloudpulse-cover.png",
        alt: "CloudPulse cluster health and metrics overview",
        caption: "Cluster metrics & node status",
      },
      {
        src: "/images/projects/cloudpulse-logs.png",
        alt: "Live container log stream and alert rules",
        caption: "Live log streaming & webhooks",
      },
    ],
    tags: ["Go", "React", "Kubernetes", "Redis"],
    keyFeatures: [
      "Sub-second container log streaming filtered by pod and severity.",
      "Configurable alert thresholds with Slack, Discord, and email webhooks.",
      "Low-footprint Go collector built for small Kubernetes clusters.",
    ],
    challenges: [
      "Preventing WebSocket backpressure when streaming thousands of concurrent log lines per second.",
      "Keeping the React UI responsive under high-frequency log updates.",
    ],
    whatILearned:[
      "Gained hands-on experience with Go concurrency patterns, Redis pub/sub streams, and virtualized log rendering in the browser for smooth performance."],
    github: "https://github.com/example/cloudpulse",
  },
];
