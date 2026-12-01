export interface Experience {
  id: string;
  role: string;
  company: string;
  location: string;
  period: string;
  type: 'full-time' | 'co-founder' | 'internship' | 'lead';
  highlights: string[];
  technologies: string[];
  link?: string;
  github?: string;
}

export const experiences: Experience[] = [
  {
    id: 'hintas',
    role: 'Co-Founder',
    company: 'Hintas',
    location: 'San Francisco, CA',
    period: 'Feb 2026 - Sep 2026',
    type: 'co-founder',
    highlights: [
      'Shipped Hintas to two businesses in private beta: an AI orchestration platform that turns a trade or logistics company’s REST APIs into AI agent tools for multi-step workflows, with security guardrails and per-step logs so failed runs resume',
      'Built an open-source benchmark that pits Hintas-generated MCP servers against the official Slack, Notion and Gmail MCPs across 169 prompts, then fixed the failure modes it exposed, lifting Hintas task success from 70% to 87%',
      'Designed the platform as microservices on AWS: a Python control plane, long-running TypeScript MCP servers and a Next.js (React) app where customers subscribe through Stripe, connect accounts and deploy servers',
      'Gave every MCP server its own OAuth 2.0 flow so real tenant credentials never reach the AI agent',
      'Automated Docker tenant provisioning with automatic TLS and zero-downtime cutovers',
      'Engineered a RAG pipeline that embeds customer documentation with Voyage into a per-tenant knowledge base, so natural-language tool calls resolve correctly across company-specific terminology',
    ],
    technologies: ['Python', 'TypeScript', 'Next.js', 'React', 'MCP', 'AWS', 'Docker', 'OAuth 2.0', 'Stripe', 'RAG', 'Voyage'],
    link: 'https://hintas.com',
    github: 'https://github.com/HintasInc/mcp-benchmark',
  },
  {
    id: 'turing-core',
    role: 'Software Engineer, Core Team',
    company: 'Turing',
    location: 'Palo Alto, CA',
    period: 'Oct 2024 - Sep 2025',
    type: 'full-time',
    highlights: [
      'Built a Trainer Management System in Django, React and PostgreSQL serving 10+ Fortune 500 clients, consolidating onboarding, performance tracking, cross-client transfers and offboarding into one platform',
      'Set up Celery and Redis task queues on GCP for event-driven jobs (onboarding, offboarding) and a scheduled sync that processes performance metrics for 200,000+ trainer records daily',
      'Built a separate FastAPI and React analytics app that combines each trainer’s performance across 7 clients into one overall rating, instead of scoring them client by client',
      'Profiled the Django APIs with django-silk and rewrote N+1 queries endpoint by endpoint, making those endpoints up to 4x faster',
    ],
    technologies: ['Python', 'Django', 'FastAPI', 'React', 'PostgreSQL', 'Celery', 'Redis', 'GCP'],
  },
  {
    id: 'turing-lead',
    role: 'Python Developer → Team Lead',
    company: 'Turing',
    location: 'Palo Alto, CA',
    period: 'Nov 2022 - Oct 2024',
    type: 'lead',
    highlights: [
      'Ran RLHF evaluations on Python coding tasks and designed multi-step chain-of-thought prompts that caught logical gaps single-turn evaluations missed, feeding fine-tuning cycles for a model that later shipped publicly',
      'Promoted to Team Lead within a month; onboarded 5 cohorts of 6–8 AI data trainers (30+ total), wrote their RLHF guideline docs (cutting ramp-up time by 40%) and ran their performance reviews',
    ],
    technologies: ['Python', 'RLHF', 'Prompt Engineering', 'Model Fine-Tuning'],
  },
  {
    id: 'dispatch',
    role: 'Founding Software Engineer',
    company: 'Dispatch',
    location: 'Kathmandu, Nepal',
    period: 'Nov 2021 - Oct 2022',
    type: 'full-time',
    highlights: [
      'Onboarded 6 enterprise clients in 3 months with a reusable Python integration framework (shared adapter layer, config-driven per-client mapping), enabling 35,000+ deliveries in the first 6 months',
      'Cut manual dispatch overhead by 70% by building Django REST APIs and a Flutter app (iOS/Android) with real-time GPS tracking, FCM notifications and digital proof-of-delivery',
      'Built the multi-tenant logistics SaaS on DigitalOcean end-to-end: database-per-tenant isolation, a central control DB and subdomain routing for tenant separation',
      'Trimmed API latency by 15% with Redis caching on the Django REST APIs',
      'Mentored a team of 3 engineers on Django API design and Redis caching through code reviews and sprint planning',
    ],
    technologies: ['Python', 'Django', 'Flutter', 'PostgreSQL', 'Redis', 'Firebase', 'DigitalOcean', 'REST APIs'],
    link: 'https://bydispatch.com',
  },
  {
    id: 'ulpu',
    role: 'Co-Founder & Full Stack Developer',
    company: 'ULPU Skins',
    location: 'Kathmandu, Nepal',
    period: 'Nov 2020 - Oct 2021',
    type: 'co-founder',
    highlights: [
      'Grew the Django e-commerce platform as co-founder (1 of 3) to 10% monthly sales growth, 1,000+ monthly orders and 500+ product listings, architecting the stack end-to-end',
      'Cut new-product launch time from 3–4 days to 3 hours with a server-side script that sorted uploaded images by phone model, renamed them and published them to the storefront, leaving design editing as the only manual step',
      'Drove a 35% sales increase by shipping a JavaScript product preview with dynamic image rendering',
    ],
    technologies: ['Python', 'Django', 'PostgreSQL', 'JavaScript', 'Bootstrap', 'HTML5', 'CSS3'],
    link: 'https://ulpuskins.com',
  },
  {
    id: 'wiseyak',
    role: 'Software Engineer Intern',
    company: 'Wiseyak, Inc.',
    location: 'Kathmandu, Nepal',
    period: 'Apr 2020 - Jul 2020',
    type: 'internship',
    highlights: [
      'Replaced a pharmacy’s manual stock keeping with an inventory system that automated stock tracking, expiration monitoring and low-stock alerts',
      'Shipped JWT-authenticated REST APIs with RBAC for a telemedicine platform serving doctors, patients and staff',
    ],
    technologies: ['Django', 'PostgreSQL', 'JWT', 'RBAC', 'REST APIs'],
    link: 'https://sajilodoctor.com/',
  },
];
