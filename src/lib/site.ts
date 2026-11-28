const vercelUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL ?? process.env.VERCEL_URL;

export const site = {
  name: "Vivek Visave",
  firstName: "Vivek",
  role: "AI Engineer",
  location: "Maharashtra, India",
  email: "vivekvisave08@gmail.com",
  headline: "Building intelligent systems that turn complex problems into useful products.",
  supporting:
    "I'm an AI Engineer focused on building practical AI/ML applications, intelligent systems and software products. I enjoy working across machine learning, natural language processing and emerging generative AI technologies to transform ideas into working solutions.",
  availability: "Open to AI / ML engineering roles",
  resume:
    "https://drive.google.com/file/d/1DR600XXLvaD_ExeHKANZjsOfN1hpl-Ft/view?usp=drivesdk",
  // Drop in a hosted image URL (or a file in /public) to replace the placeholder.
  photo: "",
  socials: {
    github: "https://github.com/vivekv81",
    linkedin: "https://www.linkedin.com/in/vivek-visave",
  },
  url:
    process.env.NEXT_PUBLIC_SITE_URL ??
    (vercelUrl ? `https://${vercelUrl}` : "http://localhost:4000"),
} as const;

export const navItems = [
  { label: "Home", href: "/#home", id: "home" },
  { label: "About", href: "/#about", id: "about" },
  { label: "Skills", href: "/#skills", id: "skills" },
  { label: "Projects", href: "/#projects", id: "projects" },
  { label: "Experience", href: "/#experience", id: "experience" },
  { label: "Education", href: "/#education", id: "education" },
  { label: "Contact", href: "/#contact", id: "contact" },
] as const;

export const about = {
  intro:
    "I'm Vivek Visave, an AI Engineer and Computer Engineering graduate from the University of Pune.",
  paragraphs: [
    "I am interested in developing practical AI-driven applications, machine learning solutions and intelligent systems. My work includes building multi-agent applications, natural language understanding systems and machine-learning-powered web applications.",
    "I enjoy exploring how AI technologies can solve real-world problems and turning technical concepts into functional software products.",
  ],
  facts: [
    { label: "Based in", value: "Maharashtra, India" },
    { label: "Focus", value: "Applied AI / ML" },
    { label: "Graduating", value: "2026" },
    { label: "Currently", value: "Building with LLMs & agents" },
  ],
} as const;

export type SkillGroup = {
  title: string;
  caption: string;
  items: string[];
};

export const skillGroups: SkillGroup[] = [
  {
    title: "Programming",
    caption: "Languages I build with",
    items: ["Python", "Java", "SQL"],
  },
  {
    title: "AI & Machine Learning",
    caption: "Core intelligence",
    items: [
      "Machine Learning",
      "Natural Language Processing",
      "Generative AI",
      "Large Language Models",
      "Prompt Engineering",
      "Intent Classification",
      "Multi-Agent AI Systems",
    ],
  },
  {
    title: "Python & Data Science",
    caption: "Data tooling",
    items: ["NumPy", "Pandas", "Scikit-learn", "Matplotlib"],
  },
  {
    title: "AI Engineering",
    caption: "Taking models to product",
    items: [
      "LLM-powered Applications",
      "AI Workflow Development",
      "Intelligent Automation",
      "Model Evaluation",
      "LangChain",
    ],
  },
  {
    title: "Development & Tools",
    caption: "Shipping software",
    items: [
      "Git",
      "GitHub",
      "Streamlit",
      "Flask",
      "SQLite",
      "Pydantic",
      "Web Application Development",
    ],
  },
];

export type Project = {
  slug: string;
  index: string;
  name: string;
  shortName: string;
  category: string;
  tagline: string;
  summary: string;
  year: string;
  stack: string[];
  repo: string;
  demo?: string;
  visual: "agents" | "flight" | "nlu";
  highlights: { value: string; label: string }[];
  problem: string;
  solution: string;
  architecture: string[];
  features: string[];
  details: { label: string; value: string }[];
};

