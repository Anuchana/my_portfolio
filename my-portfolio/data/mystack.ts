export interface StackCategory {
  category: string;
  items: string[];
}

export const myStack: StackCategory[] = [
  {
    category: "Languages",
    items: ["C", "C++", "Python", "Java", "TypeScript", "SQL", "Assembly"],
  },
  {
    category: "Frameworks & libraries",
    items: ["React", "Next.js", "Django", "FastAPI", "Spring Boot"],
  },
  {
    category: "Development tools & infrastructure",
    items: [
      "Git",
      "Docker",
      "VS Code",
      "IntelliJ IDEA",
      "Vivado",
      "Microsoft Azure",
      "Google Cloud",
      "Vercel",
      "PostgreSQL",
      "MySQL",
      "MariaDB",
      "SQLite",
    ],
  },
  {
    category: "Engineering knowledge & areas of exploration",
    items: [
      "System Architecture",
      "Operating Systems",
      "Computer Networks",
      "Containerization",
      "DevOps",
      "Cybersecurity",
      "Aerospace Computing",
      "Orbital Mechanics",
      "Satellite Data",
      "Machine Learning",
    ],
  },
  {
    category: "Professional skills",
    items: [
      "Communication",
      "Teamwork",
      "Collaboration",
      "Problem-Solving",
      "Adaptability",
      "Leadership",
      "Time Management",
    ],
  },
];
