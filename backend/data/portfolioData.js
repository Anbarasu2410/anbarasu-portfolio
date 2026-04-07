export const profile = {
  name: "Anbarasu",
  role: "Full Stack Software Engineer | Backend Specialist | AI & Prompt Engineer",
  location: "Madurai, India",
  email: "anbuarasu2017@gmail.com",
  phone: "+91 6379946296",
  github: "https://github.com/Anbarasu2410",
  linkedin: "https://linkedin.com/in/anbarasu24",
  about: [
    "I'm a backend-focused full stack engineer with hands-on experience building scalable APIs, optimizing performance, and designing clean system architectures.",
    "I specialize in Node.js and modern web technologies, with growing expertise in AI systems including prompt engineering and retrieval-augmented generation (RAG).",
    "I focus on solving real-world problems — improving system efficiency, automating workflows, and building applications that deliver measurable results.",
  ],
};

export const stats = [
  { num: "10+", label: "Production APIs Built" },
  { num: "25%", label: "API Response Time Improved" },
  { num: "40%", label: "Testing Effort Reduced" },
  { num: "500+", label: "Tasks Managed via App" },
];

export const skills = [
  { category: "Backend", icon: "⬡", items: ["Node.js", "Express.js", "REST API Design", "JWT Authentication"] },
  { category: "Frontend", icon: "⬡", items: ["React.js", "Responsive UI Design"] },
  { category: "Database", icon: "⬡", items: ["MongoDB", "SQL"] },
  { category: "AI & Automation", icon: "⬡", items: ["Prompt Engineering", "LLM Integration", "RAG Systems"] },
  { category: "Tools", icon: "⬡", items: ["Git / GitHub", "Postman", "Playwright", "JIRA"] },
];

export const experience = [
  {
    title: "Software Developer",
    company: "Spiritminetech",
    period: "Oct 2025 – Present",
    points: [
      "Developed and maintained <b>10+ production-grade REST APIs</b>",
      "Improved API response time by <b>25%</b> through query optimization and indexing",
      "Implemented JWT-based authentication for secure user management",
      "Designed scalable backend architecture for business workflows",
    ],
  },
  {
    title: "Full Stack Developer Intern",
    company: "Cavin Infotech",
    period: "Jul 2024 – Sep 2024",
    points: [
      "Built automation frameworks reducing manual testing effort by <b>40%</b>",
      "Developed and executed API test cases identifying critical issues",
      "Applied Page Object Model (POM) for scalable test architecture",
    ],
  },
];

export const projects = [
  {
    type: "core",
    icon: "🔍",
    title: "AI Job Intelligence Platform",
    tags: ["Python", "BeautifulSoup", "Pandas"],
    problem: "Job seekers lack structured insights from scattered listings",
    solution: "Built a data pipeline to scrape and analyze 1000+ job listings",
    impact: "Enabled trend analysis for hiring patterns across industries",
  },
  {
    type: "core",
    icon: "⚙️",
    title: "Scalable ERP Backend System",
    tags: ["Node.js", "Express.js", "MongoDB"],
    problem: "Need for modular and efficient business operations backend",
    solution: "Designed API-driven backend with MongoDB aggregation pipelines",
    impact: "Improved reporting efficiency and overall system scalability",
  },
  {
    type: "core",
    icon: "✅",
    title: "Task Management Web App",
    tags: ["React.js", "Node.js", "MongoDB"],
    problem: "Inefficient task tracking for teams with no filtering or auth",
    solution: "Built a full-stack MERN app with authentication and filtering",
    impact: "Managed 500+ tasks with optimized query performance",
  },
  {
    type: "ai",
    icon: "🤖",
    title: "AI Chatbot Application",
    tags: ["LLM API", "Node.js"],
    points: [
      "Built using LLM APIs with dynamic query handling",
      "Handles user queries contextually and accurately",
      "Extensible for customer support automation",
    ],
  },
  {
    type: "ai",
    icon: "📚",
    title: "RAG-Based Knowledge Assistant",
    tags: ["RAG", "Vector DB", "LLM"],
    points: [
      "Combines vector search with LLM response generation",
      "Retrieves relevant context before generating answers",
      "Improves accuracy significantly over standard chatbots",
    ],
  },
  {
    type: "ai",
    icon: "📄",
    title: "Resume Analyzer (AI Tool)",
    tags: ["LLM", "Prompt Eng"],
    points: [
      "Uses LLM to evaluate resumes against job requirements",
      "Provides structured improvement suggestions",
      "Demonstrates advanced prompt engineering capability",
    ],
  },
];

export const promptEngineering = {
  intro:
    "Prompt engineering is the ability to design structured inputs that guide AI models to produce accurate, consistent, and useful outputs — turning raw LLM capability into reliable business tools.",
  examples: [
    {
      num: "01",
      label: "Resume Evaluation",
      code: `"Analyze this resume and suggest improvements based on current hiring trends for a backend engineer role."`,
      result: "→ Structured feedback aligned to real job market expectations",
    },
    {
      num: "02",
      label: "Job Market Analysis",
      code: `"Summarize these job listings into key required skills and demand trends for 2025."`,
      result: "→ Actionable hiring insights from unstructured data",
    },
  ],
  benefits: [
    { icon: "⚡", title: "Automation", desc: "Replace repetitive manual tasks with structured AI workflows" },
    { icon: "🎯", title: "Decision Making", desc: "Extract structured insights from unstructured data at scale" },
    { icon: "🚀", title: "Productivity", desc: "Accelerate development cycles with AI-assisted tooling" },
  ],
};
