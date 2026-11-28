export interface Project {
  slug: string;
  name: string;
  tagline: string;
  category: "SaaS" | "Infrastructure" | "AI/ML" | "Real-Time";
  year: string;
  status: "Active" | "Shipped";
  impact: string;
  description: string;
  image: string;
  images?: string[];
  architectureImage?: string;
  architectureDiagram?: string;
  role: string;
  architectureSummary: string;
  previewType:
    | "terminal"
    | "orchestrator"
    | "rag-pipeline"
    | "socket-stream"
    | "email-service"
    | "dns-analyzer"
    | "server-monitor";
  tech: string[];
  highlights: string[];
  links: {
    github: string | null;
    live: string | null;
  };
}

export const projects: Project[] = [
    {
    slug: "zyroxhosting",
    name: "Zyrox Hosting",
    tagline: "Self-hosted PaaS container deployment engine",
    category: "Infrastructure",
    year: "2026",
    status: "Active",
    impact: "Containerized deployment automation",
    description:
      "A developer platform enabling automated deployment of Node.js and Python applications inside isolated Docker containers with dynamic Nginx reverse proxy routing.",
    image: "/projects/zyroxhosting/dashboard.png",
    images: [
      "/projects/zyroxhosting/dashboard.png",
      "/projects/zyroxhosting/console.png",
      "/projects/zyroxhosting/env_variable_manager.png",
      "/projects/zyroxhosting/filemanger.png",
      "/projects/zyroxhosting/projectsetting.png",
      "/projects/zyroxhosting/usage.png",
    ],
    role: "Lead Architect & Developer: Built the Docker orchestration lifecycle, process memory monitoring, and automated Nginx upstream configuration generation.",
    architectureSummary:
      "Client App Create → Build  → Docker Buildkit → Cgroup Container Sandbox → Dynamic Nginx Upstream Reload",
    previewType: "orchestrator",
    tech: ["Docker", "Node.js", "Redis"],
    highlights: [
      "Automated deployment pipelines for Node.js and Python repositories",
      "Process isolation and resource bounds enforcement per container",
      "Dynamic reverse proxy configuration generation and zero-downtime reloads",
      "Per-container CPU and RAM telemetry collection",
    ],
    links: { github: null, live: "https://panel.zyroxhosting.in" },
  },
  {
    slug: "sendly",
    name: "Sendly",
    tagline: "Developer Email Delivery & Distributed Queue Platform",
    category: "SaaS",
    year: "2026",
    status: "Active",
    impact: "SMTP delivery, domain authentication and background processing",
    description:
      "A multi-tenant developer email delivery platform with SMTP submission, domain authentication checks and queued delivery workflows.",
    image: "/projects/sendly.png",
    role: "Full-stack developer: Structured the monorepo and built the Fastify API, Next.js console, background workers and email-provider integrations.",
    architectureSummary:
      "Client API / SMTP Ingest → Fastify Core → BullMQ & Redis Cluster → Domain SPF/DKIM Validator → Multi-Account MTA Pool → Dispatch Webhook",
    architectureImage: "/projects/sendly.png",
    architectureDiagram: `email-service/
├── apps/
│   ├── api/                 # Fastify REST API server (Port 3001)
│   ├── web/                 # Next.js 15 App Router Console & Dashboard (Port 3000)
│   ├── scheduler/           # Queue cron and background task scheduler
│   ├── worker-events/       # BullMQ event intake & processing worker
│   ├── worker-smtp/         # High-performance SMTP ingestion worker
│   └── worker-webhooks/     # Webhook signing and dispatch worker
├── packages/
│   ├── core/                # Shared utilities, crypto, and environment schemas
│   ├── database/            # Drizzle ORM schemas, migrations & seed scripts
│   ├── domains/             # DNS lookup, SPF/DKIM verification algorithms
│   ├── email/               # Template rendering engine, mjml & handlebars
│   ├── providers/           # Platform MTA & AWS SES multi-account provider pools
│   └── queue/               # BullMQ queue definitions and redis connections
├── infrastructure/
│   ├── docker/              # Multi-stage production container definitions
│   └── k8s/                 # Kubernetes deployment manifests
├── docker-compose.yml       # Local PostgreSQL & Redis services
└── pnpm-workspace.yaml      # Native pnpm monorepo workspace definition`,
    previewType: "email-service",
    tech: ["Fastify", "Next.js 15", "BullMQ", "Redis", "Drizzle ORM", "Docker"],
    highlights: [
      "Distributed queue architecture powered by BullMQ and Redis for event intake & webhook dispatch",
      "Automated DNS lookup algorithms for real-time SPF, DKIM, and DMARC verification",
      "High-performance SMTP ingestion worker paired with dynamic template rendering (MJML / Handlebars)",
      "Multi-tenant provider pools supporting AWS SES and custom platform MTAs",
    ],
    links: {
      github: "https://github.com/parasnikum/Sendly",
      live: "https://sendly.zyroxhosting.in/",
    },
  },
//   {
//     slug: "talkport",
//     name: "TalkPort",
//     tagline: "Multi-tenant real-time chat widget & WebSocket backend",
//     category: "Real-Time",
//     year: "2025",
//     status: "Shipped",
//     impact: "High-concurrency multi-tenant communication",
//     description:
//       "Embeddable real-time customer communication widget and multi-tenant backend built with Socket.io and Redis pub/sub for isolated tenant messaging.",
//     image: "/projects/talkport.jpg",
//     role: "Backend & Systems Developer: Designed the multi-tenant room architecture, Redis adapter for socket state persistence, and embeddable widget loader.",
//     architectureSummary:
//       "Embeddable JS Tag → WebSocket Gateway → Redis Pub/Sub Cluster → Tenant Isolated Room Dispatcher",
//     architectureImage: "/projects/talkport.jpg",
//     architectureDiagram: `TalkPort WebSocket Architecture:
// ┌─────────────────┐
// │ Client Website  │ (Embeds <script src="widget.js">)
// └────────┬────────┘
//          │ WebSocket Connection (ws://)
//          ▼
// ┌─────────────────────────┐
// │ Express + Socket.io GW  │ ── Authenticates Tenant API Key
// └────────┬────────────────┘
//          │
//          ▼
// ┌─────────────────────────┐
// │ Redis Pub/Sub Cluster   │ ── Channels: [tenant:{id}:room:{id}]
// └────────┬────────────────┘
//          │ Distributes packets horizontally across worker nodes
//          ▼
// ┌─────────────────────────┐
// │ Agent / Customer UI     │ ── Real-time presence, typing indicators, instant messaging
// └─────────────────────────┘`,
//     previewType: "socket-stream",
//     tech: ["React.js", "Socket.io", "Express.js", "Redis", "Node.js"],
//     highlights: [
//       "Tenant-scoped room naming and message routing for isolated conversations",
//       "Redis pub/sub backbone handling horizontal socket broadcasting",
//       "Embeddable client script for adding the chat widget to a website",
//       "Real-time typing awareness, connection recovery, and presence tracking",
//     ],
//     links: {
//       github: "https://github.com/parasnikum/TalkPort",
//       live: "https://talk-port.vercel.app/",
//     },
//   },
  {
    slug: "mailinspector",
    name: "MailInspector",
    tagline: "Lightweight email validation & disposable domain checker",
    category: "Real-Time",
    year: "2025",
    status: "Shipped",
    impact:
      "Provides rapid email address validation and temporary/disposable domain filtering",
    description:
      "A developer utility and npm package designed to validate email structures, verify domain validity, and detect disposable or temporary email addresses for user registration and spam prevention.",
    image: "/projects/mailinspector.png",
    role: "Developer & Architect: Built the core email validation utility, domain pattern matching logic, and npm package distribution.",
    architectureSummary:
      "Email Input → Format & Regex Validation → Domain Check (Disposable/Temporary Filter) → Validation Result",
    architectureImage: "/projects/mailinspector.png",
    architectureDiagram: `MailInspector Pipeline:
┌────────────────────────┐
│ Input Email Address    │
└───────────┬────────────┘
            │ Ingestion
            ▼
┌────────────────────────┐
│ Format & Regex Parser  │ ── Checks: Syntax, TLD validity, local-part constraints
└───────────┬────────────┘
            │
            ▼
┌────────────────────────┐
│ Disposable DB Lookup   │ ── Filters against known temporary/throwaway mail domains
└───────────┬────────────┘
            │
            ▼
┌────────────────────────┐
│ Validation Response    │ (isValid, isDisposable, domain, error)
└────────────────────────┘`,
    previewType: "dns-analyzer",
    tech: ["Node.js", "TypeScript", "JavaScript", "npm"],
    highlights: [
      "Fast email syntax verification and structural pattern matching",
      "Comprehensive detection of disposable and temporary mailbox providers",
      "Lightweight, dependency-conscious utility designed for Node.js backends",
      "Clean programmatic API for form validation and signup security",
    ],
    links: {
      github: "https://github.com/parasnikum/Mailinspector",
      live: "https://www.npmjs.com/package/mailinspector",
    },
  },

  // {
  //   slug: "berrybox-cloud",
  //   name: "BerryBox.Cloud",
  //   tagline: "One-click hosting platform with security jailing",
  //   category: "Infrastructure",
  //   year: "2025",
  //   status: "Shipped",
  //   impact:
  //     "Containerized deployments with tenant isolation and billing workflows",
  //   description:
  //     "Pre-configured single-click deployment platform designed for non-technical users, featuring automated Docker container sandboxing and Razorpay webhook billing integration.",
  //   image: "/projects/berrybox.jpg",
  //   role: "Infrastructure Engineer: Implemented Docker security containment to prevent container escapes, network bridge isolation, and payment webhook verification.",
  //   architectureSummary:
  //     "User One-Click Form → Razorpay Webhook Verification → Sandboxed Container Provisioning → Subdomain DNS Mapping",
  //   previewType: "terminal",
  //   tech: ["Docker", "Node.js", "React.js", "MongoDB", "Razorpay"],
  //   highlights: [
  //     "Implemented a guided deployment flow for provisioning isolated application containers",
  //     "Hardened container jail configurations preventing cross-container data leaks",
  //     "Automated subscription lifecycles via Razorpay webhook listeners",
  //     "Automated network bridge isolation per client tenancy",
  //   ],
  //   links: {
  //     github: "https://github.com/parasnikum/berrybox-cloud",
  //     live: null,
  //   },
  // },

 
{
  slug: "lumix-ai",
  name: "Lumix AI",
  tagline: "Multi-tenant AI Knowledge Workspace & RAG-powered Document Intelligence",
  category: "AI/ML",
  year: "2026",
  status: "Active",

  impact:
    "Transforms unstructured organizational documents into searchable, permission-aware knowledge bases with contextual AI answers, streaming responses, and source-level citations.",

  description:
    "Lumix AI is a multi-tenant knowledge management platform that enables teams to upload, organize, index, and interact with their documents through intelligent AI conversations. It combines Retrieval-Augmented Generation (RAG), semantic vector search, asynchronous document processing, and workspace-level access control to deliver answers grounded in actual source material. Members can create knowledge bases, invite teammates, configure their own AI and embedding providers, manage document versions, and inspect audit activity through a unified workspace.",

  image: "/projects/lumix/dark-theme.png",

  images: [
    "/projects/lumix/dark-theme.png",
    "/projects/lumix/chat.png",
    "/projects/lumix/knowledgebase.png",
    "/projects/lumix/byok.png",
    "/projects/lumix/invite-member.png",
    "/projects/lumix/audit-log.png",
    "/projects/lumix/homepage.png",
  ],


  role:
    "Full-Stack AI Engineer & System Architect: Designed the multi-tenant application architecture, developed the FastAPI backend and Next.js frontend, implemented asynchronous document ingestion, RAG-based retrieval, vector indexing, configurable AI provider integrations, and secure workspace-level authorization.",

  architectureSummary:
    "Next.js 15 Frontend → FastAPI API Gateway → Authentication & Tenant RBAC → Document Storage (S3/MinIO) → Redis Queue → ARQ Background Worker → Text Extraction & Chunking → Embedding Generation → ChromaDB Vector Index → Semantic Retrieval → Configurable LLM → Streaming AI Response with Source Citations",

  architectureDiagram: `LUMIX AI — SYSTEM ARCHITECTURE

┌─────────────────────────────────────────────────────────────┐
│                    PRESENTATION LAYER                       │
│                                                             │
│       Team Members / Workspace Admin / Platform Admin       │
│                            │                                │
│                            ▼                                │
│       Next.js 15 + React 19 + TypeScript + Tailwind         │
│                                                             │
│       Dashboard · Knowledge Bases · Documents · AI Chat     │
└────────────────────────────┬────────────────────────────────┘
                             │
                       HTTP / SSE
                             │
                             ▼
┌─────────────────────────────────────────────────────────────┐
│                    APPLICATION LAYER                        │
│                                                             │
│                     FastAPI Backend                         │
│                            │                                │
│              Authentication & Session Management            │
│                            │                                │
│                Tenant Context & RBAC Engine                  │
│                            │                                │
│                    Business Services                        │
│             ┌──────────────┼──────────────┐                 │
│             ▼              ▼              ▼                 │
│         Documents      Knowledge       AI Chat               │
│         Management      Bases         & Retrieval            │
│             │              │              │                 │
│             └──────────────┼──────────────┘                 │
│                            │                                │
│                     SQLAlchemy 2                            │
└──────────────┬─────────────┼────────────────┬────────────────┘
               │             │                │
               ▼             ▼                ▼
┌────────────────────┐ ┌──────────────┐ ┌──────────────────────┐
│   DATA LAYER       │ │ ASYNC QUEUE  │ │  VECTOR DATABASE     │
│                    │ │              │ │                      │
│   PostgreSQL 16    │ │ Redis 7      │ │     ChromaDB         │
│                    │ │              │ │                      │
│ Users              │ │ ARQ Jobs     │ │ Embeddings           │
│ Workspaces         │ │              │ │ Document Chunks      │
│ Memberships        │ └──────┬───────┘ │ Source Metadata       │
│ Knowledge Bases    │        │         └──────────▲───────────┘
│ Documents          │        ▼                    │
│ Conversations      │ ┌────────────────────┐      │
│ Messages           │ │  ARQ WORKER        │      │
│ Audit Logs         │ │                    │      │
│ Provider Settings  │ │ Document Retrieval │      │
│                    │ │ Text Extraction    │      │
└────────────────────┘ │ Chunking           │      │
                       │ Embedding Creation │──────┘
┌────────────────────┐ │ Indexing           │
│ OBJECT STORAGE     │ └────────────────────┘
│                    │
│ MinIO / S3         │
│                    │
│ Original Documents │
│ Private File Access│
└────────────────────┘

              DOCUMENT INGESTION PIPELINE

 Document Upload
       │
       ▼
 FastAPI Validation
       │
       ├──────► Private S3 / MinIO Storage
       │
       ├──────► PostgreSQL Metadata
       │
       ▼
 Redis Job Queue
       │
       ▼
 ARQ Background Worker
       │
       ▼
 Document Text Extraction
 (PDF / DOCX / PPTX / TXT / CSV / XLSX / HTML / JSON)
       │
       ▼
 Text Chunking & Metadata Extraction
       │
       ▼
 Embedding Generation
       │
       ▼
 ChromaDB Vector Index
       │
       ▼
 Document Status → READY


                RAG CHAT PIPELINE

 User Question
       │
       ▼
 Next.js Chat Interface
       │
       ▼
 FastAPI Chat Endpoint
       │
       ▼
 Session / Tenant / KB Permission Validation
       │
       ▼
 Query Embedding & Semantic Similarity Search
       │
       ▼
 ChromaDB Retrieval
 (Tenant + Knowledge Base Filters)
       │
       ▼
 Relevant Document Chunks
       │
       ▼
 Context Construction
       │
       ▼
 Configured LLM Provider
       │
       ▼
 Generated Answer + Source References
       │
       ▼
 Server-Sent Events (SSE) Streaming
       │
       ▼
 Next.js Chat UI
       │
       ▼
 Persist Messages, Citations & Usage


                SECURITY BOUNDARIES

  • Tenant-scoped data access and RBAC
  • Argon2 password hashing
  • HttpOnly cookie-based sessions
  • Refresh-token rotation and revocation
  • Encrypted AI provider credentials
  • Private S3-compatible object storage
  • Knowledge-base-level retrieval permissions
  • Tenant and knowledge-base scoped vector search`,

  previewType: "rag-pipeline",

  tech: [
    "Next.js 15",
    "React 19",
    "TypeScript",
    "Tailwind CSS 4",
    "Python 3.12",
    "FastAPI",
    "PostgreSQL 16",
    "SQLAlchemy 2",
    "Alembic",
    "Redis 7",
    "ARQ",
    "ChromaDB",
    "LangChain",
    "OpenAI-Compatible APIs",
    "MinIO",
    "S3-Compatible Storage",
    "Docker",
    "Server-Sent Events",
  ],

  highlights: [
    "Designed a multi-tenant architecture with workspace isolation, membership management, role-based permissions, and knowledge-base-level access controls",

    "Implemented an asynchronous document ingestion pipeline using Redis and ARQ to process uploads independently of API requests",

    "Built a complete RAG pipeline covering document extraction, intelligent text chunking, embedding generation, vector indexing, and semantic retrieval",

    "Integrated ChromaDB for similarity search with tenant and knowledge-base scoped metadata filtering",

    "Developed source-grounded AI conversations with streaming responses and document-level citations",

    "Implemented configurable workspace-level LLM and embedding providers through OpenAI-compatible endpoints",

    "Built secure authentication with Argon2 password hashing, HttpOnly cookies, refresh-token rotation, and session revocation",

    "Implemented encrypted AI provider credentials to protect sensitive API keys stored in PostgreSQL",

    "Integrated private S3-compatible object storage using MinIO for original document storage and signed download URLs",

    "Developed document lifecycle management with asynchronous indexing status, retry handling, and document version management",

    "Implemented workspace collaboration with member invitations, audit history, usage analytics, and platform administration",

    "Containerized the application infrastructure with Docker Compose, orchestrating PostgreSQL, Redis, ChromaDB, MinIO, API, worker, and frontend services",
  ],

  links: {
    github: "https://github.com/parasnikum/Lumix-AI",
    live: "https://lumix-ai-gamma.vercel.app",
  },
},
 {
    slug: "mc-server-status-tracker",
    name: "MC Server Status Tracker",
    tagline: "Real-time Minecraft server status tracking via Discord bot",
    category: "Real-Time",
    year: "2025",
    status: "Shipped",
    impact: "Sub-second server polling & live Discord embed status updates",
    description:
      "A dedicated Discord bot that tracks Minecraft game servers through slash commands, sampling socket ping latency, online player counts, version details, and MOTD updates directly inside Discord channels.",
    image: "/projects/mc-tracker/mc-tracker.png",
    images: [
      "/projects/mc-tracker/mc-tracker.png",
      "/projects/mc-tracker/commands.png",
      "/projects/mc-tracker/preview.png",
      "/projects/mc-tracker/config.png",
    ],
    role: "Developer: Built the TCP protocol handshake client, Discord bot command integration, and live embed telemetry renderer.",
    architectureSummary:
      "Discord Slash Command → Scheduled TCP Handshake → SLP Server Query → Telemetry Normalizer → Live Discord Embed Update",
    architectureImage: "/projects/mc-tracker/mc-tracker.png",
    architectureDiagram: `MC Status Tracker Flow:
┌───────────────────────────────┐
│ Discord Guild / User Command  │ (/server add, /server dashboard, /server refresh)
└───────────────┬───────────────┘
                │ Slash Command Dispatch
                ▼
┌───────────────────────────────┐
│ discord.js Gateway Client     │ ── Validates role permissions & active guild configurations
└───────────────┬───────────────┘
                │
                ▼
┌───────────────────────────────┐
│ Async TCP SLP Handshake Engine│ ── Connects to Minecraft server socket
│  - VarInt Protocol Packaging  │
│  - Handshake Packet (0x00)    │
│  - Status Request Packet      │
└───────────────┬───────────────┘
                │
                ▼
┌───────────────────────────────┐
│ JSON Payload Response Decoder │ ── Parses: Players Online/Max, Latency (ms), MOTD, Favicon, Version
└───────────────┬───────────────┘
                │
                ▼
┌───────────────────────────────┐
│ Dynamic Discord Embed Engine  │ ── Updates dashboard embed with real-time colored status & ping meters
└───────────────────────────────┘`,
    previewType: "server-monitor",
    tech: [
      "Node.js",
      "discord.js",
      "TCP Sockets",
      "Minecraft SLP Protocol",
      "Tailwind CSS",
    ],
    highlights: [
      "Low-overhead native TCP socket handshake implementation for SLP queries",
      "TCP status queries with latency, player-count and version parsing",
      "Rich Discord embeds showcasing player counts, MOTD, ping, and server version",
      "Intuitive slash command dashboard (/server add, /server remove, /server dashboard, /server refresh) for adding and managing monitored servers",
      "Granular access control using /server permissions add, remove, and list for whitelisting roles and users",
      "Clean and modular event-driven bot architecture",
    ],
    links: {
      github: "https://github.com/parasnikum/Mc-Server-Status-Tracker",
      live: null,
    },
  },

];

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

export function getAdjacentProjects(slug: string): {
  prev: Project | null;
  next: Project | null;
} {
  const index = projects.findIndex((p) => p.slug === slug);
  return {
    prev: index > 0 ? projects[index - 1] : null,
    next: index < projects.length - 1 ? projects[index + 1] : null,
  };
}
