export interface Skill {
  name: string;
  icon: string;
  color: string;
}

export interface SkillCategory {
  id: string;
  label: string;
  description: string;
  skills: Skill[];
}

export const skillCategories: SkillCategory[] = [
  {
    id: "languages",
    label: "Languages & Core Systems",
    description: "Core languages used for backend logic, scripting, and system algorithms.",
    skills: [
      // { name: "Python", icon: "SiPython", color: "#3776AB" },
      { name: "JavaScript", icon: "SiJavascript", color: "#F7DF1E" },
      { name: "TypeScript", icon: "SiTypescript", color: "#3178C6" },
      { name: "Java", icon: "FaJava", color: "#ED8B00" },
    ],
  },
  {
    id: "backend",
    label: "Backend Architecture & Runtimes",
    description: "Server environments, API design, real-time gateways, and AI pipelines.",
    skills: [
      { name: "Node.js", icon: "SiNodedotjs", color: "#339933" },
      { name: "Express.js", icon: "SiExpress", color: "#D1D5DB" },
      { name: "Socket.io", icon: "SiSocketdotio", color: "#D1D5DB" },
      { name: "LangChain", icon: "SiLangchain", color: "#1C8C5E" },
    ],
  },
  {
    id: "cloud",
    label: "Containerization & Infrastructure",
    description: "Virtualization, reverse proxying, Linux administration, and cloud deployment.",
    skills: [
      { name: "Docker", icon: "SiDocker", color: "#2496ED" },
      { name: "Linux", icon: "SiLinux", color: "#FCC624" },
      { name: "Nginx", icon: "SiNginx", color: "#009639" },
      { name: "AWS", icon: "SiAmazonwebservices", color: "#FF9900" },
      { name: "Redis", icon: "SiRedis", color: "#DC382D" },
    ],
  },
  {
    id: "databases",
    label: "Databases & Storage",
    description: "Document stores, relational databases, in-memory caching, and vector indexing.",
    skills: [
      { name: "PostgreSQL", icon: "SiPostgresql", color: "#336791" },
      { name: "MongoDB", icon: "SiMongodb", color: "#47A248" },
      { name: "Redis", icon: "SiRedis", color: "#DC382D" },
      { name: "SQL", icon: "SiMysql", color: "#5EAEF0" },
      // { name: "Vector DB", icon: "SiPinecone", color: "#A78BFA" },
    ],
  },
  {
    id: "frontend",
    label: "Client & Web Applications",
    description: "Building responsive, accessible interfaces for tools and dashboards.",
    skills: [
      { name: "React.js", icon: "SiReact", color: "#61DAFB" },
      { name: "Next.js", icon: "SiNextdotjs", color: "#D1D5DB" },
      { name: "Tailwind CSS", icon: "SiTailwindcss", color: "#38BDF8" },
      { name: "HTML5/CSS3", icon: "SiHtml5", color: "#E34F26" },
    ],
  },
  {
    id: "apis",
    label: "APIs, Auth & Integrations",
    description: "Application interfaces, access control and service integrations.",
    skills: [
      { name: "REST APIs", icon: "FaCode", color: "#A85D40" },
      { name: "JWT", icon: "FaKey", color: "#B58A36" },
      { name: "RBAC", icon: "FaDatabase", color: "#64748B" },
      { name: "Webhooks", icon: "FaLink", color: "#4F8A75" },
    ],
  },
  {
    id: "data-platforms",
    label: "Data Platforms & Cloud Storage",
    description: "Managed data services, object storage and cloud infrastructure.",
    skills: [
      { name: "Supabase", icon: "FaDatabase", color: "#3ECF8E" },
      { name: "Prisma", icon: "FaCode", color: "#405B80" },
      { name: "Cloudflare R2", icon: "FaCloud", color: "#F38020" },
      { name: "AWS", icon: "SiAmazonwebservices", color: "#FF9900" },
    ],
  },
  {
    id: "ai-engineering",
    label: "AI Engineering & Retrieval",
    description: "Building LLM-powered features, retrieval workflows and tool-connected AI applications.",
    skills: [
      { name: "Model Context Protocol (MCP)", icon: "FaPlug", color: "#64748B" },
      { name: "Retrieval-Augmented Generation (RAG)", icon: "FaLayerGroup", color: "#A85D40" },
      { name: "Embeddings", icon: "FaVectorSquare", color: "#4F8A75" },
      { name: "Vector Search", icon: "FaSearch", color: "#5EAEF0" },
      { name: "LangChain", icon: "SiLangchain", color: "#1C8C5E" },
      { name: "Prompt Engineering", icon: "FaWandMagicSparkles", color: "#B58A36" },
    ],
  },
  {
    id: "tools",
    label: "Developer Tooling & Workflows",
    description: "Source control, API testing, debugging, and continuous integration.",
    skills: [
      { name: "Git", icon: "SiGit", color: "#F05032" },
      { name: "GitHub", icon: "SiGithub", color: "#D1D5DB" },
      { name: "Postman", icon: "SiPostman", color: "#FF6C37" },
      { name: "VS Code", icon: "SiVisualstudiocode", color: "#007ACC" },
    ],
  },
];
