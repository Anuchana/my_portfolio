export interface StackCategory {
  category: string;
  items: string[];
}

export const myStack: StackCategory[] = [
  {
    category: "Languages",
    items: ["C", "C++", "Python", "Go", "TypeScript", "SQL", "Java"],
  },
  {
    category: "Frameworks & libraries",
    items: ["React", "Next.js", "LangGraph", "Astro", "FastAPI", "Django"],
  },
  {
    category: "Development tools",
    items: ["Git", "Docker", "VS Code", "CMake"],
  },
  {
    category: "Databases",
    items: ["PostgreSQL", "Redis", "SQLite", "MariaDB"],
  },
  {
    category: "Platforms",
    items: ["Linux", "AWS", "Azure", "Raspberry Pi", "Basys 3"],
  },
  {
    category: "Engineering practices",
    items: [
      "Testing",
      "CI/CD",
      "API design",
      "Backend development",
      "Database design",
      "Software architecture",
    ],
  },
];
