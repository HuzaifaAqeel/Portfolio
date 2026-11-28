/**
 * Portfolio data for Muhammad Huzaifa Aqeel.
 * Every UI surface (Explorer grid, search, project windows) is generated from here.
 * All projects, roles and skills below are taken from his resumes and public GitHub repos.
 * The GHL folder items are the GoHighLevel builds he confirmed on 2026-11-28 from his
 * Notion portfolio list (Areej Fatima portfolio page), with their live preview links.
 * No client outcome is claimed unless it is stated in those sources.
 */

export interface Project {
  id: string;
  title: string;
  category: CategoryId;
  year: string;
  tagline: string;
  description: string;
  problem: string;
  solution: string;
  technologies: string[];
  role: string;
  features: string[];
  result: string;
  tags: string[];
  screenshots: string[];
  liveUrl?: string;
  /** A URL that can actually be embedded as a live preview (iframe). Only
   * set when the site is verified live and does not block framing. Code-only
   * projects have no previewUrl - their window shows their real README
   * instead, never a mock screenshot. */
  previewUrl?: string;
  /** Captured homepage screenshot, used only when the site itself blocks
   * embedding (X-Frame-Options / frame-ancestors) so its window still shows
   * the actual site visibly instead of a blank frame. */
  previewImage?: string;
  /** Preview-only window (no header/details below), 90% zoom, hero tile -
   * the WordPress-folder treatment, also used for the new web sites. */
  previewOnly?: boolean;
  /** Captured hero-section screenshot shown as the tile thumbnail in the
   * WordPress folder (Explorer) - the actual site's homepage top. */
  thumbImage?: string;
  /** Extra screenshots shown below the main preview in the project window
   * (GHL workflow items that have more than one screenshot on the Notion
   * page). Distinct from screenshots, which are caption labels. */
  extraImages?: string[];
  caseStudyUrl?: string;
  githubUrl?: string;
  featured?: boolean;
}

export type CategoryId =
  | "web"
  | "wordpress"
  | "ai"
  | "ghl"
  | "finance"
  | "uiux"
  | "marketing"
  | "data"
  | "business"
  | "other";

export interface Category {
  id: CategoryId;
  name: string;
  blurb: string;
}

export const owner = {
  name: "Muhammad Huzaifa Aqeel",
  title: "Full-Stack Web Developer & AI Agentic Developer",
  location: "Rawalpindi, Pakistan, working worldwide",
  experience: "2022 - Present · Web & AI development",
  email: "huzaifaa.aqeel@gmail.com",
  phone: "+92 330 5979548",
  linkedin: "https://www.linkedin.com/in/ai-huzaifa-aqeel",
  github: "https://github.com/HuzaifaAqeel",
  portfolio: "https://heylink.me/huzaifaaqeel",
  whatsapp: "https://wa.me/923305979548",
  intro:
    "I build full-stack web products and AI agent systems that people can actually use: React and TypeScript front ends, Node.js APIs, and LLM agents with retrieval, tools and guardrails, shipped end to end from requirements to deployment.",
  bio: "I started building websites at the Rawalpindi Institute of Technology, then worked full-time at Aridian Array Software Society on MERN client and in-house projects, and have freelanced in web and AI since 2023. Alongside that I trained as an AI Agentic Engineer at PIAIC, worked in AI automation at Robox AI, built agents for international clients, and worked remotely at CyberGrabs. I am also the founder of TheHexaSystem, my AI automation agency. My work sits where web, AI and client delivery meet: clear requirements, clean code, and systems that keep working after launch.",
  specializations: [
    "Full-stack React & TypeScript products with Node.js / Express APIs",
    "AI agents, multi-agent orchestration and RAG with hybrid search",
    "WordPress, WooCommerce and Elementor sites, themes and migrations",
    "AI automation, workflows, GoHighLevel funnels and client systems",
    "Deployment on Vercel and Render, GitHub, Docker and CI basics",
  ],
};

export const categories: Category[] = [
  { id: "web", name: "Web Development", blurb: "Full-stack sites, dashboards, landing pages and portals" },
  { id: "wordpress", name: "WordPress", blurb: "Client websites, each with a live preview" },
  { id: "ai", name: "AI & Automation", blurb: "Agents, RAG assistants, voice pipelines and workflow automation" },
  { id: "ghl", name: "GHL", blurb: "GoHighLevel funnels, workflows and client systems" },
];

