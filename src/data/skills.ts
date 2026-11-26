export interface SkillCategory {
  id: string;
  name: string;
  skills: Skill[];
}

export interface Skill {
  name: string;
  icon?: string;
}

export const skillCategories: SkillCategory[] = [
  {
    id: "frontend",
    name: "Frontend",
    skills: [
      { name: "React" },
      { name: "Next.js" },
      { name: "JavaScript" },
      { name: "TypeScript" },
      { name: "Tailwind CSS" },
    ],
  },
  {
    id: "backend",
    name: "Backend",
    skills: [{ name: "Node.js" }, { name: "API Development" }],
  },
  {
    id: "ai",
    name: "AI Development",
    skills: [
      { name: "AI Agents" },
      { name: "LLM Integrations" },
      { name: "Multi-Agent Workflows" },
      { name: "Groq" },
      { name: "Ollama" },
    ],
  },
  {
    id: "database",
    name: "Database",
    skills: [{ name: "Supabase" }, { name: "PostgreSQL" }],
  },
  {
    id: "tools",
    name: "Tools",
    skills: [
      { name: "Git" },
      { name: "GitHub" },
      { name: "VS Code" },
      { name: "Antigravity" },
    ],
  },
];
