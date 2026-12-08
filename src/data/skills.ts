import type { SkillCategory } from "@/types";

export const skillCategories: SkillCategory[] = [
  {
    id: "programming-languages",
    title: "Programming Languages",
    description:
      "Core web and application languages for strongly typed, semantic engineering.",
    iconName: "Code2",
    skills: ["JavaScript", "TypeScript", "HTML5", "CSS3"],
  },
  {
    id: "frontend-technologies",
    title: "Frontend Technologies",
    description:
      "Modern React.js web interfaces, React Native mobile apps, and utility/UI frameworks.",
    iconName: "Layers",
    skills: [
      "React.js",
      "React Native",
      "React Hooks",
      "Redux",
      "Bootstrap",
      "Material UI",
      "Tailwind CSS",
    ],
  },
  {
    id: "backend-technologies",
    title: "Backend Technologies",
    description:
      "Server-side APIs and full-stack service integrations using Node.js and Express.js.",
    iconName: "Server",
    skills: ["Node.js", "Express.js", "REST APIs"],
  },
  {
    id: "database",
    title: "Database",
    description:
      "NoSQL document modeling and persistence for MERN stack applications.",
    iconName: "Database",
    skills: ["MongoDB"],
  },
  {
    id: "tools-platforms",
    title: "Tools & Platforms",
    description:
      "Version control, CI/CD pipelines, and native mobile build environments.",
    iconName: "Wrench",
    skills: ["Git", "GitHub", "CI/CD", "Xcode", "Android Studio", "VS Code"],
  },
  {
    id: "core-competencies",
    title: "Core Competencies",
    description:
      "Engineering practices focused on scalability, maintainability, and speed.",
    iconName: "Gauge",
    skills: [
      "Responsive Web Design",
      "Cross-Platform Development",
      "API Integration",
      "Component-Based Architecture",
      "Performance Optimization",
      "Debugging",
    ],
  },
];
