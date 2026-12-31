// All site copy lives here. Every fact comes from the resume.
export const LINKS = {
  email: 'monishamukh0712@gmail.com',
  github: 'https://github.com/monishamuk-07',
  linkedin: 'https://www.linkedin.com/in/monisha-mukh',
  resume: './Monisha_Mukherjee_Resume.pdf',
}

export const COUNTERS = [
  { n: 2, suffix: '+', text: 'years of hands-on experience' },
  { n: 60, suffix: '%', text: 'less manual support workload' },
  { n: 197, suffix: '', text: 'tests written for one API' },
  { n: 95, suffix: '%', text: 'masking accuracy, PDF redaction' },
]

export const FACTS = [
  ['Based in', 'India'],
  ['Studied', 'B.Tech, Computer Science and Engineering'],
  ['Batch', '2021 – 2025, O.P. Jindal University'],
  ['Now', 'AI/ML Engineer, Kairossys'],
  ['Interned at', 'Orena Solutions, Blockchain Innovation, Jindal Steel'],
  ['Focus', 'LLM agents, RAG and integrations'],
]

export const FILMS = [
  { id: 'supply', kind: 'Multi-agent system', title: 'Supply Chain Optimizer', line: 'Specialized agents for market analysis, logistics, manufacturing and strategic decisions.' },
  { id: 'codeexplain', kind: 'Repository analytics', title: 'CodeExplain', line: 'Context-aware code search and explanation, built on vector-based retrieval.' },
  { id: 'sign', kind: 'Computer vision', title: 'Sign Language Detection', line: 'Real-time gesture recognition using CNN + LSTM.' },
]

export const PROJECTS = [
  {
    tab: 'AI Lead Intelligence', kind: 'CRM / AI agents', name: ['AI Lead', 'Intelligence', 'Platform'],
    hook: 'Every score can explain itself.', stack: 'Python / FastAPI / PostgreSQL / AI agents',
    beats: [
      'Student leads have to be qualified before anyone can act on them, and a score without a reason is hard to trust.',
      'The backend architecture and AI workflow for a CRM, with agents for profile analysis, interest detection, lead scoring and recommendations.',
      'Lead qualification is automated. A configurable rule engine and explainability framework let every score be traced and reviewed.',
    ],
  },
  {
    tab: 'Supply Chain Optimizer', kind: 'Multi-agent system', name: ['Multi-Agent', 'Supply Chain', 'Optimizer'],
    hook: 'Four specialists, one shared state.', stack: 'Python / CrewAI / FastAPI / PostgreSQL / Celery / Docker',
    beats: [
      'Supply chain planning spans markets, logistics, manufacturing and strategy, and agents left to reason alone can loop forever.',
      'Specialized agents for each area, and an orchestration layer whose shared state prevents infinite reasoning loops.',
      'Agents that support planning together, containerized with Docker, with long workflows running as background tasks.',
    ],
  },
  {
    tab: 'Outlook OAuth', kind: 'Integration / SameDay Corporation', name: ['Microsoft', 'Outlook OAuth', 'Integration'],
    hook: 'A new way in, with nothing broken.', stack: 'Go / OAuth 2.0 / Microsoft Graph API',
    beats: [
      'An existing Go backend needed Outlook login and signup without disturbing the OAuth flows already in use.',
      'Outlook login and signup, added to the existing backend through OAuth 2.0 and the Microsoft Graph API.',
      'Outlook sign-in works beside the current OAuth flows, which stay backward compatible, and unit tests cover it.',
    ],
  },
]