export const projects: Project[] = [
  {
    id: "thehexasystem",
    title: "TheHexaSystem - AI Automation Agency",
    category: "web",
    year: "2025",
    tagline: "Founder-built agency site for AI automation, voice agents and funnels",
    description:
      "TheHexaSystem is Huzaifa's own AI automation agency. The site presents its services, process, pricing calculator, booking and FAQ, and is built as a large TanStack Start front end with a full design-system component library.",
    problem:
      "An agency needs one place that explains what it does, how it works, what it costs and how to book - without a generic template look.",
    solution:
      "Built the site as a complete product: service pages, a ten-service menu, a workflow section, a calculator, booking requests and an SEO foundation (sitemap, robots, llms.txt, JSON-LD and canonicals), with no invented metrics, ratings or prices.",
    technologies: ["React", "TypeScript", "TanStack Start", "Tailwind CSS", "Vercel", "Resend"],
    role: "Founder and sole developer - design, build, SEO foundation and deployment.",
    features: [
      "Service, process, calculator, booking and FAQ sections",
      "Design-system component library and mega-menu navigation",
      "Styled enquiry and call-request emails (Resend, visitor as reply-to)",
      "Calendar submissions kept as requests, not confirmed bookings",
    ],
    result:
      "Live as a complete agency site at thehexasystems.com, with its codebase maintained on GitHub.",
    tags: ["agency", "ai automation", "tanstack", "react", "web"],
    screenshots: ["Home and services", "Process section", "Calculator and booking"],
    liveUrl: "https://thehexasystems.com",
    previewUrl: "https://thehexasystems.com",
    thumbImage: "/thumb-hexa.jpg",
    previewOnly: true,
    githubUrl: "https://github.com/HuzaifaAqeel/TheHexaSystem",
    featured: true,
  },
  {
    id: "multi-agent-orchestration",
    title: "Multi-Agent Orchestration Platform",
    category: "ai",
    year: "2025",
    tagline: "Reliability-first multi-agent platform on an 18-node LangGraph graph",
    description:
      "A multi-agent platform with supervisor routing, shared state and human-in-the-loop plan approval, built so long-running agent workflows complete safely and observably.",
    problem:
      "Multi-agent work fails quietly: a bad tool call or an unchecked plan can derail a whole run.",
    solution:
      "Built an 18-node LangGraph graph with supervisor routing, retry policies, structured outputs and tool-use guardrails, plus a sandboxed coding agent, evals and deployment.",
    technologies: ["Python", "LangGraph", "LangChain", "MCP", "A2A protocol"],
    role: "Designer and builder - orchestration, guardrails, evals and deployment.",
    features: [
      "Supervisor routing with shared state and HITL plan approval",
      "Retry policies and structured outputs for long runs",
      "Tool-use guardrails and evidence adjudication",
      "Sandboxed coding agent, evals and deployment",
    ],
    result:
      "Shipped as a complete open-source platform on GitHub, used as a reference for reliable agent work.",
    tags: ["agents", "langgraph", "orchestration", "python", "ai"],
    screenshots: ["Agent graph", "HITL approval", "Run timeline"],
    githubUrl: "https://github.com/HuzaifaAqeel/Multi-Agent-Orchestration",
    featured: true,
  },
  {
    id: "hybrid-rag-lab",
    title: "Hybrid RAG Lab",
    category: "ai",
    year: "2025",
    tagline: "BM25 + Milvus dense retrieval, fused with RRF and reranked",
    description:
      "An experimental RAG lab that fuses BM25 lexical search with Milvus dense-vector retrieval via Reciprocal Rank Fusion, adds a cross-encoder reranker, and compares results side by side in Streamlit.",
    problem:
      "Keyword search misses meaning and dense search misses exact terms, so either alone gives weak answers.",
    solution:
      "Combined both retrievers with RRF fusion and cross-encoder reranking, then benchmarked chunking strategies and top-k settings to find the accuracy and latency sweet spot for production Q&A.",
    technologies: ["Python", "BM25", "Milvus", "Reciprocal Rank Fusion", "Cross-encoder reranking", "LangChain", "Streamlit", "Gemini"],
    role: "Designer and builder - retrieval design, benchmarking and UI.",
    features: [
      "BM25 + Milvus hybrid retrieval with RRF fusion",
      "Cross-encoder reranking and side-by-side comparison",
      "Benchmarks across chunking strategies and top-k settings",
      "LangChain retriever interface for reuse",
    ],
    result:
      "Published on GitHub as a reusable hybrid-retrieval reference with measured retrieval trade-offs.",
    tags: ["rag", "hybrid search", "milvus", "reranking", "ai"],
    screenshots: ["Retrieval comparison", "Reranker view", "Benchmark table"],
    githubUrl: "https://github.com/HuzaifaAqeel/Hybrid-RAG-Lab",
    featured: true,
  },
  {
    id: "agentic-text-to-sql",
    title: "Agentic Text-to-SQL",
    category: "ai",
    year: "2025",
    tagline: "One execute_sql tool, a frontier model, and self-correcting SQL",
    description:
      "A text-to-SQL agent that exposes a single execute_sql tool to a frontier model, explores the schema, writes SQL, self-corrects on errors, and is checked by an evaluation suite before execution.",
    problem:
      "Natural-language database questions usually produce plausible but wrong SQL, with no check before it runs.",
    solution:
      "Used schema-aware prompting, a single tool, self-correction on errors, SQL validation and a 50+ metric eval suite to catch bad queries before execution, with traces, scenarios and an MCP improvement loop.",
    technologies: ["Python", "LLM Agents", "SQL", "MCP", "Pydantic"],
    role: "Designer and builder - agent loop, validation and eval suite.",
    features: [
      "Single execute_sql tool with schema-aware prompting",
      "Self-correction on SQL errors",
      "SQL validation and 50+ correctness metrics",
      "Traces, scenarios and MCP improvement loop",
    ],
    result:
      "Published on GitHub with traces and an eval suite for text-to-SQL work.",
    tags: ["agents", "sql", "evaluation", "python", "ai"],
    screenshots: ["Agent trace", "SQL correction", "Eval report"],
    githubUrl: "https://github.com/HuzaifaAqeel/Agentic-Text-to-SQL",
  },
  {
    id: "mcp-framework",
    title: "MCP Framework (Python)",
    category: "ai",
    year: "2025",
    tagline: "Minimal, spec-faithful framework for MCP servers and clients",
    description:
      "A minimal Python framework for building Model Context Protocol servers and clients: tools, resources and prompts over a standard transport, including a codebase MCP server that turns any codebase into a queryable knowledge base.",
    problem:
      "Agents need a standard way to call tools and read resources, and codebases need a standard way to be queried.",
    solution:
      "Built a spec-faithful MCP framework, then a codebase server on top of it with tree-sitter parsing, hybrid BM25 + vector retrieval, reranking and citations.",
    technologies: ["Python", "Model Context Protocol", "Tree-sitter", "BM25", "Vector retrieval"],
    role: "Designer and builder - framework and codebase server.",
    features: [
      "MCP tools, resources and prompts over standard transport",
      "Codebase server with tree-sitter parsing",
      "Hybrid retrieval with reranking and citations",
      "Minimal, documented, reusable design",
    ],
    result:
      "Published on GitHub as a reusable MCP building block for coding agents.",
    tags: ["mcp", "python", "open source", "agents"],
    screenshots: ["MCP server", "Codebase query", "Citation view"],
    githubUrl: "https://github.com/HuzaifaAqeel/MCP-Framework-Python",
  },
  {
    id: "pathfinder-ai",
    title: "Pathfinder AI - Career Guidance Platform",
    category: "web",
    year: "2025",
    tagline: "Careers, learning roadmaps, resume analysis, jobs and an AI coach",
    description:
      "A full-stack platform that helps users discover careers, build learning roadmaps, analyze resumes, find jobs and chat with an AI career coach, built as a pnpm monorepo.",
    problem:
      "Career guidance is scattered across job boards, resume tools and courses, with no single guided path.",
    solution:
      "Architected a pnpm monorepo with a React front end, a dedicated Express API server, and a shared API-spec package with code-generated, type-safe hooks and Zod schemas.",
    technologies: ["React", "TypeScript", "Node.js", "Express", "Zod", "pnpm monorepo"],
    role: "Full-stack developer - architecture, front end, API and type-safe hooks.",
    features: [
      "Career discovery and learning roadmaps",
      "Resume analysis and job search",
      "AI career coach chat",
      "Code-generated, type-safe API hooks with Zod schemas",
    ],
    result:
      "Built as a complete full-stack product on GitHub, from architecture to deployment-ready code.",
    tags: ["full-stack", "react", "node", "careers", "web"],
    screenshots: ["Career discovery", "Roadmap view", "AI coach"],
    githubUrl: "https://github.com/HuzaifaAqeel/Pathfinder",
  },
  {
    id: "wizards-detailing",
    title: "Wizards Detailing - Business Website & Platform",
    category: "web",
    year: "2025",
    tagline: "Car detailing business site with services, booking and admin",
    description:
      "An end-to-end website for a car detailing business with service listings, booking flows and an admin management area, with a polished, accessible UI.",
    problem:
      "A service business needs bookings and service information in one place, with an admin view it can actually manage.",
    solution:
      "Built the Express back end with modular routes and middleware (auth, validation, error handling) and a PostgreSQL data layer, plus a Radix/shadcn UI with React Hook Form and schema validation, deployed on Vercel.",
    technologies: ["React", "TypeScript", "Tailwind CSS", "shadcn/ui", "Express", "PostgreSQL", "Vercel"],
    role: "Full-stack developer - front end, back end, booking flows and deployment.",
    features: [
      "Service listings and booking flows",
      "Admin management area",
      "Modular Express routes with auth and validation",
      "PostgreSQL data layer and Vercel deployment",
    ],
    result:
      "Delivered as a complete business website and platform on GitHub.",
    tags: ["business", "booking", "react", "postgres", "web"],
    screenshots: ["Services page", "Booking flow", "Admin area"],
    githubUrl: "https://github.com/HuzaifaAqeel/Wizards-Detailing",
  },
  {
    id: "aura-robot",
    title: "AURA Robot System - Face-Recognition Attendance",
    category: "web",
    year: "2025",
    tagline: "University attendance with face recognition and a web admin panel",
    description:
      "A university attendance and information system combining a face-recognition service with a full web admin panel, including a kiosk-mode face-scanner interface.",
    problem:
      "Manual attendance is slow, error-prone and hard to audit across students, teachers and timetables.",
    solution:
      "Built an admin panel with secure login, student face enrollment, and teacher, subject and timetable management, plus a kiosk-mode scanner interface.",
    technologies: ["JavaScript", "Python", "Node.js", "Face recognition"],
    role: "Full-stack developer - admin panel, enrollment and kiosk interface.",
    features: [
      "Secure login and student face enrollment",
      "Teacher, subject and timetable management",
      "Kiosk-mode face-scanner interface",
      "Attendance records in a web admin panel",
    ],
    result:
      "Built as a complete attendance system on GitHub, from scanner to admin panel.",
    tags: ["face recognition", "attendance", "admin", "web"],
    screenshots: ["Admin panel", "Face enrollment", "Kiosk scanner"],
    githubUrl: "https://github.com/HuzaifaAqeel/Aura-Bot",
  },
  {
    id: "multipdf-rag-chatbot",
    title: "MultiPDF RAG Chatbot",
    category: "ai",
    year: "2024",
    tagline: "Chat with multiple PDFs, with citations per document",
    description:
      "A Streamlit RAG chatbot that lets users upload multiple PDFs, chunk and embed them with FAISS, and ask questions answered by Gemini with per-document citations.",
    problem:
      "Answers from long PDFs are hard to trust when you cannot see which document they came from.",
    solution:
      "Used PyPDF2 extraction, LangChain chunking, FAISS retrieval and Gemini, with citations back to each source document.",
    technologies: ["Python", "Streamlit", "LangChain", "FAISS", "Gemini", "PyPDF2"],
    role: "Designer and builder - extraction, retrieval, chat and citations.",
    features: [
      "Multiple PDF upload and chat",
      "LangChain chunking and FAISS retrieval",
      "Gemini answers with per-document citations",
      "Streamlit interface for non-technical users",
    ],
    result:
      "Published on GitHub as a complete, reusable PDF chat product.",
    tags: ["rag", "pdf", "gemini", "faiss", "ai"],
    screenshots: ["PDF upload", "Chat with citations", "Document view"],
    githubUrl: "https://github.com/HuzaifaAqeel/MultiPDF-RAG-Chatbot",
  },
  {
    id: "youtuberag",
    title: "YoutubeRAG - Chat with YouTube Videos",
    category: "ai",
    year: "2024",
    tagline: "Paste a YouTube link or upload, get the transcript, then ask questions",
    description:
      "A Streamlit app that takes a YouTube link or upload, gets the transcript, and lets users chat with the video content via Gemini.",
    problem:
      "Long videos are hard to search: you want the answer, not to rewatch the whole thing.",
    solution:
      "Built transcript extraction plus a Gemini chat layer over the transcript, so questions are answered from the video itself.",
    technologies: ["Python", "Streamlit", "Gemini", "YouTube transcripts"],
    role: "Designer and builder - transcript pipeline and chat.",
    features: [
      "YouTube link and upload support",
      "Transcript extraction",
      "Gemini chat over video content",
      "Streamlit interface",
    ],
    result:
      "Published on GitHub as a complete video-chat product.",
    tags: ["youtube", "rag", "gemini", "streamlit", "ai"],
    screenshots: ["Video input", "Transcript view", "Chat"],
    githubUrl: "https://github.com/HuzaifaAqeel/YoutubeRAG",
  },
  {
    id: "realtime-voice-assistant",
    title: "Realtime Voice Assistant",
    category: "ai",
    year: "2025",
    tagline: "Voice pipeline: VAD, Groq Whisper, Llama responses, ElevenLabs speech",
    description:
      "A realtime voice assistant pipeline with microphone voice activity detection, Groq Whisper transcription, Llama responses and ElevenLabs speech, built for low-latency conversation.",
    problem:
      "Voice assistants feel slow when transcription, reasoning and speech are not streamed as one pipeline.",
    solution:
      "Wired VAD, streaming Whisper transcription, Llama reasoning and ElevenLabs TTS into a single low-latency conversational loop.",
    technologies: ["Python", "Groq Whisper", "Llama", "ElevenLabs", "Voice Activity Detection"],
    role: "Designer and builder - voice pipeline and conversational loop.",
    features: [
      "Microphone VAD and streaming transcription",
      "Llama responses over the live transcript",
      "ElevenLabs speech output",
      "Low-latency conversational design",
    ],
    result:
      "Published on GitHub as a complete realtime voice pipeline.",
    tags: ["voice", "whisper", "llama", "ai"],
    screenshots: ["Voice interface", "Transcript stream", "Response loop"],
    githubUrl: "https://github.com/HuzaifaAqeel/Realtime-Voice-Assistant",
  },
  {
    id: "agent-red-team-eval",
    title: "Agent Red-Team Eval",
    category: "ai",
    year: "2025",
    tagline: "280+ prompt-injection and tool-exfiltration probes for AI agents",
    description:
      "A red-team security evaluation harness for AI agents with 280+ prompt-injection and tool-exfiltration probes, a synthetic gateway and CI-ready reports.",
    problem:
      "Agents that use tools can be tricked into leaking data or taking unsafe actions, and teams need a repeatable way to test that.",
    solution:
      "Built a probe harness with a synthetic gateway and CI-ready reports, so agent safety can be tested the same way on every change.",
    technologies: ["Python", "Agent evaluation", "Prompt injection testing", "CI reporting"],
    role: "Designer and builder - probes, gateway and reports.",
    features: [
      "280+ injection and exfiltration probes",
      "Synthetic gateway for safe testing",
      "CI-ready evaluation reports",
      "Repeatable agent safety checks",
    ],
    result:
      "Published on GitHub as a reusable agent-safety evaluation harness.",
    tags: ["evaluation", "safety", "red-team", "agents", "ai"],
    screenshots: ["Probe suite", "Gateway view", "Eval report"],
    githubUrl: "https://github.com/HuzaifaAqeel/Agent-Red-Team-Eval",
  },
  // WordPress folder sites, from Huzaifa's HeyLink (heylink.me/huzaifa.aqeel)
  // and the picture he sent 2026-11-04. Each one is shown with its live
  // preview (previewUrl) - no invented build details: problem/solution are
  // kept generic because the specific scope per site was not stated.
  {
    id: "wp-halohouse",
    title: "HaloHouse",
    category: "wordpress",
    year: "Client work",
    tagline: "Smarter Marketing. More Leads. Real Growth.",
    description:
      "HaloHouse agency website, listed on Huzaifa's HeyLink. Shown here with its live preview. Open it from the preview bar to explore the full site.",
    problem: "A business website, listed in Huzaifa's WordPress portfolio.",
    solution: "Shown here with its live preview. Open the site from the preview bar to explore it in full.",
    technologies: ["WordPress", "Elementor"],
    role: "WordPress client site in Huzaifa's portfolio.",
    features: ["Live website preview above", "Open live site from the preview bar"],
    result: "Live at halohouse.agency, shown here with its live preview.",
    tags: ["wordpress", "agency", "marketing", "web"],
    screenshots: [],
    liveUrl: "https://halohouse.agency",
    previewUrl: "https://halohouse.agency",
    thumbImage: "/thumb-halohouse.jpg",
    previewOnly: true,
  },
  {
    id: "wp-buzful",
    title: "Buzful",
    category: "wordpress",
    year: "Client work",
    tagline: "Client website listed on Huzaifa's HeyLink.",
    description:
      "Buzful website, listed on Huzaifa's HeyLink. Shown here with its live preview - the site currently shows a Coming Soon page.",
    problem: "A business website, listed in Huzaifa's WordPress portfolio.",
    solution: "Shown here with its live preview. Open the site from the preview bar to explore it in full.",
    technologies: ["WordPress"],
    role: "WordPress client site in Huzaifa's portfolio.",
    features: ["Live website preview above", "Open live site from the preview bar"],
    result: "Live at www.buzful.com (currently showing a Coming Soon page), shown here with its live preview.",
    tags: ["wordpress", "web"],
    screenshots: [],
    liveUrl: "https://www.buzful.com/",
    previewUrl: "https://www.buzful.com/",
    thumbImage: "/thumb-buzful.jpg",
    previewOnly: true,
  },
  {
    id: "wp-aarecovery",
    title: "AA Recovery and Transport",
    category: "wordpress",
    year: "Client work",
    tagline: "Recovery and transport services website.",
    description:
      "AA Recovery and Transport website, listed on Huzaifa's HeyLink. Shown here with its live preview.",
    problem: "A business website, listed in Huzaifa's WordPress portfolio.",
    solution: "Shown here with its live preview. Open the site from the preview bar to explore it in full.",
    technologies: ["WordPress"],
    role: "WordPress client site in Huzaifa's portfolio.",
    features: ["Live website preview above", "Open live site from the preview bar"],
    result: "Live at aarecoveryandtransport.com, shown here with its live preview.",
    tags: ["wordpress", "transport", "web"],
    screenshots: [],
    liveUrl: "https://aarecoveryandtransport.com",
    previewUrl: "https://aarecoveryandtransport.com",
    thumbImage: "/thumb-aarecovery.jpg",
    previewOnly: true,
  },
  {
    id: "wp-assignmentmakerpro",
    title: "Assignment Maker Pro",
    category: "wordpress",
    year: "Client work",
    tagline: "Assignment services website.",
    description:
      "Assignment Maker Pro website, listed on Huzaifa's HeyLink. Shown here with its live preview.",
    problem: "A business website, listed in Huzaifa's WordPress portfolio.",
    solution: "Shown here with its live preview. Open the site from the preview bar to explore it in full.",
    technologies: ["WordPress"],
    role: "WordPress client site in Huzaifa's portfolio.",
    features: ["Live website preview above", "Open live site from the preview bar"],
    result: "Live at assignmentmakerpro.com, shown here with its live preview.",
    tags: ["wordpress", "web"],
    screenshots: [],
    liveUrl: "https://assignmentmakerpro.com",
    previewUrl: "https://assignmentmakerpro.com",
    thumbImage: "/thumb-assignmentmakerpro.jpg",
    previewOnly: true,
  },
  {
    id: "wp-celestialspring",
    title: "Celestial Spring Real Estate",
    category: "wordpress",
    year: "Client work",
    tagline: "Real estate website.",
    description:
      "Celestial Spring Real Estate website, listed on Huzaifa's HeyLink. Shown here with its live preview.",
    problem: "A business website, listed in Huzaifa's WordPress portfolio.",
    solution: "Shown here with its live preview. Open the site from the preview bar to explore it in full.",
    technologies: ["WordPress"],
    role: "WordPress client site in Huzaifa's portfolio.",
    features: ["Live website preview above", "Open live site from the preview bar"],
    result: "Live at celestialspringrealestate.com, shown here with its live preview.",
    tags: ["wordpress", "real estate", "web"],
    screenshots: [],
    liveUrl: "https://celestialspringrealestate.com",
    previewUrl: "https://celestialspringrealestate.com",
    thumbImage: "/thumb-celestialspring.jpg",
    previewOnly: true,
  },
  {
    id: "wp-gemuro",
    title: "Gemuro",
    category: "wordpress",
    year: "Client work",
    tagline: "Online store listed on Huzaifa's HeyLink.",
    description:
      "Gemuro online store, listed on Huzaifa's HeyLink. Note: this store runs on Shopify, not WordPress. It is included because Huzaifa listed it for this folder. Gemuro blocks embedding, so its preview here is a captured view of its real homepage.",
    problem: "A business website, listed in Huzaifa's portfolio.",
    solution: "Shown here with its live preview. Open the site from the preview bar to explore it in full.",
    technologies: ["Shopify"],
    role: "Client site in Huzaifa's portfolio.",
    features: ["Live website preview above", "Open live site from the preview bar"],
    result: "Live at gemuro.com, shown here with a captured view of its real homepage (the site blocks embedding).",
    tags: ["shopify", "ecommerce", "web"],
    screenshots: [],
    liveUrl: "https://gemuro.com",
    previewImage: "/preview-gemuro.jpg",
    thumbImage: "/thumb-gemuro.jpg",
    previewOnly: true,
  },
  {
    id: "wp-purejoy",
    title: "Pure Joy",
    category: "wordpress",
    year: "Client work",
    tagline: "Pure Joy website (purejoy.pk).",
    description:
      "Pure Joy website, listed on Huzaifa's HeyLink. Pure Joy blocks embedding, so its preview here is a captured view of its real homepage.",
    problem: "A business website, listed in Huzaifa's WordPress portfolio.",
    solution: "Shown here with its live preview. Open the site from the preview bar to explore it in full.",
    technologies: ["WordPress"],
    role: "WordPress client site in Huzaifa's portfolio.",
    features: ["Live website preview above", "Open live site from the preview bar"],
    result: "Live at www.purejoy.pk, shown here with a captured view of its real homepage (the site blocks embedding).",
    tags: ["wordpress", "web"],
    screenshots: [],
    liveUrl: "https://www.purejoy.pk",
    previewImage: "/preview-purejoy.jpg",
    thumbImage: "/thumb-purejoy.jpg",
    previewOnly: true,
  },
  {
    id: "wp-apkshop",
    title: "APK Shop",
    category: "wordpress",
    year: "Client work",
    tagline: "APK Shop website (apkshop.com.pk).",
    description:
      "APK Shop website, listed on Huzaifa's HeyLink. Shown here with its live preview - the site currently shows an Account Suspended page.",
    problem: "A business website, listed in Huzaifa's WordPress portfolio.",
    solution: "Shown here with its live preview. Open the site from the preview bar to explore it in full.",
    technologies: ["Website"],
    role: "Client site in Huzaifa's portfolio.",
    features: ["Live website preview above", "Open live site from the preview bar"],
    result: "Live at apkshop.com.pk (currently showing an Account Suspended page), shown here with its live preview.",
    tags: ["web"],
    screenshots: [],
    liveUrl: "https://apkshop.com.pk",
    previewUrl: "https://apkshop.com.pk",
    thumbImage: "/thumb-apkshop.jpg",
    previewOnly: true,
  },
  {
    id: "wp-endurapaint",
    title: "Endura Paint",
    category: "wordpress",
    year: "Client work",
    tagline: "Leading manufacturer of epoxy and polyurethane.",
    description:
      "Endura Paint website, listed on Huzaifa's HeyLink. Shown here with its live preview.",
    problem: "A business website, listed in Huzaifa's WordPress portfolio.",
    solution: "Shown here with its live preview. Open the site from the preview bar to explore it in full.",
    technologies: ["WordPress"],
    role: "WordPress client site in Huzaifa's portfolio.",
    features: ["Live website preview above", "Open live site from the preview bar"],
    result: "Live at www.endurapaint.com, shown here with its live preview.",
    tags: ["wordpress", "manufacturing", "web"],
    screenshots: [],
    liveUrl: "https://www.endurapaint.com",
    previewUrl: "https://www.endurapaint.com",
    thumbImage: "/thumb-endurapaint.jpg",
    previewOnly: true,
  },
  {
    id: "wp-guardiannw",
    title: "Guardian NorthWest",
    category: "wordpress",
    year: "Client work",
    tagline: "Guardian NorthWest website.",
    description:
      "Guardian NorthWest website, listed on Huzaifa's HeyLink. Shown here with its live preview.",
    problem: "A business website, listed in Huzaifa's WordPress portfolio.",
    solution: "Shown here with its live preview. Open the site from the preview bar to explore it in full.",
    technologies: ["WordPress"],
    role: "WordPress client site in Huzaifa's portfolio.",
    features: ["Live website preview above", "Open live site from the preview bar"],
    result: "Live at guardiannw.uk, shown here with its live preview.",
    tags: ["wordpress", "web"],
    screenshots: [],
    liveUrl: "https://guardiannw.uk",
    previewUrl: "https://guardiannw.uk",
    thumbImage: "/thumb-guardiannw.jpg",
    previewOnly: true,
  },
  {
    id: "wp-texastulsa",
    title: "Texas Tulsa Connection",
    category: "wordpress",
    year: "Client work",
    tagline: "Your Ultimate Shopping Destination.",
    description:
      "Texas Tulsa Connection website, listed on Huzaifa's HeyLink. Shown here with its live preview.",
    problem: "A business website, listed in Huzaifa's WordPress portfolio.",
    solution: "Shown here with its live preview. Open the site from the preview bar to explore it in full.",
    technologies: ["WordPress"],
    role: "WordPress client site in Huzaifa's portfolio.",
    features: ["Live website preview above", "Open live site from the preview bar"],
    result: "Live at texastulsaconnection.com, shown here with its live preview.",
    tags: ["wordpress", "ecommerce", "web"],
    screenshots: [],
    liveUrl: "https://texastulsaconnection.com",
    previewUrl: "https://texastulsaconnection.com",
    thumbImage: "/thumb-texastulsa.jpg",
    previewOnly: true,
  },
  // Web Development folder sites, added 2026-11-11 at Huzaifa's request.
  // Each one is shown with its live preview, the same treatment as the
  // WordPress folder: preview-only window, 90% zoom, hero tile thumbnail.
  // No invented build details - problem/solution are kept generic.
  {
    id: "web-clubxh13",
    title: "Club X",
    category: "web",
    year: "Client work",
    tagline: "24/7 Gym, Snooker & Games in H-13 Islamabad.",
    description:
      "Club X website, listed by Huzaifa for the Web Development folder. Shown here with its live preview.",
    problem: "A business website, listed in Huzaifa's Web Development portfolio.",
    solution: "Shown here with its live preview. Open the site from the preview bar to explore it in full.",
    technologies: ["Website"],
    role: "Client site in Huzaifa's portfolio.",
    features: ["Live website preview above", "Open live site from the preview bar"],
    result: "Live at clubxh13.com, shown here with its live preview.",
    tags: ["web", "gym"],
    screenshots: [],
    liveUrl: "https://clubxh13.com/",
    previewUrl: "https://clubxh13.com/",
    previewOnly: true,
  },
  {
    id: "web-dishlens",
    title: "DishLens",
    category: "web",
    year: "Client work",
    tagline: "3D & AR Digital Menus for Restaurants.",
    description:
      "DishLens website, listed by Huzaifa for the Web Development folder. DishLens blocks embedding, so its preview here is a captured view of its real homepage.",
    problem: "A business website, listed in Huzaifa's Web Development portfolio.",
    solution: "Shown here with its live preview. Open the site from the preview bar to explore it in full.",
    technologies: ["Website"],
    role: "Client site in Huzaifa's portfolio.",
    features: ["Live website preview above", "Open live site from the preview bar"],
    result: "Live at dishlens.app, shown here with a captured view of its real homepage (the site blocks embedding).",
    tags: ["web", "ar", "restaurants"],
    screenshots: [],
    liveUrl: "https://dishlens.app/",
    previewImage: "/preview-dishlens.jpg",
    thumbImage: "/thumb-dishlens.jpg",
    previewOnly: true,
  },
  {
    id: "web-triminage",
    title: "Triminage",
    category: "web",
    year: "Client work",
    tagline: "AI-powered web and mobile products, end to end.",
    description:
      "Triminage website, listed by Huzaifa for the Web Development folder. Shown here with its live preview.",
    problem: "A business website, listed in Huzaifa's Web Development portfolio.",
    solution: "Shown here with its live preview. Open the site from the preview bar to explore it in full.",
    technologies: ["Website"],
    role: "Client site in Huzaifa's portfolio.",
    features: ["Live website preview above", "Open live site from the preview bar"],
    result: "Live at www.triminage.com, shown here with its live preview.",
    tags: ["web", "ai"],
    screenshots: [],
    liveUrl: "https://www.triminage.com/",
    previewUrl: "https://www.triminage.com/",
    thumbImage: "/thumb-triminage.jpg",
    previewOnly: true,
  },
  {
    id: "web-socialdirections",
    title: "Social Directions Agency",
    category: "web",
    year: "Client work",
    tagline: "Growing Client Revenue With Digital Marketing.",
    description:
      "Social Directions Agency website, listed by Huzaifa for the Web Development folder. Shown here with its live preview.",
    problem: "A business website, listed in Huzaifa's Web Development portfolio.",
    solution: "Shown here with its live preview. Open the site from the preview bar to explore it in full.",
    technologies: ["Website"],
    role: "Client site in Huzaifa's portfolio.",
    features: ["Live website preview above", "Open live site from the preview bar"],
    result: "Live at socialdirectionsagency.com, shown here with its live preview.",
    tags: ["web", "marketing", "agency"],
    screenshots: [],
    liveUrl: "https://socialdirectionsagency.com/",
    previewUrl: "https://socialdirectionsagency.com/",
    thumbImage: "/thumb-socialdirections.jpg",
    previewOnly: true,
  },
  {
    id: "web-recoverybuddy",
    title: "Recovery Buddy",
    category: "web",
    year: "Client work",
    tagline: "24/7 UK Towing & Vehicle Recovery.",
    description:
      "Recovery Buddy website, listed by Huzaifa for the Web Development folder. Shown here with its live preview.",
    problem: "A business website, listed in Huzaifa's Web Development portfolio.",
    solution: "Shown here with its live preview. Open the site from the preview bar to explore it in full.",
    technologies: ["Website"],
    role: "Client site in Huzaifa's portfolio.",
    features: ["Live website preview above", "Open live site from the preview bar"],
    result: "Live at recoverybuddy.co.uk, shown here with its live preview.",
    tags: ["web", "recovery"],
    screenshots: [],
    liveUrl: "https://recoverybuddy.co.uk/",
    previewUrl: "https://recoverybuddy.co.uk/",
    thumbImage: "/thumb-recoverybuddy.jpg",
    previewOnly: true,
  },
  {
    id: "web-rafold",
    title: "Rafold",
    category: "web",
    year: "Client work",
    tagline: "Crafted In Pure Leather | Slim Bifold Wallets.",
    description:
      "Rafold store, listed by Huzaifa for the Web Development folder. Shown here with its live preview.",
    problem: "A business website, listed in Huzaifa's Web Development portfolio.",
    solution: "Shown here with its live preview. Open the site from the preview bar to explore it in full.",
    technologies: ["Website"],
    role: "Client site in Huzaifa's portfolio.",
    features: ["Live website preview above", "Open live site from the preview bar"],
    result: "Live at rafold.com, shown here with its live preview.",
    tags: ["web", "ecommerce", "leather"],
    screenshots: [],
    liveUrl: "https://rafold.com/",
    previewUrl: "https://rafold.com/",
    thumbImage: "/thumb-rafold.jpg",
    previewOnly: true,
  },
  {
    id: "web-rippedgrandpa",
    title: "Ripped Grandpa",
    category: "web",
    year: "Client work",
    tagline: "The Physical Leadership Operating System for men over 40.",
    description:
      "Ripped Grandpa, the Physical Leadership Operating System for founders, executives and high-performing men over 40, with a private Physical Leadership Audit application. Listed by Huzaifa for the Web Development folder. Shown here with its live preview.",
    problem: "A business website, listed in Huzaifa's Web Development portfolio.",
    solution: "Shown here with its live preview. Open the site from the preview bar to explore it in full.",
    technologies: ["Website"],
    role: "Client site in Huzaifa's portfolio.",
    features: ["Live website preview above", "Open live site from the preview bar"],
    result: "Live at rippedgrandpa.com, shown here with its live preview.",
    tags: ["web", "fitness", "coaching"],
    screenshots: [],
    liveUrl: "https://www.rippedgrandpa.com/",
    previewUrl: "https://www.rippedgrandpa.com/",
    thumbImage: "/thumb-rippedgrandpa.jpg",
    previewOnly: true,
  },

  // GHL folder (2026-11-28): GoHighLevel builds from Huzaifa's Notion portfolio list.
  // Preview-only with hero tiles where a live preview or captured view exists;
  // workflow-only systems are detail entries, no invented build details.
  {
    id: "ghl-fitness",
    title: "Fitness Consultation Funnel",
    category: "ghl",
    year: "Client work",
    tagline: "GoHighLevel funnel for booking fitness consultations.",
    description:
      "Fitness consultation funnel, built in GoHighLevel. Shown here with its live preview.",
    problem: "A GoHighLevel funnel, listed in Huzaifa's GHL portfolio.",
    solution: "Shown here with its live preview. Open the site from the preview bar to explore it in full.",
    technologies: ["GoHighLevel"],
    role: "GoHighLevel funnel in Huzaifa's portfolio.",
    features: ["Live funnel preview above", "Open live site from the preview bar"],
    result: "Live GoHighLevel preview, shown here with its live preview.",
    tags: ["ghl", "funnel", "fitness"],
    screenshots: [],
    liveUrl: "https://app.gohighlevel.com/v2/preview/fruzBV6pXhx1dXXgYn4g?notrack=true",
    previewUrl: "https://app.gohighlevel.com/v2/preview/fruzBV6pXhx1dXXgYn4g?notrack=true",
    thumbImage: "/thumb-ghl-fitness.jpg",
    previewOnly: true,
  },
  {
    id: "ghl-teeth",
    title: "Teeth Whitening Offer Funnel",
    category: "ghl",
    year: "Client work",
    tagline: "50% OFF Teeth Whitening in Frisco, TX. Book your brighter smile.",
    description:
      "Teeth whitening offer funnel, built in GoHighLevel, with booking and directions. Shown here with its live preview.",
    problem: "A GoHighLevel funnel, listed in Huzaifa's GHL portfolio.",
    solution: "Shown here with its live preview. Open the site from the preview bar to explore it in full.",
    technologies: ["GoHighLevel"],
    role: "GoHighLevel funnel in Huzaifa's portfolio.",
    features: ["Live funnel preview above", "Open live site from the preview bar"],
    result: "Live GoHighLevel preview, shown here with its live preview.",
    tags: ["ghl", "funnel", "dental"],
    screenshots: [],
    liveUrl: "https://sites.leadconnectorhq.com/preview/tm0nhCrWTqrMhsB6wpVU?notrack=true",
    previewUrl: "https://sites.leadconnectorhq.com/preview/tm0nhCrWTqrMhsB6wpVU?notrack=true",
    thumbImage: "/thumb-ghl-teeth.jpg",
    previewOnly: true,
  },
  {
    id: "ghl-invisalign",
    title: "High-Ticket Invisalign Qualification Funnel",
    category: "ghl",
    year: "Client work",
    tagline: "Qualification funnel for high-ticket Invisalign consultations.",
    description:
      "High-ticket Invisalign qualification funnel, built in GoHighLevel, with free consultation booking. Shown here with its live preview.",
    problem: "A GoHighLevel funnel, listed in Huzaifa's GHL portfolio.",
    solution: "Shown here with its live preview. Open the site from the preview bar to explore it in full.",
    technologies: ["GoHighLevel"],
    role: "GoHighLevel funnel in Huzaifa's portfolio.",
    features: ["Live funnel preview above", "Open live site from the preview bar"],
    result: "Live GoHighLevel preview, shown here with its live preview.",
    tags: ["ghl", "funnel", "dental"],
    screenshots: [],
    liveUrl: "https://sites.leadconnectorhq.com/preview/qO8q7fYTBaAD0WXyvhME?notrack=true",
    previewUrl: "https://sites.leadconnectorhq.com/preview/qO8q7fYTBaAD0WXyvhME?notrack=true",
    thumbImage: "/thumb-ghl-invisalign.jpg",
    previewOnly: true,
  },
  {
    id: "ghl-homeval",
    title: "Home Valuation Funnel",
    category: "ghl",
    year: "Client work",
    tagline: "GoHighLevel funnel for home valuations.",
    description:
      "Home valuation funnel, built in GoHighLevel. Shown here with its live preview.",
    problem: "A GoHighLevel funnel, listed in Huzaifa's GHL portfolio.",
    solution: "Shown here with its live preview. Open the site from the preview bar to explore it in full.",
    technologies: ["GoHighLevel"],
    role: "GoHighLevel funnel in Huzaifa's portfolio.",
    features: ["Live funnel preview above", "Open live site from the preview bar"],
    result: "Live GoHighLevel preview, shown here with its live preview.",
    tags: ["ghl", "funnel", "real-estate"],
    screenshots: [],
    liveUrl: "https://app.gohighlevel.com/v2/preview/8cMfF63KzI4a6n8zWUGF?notrack=true",
    previewUrl: "https://app.gohighlevel.com/v2/preview/8cMfF63KzI4a6n8zWUGF?notrack=true",
    thumbImage: "/thumb-ghl-homeval.jpg",
    previewOnly: true,
  },
  {
    id: "ghl-weightloss",
    title: "Weight Loss Assessment Funnel",
    category: "ghl",
    year: "Client work",
    tagline: "GoHighLevel funnel for qualifying weight loss leads.",
    description:
      "Weight loss assessment funnel, built in GoHighLevel, for qualifying leads. Shown here with its live preview.",
    problem: "A GoHighLevel funnel, listed in Huzaifa's GHL portfolio.",
    solution: "Shown here with its live preview. Open the site from the preview bar to explore it in full.",
    technologies: ["GoHighLevel"],
    role: "GoHighLevel funnel in Huzaifa's portfolio.",
    features: ["Live funnel preview above", "Open live site from the preview bar"],
    result: "Live GoHighLevel preview, shown here with its live preview.",
    tags: ["ghl", "funnel", "fitness"],
    screenshots: [],
    liveUrl: "https://app.gohighlevel.com/v2/preview/FIWzsvRQ9wP9Fz8ShBe7?notrack=true",
    previewUrl: "https://app.gohighlevel.com/v2/preview/FIWzsvRQ9wP9Fz8ShBe7?notrack=true",
    thumbImage: "/thumb-ghl-weightloss.jpg",
    previewOnly: true,
  },
  {
    id: "ghl-solar",
    title: "Free Quote Solar Funnel",
    category: "ghl",
    year: "Client work",
    tagline: "GoHighLevel funnel for free solar quotes, built for ads.",
    description:
      "Free quote solar funnel, built in GoHighLevel for ads. Shown here with its live preview.",
    problem: "A GoHighLevel funnel, listed in Huzaifa's GHL portfolio.",
    solution: "Shown here with its live preview. Open the site from the preview bar to explore it in full.",
    technologies: ["GoHighLevel"],
    role: "GoHighLevel funnel in Huzaifa's portfolio.",
    features: ["Live funnel preview above", "Open live site from the preview bar"],
    result: "Live GoHighLevel preview, shown here with its live preview.",
    tags: ["ghl", "funnel", "solar"],
    screenshots: [],
    liveUrl: "https://app.gohighlevel.com/v2/preview/ApL22KOaierJxm7B90sB?notrack=true",
    previewUrl: "https://app.gohighlevel.com/v2/preview/ApL22KOaierJxm7B90sB?notrack=true",
    thumbImage: "/thumb-ghl-solar.jpg",
    previewOnly: true,
  },
  {
    id: "ghl-nutrition",
    title: "High-Ticket Nutrition Coaching Lead & Application Funnel",
    category: "ghl",
    year: "Client work",
    tagline: "Lead and application funnel for high-ticket nutrition coaching.",
    description:
      "High-ticket nutrition coaching lead and application funnel, built in GoHighLevel. Shown here with its live preview.",
    problem: "A GoHighLevel funnel, listed in Huzaifa's GHL portfolio.",
    solution: "Shown here with its live preview. Open the site from the preview bar to explore it in full.",
    technologies: ["GoHighLevel"],
    role: "GoHighLevel funnel in Huzaifa's portfolio.",
    features: ["Live funnel preview above", "Open live site from the preview bar"],
    result: "Live GoHighLevel preview, shown here with its live preview.",
    tags: ["ghl", "funnel", "nutrition"],
    screenshots: [],
    liveUrl: "https://app.gohighlevel.com/v2/preview/DA05sRU5orKKh4eZ6y2F?notrack=true",
    previewUrl: "https://app.gohighlevel.com/v2/preview/DA05sRU5orKKh4eZ6y2F?notrack=true",
    thumbImage: "/thumb-ghl-nutrition.jpg",
    previewOnly: true,
  },
  {
    id: "ghl-accounting",
    title: "Accounting Firm Growth Blueprint",
    category: "ghl",
    year: "Client work",
    tagline: "GoHighLevel funnel for accounting firm growth.",
    description:
      "Accounting firm growth blueprint funnel, built in GoHighLevel. Shown here with its live preview.",
    problem: "A GoHighLevel funnel, listed in Huzaifa's GHL portfolio.",
    solution: "Shown here with its live preview. Open the site from the preview bar to explore it in full.",
    technologies: ["GoHighLevel"],
    role: "GoHighLevel funnel in Huzaifa's portfolio.",
    features: ["Live funnel preview above", "Open live site from the preview bar"],
    result: "Live GoHighLevel preview, shown here with its live preview.",
    tags: ["ghl", "funnel", "accounting"],
    screenshots: [],
    liveUrl: "https://app.gohighlevel.com/v2/preview/8M95h8kDCnChThf4XkqJ?notrack=true",
    previewUrl: "https://app.gohighlevel.com/v2/preview/8M95h8kDCnChThf4XkqJ?notrack=true",
    thumbImage: "/thumb-ghl-accounting.jpg",
    previewOnly: true,
  },
  {
    id: "ghl-fatloss",
    title: "Fat Loss Coaching Funnel - Cal.com Integration",
    category: "ghl",
    year: "Client work",
    tagline: "Fat loss coaching funnel with Cal.com booking for free consultations.",
    description:
      "Fat loss coaching funnel with Cal.com integration for booking free consultations and applying for coaching plans. This site blocks embedding, so its preview here is a captured view of its real homepage.",
    problem: "A GoHighLevel funnel, listed in Huzaifa's GHL portfolio.",
    solution: "Shown here with a captured view of its real homepage. Open the site from the preview bar to explore it in full.",
    technologies: ["GoHighLevel", "Cal.com"],
    role: "GoHighLevel funnel in Huzaifa's portfolio.",
    features: ["Captured homepage preview above", "Cal.com booking for free consultations", "Open live site from the preview bar"],
    result: "Live funnel, shown here with a captured view of its real homepage (the site blocks embedding).",
    tags: ["ghl", "funnel", "fitness"],
    screenshots: [],
    liveUrl: "https://preview-1778002251896258350.vibepreview.com/",
    previewImage: "/preview-fatloss.jpg",
    thumbImage: "/thumb-fatloss.jpg",
    previewOnly: true,
  },
  {
    id: "ghl-realestate",
    title: "Real Estate Funnel",
    category: "ghl",
    year: "Client work",
    tagline: "Real estate funnel with booking system and pipeline stages.",
    description:
      "Real estate funnel with a booking system and pipeline stages set up in GoHighLevel. This site blocks embedding, so its preview here is a captured view of its real homepage.",
    problem: "A GoHighLevel funnel, listed in Huzaifa's GHL portfolio.",
    solution: "Shown here with a captured view of its real homepage. Open the site from the preview bar to explore it in full.",
    technologies: ["GoHighLevel"],
    role: "GoHighLevel funnel in Huzaifa's portfolio.",
    features: ["Captured homepage preview above", "Booking system and pipeline stages", "Open live site from the preview bar"],
    result: "Live funnel, shown here with a captured view of its real homepage (the site blocks embedding).",
    tags: ["ghl", "funnel", "real-estate"],
    screenshots: [],
    liveUrl: "https://preview-1778167453772157373.vibepreview.com/",
    previewImage: "/preview-realestate.jpg",
    thumbImage: "/thumb-realestate.jpg",
    previewOnly: true,
  },
  {
    id: "ghl-accessmedical",
    title: "Access Medical and Health Clinic",
    category: "ghl",
    year: "Client work",
    tagline: "Primary and urgent care clinic in Mt. Pleasant, UT, on GoHighLevel.",
    description:
      "Access Medical and Health Clinic website, built on GoHighLevel. This site blocks embedding, so its preview here is a captured view of its real homepage.",
    problem: "A GoHighLevel client site, listed in Huzaifa's GHL portfolio.",
    solution: "Shown here with a captured view of its real homepage. Open the site from the preview bar to explore it in full.",
    technologies: ["GoHighLevel"],
    role: "GoHighLevel client site in Huzaifa's portfolio.",
    features: ["Captured homepage preview above", "Open live site from the preview bar"],
    result: "Live at accessmedicalandhealth.com, shown here with a captured view of its real homepage (the site blocks embedding).",
    tags: ["ghl", "medical"],
    screenshots: [],
    liveUrl: "https://accessmedicalandhealth.com/home",
    previewImage: "/preview-accessmedical.jpg",
    thumbImage: "/thumb-accessmedical.jpg",
    previewOnly: true,
  },
  {
    id: "ghl-lifetime",
    title: "Lifetime Family Dental, Kaysville, UT",
    category: "ghl",
    year: "Client work",
    tagline: "Family dental clinic website on GoHighLevel.",
    description:
      "Lifetime Family Dental website, built on GoHighLevel. Shown here with its live preview.",
    problem: "A GoHighLevel client site, listed in Huzaifa's GHL portfolio.",
    solution: "Shown here with its live preview. Open the site from the preview bar to explore it in full.",
    technologies: ["GoHighLevel"],
    role: "GoHighLevel client site in Huzaifa's portfolio.",
    features: ["Live website preview above", "Open live site from the preview bar"],
    result: "Live at lifetimefd.com, shown here with its live preview.",
    tags: ["ghl", "dental"],
    screenshots: [],
    liveUrl: "https://lifetimefd.com/home",
    previewUrl: "https://lifetimefd.com/home",
    thumbImage: "/thumb-lifetime.jpg",
    previewOnly: true,
  },
  {
    id: "ghl-visionexpress",
    title: "Vision Express Eye Clinic - Appointment System",
    category: "ghl",
    year: "Client work",
    tagline: "Appointment system for Vision Express Eye Clinic, Houston.",
    description:
      "Appointment system for Vision Express Eye Clinic, built on GoHighLevel. This site blocks embedding, so its preview here is a captured view of its real homepage.",
    problem: "A GoHighLevel client system, listed in Huzaifa's GHL portfolio.",
    solution: "Shown here with a captured view of its real homepage. Open the site from the preview bar to explore it in full.",
    technologies: ["GoHighLevel"],
    role: "GoHighLevel client system in Huzaifa's portfolio.",
    features: ["Captured homepage preview above", "Open live site from the preview bar"],
    result: "Live at thevisionexpress.com, shown here with a captured view of its real homepage (the site blocks embedding).",
    tags: ["ghl", "medical"],
    screenshots: [],
    liveUrl: "https://thevisionexpress.com/",
    previewImage: "/preview-visionexpress.jpg",
    thumbImage: "/thumb-visionexpress.jpg",
    previewOnly: true,
  },
  {
    id: "ghl-appointments",
    title: "Books Appointments Automatically",
    category: "ghl",
    year: "Client work",
    tagline: "GoHighLevel workflow that books appointments automatically.",
    description:
      "A GoHighLevel automation that books appointments automatically, with a booking chat and workflow. Listed in Huzaifa's GHL portfolio.",
    problem: "Businesses lose bookings when no one replies fast enough.",
    solution: "An automated booking workflow in GoHighLevel that books appointments without manual work.",
    technologies: ["GoHighLevel"],
    role: "GoHighLevel workflow in Huzaifa's portfolio.",
    features: ["Automatic appointment booking", "Booking chat and GoHighLevel workflow"],
    result: "A GoHighLevel booking automation, listed in the GHL folder.",
    tags: ["ghl", "automation", "booking"],
    screenshots: [],
    previewImage: "/preview-wf-book.jpg",
    thumbImage: "/thumb-wf-book.jpg",
  },
  {
    id: "ghl-noshow",
    title: "No Show Workflow",
    category: "ghl",
    year: "Client work",
    tagline: "GoHighLevel no-show nurture workflow.",
    description:
      "A GoHighLevel no-show nurture workflow that follows up when a client misses an appointment. Listed in Huzaifa's GHL portfolio.",
    problem: "Missed appointments mean lost revenue and empty slots.",
    solution: "An automated no-show nurture workflow in GoHighLevel that follows up and rebooks.",
    technologies: ["GoHighLevel"],
    role: "GoHighLevel workflow in Huzaifa's portfolio.",
    features: ["No-show follow-up", "Nurture and rebooking"],
    result: "A GoHighLevel no-show workflow, listed in the GHL folder.",
    tags: ["ghl", "automation", "nurture"],
    screenshots: [],
    previewImage: "/preview-wf-noshow.jpg",
    thumbImage: "/thumb-wf-noshow.jpg",
  },
  {
    id: "ghl-nurture",
    title: "Lead Nurturing System",
    category: "ghl",
    year: "Client work",
    tagline: "GoHighLevel lead nurturing system.",
    description:
      "A GoHighLevel lead nurturing system that keeps leads engaged until they book. Listed in Huzaifa's GHL portfolio.",
    problem: "Leads go cold when no one follows up.",
    solution: "An automated nurturing system in GoHighLevel that follows up with leads until they convert.",
    technologies: ["GoHighLevel"],
    role: "GoHighLevel workflow in Huzaifa's portfolio.",
    features: ["Automated lead follow-up", "Nurture until booking"],
    result: "A GoHighLevel lead nurturing system, listed in the GHL folder.",
    tags: ["ghl", "automation", "nurture"],
    screenshots: [],
    previewImage: "/preview-wf-leadnurture.jpg",
    thumbImage: "/thumb-wf-leadnurture.jpg",
  },
  {
    id: "ghl-form-hubspot",
    title: "GHL Form Submission with n8n and HubSpot",
    category: "ghl",
    year: "Client work",
    tagline: "GoHighLevel forms wired to n8n and HubSpot with a proper nurture system.",
    description:
      "GoHighLevel form submissions connected through n8n into HubSpot, with a proper nurture system behind them. Listed in Huzaifa's GHL portfolio.",
    problem: "Form submissions need to reach the CRM and trigger follow-up without manual work.",
    solution: "GoHighLevel forms wired through n8n into HubSpot, with a nurture system that follows up automatically.",
    technologies: ["GoHighLevel", "n8n", "HubSpot"],
    role: "GoHighLevel and automation build in Huzaifa's portfolio.",
    features: ["Form submission automation", "n8n to HubSpot sync", "Nurture system"],
    result: "A GoHighLevel, n8n and HubSpot form system, listed in the GHL folder.",
    tags: ["ghl", "automation", "forms"],
    screenshots: [],
    previewImage: "/preview-wf-form.jpg",
    thumbImage: "/thumb-wf-form.jpg",
    extraImages: ["/preview-wf-form-n8n.jpg"],
  },
  {
    id: "ghl-roofing",
    title: "Roofing Business Automations",
    category: "ghl",
    year: "Client work",
    tagline: "GoHighLevel opportunities and workflows for a roofing business.",
    description:
      "GoHighLevel opportunities and workflows built for a roofing business. Listed in Huzaifa's GHL portfolio.",
    problem: "A roofing business needs its leads, opportunities and follow-ups in one system.",
    solution: "GoHighLevel opportunities and workflows that track and follow up roofing leads.",
    technologies: ["GoHighLevel"],
    role: "GoHighLevel build in Huzaifa's portfolio.",
    features: ["Opportunities pipeline", "Automated workflows"],
    result: "A GoHighLevel roofing automation, listed in the GHL folder.",
    tags: ["ghl", "automation", "roofing"],
    screenshots: [],
    previewImage: "/preview-wf-roofing.jpg",
    thumbImage: "/thumb-wf-roofing.jpg",
    extraImages: ["/preview-wf-roofing-pipeline.jpg"],
  },
];

