export interface HeroFeature {
  title: string;
  description: string;
  icon: string;
  isPrimary?: boolean;
}

export interface TechnologyItem {
  name: string;
  category?: "Frontend" | "Backend" | "Database" | "AI & Architecture" | "DevOps & Tools" | "General";
}

export interface ProjectWorkflowStep {
  step: string;
  title: string;
  description: string;
}

export interface Project {
  id: string;
  slug: string;
  number: string;
  name: string;
  category: string;
  tagline: string;
  heroHeadline: string;
  primaryHighlight?: string;
  description: string;
  summary: string;
  primaryHeroFeature?: {
    title: string;
    tagline?: string;
    description: string;
    icon: string;
  };
  heroFeatures: HeroFeature[];
  top3Features: string[];
  technologies: TechnologyItem[];
  architecture?: {
    title: string;
    description: string;
    steps?: ProjectWorkflowStep[];
  };
  status: {
    badge: string;
    details: string;
    isPublic: boolean;
  };
  links: {
    github?: string;
    live?: string;
    note?: string;
  };
  previewLayout: "standard" | "reverse" | "wide" | "dashboard";
  visualTheme: {
    accentColor: string;
    glowColor: string;
    badgeStyle?: string;
  };
}

export const projects: Project[] = [
  // ==========================================
  // PROJECT 01 — GYANIX AI
  // ==========================================
  {
    id: "gyanix-ai",
    slug: "gyanix-ai",
    number: "01",
    name: "Gyanix AI",
    category: "AI-Powered Student Learning & Productivity Platform",
    tagline: "Your All-in-One AI Learning Companion.",
    heroHeadline: "Study Smarter. Create Faster. Achieve More.",
    primaryHighlight: "One Platform. Five Powerful Student Tools.",
    summary:
      "A unified, student-focused learning and productivity ecosystem combining academic assistance, smart video discovery, slide deck creation, coding support, and resume building.",
    description:
      "Gyanix AI is an intelligent, student-focused learning and productivity platform designed to bring education, creativity and academic assistance together in one seamless digital experience. Built to simplify everyday student workflows, Gyanix AI combines AI-powered academic support with practical tools for educational content discovery, presentation creation, programming assistance and professional resume development. The platform aims to make learning more accessible, interactive and efficient by providing students with a unified environment where they can explore concepts, receive intelligent guidance and create useful academic and career-oriented content. Gyanix AI represents a modern approach to student productivity by integrating multiple AI-assisted learning tools into a single accessible platform.",
    primaryHeroFeature: {
      title: "One Platform. Five Powerful Student Tools.",
      tagline: "Integrated Educational Workspace",
      description:
        "Seamlessly combines academic inquiry, multi-modal video curation, generative presentation design, coding guidance, and career preparation.",
      icon: "BrainCircuit",
    },
    heroFeatures: [
      {
        title: "AI Assistant",
        description:
          "An intelligent AI-powered assistant designed to support students with academic questions, conceptual understanding and everyday learning tasks.",
        icon: "BrainCircuit",
        isPrimary: true,
      },
      {
        title: "Smart Video Suggestions",
        description:
          "Discover relevant educational video recommendations to explore academic topics and strengthen conceptual understanding.",
        icon: "Video",
        isPrimary: true,
      },
      {
        title: "AI-Powered PPT Creation",
        description:
          "Create structured presentations with AI-assisted content generation, helping students prepare academic slides more efficiently.",
        icon: "Presentation",
        isPrimary: true,
      },
      {
        title: "Coding Assistance",
        description:
          "Receive programming guidance, code explanations and assistance with technical learning and development tasks.",
        icon: "Code2",
      },
      {
        title: "Resume Builder",
        description:
          "Create professional resumes through a guided, student-friendly resume-building experience.",
        icon: "FileUser",
      },
    ],
    top3Features: [
      "AI Assistant",
      "Smart Video Suggestions",
      "AI-Powered PPT Creation",
    ],
    technologies: [
      { name: "Next.js", category: "Frontend" },
      { name: "React", category: "Frontend" },
      { name: "TypeScript", category: "Frontend" },
      { name: "Tailwind CSS", category: "Frontend" },
      { name: "AI Agents", category: "AI & Architecture" },
      { name: "Groq API", category: "AI & Architecture" },
      { name: "Node.js", category: "Backend" },
    ],
    architecture: {
      title: "Student Productivity Pipeline",
      description:
        "Gyanix AI structures academic workflows through an intelligent routing layer that determines whether user requests require conceptual explanation, multimedia retrieval, presentation synthesis, or technical code verification.",
      steps: [
        {
          step: "01",
          title: "Inquiry Ingestion & Intent Classification",
          description:
            "User queries are analyzed to route between conversational academic guidance, presentation structuring, coding debuggers, or career drafting.",
        },
        {
          step: "02",
          title: "Multi-Source Context Enrichment",
          description:
            "Educational context is supplemented with verified academic references and structured video suggestions for deeper comprehension.",
        },
        {
          step: "03",
          title: "Generative Tool Synthesis",
          description:
            "Direct generation of presentation outlines, commented source code, or resume sections with real-time editing controls.",
        },
      ],
    },
    status: {
      badge: "Active Development",
      details: "Core modules completed; internal testing and refinement.",
      isPublic: false,
    },
    links: {
      github: "https://github.com/pradeepkumar",
      note: "Student learning website. Coding assistance is an integrated feature of the larger educational suite.",
    },
    previewLayout: "standard",
    visualTheme: {
      accentColor: "#FF2020",
      glowColor: "rgba(255, 32, 32, 0.35)",
    },
  },

  // ==========================================
  // PROJECT 02 — HUMAN OS
  // ==========================================
  {
    id: "human-os",
    slug: "human-os",
    number: "02",
    name: "Human OS",
    category: "Personalized Human AI & Multi-Agent Intelligence",
    tagline: "Your Personalized Human. Your Personalized AI. With You.",
    heroHeadline: "Intelligence That Adapts to You.",
    primaryHighlight: "Customizable AI Mode with Human Personality",
    summary:
      "A personalized human AI ecosystem combining customizable personality modes, persistent memory-based adaptation, and modular multi-agent workflow orchestration.",
    description:
      "Human OS is an intelligent AI ecosystem designed to create a more personalized, adaptive and human-like digital interaction experience. The platform combines customizable AI personality modes, memory-based personalization and multi-agent intelligence within a unified system. Its core vision is to move beyond conventional AI interactions by enabling users to shape how their AI communicates, behaves and responds to their individual preferences. Alongside personalized interaction, Human OS incorporates specialized AI agents and intelligent workflow orchestration to support complex tasks and coordinated AI operations.",
    primaryHeroFeature: {
      title: "Customizable AI Mode with Human Personality",
      tagline: "Signature Intelligence Experience",
      description:
        "Allow users to personalize AI interaction modes, communication styles, emotional resonance, and personality characteristics to forge an intimate, adaptive companion.",
      icon: "Fingerprint",
    },
    heroFeatures: [
      {
        title: "Customizable AI Mode with Human Personality",
        description:
          "Allow users to personalize AI interaction modes, communication styles and personality characteristics.",
        icon: "Fingerprint",
        isPrimary: true,
      },
      {
        title: "Memory-Trained Human AI",
        description:
          "A memory-based personalization system designed to maintain relevant context and support adaptive AI interactions.",
        icon: "Brain",
        isPrimary: true,
      },
      {
        title: "Multi-Agent Intelligence",
        description:
          "A modular ecosystem of specialized AI agents designed to collaborate on different tasks.",
        icon: "Network",
        isPrimary: true,
      },
      {
        title: "Intelligent Task Orchestration",
        description:
          "Coordinates tasks, agent selection and multi-step AI workflows.",
        icon: "Workflow",
      },
      {
        title: "Context-Aware Conversations",
        description:
          "Uses relevant interaction context to support more coherent and personalized responses.",
        icon: "MessagesSquare",
      },
      {
        title: "Automated AI Workflows",
        description:
          "Supports structured AI-assisted workflows and task execution.",
        icon: "Sparkles",
      },
    ],
    top3Features: [
      "Customizable AI Mode with Human Personality",
      "Memory-Trained Human AI",
      "Multi-Agent Intelligence",
    ],
    technologies: [
      { name: "Python", category: "Backend" },
      { name: "FastAPI", category: "Backend" },
      { name: "LangChain", category: "AI & Architecture" },
      { name: "Multi-Agent Systems", category: "AI & Architecture" },
      { name: "Vector DB", category: "Database" },
      { name: "Next.js", category: "Frontend" },
      { name: "TypeScript", category: "Frontend" },
    ],
    architecture: {
      title: "Multi-Agent & Personality Orchestration",
      description:
        "Human OS operates through a tri-layer architecture consisting of the Personality Modulation Engine, the Contextual Memory Vault, and the Multi-Agent Execution Swarm.",
      steps: [
        {
          step: "01",
          title: "Personality & Tone Shaping",
          description:
            "User configuration sets empathy, analytical depth, brevity, and communication style before prompts hit the agent mesh.",
        },
        {
          step: "02",
          title: "Episodic & Semantic Memory Recall",
          description:
            "Vector memory stores past dialogues, preferences, and recurring projects to inject pertinent longitudinal context.",
        },
        {
          step: "03",
          title: "Multi-Agent Task Allocation",
          description:
            "Complex goals are partitioned into sub-tasks and executed by specialized worker agents under coordinator supervision.",
        },
      ],
    },
    status: {
      badge: "In Development",
      details: "Multi-agent orchestration and memory prototype testing.",
      isPublic: false,
    },
    links: {
      note: "Proprietary research and architecture exploration.",
    },
    previewLayout: "reverse",
    visualTheme: {
      accentColor: "#FF102A",
      glowColor: "rgba(255, 16, 42, 0.4)",
    },
  },

  // ==========================================
  // PROJECT 03 — 4DESIGN
  // ==========================================
  {
    id: "4design",
    slug: "4design",
    number: "03",
    name: "4Design",
    category: "AI-Powered Interior Design Software",
    tagline: "Imagine It. Design It. Bring It to Life.",
    heroHeadline: "Professional Interior Design. Reimagined with AI.",
    primaryHighlight: "Your AI Interior Designer",
    summary:
      "A professional interior design software workspace unifying natural language AI design assistance with interactive 2D floor planning, real-time 3D spatial previews, and local-first project management.",
    description:
      "4Design is an AI-assisted interior design software platform designed to combine professional design workflows, interactive spatial visualization and intelligent creative assistance within one unified workspace. The platform is built around the idea that interior designers should be able to move naturally between imagination, planning, visualization and detailed design execution. By combining interactive 2D and 3D design tools with AI-assisted workflows, 4Design aims to make interior planning more flexible, efficient and accessible. The software also emphasizes precise manual control, allowing users to customize layouts, materials, colors, furniture and other design components while retaining creative freedom. Its broader product vision includes desktop and Android experiences, local-first project management, design document handling and professional costing workflows.",
    primaryHeroFeature: {
      title: "Your AI Interior Designer",
      tagline: "From Imagination to Visualization",
      description:
        "An AI-assisted design experience intended to help users translate natural-language instructions into interior design workflows, room layouts, and cohesive aesthetic palettes.",
      icon: "WandSparkles",
    },
    heroFeatures: [
      {
        title: "AI Interior Design Assistant",
        description:
          "AI-assisted design guidance and natural-language design commands.",
        icon: "WandSparkles",
        isPrimary: true,
      },
      {
        title: "Interactive 2D Design Studio",
        description:
          "Create and edit floor plans, room layouts and interior arrangements.",
        icon: "PanelsTopLeft",
        isPrimary: true,
      },
      {
        title: "Interactive 3D Visualization",
        description:
          "Explore interior designs through spatial 3D previews and interactive viewing.",
        icon: "Box",
        isPrimary: true,
      },
      {
        title: "AI Component Generation",
        description:
          "Generate or customize interior design components using text instructions or image references.",
        icon: "Sparkles",
      },
      {
        title: "Smart Drag-and-Drop Editing",
        description:
          "Manually position, resize, rotate and customize design elements.",
        icon: "Move",
      },
      {
        title: "Materials, Colors & Textures",
        description:
          "Customize surfaces, material choices, color palettes and visual design details.",
        icon: "Palette",
      },
      {
        title: "Image & PDF Import/Export",
        description:
          "Import design references and export visual or document-based project outputs.",
        icon: "FileImage",
      },
      {
        title: "BOQ & Cost Estimation",
        description:
          "Support bill-of-quantities workflows, material estimation and project costing.",
        icon: "Calculator",
      },
      {
        title: "Designer & Architect Collaboration",
        description:
          "Support coordinated interior design and architectural planning workflows.",
        icon: "Users",
      },
      {
        title: "Desktop & Android Experience",
        description:
          "Cross-device design experience, with implemented and planned capabilities clearly distinguished.",
        icon: "Smartphone",
      },
      {
        title: "Local-First Project Workflow",
        description:
          "Support local project storage and manual import/export workflows without requiring automatic cloud synchronization.",
        icon: "HardDrive",
      },
    ],
    top3Features: [
      "AI Interior Design Assistant",
      "Interactive 2D & 3D Design Studio",
      "AI Component Generation",
    ],
    technologies: [
      { name: "React", category: "Frontend" },
      { name: "TypeScript", category: "Frontend" },
      { name: "Three.js / WebGL", category: "Frontend" },
      { name: "Canvas 2D", category: "Frontend" },
      { name: "Tailwind CSS", category: "Frontend" },
      { name: "Local Storage", category: "Database" },
    ],
    architecture: {
      title: "Local-First Spatial Engine",
      description:
        "4Design utilizes an in-browser coordinate transformation matrix connecting 2D vector floor plans directly to parametric 3D WebGL scenes, with no reliance on mandatory external cloud sync.",
      steps: [
        {
          step: "01",
          title: "Natural Language Spatial Prompting",
          description:
            "Designers provide room descriptions or style briefs that the AI parses into furniture coordinate sets and color schemes.",
        },
        {
          step: "02",
          title: "Bimodal 2D/3D Synchronization",
          description:
            "Modifications in the 2D layout update the 3D spatial viewport in real time with physics-based component boundaries.",
        },
        {
          step: "03",
          title: "Offline Storage & Spec Sheet Generation",
          description:
            "Projects are preserved locally on the user machine with on-demand BOQ calculation and PDF drawing exports.",
        },
      ],
    },
    status: {
      badge: "Active Development",
      details: "2D floor studio and 3D visualization operational locally.",
      isPublic: false,
    },
    links: {
      note: "Desktop and local-first architecture. Cloud synchronization is not an active feature.",
    },
    previewLayout: "wide",
    visualTheme: {
      accentColor: "#FF2828",
      glowColor: "rgba(255, 40, 40, 0.35)",
    },
  },

  // ==========================================
  // PROJECT 04 — CAMPUSRAG
  // ==========================================
  {
    id: "campusrag",
    slug: "campusrag",
    number: "04",
    name: "CampusRAG",
    category: "AI-Powered Campus & Academic Management Platform",
    tagline: "Smarter Campus. Connected Knowledge. Powered by AI.",
    heroHeadline: "One Intelligent Platform for Campus Management.",
    primaryHighlight: "RAG-Powered University Intelligence",
    summary:
      "A full-stack university operations and academic platform combining role-specific portals (Student, Teacher, Admin) with Retrieval-Augmented Generation over official institutional documents.",
    description:
      "CampusRAG is a full-stack, AI-powered university management and academic assistance platform built to integrate institutional operations with intelligent information retrieval. Developed using Next.js, React, FastAPI, PostgreSQL and pgvector, the platform provides dedicated portals for students, teachers and administrators. It combines academic management features such as attendance, timetables, assignments, study materials, announcements and institutional data management with Retrieval-Augmented Generation. Its AI architecture is designed to retrieve relevant information from authorized university documents and generate context-aware responses based on the user's role and academic profile. The platform also incorporates JWT authentication, role-based access control, document processing, vector-based semantic retrieval and Docker-based deployment.",
    primaryHeroFeature: {
      title: "AI-Powered Academic Assistant",
      tagline: "Context-Aware Institutional Knowledge",
      description:
        "RAG-based architecture for contextual academic information retrieval, answering policy, syllabus, and administrative queries from authorized university documents.",
      icon: "GraduationCap",
    },
    heroFeatures: [
      {
        title: "AI-Powered Academic Assistant",
        description:
          "RAG-based architecture for contextual academic information retrieval and AI-assisted responses.",
        icon: "GraduationCap",
        isPrimary: true,
      },
      {
        title: "Student, Teacher & Admin Portals",
        description:
          "Dedicated role-specific portals for different university users.",
        icon: "Users",
        isPrimary: true,
      },
      {
        title: "Attendance Management",
        description:
          "Academic attendance tracking and management functionality.",
        icon: "CalendarCheck",
      },
      {
        title: "Timetable Management",
        description:
          "Structured access to academic schedules and timetable information.",
        icon: "Calendar",
      },
      {
        title: "Assignments & Study Materials",
        description:
          "Academic assignment and educational resource management.",
        icon: "BookOpen",
      },
      {
        title: "Announcements & Campus Updates",
        description:
          "Centralized academic announcements and institutional information.",
        icon: "Megaphone",
      },
      {
        title: "Semantic Document Retrieval",
        description:
          "Vector-based academic document retrieval using PostgreSQL and pgvector.",
        icon: "Database",
        isPrimary: true,
      },
      {
        title: "Secure Authentication & RBAC",
        description:
          "JWT authentication and role-based access control for authorized platform access.",
        icon: "ShieldCheck",
      },
      {
        title: "Document Processing Pipeline",
        description:
          "Document processing and integration with the RAG retrieval architecture.",
        icon: "FileText",
      },
      {
        title: "Docker-Based Deployment",
        description:
          "Containerized deployment tested on a local Docker server.",
        icon: "Container",
      },
    ],
    top3Features: [
      "AI-Powered Academic Assistant",
      "Student, Teacher & Admin Portals",
      "Semantic Document Retrieval",
    ],
    technologies: [
      { name: "Next.js", category: "Frontend" },
      { name: "React", category: "Frontend" },
      { name: "FastAPI", category: "Backend" },
      { name: "PostgreSQL", category: "Database" },
      { name: "pgvector", category: "Database" },
      { name: "RAG Architecture", category: "AI & Architecture" },
      { name: "JWT Auth", category: "Backend" },
      { name: "Docker", category: "DevOps & Tools" },
    ],
    architecture: {
      title: "RAG & Document Ingestion Architecture",
      description:
        "Institutional PDFs, circulars, and syllabi are chunked and converted to embeddings using sentence-transformers, stored within PostgreSQL pgvector tables with row-level role boundaries.",
      steps: [
        {
          step: "01",
          title: "Role-Gated Document Ingestion",
          description:
            "Admin portals upload university regulations and syllabi, which are parsed and indexed with RBAC permissions.",
        },
        {
          step: "02",
          title: "Vector Semantic Similarity Search",
          description:
            "Student inquiries execute cosine similarity queries via pgvector to retrieve the top-k authenticated context chunks.",
        },
        {
          step: "03",
          title: "FastAPI Context-Augmented Response",
          description:
            "The backend synthesizes a precise answer citing specific university circulars while maintaining student privacy.",
        },
      ],
    },
    status: {
      badge: "Locally Deployed & Tested",
      details:
        "Major features implemented and verified on local Docker server. Pending: live AI configuration & public deployment.",
      isPublic: false,
    },
    links: {
      note: "Tested on local Docker server. Not yet publicly deployed to cloud infrastructure.",
    },
    previewLayout: "dashboard",
    visualTheme: {
      accentColor: "#FF1A2E",
      glowColor: "rgba(255, 26, 46, 0.35)",
    },
  },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

export function getAdjacentProjects(currentSlug: string): {
  prev: Project;
  next: Project;
} {
  const currentIndex = projects.findIndex((p) => p.slug === currentSlug);
  const prevIndex = (currentIndex - 1 + projects.length) % projects.length;
  const nextIndex = (currentIndex + 1) % projects.length;
  return {
    prev: projects[prevIndex],
    next: projects[nextIndex],
  };
}
