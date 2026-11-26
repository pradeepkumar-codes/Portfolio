export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  readTime: string;
  date: string;
  image: string;
  featured: boolean;
  content: string;
}

export const blogPosts: BlogPost[] = [
  {
    id: "1",
    slug: "building-ai-coding-agent",
    title: "Building an AI Coding Agent from Scratch",
    excerpt:
      "A deep dive into creating an intelligent coding assistant using multi-agent workflows, LLM integrations, and advanced prompt engineering techniques.",
    category: "AI",
    readTime: "8 min read",
    date: "2026-11-15",
    image: "/blog/ai-agent.jpg",
    featured: true,
    content:
      "Full article content coming soon. This post will cover the architecture, challenges, and solutions involved in building an AI coding agent.",
  },
  {
    id: "2",
    slug: "multi-agent-systems",
    title: "Multi-Agent Systems: The Future of AI Development",
    excerpt:
      "Exploring how multiple AI agents can collaborate to solve complex problems, from code generation to design automation.",
    category: "AI",
    readTime: "6 min read",
    date: "2026-11-10",
    image: "/blog/multi-agent.jpg",
    featured: false,
    content:
      "Full article content coming soon. This post will explore multi-agent architectures and their real-world applications.",
  },
  {
    id: "3",
    slug: "ai-interior-design",
    title: "AI-Powered Interior Design: Behind 4Design",
    excerpt:
      "How we built an AI interior design tool that transforms 2D sketches into photorealistic 3D room visualizations.",
    category: "Project",
    readTime: "10 min read",
    date: "2026-10-28",
    image: "/blog/interior-ai.jpg",
    featured: false,
    content:
      "Full article content coming soon. This post will walk through the 4Design architecture and AI pipeline.",
  },
  {
    id: "4",
    slug: "nextjs-portfolio-guide",
    title: "Building a Cinematic Portfolio with Next.js & GSAP",
    excerpt:
      "A complete guide to creating scroll-driven animations, smooth transitions, and interactive galleries with GSAP and Next.js.",
    category: "Development",
    readTime: "12 min read",
    date: "2026-10-20",
    image: "/blog/nextjs-portfolio.jpg",
    featured: true,
    content:
      "Full article content coming soon. This post will cover GSAP ScrollTrigger, Lenis, and cinematic animation patterns.",
  },
];

export const blogCategories = ["All", "AI", "Project", "Development"];