export interface SkillGroup {
  name: string;
  skills: { name: string; score: number; note: string }[];
}

export const skillGroups: SkillGroup[] = [
  {
    name: "Web Development",
    skills: [
      { name: "React & TypeScript", score: 9.0, note: "Production apps since 2022" },
      { name: "Node.js & Express APIs", score: 8.8, note: "JWT auth, RBAC, Zod validation" },
      { name: "Tailwind CSS & shadcn/ui", score: 8.8, note: "Design systems and dashboards" },
      { name: "MongoDB & PostgreSQL", score: 8.5, note: "Schema design, indexing, aggregation" },
    ],
  },
  {
    name: "AI & Agents",
    skills: [
      { name: "LangChain & LangGraph Agents", score: 9.0, note: "Multi-agent, ReAct, HITL" },
      { name: "RAG & Hybrid Search", score: 8.9, note: "BM25 + Milvus/FAISS, RRF, reranking" },
      { name: "MCP Servers & Clients", score: 8.6, note: "Spec-faithful Python framework" },
      { name: "Voice AI Pipelines", score: 8.2, note: "VAD, Whisper, streaming TTS" },
    ],
  },
  {
    name: "WordPress & CMS",
    skills: [
      { name: "WordPress Themes & Elementor", score: 8.8, note: "Custom, child and Theme Builder" },
      { name: "WooCommerce", score: 8.4, note: "Shops, cart and checkout" },
      { name: "PHP & MySQL", score: 8.3, note: "Snippets, functions.php, integrations" },
    ],
  },
  {
    name: "Automation & Tools",
    skills: [
      { name: "AI Automation & Workflows", score: 8.7, note: "n8n, GoHighLevel, Gmail and CRM flows" },
      { name: "Python & FastAPI", score: 8.8, note: "Pipelines, APIs and Streamlit apps" },
      { name: "Git, GitHub & Vercel", score: 9.0, note: "Deployment, CI basics, Docker" },
    ],
  },
];

