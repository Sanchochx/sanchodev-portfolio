export type Project = {
  title: string;
  /** One-line intro shown on the card; the full description lives in the details modal. */
  summary: string;
  description: string;
  tech: readonly string[];
  image?: string;
  imageAlt: string;
  href: string;
  websiteHref?: string;
};

export const projects: readonly Project[] = [
  {
    title: 'AutoOps: AI Support Agents Deployed on AWS with Terraform',
    summary: 'AI agents that triage support incidents and stream root-cause analyses in real time, deployed on AWS as code.',
    description:
      'Incident management platform where LangGraph AI agents triage ticket severity and generate root-cause analyses, streamed in real time. Runs as hardened Docker containers behind Traefik (HTTPS and HSTS), shipped by a GitHub Actions CI/CD pipeline with rollback and smoke testing. The AWS infrastructure is defined with Terraform and deployed as an ephemeral, least-privilege demo that terminates itself at a deadline and was destroyed on purpose.',
    tech: [
      'LANGGRAPH',
      'DOCKER COMPOSE',
      'TRAEFIK',
      'TERRAFORM',
      'AWS',
      'GITHUB ACTIONS',
      'BASH',
      'LINUX'
    ],
    image: '/images/projects/autoops.png',
    imageAlt: 'AutoOps dashboard showing incident tickets with AI agent triage and real-time reasoning.',
    href: 'https://github.com/Sanchochx/autoOps',
  },
    {
    title: 'Multi-Model Debate Arena',
    summary: 'Four AI models debate any topic live, with an AI judge delivering the final verdict.',
    description:
      'Full-stack application with 4 AI models (GPT-4o-mini, DeepSeek-chat, Llama 3.1, Gemini 2.0) that debate in real time on any topic. It allows you to choose models and rounds, receives a verdict from the AI judge, supports Spanish/English.',
    tech: ['NEXT.JS', 'TYPESCRIPT', 'OPENAI API', 'DEEPSEEK API', 'GROQ API', 'OPENROUTER API', 'TAILWIND CSS', 'FRAMER MOTION'],
    image: '/images/projects/debate_arena.png',
    imageAlt:
      'Multimodel arena debate interface showing AI models competing in real-time.',
    href: 'https://github.com/Sanchochx/ai-debate-arena',
  },
  {
    title: 'Gestrack ERP',
    summary: 'Containerized ERP for inventory and client management with role-based access.',
    description:
      'Full-Stack application designed to efficiently manage inventory and clients, featuring a containerized architecture for standardized deployment and secure role-based access.',
    tech: [
      'DOCKER',
      'DOCKER COMPOSE',
      'PYTHON',
      'FLASK',
      'REACT 19',
      'VITE',
      'POSTGRESQL',
      'JWT'
    ],
    image: '/images/projects/gestrack.jpg',
    imageAlt: 'GesTrack ERP dashboard showing inventory and client management.',
    href: 'https://github.com/Sanchochx/GesTrack',
  },
  {
    title: 'Hidrosoldaduras ACH SAS - Website',
    summary: 'Industrial landing page with a dynamic product catalog and 17 technical detail pages.',
    description:
      'Professional industrial landing page for a hydraulic solutions company with a dynamic product catalog, 17 individual technical detail pages generated from a unified JSON data model, and route-based navigation.',
    tech: ['ANGULAR 17+', 'TYPESCRIPT', 'SCSS', 'AOS', 'ANGULAR ANIMATIONS', 'GIT'],
    image: '/images/projects/hidrosoldaduras.png',
    imageAlt:
      'Hidrosoldaduras index page.',
    href: 'https://github.com/Sanchochx/hidrosoldaduras_web',
    websiteHref: 'https://hidrosoldaduras.com',
  },
] as const;
