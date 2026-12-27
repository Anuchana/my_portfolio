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
    category: "Frameworks & data",
    items: ["React", "Next.js", "Django", "FastAPI", "Spring Boot", "PostgreSQL"],
  },
  {
    category: "Cloud & DevOps",
    items: ["Docker", "Microsoft Azure", "Google Cloud", "Vercel"],
  },
  {
    category: "Development tools",
    items: ["Git", "VS Code", "IntelliJ IDEA", "Vivado"],
  },
  {
    category: "Soft skills",
    items: ["Communication", "Teamwork", "Leadership", "Problem-solving"],
  },
  {
    category: "Areas of interest",
    items: [
      "System Architecture",
      "Operating Systems",
      "Cybersecurity",
      "DevOps",
      "Aerospace Computing",
    ],
  },
];