export const projects: Project[] = [
  {
    slug: "multi-agent-wedding-planner",
    index: "01",
    name: "Multi-Agent Wedding Planner",
    shortName: "Wedding Planner",
    category: "Multi-agent AI",
    tagline:
      "A LangChain multi-agent system that researches and drafts complete wedding plans from a structured brief.",
    summary:
      "A Streamlit and CLI assistant where a main planner agent delegates live research to two search-enabled subagents, then synthesises a client-ready plan covering budget, venues, timeline and risk.",
    year: "2026",
    stack: ["Python", "LangChain", "Streamlit", "Tavily", "LLM"],
    repo: "https://github.com/Vivekv81/Multi-Agent-Weeding-Planner",
    visual: "agents",
    highlights: [
      { value: "2", label: "research subagents" },
      { value: "2", label: "interfaces: UI + CLI" },
      { value: "Live", label: "Tavily web research" },
    ],
    problem:
      "Planning a wedding means balancing a budget, guest count, venue options, vendors and cultural constraints at once. A single model prompt tends to invent details or miss current market information, and there is no clear separation between research and planning.",
    solution:
      "The brief is turned into a structured planner prompt and handed to a main LangChain agent. That agent coordinates the work and delegates live research to two subagents, each with access to the Tavily search tool. The main agent then synthesises everything into a single plan with an executive summary, recommendations, budget allocation, timeline, risks, trade-offs and open questions.",
    architecture: [
      "Streamlit workspace or CLI collects the wedding brief.",
      "The brief is injected into the main planner prompt template.",
      "The main agent is created with LangChain and two delegation tools.",
      "Each subagent runs Tavily web search for current venue, vendor and logistics information.",
      "The main agent synthesises a Markdown plan, shown in the UI and downloadable.",
    ],
    features: [
      "Main planner agent that coordinates and synthesises the final plan.",
      "Two research subagents callable as tools with shared Tavily search.",
      "Structured brief: location, date, guests, budget, style, priorities and constraints.",
      "Streamlit workspace with sample brief, runtime/API-key panel and saved runs.",
      "Output tabs for the plan, the exact input brief and an architecture view.",
      "Markdown export of the generated plan.",
      "CLI entry point for debugging the agent workflow without the UI.",
    ],
    details: [
      { label: "Role", value: "Design & engineering" },
      { label: "Type", value: "Multi-agent LLM application" },
      { label: "Interfaces", value: "Streamlit + CLI" },
      { label: "Model", value: "LangChain chat model" },
    ],
  },
  {
    slug: "flightz",
    index: "02",
    name: "Flightz",
    shortName: "Flightz",
    category: "ML-powered web app",
    tagline:
      "A full-stack flight fare comparison app with a Random Forest fare estimator and resilient data sourcing.",
    summary:
      "Users search by route and date. Flightz queries SQLite through a composite index, validates records with Pydantic and applies a trained Random Forest model to estimate fares — with API and JSON fallbacks plus caching.",
    year: "2026",
    stack: ["Python", "Flask", "SQLite", "Pydantic", "Scikit-learn", "Pandas"],
    repo: "https://github.com/Vivekv81/Flightz",
    demo: "https://flightz-3pvl.onrender.com",
    visual: "flight",
    highlights: [
      { value: "Live", label: "deployed on Render" },
      { value: "3-tier", label: "data fallback" },
      { value: "RF", label: "fare estimation model" },
    ],
    problem:
      "Flight fare data is fragmented and unreliable. A comparison tool needs fast lookups, trustworthy records and something useful to show when a data source is unavailable — without hammering an external API on every search.",
    solution:
      "Flightz uses SQLite as its primary store with a composite index for fast route-and-date queries. Every record is validated with Pydantic before processing. When the database has no match, the app falls back to an external flight API and then a local JSON dataset. API results are cached back into SQLite, and a trained Random Forest model produces an estimated fare for the route.",
    architecture: [
      "Flask serves the web interface and the flight-search API.",
      "SQLite stores flight records and answers indexed route/date queries.",
      "Pydantic validates each record before it reaches the app layer.",
      "Fallback chain: SQLite → external API → local JSON dataset.",
      "API results are written back to SQLite for subsequent searches.",
      "Scikit-learn Random Forest model estimates fares from processed features.",
    ],
    features: [
      "Search flights by origin, destination and travel date.",
      "Composite database index for efficient route and date lookups.",
      "Pydantic schema validation on all flight records.",
      "Random Forest based fare estimation.",
      "External API and local JSON fallbacks when the database has no results.",
      "Caching of API results into SQLite for later searches.",
      "Benchmarking of indexed queries against full in-memory scans.",
      "Login and flight-search pages with a responsive HTML/CSS/JS frontend.",
    ],
    details: [
      { label: "Role", value: "Design & engineering" },
      { label: "Type", value: "Full-stack ML web app" },
      { label: "Backend", value: "Flask + SQLite" },
      { label: "Model", value: "Random Forest regressor" },
    ],
  },
  {
    slug: "nlu-bot-trainer",
    index: "03",
    name: "NLU Bot Trainer",
    shortName: "NLU Bot Trainer",
    category: "LLM · NLU",
    tagline:
      "An LLM-powered intent classification and entity extraction workbench with a built-in evaluator.",
    summary:
      "BotTrainer sends user messages through a few-shot prompt to LLaMA 3.1 on Groq and returns structured JSON — intent, confidence and entities — across ten chatbot intents, then measures quality with a full evaluation suite.",
    year: "2026",
    stack: ["Python", "Groq API", "LLaMA 3.1", "Streamlit", "Scikit-learn", "Pandas"],
    repo: "https://github.com/Vivekv81/NLU-BOT-TRAINER",
    visual: "nlu",
    highlights: [
      { value: "10", label: "supported intents" },
      { value: "4", label: "evaluation metrics" },
      { value: "JSON", label: "structured output" },
    ],
    problem:
      "Traditional NLU needs labelled data, training runs and a deployment pipeline before it can classify a single message. For many chatbot prototypes, that overhead is hard to justify — but the output still has to be structured and measurable.",
    solution:
      "BotTrainer uses prompt engineering instead of model training. A few-shot prompt template asks LLaMA 3.1 8B Instant on Groq for a JSON response containing the intent, a confidence score and extracted entities. A separate evaluation pipeline scores predictions against the dataset with accuracy, precision, recall and F1, plus a confusion matrix and per-intent breakdown.",
    architecture: [
      "User message is wrapped by the prompt template into a few-shot prompt.",
      "Groq API runs LLaMA 3.1 8B Instant inference.",
      "The model returns structured JSON: intent, confidence and entities.",
      "The Streamlit UI shows the prediction instantly for manual testing.",
      "The evaluator scores the full dataset and renders metrics and charts.",
    ],
    features: [
      "Intent classification across ten chatbot intents.",
      "Entity extraction guided by a JSON schema.",
      "Few-shot prompt engineering — no model training or embeddings.",
      "Evaluation with accuracy, precision, recall and F1.",
      "Confusion matrix and per-intent performance breakdown.",
      "Dataset overview with bar and pie charts.",
      "Streamlit interface with NLU tester, evaluation and dataset tabs.",
      "Timestamped logging and secure API-key handling via environment variables.",
    ],
    details: [
      { label: "Role", value: "Design & engineering" },
      { label: "Type", value: "LLM-powered NLU tool" },
      { label: "Model", value: "LLaMA 3.1 8B Instant (Groq)" },
      { label: "Evaluation", value: "Scikit-learn metrics" },
    ],
  },
];