export interface Job {
  company: string;
  role: string;
  duration: string;
  summary: string;
  responsibilities: string[];
  achievements: string[];
}

export const experience: Job[] = [
  {
    company: "Robox AI",
    role: "AI Automation Engineer",
    duration: "2025 · 6 months",
    summary:
      "Automated repetitive business operations by combining LLM agents with workflow automation: API chaining, scheduled jobs and webhooks, into end-to-end pipelines.",
    responsibilities: [
      "Build document-intelligence automations with Pydantic-validated extraction and human-in-the-loop review",
      "Create email-processing automations: classification, summarization and draft replies via the Gmail API",
      "Connect CRMs, spreadsheets and notification channels into autonomous workflows",
    ],
    achievements: [
      "Document, email and CRM automations shipped as end-to-end pipelines",
    ],
  },
  {
    company: "PIAIC",
    role: "AI Engineer - Projects for International Clients",
    duration: "2025",
    summary:
      "Delivered AI projects for international clients through the PIAIC program, owning scoping, build and deployment.",
    responsibilities: [
      "Build custom RAG chatbots and AI assistants grounded in client documents",
      "Prototype agent-based systems (research agents, support copilots) with LangChain and Gemini",
      "Iterate on tool design and prompts with clients",
    ],
    achievements: [
      "Client RAG and agent prototypes delivered through the program",
    ],
  },
  {
    company: "CyberGrabs (Remote, International)",
    role: "AI Agentic Engineer",
    duration: "2024 · 6 months, remote",
    summary:
      "Designed and built autonomous AI agents with LangChain and LangGraph for lead qualification, support triage and document processing.",
    responsibilities: [
      "Build tool-using ReAct agents wired into CRMs, email and internal APIs",
      "Build RAG pipelines over company knowledge bases (FAISS + Gemini embeddings)",
      "Engineer prompt templates, guardrails and fallback logic for production conversations",
    ],
    achievements: [
      "Production agent workflows with grounding, guardrails and fallbacks",
    ],
  },
  {
    company: "Aridian Array Software Society",
    role: "Full-Time Web Developer",
    duration: "2024 - 2025 · 1 year",
    summary:
      "Worked full-time on client and in-house web projects across the MERN stack, from feature development to production deployment.",
    responsibilities: [
      "Build responsive React + TypeScript front ends with Tailwind CSS and reusable components",
      "Develop secure Node.js/Express REST APIs with JWT auth, role-based access and Zod inputs",
      "Design MongoDB schemas with Mongoose, aggregation pipelines and indexing",
      "Work in Agile sprints with Git branching and code reviews",
    ],
    achievements: [
      "Client and in-house MERN projects shipped to Vercel and Render",
    ],
  },
  {
    company: "Rawalpindi Institute of Technology (RIT)",
    role: "Web Developer",
    duration: "2022 - 2023",
    summary:
      "Developed and maintained the institute's official website, covering admissions, academic programs, faculty profiles, and news and events.",
    responsibilities: [
      "Build an online admission enquiry system with validated forms and an admin panel",
      "Implement student notices and results display pages",
      "Improve mobile responsiveness and page-load performance, and fix cross-browser bugs",
      "Coordinate with institute administration on content and updates",
    ],
    achievements: [
      "Institute website, enquiry system and academic pages maintained and improved",
    ],
  },
  {
    company: "AWF Pvt. Ltd.",
    role: "Web Developer (MERN) & Associate WordPress Developer",
    duration: "1 year, full-time",
    summary:
      "Developed full-stack web applications with React, Node.js, Express and MongoDB, and maintained WordPress sites with Elementor.",
    responsibilities: [
      "Build full-stack apps with auth, forms and database workflows",
      "Build and maintain WordPress sites: theme customization, responsive fixes and content updates",
      "Integrate third-party APIs, payment and form workflows, and authentication",
      "Test, debug and optimize performance across browsers",
    ],
    achievements: [
      "MERN and WordPress projects delivered with post-launch maintenance",
    ],
  },
  {
    company: "Freelance - Web & AI",
    role: "Freelance Full-Stack Web Developer & AI Engineer",
    duration: "2023 - Present",
    summary:
      "Designed and delivered full-stack web applications and AI systems for startups and individual clients, owning the full lifecycle from requirements to deployment and maintenance.",
    responsibilities: [
      "Build responsive React + TypeScript front ends and secure Node.js/Express APIs",
      "Embed AI/LLM features (chat, summarization, document Q&A) via Python microservices and Gemini",
      "Deliver WordPress sites, landing pages and MERN projects for international clients",
      "Manage client requirements, revisions and timelines directly",
    ],
    achievements: [
      "30+ AI systems and multiple full-stack client products delivered",
    ],
  },
];

