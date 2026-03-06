export type SkillCategory = {
  title: string;
  skills: string[];
};

export type ExperienceItem = {
  role: string;
  company: string;
  duration: string;
  location: string;
  points: string[];
  placeholder?: boolean;
};

export type ProjectItem = {
  name: string;
  description: string;
  tech: string[];
  impact: string;
  github?: string;
  demo?: string;
  featured?: boolean;
  category: "TypeScript" | "JavaScript" | "Python" | "Other";
};

export type EducationItem = {
  institution: string;
  degree: string;
  graduation: string;
  gpa: string;
};

export type CertificationItem = {
  name: string;
  issuer: string;
  date: string;
  details: string;
};

export const portfolioData = {
  name: "Sai Kumar Punugupati",
  shortName: "Sai Kumar",
  title: "AI-Driven Software Engineer | Backend & Full-Stack Systems",
  location: "Remote | Telangana, India",
  email: "punugupatisaikumar777@gmail.com",
  linkedin: "https://www.linkedin.com/in/sai-kumar-punugupati-788869217/",
  github: "https://github.com/PunugupatiSaikumar",
  availability: "Open to Full-Time Software Engineering roles",
  summary:
    "Software Engineer with 2+ years of experience building scalable backend services and AI-enabled application workflows using Java, Spring Boot, TypeScript, and SQL. I specialize in integrating AI/ML components, building reliable APIs, and shipping production-grade systems with strong testing and observability.",
  about: [
    "I am an AI-driven software engineer focused on building practical products where intelligent workflows improve user outcomes. My experience spans backend microservices, event-driven systems, and AI-assisted platforms for interview preparation, classification, and developer productivity.",
    "I build systems with clean API contracts, resilient async processing, and measurable reliability. My approach combines strong engineering fundamentals with modern AI tooling to accelerate delivery without sacrificing code quality, maintainability, or operational stability.",
  ],
};

export const skillCategories: SkillCategory[] = [
  {
    title: "Languages",
    skills: ["Java (8+)", "TypeScript", "JavaScript", "Python", "SQL", "Bash"],
  },
  {
    title: "Frontend",
    skills: ["React", "Next.js", "Tailwind CSS"],
  },
  {
    title: "Backend",
    skills: [
      "Spring Boot",
      "Node.js",
      "Express",
      "REST API Design",
      "Microservices",
      "Async Processing",
    ],
  },
  {
    title: "Databases",
    skills: [
      "SQL Server",
      "PostgreSQL",
      "MySQL",
      "Schema Design",
      "Query Tuning",
      "Data Integrity",
    ],
  },
  {
    title: "Cloud & DevOps",
    skills: [
      "AWS (Lambda, API Gateway, S3, RDS, SQS, CloudWatch)",
      "Git",
      "GitHub Actions",
      "Docker",
      "Kubernetes (concepts)",
      "Terraform (concepts)",
    ],
  },
  {
    title: "Testing, Observability & AI Tooling",
    skills: [
      "JUnit",
      "Jest",
      "PyTest",
      "Integration Testing",
      "Structured Logging",
      "Cursor",
      "OpenAI/Gemini Workflows",
      "AI-Assisted Refactoring",
      "Prompt-Driven Test Scaffolding",
    ],
  },
];

export const experiences: ExperienceItem[] = [
  {
    role: "Software Engineer",
    company: "LumeoFinance",
    duration: "Jun 2025 - Present",
    location: "Remote",
    points: [
      "Designed and delivered Java and Spring Boot microservice features, improving release predictability and reducing post-deploy defects by 25%.",
      "Built and maintained REST APIs with validation, consistent error contracts, and pagination, cutting support tickets by 18%.",
      "Implemented retry-safe async processing and idempotency guards for high-volume workflows, reducing duplicate writes by 30%.",
      "Expanded unit and integration test coverage on critical flows to 80%+ and reduced regression churn via enforced PR checks.",
      "Added structured logs and actionable dashboards for error rate and latency, reducing mean time to resolution by 35%.",
    ],
  },
  {
    role: "Software Engineer - Graduate Research Assistant",
    company: "Clemson University",
    duration: "Aug 2024 - May 2025",
    location: "Clemson, SC",
    points: [
      "Developed backend services for internal platforms with object-oriented design and clean interfaces, reducing change lead time by 20%.",
      "Implemented SQL and Python validation and transformation routines, reducing data quality defects by 40%.",
      "Translated stakeholder requirements into technical tasks and API scopes, reducing rework by 15%.",
      "Built repeatable CI checks and test scaffolding, reducing flaky failures by 30% across active repositories.",
      "Applied AI-assisted development workflows for refactors and test generation, reducing repetitive editing time by 22%.",
    ],
  },
  {
    role: "Software Engineer",
    company: "SmartInternz",
    duration: "Jan 2022 - Jun 2023",
    location: "Remote",
    points: [
      "Delivered backend enhancements for SQL-backed features, improving report correctness and reducing query runtime by 18%.",
      "Contributed to API integration by validating payloads and hardening error handling, reducing client-side failures by 15%.",
      "Handled defect triage by isolating root causes and shipping tested fixes, reducing repeat incidents by 20%.",
      "Used clean Git workflows to improve PR turnaround time by 25% and reduce merge conflicts.",
    ],
  },
];

