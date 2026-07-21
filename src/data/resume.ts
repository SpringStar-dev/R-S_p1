export const profile = {
  name: "Ralph Spencer",
  title: "Senior Software Engineer",
  location: "Los Angeles, CA",
  email: "spencer.ralph111@gmail.com",
  phone: "415 427 1714",
  linkedin: "https://www.linkedin.com/in/ralph-spencer-331496253",
  github: "https://github.com/justmytwospence",
  tagline:
    "Building enterprise AI platforms and distributed systems for over 10 years",
  subtitle:
    "AI Platforms | Distributed Systems | Backend Infrastructure",
  about: [
    "I'm a Senior Software Engineer with 10+ years of experience building distributed systems, enterprise AI platforms, financial software, and large-scale backend infrastructure. I specialize in Python, Java, Go, FastAPI, Spring Boot, PostgreSQL, Kafka, Kubernetes, AWS, and Google Cloud.",
    "My expertise spans multi-tenant APIs, model-serving systems, event-driven services, observability platforms, secure enterprise workflows, and reliable CI/CD pipelines. I'm passionate about designing systems that are performant, observable, and production-ready.",
    "I've led architecture decisions, mentored engineers, and collaborated closely with product, ML, infrastructure, and security teams to deliver platform capabilities that scale with enterprise requirements.",
  ],
  aiExperience:
    "At Observe.AI and DataRobot, I've built production AI systems including LLM-assisted transcript summarization, contextual question answering, knowledge retrieval, coaching recommendations, model registration, deployment orchestration, and inference routing. I work with embeddings, vector search, controlled prompt templates, model versioning, evaluation workflows, and production health criteria for NLP and generative AI services.",
};

export const experience = [
  {
    company: "Observe.AI",
    role: "Senior Software Engineer",
    period: "11/2023 – Present",
    location: "San Francisco, CA (Remote)",
    description:
      "Enterprise conversational AI platform supporting contact center analytics, speech intelligence, agent assistance, and automated quality management.",
    highlights: [
      "Architected event-driven backend services for transcript ingestion, conversation analysis, AI inference, and post-call automation.",
      "Owned versioned, multi-tenant REST APIs for transcript search, quality scoring, agent coaching, semantic retrieval, and analytics.",
      "Designed PostgreSQL models, partitioning, indexes, and Redis caching that reduced average query latency by 24%.",
      "Built LLM-assisted workflows for summarization, contextual QA, knowledge retrieval, and coaching recommendations.",
      "Implemented CI/CD with GitHub Actions, Docker, and Kubernetes, cutting release verification time by 31%.",
      "Introduced OpenTelemetry, Prometheus, and Grafana observability, reducing incident investigation time by 27%.",
      "Designed enterprise security controls including OAuth2, SSO, RBAC, tenant isolation, and audit logging.",
      "Led architecture reviews, established API standards, and mentored engineers on production readiness.",
    ],
  },
  {
    company: "DataRobot",
    role: "Senior Software Engineer",
    period: "06/2020 – 09/2023",
    location: "Boston, MA (Remote)",
    description:
      "Enterprise AI platform supporting model development, deployment, monitoring, governance, and machine learning lifecycle management.",
    highlights: [
      "Designed backend architecture for model registration, deployment orchestration, inference routing, and lifecycle management.",
      "Owned REST APIs for enterprise deployments, model versions, predictions, and deployment health.",
      "Built Python services for online and batch inference, async task execution, and deployment state tracking.",
      "Developed containerized model-serving on Kubernetes with health checks, isolation, and automated rollback validation.",
      "Improved Jenkins/Docker deployment pipelines, reducing average deployment time by 34%.",
      "Optimized caching and database access, improving inference latency by 22% under high concurrency.",
      "Implemented RBAC, audit logging, secure authentication, and encrypted handling of model artifacts.",
      "Led design reviews and helped define engineering standards for distributed backend services.",
    ],
  },
  {
    company: "Intuit",
    role: "Software Engineer II",
    period: "04/2018 – 05/2020",
    location: "Mountain View, CA",
    description:
      "Financial technology platform supporting accounting, payments, tax, payroll, and small-business financial workflows.",
    highlights: [
      "Designed Spring Boot microservices for onboarding, account management, financial reporting, and transactions.",
      "Owned REST API design for customer profiles, payments, reporting, and internal financial operations.",
      "Built Kafka event-processing services for transaction updates, payment notifications, and workflow coordination.",
      "Optimized MySQL schemas and queries, reducing average API response time by 21%.",
      "Developed React and TypeScript interfaces for financial dashboards and operational tools.",
      "Modernized Docker/Jenkins release pipelines, reducing release duration by 28%.",
      "Implemented OAuth2, RBAC, encryption, and audit logging for sensitive financial data.",
    ],
  },
  {
    company: "Google",
    role: "Software Engineer",
    period: "10/2015 – 02/2018",
    location: "Mountain View, CA",
    description:
      "Large-scale distributed infrastructure and backend services supporting globally deployed products.",
    highlights: [
      "Developed distributed backend components for high-volume production services with strict reliability targets.",
      "Built internal APIs using Protocol Buffers and gRPC for efficient inter-service communication.",
      "Designed data-access components for Bigtable and Spanner, improving storage access patterns.",
      "Improved service performance by 18% through concurrency, caching, and asynchronous processing.",
      "Built automation for deployment validation and production diagnostics, reducing repetitive work by 25%.",
      "Participated in design reviews, capacity planning, incident response, and reliability improvements.",
    ],
  },
] as const;

export const education = {
  degree: "Bachelor of Science in Computer Science",
  school: "California Institute of Technology",
  period: "09/2011 – 06/2015",
  location: "Pasadena, CA",
};

export const skillGroups = [
  {
    title: "Languages",
    items: ["Python", "Java", "Go", "TypeScript", "JavaScript", "SQL", "C++"],
  },
  {
    title: "Backend & APIs",
    items: [
      "FastAPI",
      "Flask",
      "Spring Boot",
      "Node.js",
      "REST",
      "GraphQL",
      "gRPC",
      "Microservices",
    ],
  },
  {
    title: "AI & Machine Learning",
    items: [
      "LLM Integration",
      "RAG",
      "Vector Search",
      "Model Serving",
      "Inference Pipelines",
      "NLP",
      "MLflow",
    ],
  },
  {
    title: "Cloud & DevOps",
    items: [
      "AWS",
      "Google Cloud",
      "Azure",
      "Kubernetes",
      "Docker",
      "Terraform",
      "GitHub Actions",
      "Jenkins",
    ],
  },
  {
    title: "Data & Messaging",
    items: [
      "PostgreSQL",
      "MySQL",
      "Redis",
      "Elasticsearch",
      "Kafka",
      "Bigtable",
      "Spanner",
    ],
  },
  {
    title: "Security & Observability",
    items: [
      "OAuth2",
      "SSO",
      "RBAC",
      "OpenTelemetry",
      "Prometheus",
      "Grafana",
      "ELK Stack",
    ],
  },
] as const;

export const contactHighlights = [
  {
    title: "Platform Leader",
    detail: "Architecture reviews, mentorship, and cross-team delivery",
  },
  {
    title: "AI Systems Builder",
    detail: "Production LLM workflows, model serving, and MLOps platforms",
  },
  {
    title: "Proven Impact",
    detail: "10+ years shipping reliable systems at Google, Intuit, and AI platforms",
  },
] as const;
