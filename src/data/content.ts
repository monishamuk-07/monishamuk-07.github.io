export const profile = {
  name: "Monisha Mukherjee",
  role: "AI Engineer",
  roleSecondary: "BIM Automation Engineer",
  openToWork: true,
  photo: "/monisha.jpg",
  photoAlt: "Monisha Mukherjee",
  tagline: "pyRevit · Revit API · AI-Driven Workflows",
  location: "Bhilai, India",
  email: "monishamukh0712@gmail.com",
  phone: "+91 82360 37553",
  phoneHref: "+918236037553",
  linkedin: "https://linkedin.com/in/monisha-mukh",
  linkedinLabel: "linkedin.com/in/monisha-mukh",
  github: "https://github.com/monishamuk-07",
  githubLabel: "github.com/monishamuk-07",
  resumeFile: "/MonishaMukherjee_BIM_Automation_Engineer.pdf",
  intro:
    "I build automation that lives inside Autodesk Revit. My work pairs Revit API engineering with LLM-driven decision logic — replacing manual visual review with deterministic, model-driven rules.",
};

export const heroStats = [
  { value: "pyRevit", label: "Extension development" },
  { value: "Revit API", label: "Geometric spatial logic" },
  { value: "AI / LLM", label: "Planning & decision loops" },
];

export const about = {
  headline: "Revit API engineering, with AI where it actually helps.",
  paragraphs: [
    "I'm an AI Developer and Computer Science graduate specialising in pyRevit and IronPython automation for Autodesk Revit. Day to day I architect an autonomous assistant extension that automates BIM compliance and drafting workflows inside live architectural models.",
    "The current focus is a tag alignment engine: geometric spatial analysis to find overlapping annotation tags, quadrant-based classification to decide where each one belongs, and constraint-based layout optimisation to move it there — no human eyeballing a sheet.",
    "Before BIM, I spent two years shipping AI/ML systems: enterprise RAG pipelines, multi-agent orchestration, computer vision redaction and deep learning OCR. That background is why the automation I write reasons about a model rather than just scripting clicks.",
  ],
  focusAreas: [
    "pyRevit extension architecture",
    "Revit API geometry & metadata",
    "Constraint-based layout solvers",
    "LLM planning loops",
    "Backend & pipeline engineering",
  ],
};

export type Experience = {
  role: string;
  company: string;
  location: string;
  period: string;
  current?: boolean;
  points: string[];
  stack: string[];
};

export const experience: Experience[] = [
  {
    role: "AI Developer",
    company: "Ecliptiko Pvt Ltd",
    location: "Bhilai, India",
    period: "Apr 2026 – Present",
    current: true,
    points: [
      "Architect and lead development of a pyRevit-based autonomous assistant extension for Autodesk Revit, automating BIM compliance and drafting workflows.",
      "Engineer custom LLM-driven planning loops that use geometric spatial metadata from the Revit API to detect and resolve overlapping tag collisions inside architectural models, via quadrant-based tag classification and constraint-based layout optimisation.",
      "Automate BIM compliance checks, replacing manual visual review with deterministic, mathematical location logic.",
    ],
    stack: ["pyRevit", "IronPython 2.7", "Revit API", "Python", "LLM Agents"],
  },
  {
    role: "AI/ML Intern",
    company: "Orena Solutions",
    location: "Remote",
    period: "Jul 2025 – Dec 2025",
    points: [
      "Re-engineered legacy workflow orchestration from n8n into a high-concurrency FastAPI, Node.js and PostgreSQL backend.",
      "Engineered an enterprise RAG pipeline that cut system response latency by 40% and reduced manual technical-support workload by 60%.",
      "Delivered 2 production conversational interfaces across Web and WhatsApp API channels.",
    ],
    stack: ["FastAPI", "Node.js", "PostgreSQL", "RAG", "n8n", "WhatsApp API"],
  },
  {
    role: "AI/ML Intern",
    company: "Blockchain Innovation Pvt Ltd",
    location: "Raipur, India",
    period: "Jul 2024 – Apr 2025",
    points: [
      "Developed CodeExplain, a repository analytics tool enabling context-aware code translation and understanding.",
      "Trained and cross-validated 4 machine learning models for classification, age-gender prediction and spam filtering.",
      "Engineered an automated PDF redaction tool using computer vision, achieving 95% masking accuracy.",
    ],
    stack: ["Python", "TensorFlow", "PyTorch", "OpenCV", "NLP", "LLM APIs"],
  },
  {
    role: "ML Intern",
    company: "Jindal Steel Plant",
    location: "Raigarh, India",
    period: "Jul 2023 – Aug 2023",
    points: [
      "Built a deep learning OCR pipeline to digitise physical inventory records, improving data capture reliability by 22%.",
      "Optimised processing logic and database indexing, cutting transaction processing time from 3.5s to 2.4s — a 30% improvement.",
    ],
    stack: ["Python", "OpenCV", "OCR", "SQL", "Deep Learning"],
  },
];

export type Project = {
  title: string;
  status: string;
  summary: string;
  points: string[];
  stack: string[];
  href?: string;
};