export const projects: ProjectItem[] = [
  {
    name: "AI Interview Platform",
    description:
      "Interview preparation platform leveraging AI-assisted practice, feedback loops, and structured learning paths for candidate readiness.",
    tech: ["JavaScript", "Full-Stack Development", "AI Workflow"],
    impact:
      "Designed to improve interview preparation quality through interactive AI-driven workflows.",
    github: "https://github.com/PunugupatiSaikumar/Ai-interview-platform",
    featured: true,
    category: "JavaScript",
  },
  {
    name: "AI-Powered Interview Preparation Platform",
    description:
      "AI-centric preparation platform focused on helping candidates practice technical and behavioral interview scenarios.",
    tech: ["AI Product", "Full-Stack", "Interview Workflows"],
    impact:
      "Built to deliver structured, repeatable interview preparation using AI-assisted experiences.",
    github:
      "https://github.com/PunugupatiSaikumar/AI-Powered-Interview-Preparation-Platform",
    featured: true,
    category: "Other",
  },
  {
    name: "QuickAI Full-Stack",
    description:
      "Full-stack project oriented around rapid AI-powered application workflows and modern web implementation patterns.",
    tech: ["JavaScript", "Full-Stack", "AI Features"],
    impact: "Explores fast delivery of AI-enabled product experiences.",
    github: "https://github.com/PunugupatiSaikumar/QuickAI-Full-Stack",
    category: "JavaScript",
  },
  {
    name: "Event-Driven Fulfillment Service",
    description:
      "Built an event-driven backend service to process fulfillment status changes with reliable downstream synchronization.",
    tech: ["Java", "Spring Boot", "Kafka", "SQL Server", "Docker"],
    impact:
      "Reduced end-to-end event latency to under 20 seconds and lowered manual exception handling effort by 40%.",
    featured: true,
    category: "Other",
  },
  {
    name: "CI and Automated Testing Pipeline",
    description:
      "Designed a reusable CI pipeline to standardize builds, enforce test gates, and improve release confidence across services.",
    tech: ["Maven", "JUnit", "GitHub Actions", "Docker", "Jenkins Concepts"],
    impact:
      "Reduced environment-drift CI failures by 45% and improved median PR cycle time by 20%.",
    featured: true,
    category: "Other",
  },
  {
    name: "AI and ML Component Integration Layer",
    description:
      "Integrated model outputs into business workflows with confidence thresholds, fallback paths, and auditable API contracts.",
    tech: ["Java", "REST APIs", "Python", "Observability"],
    impact:
      "Improved acceptance rate by 18%, reduced false positives by 12%, and lowered manual review volume by 30%.",
    featured: true,
    category: "Other",
  },
  {
    name: "Production Schedule Reflow",
    description:
      "Operational scheduling platform focused on improving production planning flows and reducing manual overhead.",
    tech: ["TypeScript", "Web App Architecture"],
    impact: "Built to streamline planning workflows for better team efficiency.",
    github:
      "https://github.com/PunugupatiSaikumar/Production-Schedule-Reflow",
    category: "TypeScript",
  },
  {
    name: "Remote-First Engineering Productivity Tooling",
    description:
      "Tooling-focused project for distributed engineering teams to improve collaboration and productivity.",
    tech: ["TypeScript", "Developer Tooling"],
    impact: "Designed around remote-first workflows and operational clarity.",
    github:
      "https://github.com/PunugupatiSaikumar/Remote-First-Engineering-Productivity-Tooling",
    category: "TypeScript",
  },
];

export const educationHistory: EducationItem[] = [
  {
    institution: "Clemson University",
    degree: "Master of Science in Computer Science",
    graduation: "May 2025",
    gpa: "3.7 / 4.0",
  },
  {
    institution: "Sathyabama Institute of Science and Technology",
    degree: "Bachelor of Technology in Computer Science",
    graduation: "May 2023",
    gpa: "3.6 / 4.0",
  },
];

export const certifications: CertificationItem[] = [
  {
    name: "React Fundamentals - Professional Certification Program",
    issuer: "Skivyy",
    date: "Sep 2025",
    details: "Certificate ID: VC-1757945003292-oh95qs | Score: 83% | Status: Passed",
  },
];
