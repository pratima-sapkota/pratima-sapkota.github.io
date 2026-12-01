export interface Project {
  id: string;
  name: string;
  description: string;
  period: string;
  status: 'live' | 'completed' | 'archived' | 'learning';
  highlights: string[];
  technologies: string[];
  metrics?: string[];
  link?: string;
  github?: string;
}

export const projects: Project[] = [
  {
    id: 'collegetown',
    name: 'CollegeTown',
    description: 'Cross-platform social app for college students with an LLM-powered campus assistant',
    period: 'Aug 2025 - Jan 2026',
    status: 'live',
    highlights: [
      'Shipped a cross-platform social app (iOS/Android/Web) with an LLM-powered campus assistant, real-time chat and event discovery; grown to 3,000+ signups',
      'Architected a crawler that indexes university content and a RAG pipeline on PostgreSQL pgvector with OpenAI embeddings to ground chatbot answers in campus-specific content and reduce hallucinations',
      'Secured the API with Firebase App Check, rate limiting, RBAC and Pydantic input validation',
      'Published on Google Play Store and Apple App Store',
    ],
    technologies: ['FastAPI', 'Flutter', 'TypeScript', 'PostgreSQL', 'pgvector', 'OpenAI', 'Firebase', 'RAG', 'Pydantic'],
    metrics: ['3,000+ signups', 'Live on web and mobile'],
    link: 'https://collegetown.ai',
  },
  {
    id: 'argus',
    name: 'Argus',
    description: 'Real-time voice agent for SOC analysts, built for the Gemini Live Agent Hackathon',
    period: 'Apr 2026',
    status: 'completed',
    highlights: [
      'Lets SOC analysts query network security logs by speaking',
      'Runs Gemini Live native audio over one multiplexed WebSocket',
      'Tool calls into BigQuery and Firestore to answer questions from live log data',
      'Deployed on Cloud Run',
    ],
    technologies: ['Gemini Live API', 'FastAPI', 'React', 'WebSockets', 'BigQuery', 'Firestore', 'Cloud Run'],
    metrics: ['Gemini Live Agent Hackathon'],
    github: 'https://github.com/pratima-sapkota/argus',
  },
  {
    id: 'hear-me-out',
    name: 'Hear Me Out',
    description: 'Anonymous live audio app for university students',
    period: 'Feb 2026',
    status: 'live',
    highlights: [
      'Shipped an anonymous live audio app for university students to the Apple App Store',
      'Multi-party real-time audio with LiveKit',
      'Redis-backed ephemeral room and presence state',
    ],
    technologies: ['Flutter', 'LiveKit', 'Redis', 'Webhooks'],
    metrics: ['Live on the App Store'],
    link: 'https://apps.apple.com/us/app/hear-me-out-anonymous-audio/id6758020987',
  },
  {
    id: 'shoplifting-detection',
    name: 'Shoplifting Detection System',
    description: 'Computer vision surveillance solution using deep learning',
    period: '2019 - 2020',
    status: 'completed',
    highlights: [
      'End-to-end CV system for retail threat detection',
      'Processed 200,000+ training images',
      'CNN architecture for object detection and classification',
      'YOLO for real-time person/product identification',
      'RNN for sequential behavior analysis',
      'Face recognition for cross-camera tracking',
    ],
    technologies: ['Python', 'OpenCV', 'Keras', 'TensorFlow', 'YOLO', 'NumPy', 'Pandas', 'scikit-learn'],
    metrics: ["Bachelor's Thesis", '4-person team'],
  },
  {
    id: 'letfutsal',
    name: 'LetFutsal',
    description: 'Futsal booking management system with payment integration',
    period: '2021',
    status: 'learning',
    highlights: [
      'Dual-platform: customer mobile app + vendor dashboard',
      'Real-time slot availability synchronization',
      'eSewa payment gateway integration',
      'Booking conflict prevention with server-side validation',
      'Group match coordination via sharing',
    ],
    technologies: ['Flutter', 'Django REST Framework', 'PostgreSQL', 'eSewa API', 'Provider'],
  },
  {
    id: 'vendor-saas',
    name: 'Vendor Management SaaS',
    description: 'Multi-vendor e-commerce platform with logistics integration',
    period: '2021',
    status: 'archived',
    highlights: [
      'Multi-tenant shared-schema architecture',
      'Wildcard SSL with dynamic subdomain routing',
      '4 customizable responsive themes',
      'Integrated with Dispatch logistics system',
      'Role-based vendor admin dashboard',
    ],
    technologies: ['Django', 'PostgreSQL', 'Bootstrap', 'jQuery', 'REST APIs'],
    metrics: ['Pilot vendor with 50+ products', '2-person team'],
  },
];