export const education = [
  {
    school: "University Institute of Information Technology (UIIT), Rawalpindi",
    award: "BS Computer Science",
    duration: "2022 - 2026",
    note: "CGPA 3.5/4.0. Degree complete.",
  },
  {
    school: "Presidential Initiative for Artificial Intelligence & Computing (PIAIC)",
    award: "AI Agentic Engineer",
    duration: "2023 - 2024",
    note: "Agentic AI training: LangChain, LangGraph, RAG and agent systems.",
  },
  {
    school: "Fazaia Inter College, Jinnah Camp, Nur Khan",
    award: "Pre-Engineering",
    duration: "2019 - 2021",
    note: "975/1100.",
  },
  {
    school: "Certifications (selected)",
    award: "Meta, DeepLearning.AI, LangChain Academy, MongoDB, freeCodeCamp",
    duration: "2022 - Present",
    note: "Meta Front-End and Back-End, DeepLearning.AI (Deep Learning, NLP, Generative AI, LangChain, Vector Databases), LangChain Academy (AI Agents in LangGraph), MongoDB Associate Developer, freeCodeCamp JavaScript and Responsive Web Design.",
  },
];

export const interests = [
  "Building AI agents, RAG systems and multi-agent platforms",
  "Open-source AI projects on GitHub: RAG, MCP, evaluation and voice",
  "Full-stack client work: WordPress, MERN and AI automation",
  "Learning new LLM tools, frameworks and deployment patterns",
];

