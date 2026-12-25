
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
    category: "Development tools",
    items: ["Git", "Docker", "VS Code", "IntelliJ IDEA", "Vivado"],
  },
  {
    category: "Databases",
    items: ["PostgreSQL", "MySQL", "MariaDB", "SQLite"],
  },
  {
    category: "Cloud & deployment",
    items: ["Microsoft Azure", "Google Cloud", "Vercel"],
  },
  {
    category: "Engineering concepts",
    items: [
      "Data Structures & Algorithms",
      "Object-Oriented Programming",
      "Database Design",
      "System Architecture",
      "Operating Systems",
      "Computer Networks",
      "REST API Design",
      "CI/CD",
      "Containerization",
    ],
  },
  {
    category: "Areas of exploration",
    items: [
      "Cybersecurity",
      "DevOps",
      "Cloud Infrastructure",
      "Aerospace Computing",
      "Orbital Mechanics",
      "Satellite Data",
      "Machine Learning",
    ],
  },
];