// tone: 0 black, 1 blue, 2 white, 3 pink
export const SKILLS = [
  { family: 'AI and machine learning', tone: 0, items: ['RAG', 'LangChain', 'AI agents', 'CrewAI', 'Agent orchestration', 'Prompt engineering', 'Embeddings', 'Vector search', 'Conversational AI', 'TensorFlow', 'Keras', 'Scikit-learn', 'NLP', 'Text classification', 'YOLOv8', 'Model evaluation'] },
  { family: 'Languages and backend', tone: 1, items: ['Python', 'TypeScript', 'JavaScript', 'SQL', 'PL/pgSQL', 'Go', 'FastAPI', 'Django', 'Node.js', 'Express.js', 'Pydantic', 'Prisma', 'Celery', 'Microservices'] },
  { family: 'Integrations', tone: 3, items: ['REST APIs', 'Stripe', 'WhatsApp API', 'Microsoft Graph API', 'Google / Microsoft OAuth 2.0', 'n8n', 'Swagger / OpenAPI', 'Postman'] },
  { family: 'Data, security and delivery', tone: 2, items: ['JWT', 'API keys', 'RBAC', 'OTP authentication', 'Input validation', 'Audit logging', 'PostgreSQL', 'MySQL', 'MongoDB', 'ETL pipelines', 'Pandas', 'Query optimization', 'OCR', 'Document processing', 'Docker', 'Kubernetes', 'AWS', 'CI/CD', 'Linux', 'Git', 'Pytest', 'Unit and regression testing'] },
]

// at: position on the dial, in years
export const DIAL = { from: 2021, to: 2027 }
export const MILESTONES = [
  { at: 2021, year: '2021', period: '2021 – 2025', title: 'B.Tech, Computer Science and Engineering', place: 'O.P. Jindal University, Raigarh', line: 'Where it started.' },
  { at: 2023.5, year: '2023', period: 'Jul – Aug 2023', title: 'ML Intern', place: 'Jindal Steel Plant, Raigarh', line: 'Built a deep learning OCR pipeline to digitize physical inventory records.' },
  { at: 2023.75, year: '2023', period: '2023', title: 'Smart India Hackathon', place: 'Competitor', line: 'Competed in the 2023 edition.' },
  { at: 2024.5, year: '2024', period: 'Jul 2024 – Apr 2025', title: 'AI/ML Intern', place: 'Blockchain Innovation, Raipur', line: 'Built a PDF redaction tool and CodeExplain, a repository analytics tool.' },
  { at: 2025.5, year: '2025', period: 'Jul – Dec 2025', title: 'AI/ML Intern', place: 'Orena Solutions, Remote', line: 'Engineered an enterprise RAG pipeline and delivered 2 production chatbots.' },
  { at: 2026.25, year: '2026', period: 'Apr – Aug 2026', title: 'AI Developer', place: 'Ecliptiko, Bhilai', line: 'Led development of an autonomous AI assistant, from prompts to deployment.' },
  { at: 2026.67, year: '2026', period: 'Sep 2026 – Present', title: 'AI/ML Engineer', place: 'Kairossys', line: 'Building production backend services for fintech and SaaS platforms.' },
  { at: 2027, year: 'Next', period: "What's next", title: 'Software development engineering', place: 'LLM agents, RAG and integrations', line: 'Building AI inside the workflows where people already work.' },
]

export const NUMBERS = [
  { n: 60, suffix: '%', bar: 0.6, text: 'less manual support workload', sub: 'Enterprise RAG pipeline / Orena Solutions' },
  { n: 40, suffix: '%', bar: 0.4, text: 'lower response latency', sub: 'Enterprise RAG pipeline / Orena Solutions' },
  { n: 95, suffix: '%', bar: 0.95, text: 'masking accuracy on sensitive data', sub: 'PDF redaction tool / Blockchain Innovation' },
  { n: 22, suffix: '%', bar: 0.22, text: 'better data capture reliability', sub: 'Deep learning OCR / Jindal Steel Plant' },
  { n: 197, suffix: '', bar: 1, text: 'new unit and regression tests for one API', sub: 'Backend services / Kairossys' },
  { n: 2.4, dec: 1, suffix: 's', bar: 0.686, text: 'transaction time, down from 3.5s', sub: 'Database indexing / Jindal Steel Plant' },
]

// The resume lists no certifications. Add them here as [name, issuer] and the
// register shows them; until then it shows the two honours from the resume.
export const CERTIFICATIONS = []
export const HONOURS = [
  ['Finalist, National Innovation Fest 2.0', 'Functional system prototype'],
  ['Competitor, Smart India Hackathon', '2023'],
]