export const recycleBin = [
  { name: "Single-Prompt Wrappers", note: "Agents with one prompt and no tools, retrieval or guardrails. Not real agent work." },
  { name: "Unfinished Ideas", note: "A note-taking app. Everyone has one. Mine is 40% done." },
  { name: "Bugs I Pretend Never Happened", note: "The timezone incident. We do not discuss it." },
  { name: "Rejected Concepts", note: "A client site with an intro animation you could not skip." },
  { name: "Sleep Schedule", note: "Deleted during deadline week. Recovery attempts ongoing." },
  { name: "Old Demo Projects", note: "Template projects from a remix, replaced by real work. Kept for perspective." },
];

export function searchProjects(query: string): Project[] {
  const q = query.trim().toLowerCase();
  if (!q) return [];
  const terms = q.split(/\s+/);
  const matches = (haystack: string, term: string) =>
    new RegExp(`\\b${term.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}`, "i").test(haystack);
  return projects.filter((p) => {
    const haystack = [
      p.title,
      p.tagline,
      p.description,
      p.role,
      categories.find((c) => c.id === p.category)?.name ?? "",
      p.technologies.join(" "),
      p.tags.join(" "),
    ]
      .join(" ")
      .toLowerCase();
    return terms.every((t) => matches(haystack, t));
  });
}

export function projectsIn(category: CategoryId): Project[] {
  return projects.filter((p) => p.category === category);
}

export function categoryName(id: CategoryId): string {
  return categories.find((c) => c.id === id)?.name ?? "Projects";
}