export const experience = {
  role: "Data Science & AI Intern",
  company: "Infosys Springboard",
  location: "Remote",
  summary:
    "Worked on data preparation and analysis tasks within a structured internship programme, using Python to clean, transform and visualise real-world datasets.",
  bullets: [
    "Worked with real-world datasets involving data cleaning and preprocessing.",
    "Contributed to data pipeline workflows.",
    "Performed data normalization and transformation.",
    "Used Python libraries for data analysis and visualization.",
    "Worked with Pandas, NumPy and Matplotlib.",
  ],
  stack: ["Python", "Pandas", "NumPy", "Matplotlib"],
} as const;

export const education = {
  degree: "Bachelor of Engineering (B.E.)",
  field: "Computer Engineering",
  university: "University of Pune",
  graduation: "2026",
  note: "Coursework spanning programming, data structures, databases, machine learning and software engineering.",
} as const;

export const certifications = [
  {
    title: "Google Bard AI",
    issuer: "Udemy",
    kind: "Generative AI",
  },
  {
    title: "Core Java",
    issuer: "Logics Academy",
    kind: "Programming",
  },
  {
    title: "Introduction to Generative AI",
    issuer: "Google Skills",
    kind: "Generative AI",
  },
] as const;

export const contact = {
  heading: "Have an interesting opportunity or project in mind?",
  supporting:
    "I'm always interested in connecting with people working on AI, machine learning and innovative software products.",
} as const;