export const featuredProjects: Project[] = [
  {
    title: "pyRevit Tag Alignment Engine",
    status: "In development",
    summary:
      "A geometric spatial-analysis engine that finds and fixes overlapping annotation tags inside Revit architectural models.",
    points: [
      "Detects tag collisions from Revit API geometry rather than visual inspection.",
      "Classifies each tag by quadrant relative to its host element to decide a target zone.",
      "Repositions tags through constraint-based layout optimisation, keeping leaders readable.",
    ],
    stack: ["pyRevit", "IronPython", "Revit API", "Computational Geometry"],
  },
  {
    title: "Multi-Agent Supply Chain Optimizer",
    status: "Built",
    summary:
      "An AI multi-agent system that plans supply chain decisions autonomously across specialised roles.",
    points: [
      "Specialised agents for market analysis, logistics, manufacturing and strategic decision-making.",
      "Orchestration layer coordinating inter-agent communication and shared state.",
      "Loop-detection safeguards so agents never stall in infinite reasoning cycles.",
    ],
    stack: ["Python", "CrewAI", "PostgreSQL", "Celery", "FastAPI", "Docker"],
    href: "https://github.com/monishamuk-07/SupplyChain-Optimizer",
  },
  {
    title: "AI Lead Intelligence Platform",
    status: "Built",
    summary:
      "A CRM platform that qualifies and manages student leads using LLM-backed agents.",
    points: [
      "Designed the backend architecture and end-to-end AI workflow for lead qualification.",
      "Authored SRS and LLD documentation covering architecture, database schema and APIs.",
      "Specified agent interaction contracts so the AI layer stays testable and traceable.",
    ],
    stack: ["Python", "FastAPI", "PostgreSQL", "AI Agents", "LLM"],
  },
];

export const archiveProjects: Project[] = [
  {
    title: "PDF Redaction System",
    status: "Computer Vision",
    summary: "Automated document masking pipeline using OCR and computer vision, at 95% masking accuracy.",
    points: [],
    stack: ["Python", "OpenCV", "OCR"],
    href: "https://github.com/moni-0712/PDF_Redaction_System",
  },
  {
    title: "Battery Health (RUL) Analysis",
    status: "Machine Learning",
    summary: "Random Forest model predicting remaining useful life of batteries from EIS data, R² = 0.91.",
    points: [],
    stack: ["Python", "Scikit-Learn", "Random Forest"],
    href: "https://github.com/moni-0712/EIS_Battery_Analysis",
  },
  {
    title: "Spam Detection System",
    status: "NLP",
    summary: "Email and SMS spam classifier using NLP features and ensemble methods, 92% accuracy.",
    points: [],
    stack: ["Python", "NLTK", "Scikit-Learn"],
  },
  {
    title: "Age & Gender Prediction",
    status: "Deep Learning",
    summary: "CNN model predicting age bracket and gender from facial imagery, cross-validated across folds.",
    points: [],
    stack: ["Python", "Keras", "CNN"],
    href: "https://github.com/moni-0712/Age_Gender-Prediction-Model",
  },
  {
    title: "Number Plate Recognition",
    status: "Computer Vision",
    summary: "ANPR pipeline combining plate localisation with OCR extraction on vehicle imagery.",
    points: [],
    stack: ["Python", "OpenCV", "OCR"],
    href: "https://github.com/moni-0712/Automatic-Number-Plate-Recognition",
  },
  {
    title: "Netflix Content Analysis",
    status: "Data Analytics",
    summary: "Exploratory analysis of Netflix catalogue trends, genre mix and release distribution.",
    points: [],
    stack: ["Pandas", "Matplotlib", "Seaborn"],
    href: "https://github.com/moni-0712/Netflix_MovieData_Analysis",
  },
  {
    title: "Airbnb Price Prediction",
    status: "Predictive Modeling",
    summary: "Regression model estimating listing prices from location, amenities and market features.",
    points: [],
    stack: ["Python", "Regression", "Power BI"],
    href: "https://github.com/moni-0712/AirBNB_DataAnalysis",
  },
  {
    title: "Orena Bot",
    status: "Conversational AI",
    summary: "Production conversational interface delivered across web and WhatsApp channels.",
    points: [],
    stack: ["Node.js", "WhatsApp API", "LLM"],
    href: "https://github.com/moni-0712/Orena_Bot",
  },
];

export const skillGroups = [
  {
    title: "BIM & Revit Automation",
    lead: true,
    items: ["Autodesk Revit", "pyRevit", "IronPython 2.7", "Revit API", "n8n", "Power BI", "Excel", "Figma", "Canva"],
  },
  {
    title: "AI / ML for Automation",
    lead: true,
    items: [
      "LLM-Driven Planning Loops",
      "Machine Learning",
      "Deep Learning",
      "Computer Vision",
      "Prompt Engineering",
      "AI Explainability",
    ],
  },
  {
    title: "Languages",
    items: ["Python", "SQL", "JavaScript", "C"],
  },
  {
    title: "Web & Backend",
    items: ["FastAPI", "Node.js", "Django", "REST APIs", "React"],
  },
  {
    title: "Databases",
    items: ["MySQL", "PostgreSQL", "MongoDB", "SQLite", "Firebase"],
  },
  {
    title: "Data & Pipelines",
    items: ["ETL Pipelines", "Pandas", "NumPy"],
  },
  {
    title: "DevOps & Cloud",
    items: ["AWS", "CI/CD", "Kubernetes", "Linux", "Shell Scripting"],
  },
];

export const education = {
  degree: "B.Tech in Computer Science Engineering",
  school: "O.P. Jindal University",
  location: "Raigarh, India",
  period: "2021 – 2025",
};

export const highlights = [
  {
    title: "Finalist — National Innovation Fest 2.0",
    detail: "Recognised for delivering a functional system prototype under strict delivery constraints.",
  },
  {
    title: "Competitor — Smart India Hackathon 2023",
    detail: "Built and pitched a working solution against a national problem statement.",
  },
  {
    title: "Production debugging",
    detail: "Track record of debugging and optimising unfamiliar production codebases under time pressure.",
  },
];

export const navLinks = [
  { href: "#about", label: "About" },
  { href: "#experience", label: "Experience" },
  { href: "#work", label: "Work" },
  { href: "#skills", label: "Skills" },
  { href: "#contact", label: "Contact" },
];
