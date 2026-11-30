import profilePhoto from '../assets/profile-photo.webp';

export const portfolioData = {
  profile: {
    name: "Dinindu Akalanka",
    roles: [
      "Full-Stack Developer",
      "AI & LLM Systems Engineer",
      "Cloud & DevOps Engineer"
    ],
    bio: "I'm a full-stack and AI engineer and a Computer Science undergraduate at the University of Jaffna, focused on building production software end to end. As full-stack lead on a five-person team, I delivered a live platform that runs a textile retailer's online store, payments, inventory and production floor, and built its AI microservice: grounded shopping and business assistants plus demand forecasting. I then deployed the same multi-service system to AWS with Terraform, ECS Fargate and keyless GitHub Actions CI/CD, and I freelance on Upwork building React and React Native interfaces.\n\nI care about software that stays correct in production: tested, observable, documented and secure by default, and I'm open to software engineering and AI engineering opportunities.",
    shortBio: "Full-stack & AI engineer building production systems end to end: Next.js and NestJS platforms, grounded LLM services and AWS infrastructure. CS undergraduate, University of Jaffna.",
    avatar: profilePhoto,
    location: "Sri Lanka",
    email: "akalankada2018@gmail.com",
    resumeUrl: "/Dinindu_Akalanka_Resume.pdf",
    social: {
      github: "https://github.com/DininduAkalanka",
      linkedin: "https://www.linkedin.com/in/dinindu-akalanka-990610270/",
      hackerrank: "https://www.hackerrank.com/profile/dinindu_akalanka"
    },
    certificationsUrl: "https://www.linkedin.com/in/dinindu-akalanka-990610270/details/certifications/",
    // Evidence over vanity counts: every figure maps to a project or credential
    stats: [
      { label: "Client platform in production", value: "Live" },
      { label: "Engineers on the team I led", value: "5" },
      { label: "Services deployed on AWS", value: "3" },
      { label: "Verified certifications", value: "12" }
    ]
  },

  // Grouped by discipline, role-first; every core skill is applied in a listed project.
  skills: [
    // AI & LLM Engineering
    { id: "1", name: "RAG Pipelines", category: "AI & LLM Engineering", iconKey: "rag" },
    { id: "2", name: "LLM Integration & Tool Calling", category: "AI & LLM Engineering", iconKey: "llm" },
    { id: "3", name: "Vector Search (pgvector)", category: "AI & LLM Engineering", iconKey: "vector" },
    { id: "4", name: "Embeddings", category: "AI & LLM Engineering", iconKey: "embeddings" },
    { id: "5", name: "Prompt Engineering & Guardrails", category: "AI & LLM Engineering", iconKey: "genai" },
    { id: "6", name: "Demand Forecasting", category: "AI & LLM Engineering", iconKey: "optimization" },
    { id: "7", name: "TensorFlow", category: "AI & LLM Engineering", iconKey: "tensorflow" },
    { id: "8", name: "PyTorch", category: "AI & LLM Engineering", iconKey: "pytorch" },
    { id: "9", name: "Computer Vision", category: "AI & LLM Engineering", iconKey: "vision" },
    { id: "10", name: "NumPy", category: "AI & LLM Engineering", iconKey: "numpy" },
    { id: "11", name: "Pandas", category: "AI & LLM Engineering", iconKey: "pandas" },
    // Backend & APIs
    { id: "12", name: "NestJS", category: "Backend & APIs", iconKey: "nestjs" },
    { id: "13", name: "Node.js", category: "Backend & APIs", iconKey: "nodejs" },
    { id: "14", name: "FastAPI", category: "Backend & APIs", iconKey: "fastapi" },
    { id: "15", name: "Express.js", category: "Backend & APIs", iconKey: "expressjs" },
    { id: "16", name: "REST API Design", category: "Backend & APIs", iconKey: "api" },
    { id: "17", name: "Prisma ORM", category: "Backend & APIs", iconKey: "prisma" },
    { id: "18", name: "PostgreSQL", category: "Backend & APIs", iconKey: "postgresql" },
    { id: "19", name: "MySQL", category: "Backend & APIs", iconKey: "mysql" },
    { id: "20", name: "MongoDB", category: "Backend & APIs", iconKey: "mongodb" },
    { id: "21", name: "Firebase", category: "Backend & APIs", iconKey: "firebase" },
    { id: "22", name: "JWT Auth & RBAC", category: "Backend & APIs", iconKey: "jwt" },
    // Frontend & Mobile
    { id: "23", name: "React", category: "Frontend & Mobile", iconKey: "react" },
    { id: "24", name: "Next.js", category: "Frontend & Mobile", iconKey: "nextjs" },
    { id: "25", name: "React Native", category: "Frontend & Mobile", iconKey: "reactnative" },
    { id: "26", name: "Expo", category: "Frontend & Mobile", iconKey: "expo" },
    { id: "27", name: "Tailwind CSS", category: "Frontend & Mobile", iconKey: "tailwindcss" },
    { id: "28", name: "HTML5", category: "Frontend & Mobile", iconKey: "html5" },
    { id: "29", name: "CSS3", category: "Frontend & Mobile", iconKey: "css3" },
    // Cloud & DevOps
    { id: "30", name: "AWS (ECS, RDS, ECR, IAM)", category: "Cloud & DevOps", iconKey: "aws" },
    { id: "31", name: "Terraform", category: "Cloud & DevOps", iconKey: "terraform" },
    { id: "32", name: "Docker", category: "Cloud & DevOps", iconKey: "docker" },
    { id: "33", name: "GitHub Actions CI/CD", category: "Cloud & DevOps", iconKey: "githubactions" },
    { id: "34", name: "Vercel", category: "Cloud & DevOps", iconKey: "vercel" },
    { id: "35", name: "Render", category: "Cloud & DevOps", iconKey: "render" },
    { id: "36", name: "Neon Postgres", category: "Cloud & DevOps", iconKey: "neon" },
    { id: "37", name: "Linux", category: "Cloud & DevOps", iconKey: "linux" },
    { id: "38", name: "Git & GitHub", category: "Cloud & DevOps", iconKey: "git" },
    // Languages
    { id: "39", name: "TypeScript", category: "Languages", iconKey: "typescript" },
    { id: "40", name: "JavaScript (ES6+)", category: "Languages", iconKey: "javascript" },
    { id: "41", name: "Python", category: "Languages", iconKey: "python" },
    { id: "42", name: "SQL", category: "Languages", iconKey: "sql" },
    { id: "43", name: "Java", category: "Languages", iconKey: "java" },
    { id: "44", name: "PHP", category: "Languages", iconKey: "php" },
    // Testing & Quality
    { id: "45", name: "Jest", category: "Testing & Quality", iconKey: "jest" },
    { id: "46", name: "Pytest", category: "Testing & Quality", iconKey: "pytest" },
    { id: "47", name: "Playwright", category: "Testing & Quality", iconKey: "playwright" },
    { id: "48", name: "Cypress", category: "Testing & Quality", iconKey: "cypress" },
    { id: "49", name: "k6 Load Testing", category: "Testing & Quality", iconKey: "k6" },
    { id: "50", name: "Postman", category: "Testing & Quality", iconKey: "postman" }
  ],

  projects: [
    {
      id: "10",
      title: "AWS Cloud Deployment & Multi‑Service CI/CD: Textile Automation Platform",
      description: "Designed and delivered an end-to-end AWS deployment of a three-service, AI-enabled web application (Next.js frontend, NestJS REST API, FastAPI RAG service) as a hands-on cloud engineering and DevOps project: architecture, infrastructure as code, automated releases and operational documentation, built solo.\n\nInfrastructure as Code: Terraform (with S3 remote state) provisions a two-Availability-Zone VPC with six subnets across public, application and database tiers; an internet-facing Application Load Balancer with path-based routing; three Amazon ECS services on AWS Fargate; Amazon RDS for PostgreSQL in private database subnets; private Amazon ECR repositories with immutable tags; AWS Cloud Map private DNS for service discovery; and CloudWatch logs and metrics. Secrets live in AWS Secrets Manager and are injected when tasks start; security groups restrict every hop, and the database is reachable only on TCP 5432 from approved services.\n\nKeyless CI/CD with GitHub Actions: three path-filtered workflows release each service independently. Each run authenticates to AWS through GitHub OIDC and AWS STS (no stored AWS access keys; trust scoped to this repository and branch), builds a Docker image tagged with the commit SHA and run ID, pushes it to ECR, registers a new ECS task-definition revision, updates the service and verifies that the new revision reaches a steady state. Recorded deployments complete in about 4-12 minutes. Terraform owns the infrastructure while the pipeline owns the running release, so infrastructure changes never roll back a deployment.\n\nOperated like a real system: seven Architecture Decision Records (ECS Fargate, no NAT Gateway, OIDC, Cloud Map, immutable images, migration tasks), an AWS Well-Architected review across all six pillars with a prioritised gap analysis (HTTPS via ACM, private subnets, Multi-AZ, alarms), a runbook, troubleshooting playbooks, cost management (no NAT Gateway, Graviton db.t4g.micro, Cloud Map instead of internal load balancers) and teardown and recovery procedures. Verified in AWS: all services at steady state, healthy load-balancer targets, RDS connected, service discovery and service-to-service API-key authentication working.",
      shortDescription: "Multi-service AWS deployment: Terraform-provisioned VPC, ECS Fargate, RDS and ALB, released by keyless GitHub Actions CI/CD (OIDC), with ADRs and a Well-Architected review.",
      image: "/projects/aws-cloud-architecture.webp",
      imageFull: "/projects/aws-cloud-architecture-full.webp",
      imageFullLabel: "View full-size architecture",
      imageFit: "contain", // architecture diagram — never crop
      imageBg: "#181818",
      tags: ["AWS", "Terraform", "ECS Fargate", "GitHub Actions", "Docker", "RDS PostgreSQL", "ECR", "ALB", "IAM / OIDC", "Secrets Manager", "CloudWatch", "Cloud Map"],
      category: "Cloud & DevOps",
      role: "Cloud & DevOps Engineer",
      team: "Solo Project",
      timeline: "14 Build Phases",
      liveUrl: "",
      githubUrl: "https://github.com/DininduAkalanka/textile-automation-aws-deployment"
    },
    {
      id: "5",
      title: "Smart Textile Automation Platform — AI‑Powered Retail & Manufacturing",
      description: "A production system that runs a textile, apparel and uniform retailer end to end, live at nandanatextile.lk: an online storefront with made-to-measure ordering, a back office for orders, payments and inventory, and a mobile worker portal for the production floor.\n\nAs full-stack lead on a five-person team, I owned the architecture and built the AI microservice (FastAPI). It powers a customer shopping assistant that may only recommend products retrieved from the live catalogue, with prices and stock read back from the database rather than the model; a business assistant that answers the owner's questions through whitelisted, parameterised tools and flags any figure it cannot verify; and Holt-Winters demand forecasting with reorder suggestions. It reads through a dedicated read-only database role, accepts calls only with an internal API key, limits inputs against prompt injection, and the shop falls back to plain catalogue search if it is unavailable.\n\nThe platform is three services around PostgreSQL: a Next.js storefront and admin, a NestJS API that is the only writer, and the AI microservice. Made-to-measure orders become production tasks (Cutting → Stitching → Finishing → Quality Check) that carry each customer's measurements to tailors' phones; payments (PayHere cards, cash on delivery, instalments) are confirmed only by the gateway's signed server-to-server notification; and stock is an append-only ledger reserved in locked transactions so concurrent buyers cannot oversell.\n\nIn production, the storefront runs on Vercel, the API and AI microservice run as Docker containers on Render, and PostgreSQL 16 runs on Neon. Every change goes through GitHub Actions CI/CD (unit, integration, Cypress and Playwright suites), with k6 load testing.",
      shortDescription: "Live in production: a textile retailer's storefront, made-to-measure orders, payments, stock ledger and production-floor app, with an AI microservice for grounded assistants and demand forecasting.",
      image: "/projects/textile-automation-platform.webp",
      imageFit: "contain", // device mockup on a dark backdrop — never crop
      imageBg: "#080808",
      tags: ["FastAPI", "RAG", "Next.js", "NestJS", "PostgreSQL", "Docker", "TypeScript", "Python", "Vercel", "Render", "Neon", "GitHub Actions"],
      category: "AI/ML",
      role: "Full-Stack Lead & AI Microservice",
      team: "5 Members",
      timeline: "4 Months",
      liveUrl: "https://www.nandanatextile.lk",
      githubUrl: "https://github.com/DininduAkalanka/textile-automation-platform"
    },
    {
      id: "0",
      title: "CommercePilot — Multi-Tenant SaaS Commerce Automation",
      description: "Designed and developed a multi-tenant SaaS platform that automates WhatsApp-based commerce for small businesses using AI-powered order processing. The platform leverages Retrieval-Augmented Generation (RAG), vector search, multilingual natural language understanding, confidence-based AI workflows, and human-in-the-loop approval to transform customer conversations into verified e-commerce orders. Built with a modular architecture, a secure multi-tenant design, real-time processing, automated testing and cloud-native deployment.",
      shortDescription: "Multi-tenant SaaS platform automating WhatsApp commerce via AI order processing, RAG vector search, multilingual NLP, and human-in-the-loop verification.",
      image: "/projects/commercepilot.webp",
      imageFit: "contain", // marketing composite — never crop
      imageBg: "#f2f0eb",
      tags: ["Next.js", "NestJS", "TypeScript", "PostgreSQL", "pgvector", "RAG", "WhatsApp API", "Docker"],
      category: "AI/ML",
      role: "Full Stack Architect",
      team: "Solo Project",
      timeline: "4 Months",
      liveUrl: "https://commerce-pilot-multi-tenant-saa-s-c.vercel.app/login",
      githubUrl: "https://github.com/DininduAkalanka/CommercePilot-Multi-Tenant-SaaS-Commerce-Automation-Platform"
    },
    {

      id: "1",
      title: "CrisisFlow — AI-Powered Disaster Response Platform",
      description: "Engineered an AI-powered disaster response platform that assists emergency management teams by automating incident analysis, geospatial intelligence, and crisis coordination. The platform integrates computer vision, natural language processing, vector similarity search, and spatial analytics to classify disaster events, extract actionable information from multilingual emergency reports, detect duplicate incidents, and visualize high-priority response zones through interactive mapping. Designed using a scalable API-first architecture with real-time system monitoring, performance optimization, and containerized deployment.",
      shortDescription: "Intelligent disaster response platform using TensorFlow (87% accuracy) to classify and coordinate emergency incidents in real-time with interactive mapping.",
      image: "/projects/crisisflow.webp",
      tags: ["React", "FastAPI", "Python", "PostgreSQL", "TensorFlow", "Docker"],
      category: "AI/ML",
      role: "Lead Architect",
      team: "3 Engineers",
      timeline: "3 Months",
      liveUrl: "",
      githubUrl: "https://github.com/DininduAkalanka/CrisisFlow-AI-Powered-Disaster-Response-Platform"
    },
    {
      id: "2",
      title: "UniMatePro — AI-Powered University Companion",
      description: "Developed an AI-powered cross-platform mobile application that enhances the university experience by combining intelligent study assistance, academic organization, and personalized productivity tools within a single platform. The application integrates multiple AI models (Llama 3.2, BART) for conversational assistance, text summarization, and semantic search while leveraging Firebase cloud services, modern React Native architecture, and native mobile capabilities to deliver a scalable, responsive, and feature-rich student productivity ecosystem.",
      shortDescription: "Cross-platform React Native app combining an AI study assistant, academic organization and semantic search, powered by Firebase and Llama 3.2.",
      image: "/projects/unimatepro.webp",
      imageFit: "contain", // marketing composite — never crop
      imageBg: "#f5f1eb",
      tags: ["React Native", "Expo", "TypeScript", "Firebase", "Llama 3.2", "BART", "Semantic Search", "Mobile"],
      category: "AI/ML",
      role: "Mobile Developer",
      team: "2 Members",
      timeline: "2 Months",
      liveUrl: "https://youtu.be/E3zwa5xyZ9k?si=zxRQH7ERwgfq-S6A",
      githubUrl: "https://github.com/DininduAkalanka/UniMatePro-AI-Powered-University-Companion-"
    },
    {
      id: "3",
      title: "SeqSync — Sequence Alignment Visualizer",
      description: "A bioinformatics tool implementing and visualizing Needleman-Wunsch and Smith-Waterman algorithms with real-time dynamic programming matrix rendering. Built solo with React 19 + Vite in under 2 weeks. Provides step-by-step traceback animation, custom scoring matrices, and side-by-side comparison — making complex algorithmic concepts visually intuitive for students.",
      shortDescription: "Interactive bioinformatics visualizer for Needleman-Wunsch & Smith-Waterman algorithms — built solo with React 19 + Vite in under 2 weeks.",
      image: "/projects/seqsync.webp",
      imageFit: "contain", // marketing composite — never crop
      imageBg: "#f4ece5",
      tags: ["React 19", "Vite", "JavaScript", "Bioinformatics", "Algorithms"],
      category: "Web",
      role: "Full Stack Dev",
      team: "Solo Project",
      timeline: "2 Weeks",
      liveUrl: "https://dininduakalanka.github.io/SeqSync/",
      githubUrl: "https://github.com/DininduAkalanka/SeqSync"
    },
    {
      id: "4",
      title: "CeylonTour.com — Tourism Management Platform",
      description: "Architected and developed a full-stack digital tourism and itinerary management platform designed to streamline travel bookings and customer inquiries. The platform features an automated reservation engine with SMTP mailer integration for instant customer booking verifications, parameterized SQL database security against injection vulnerabilities, custom responsive UI layouts, and direct WhatsApp API dispatch. Built to deliver reliable performance, optimized database query execution, and seamless cross-device accessibility for high-traffic tourism operations.",
      shortDescription: "Full-featured tourism & booking management platform featuring real-time itinerary reservation, automated SMTP email dispatch, secure SQL parameterization, and instant WhatsApp customer integration.",
      image: "/projects/ceylontour.webp",
      tags: ["PHP", "MySQL", "JavaScript", "HTML5", "CSS3", "Bootstrap"],
      category: "Web",
      role: "Backend Dev",
      team: "3 Members",
      timeline: "2 Months",
      liveUrl: "https://ceylontour.infinityfreeapp.com/",
      githubUrl: "https://github.com/DininduAkalanka/Ceylon-Tour-Project"
    },
    {
      id: "6",
      title: "To-Do List Application",
      description: "Responsive task manager built with React hooks (useState, useEffect), featuring add, delete, and reorder controls with intuitive up/down prioritization. Lightweight vanilla CSS with smooth transitions and persistent state. Deployed as a live GitHub Pages app with zero external dependencies beyond React.",
      shortDescription: "Interactive React task manager with add, delete, and reorder functionality — deployed live on GitHub Pages with zero external dependencies.",
      image: "/projects/todolist.webp",
      tags: ["React", "CSS", "JavaScript"],
      category: "Web",
      role: "Frontend Dev",
      team: "Solo Dev",
      timeline: "1 Week",
      liveUrl: "https://dininduakalanka.github.io/To-Do-List-React/",
      githubUrl: "https://github.com/DininduAkalanka/To-Do-List-React"
    },
    {
      id: "7",
      title: "Weather Application",
      description: "Real-time weather app consuming the OpenWeather API to display temperature, humidity, and wind speed with dynamic condition-based icons. Built with vanilla HTML/CSS/JS + Bootstrap — achieves a 95+ Lighthouse performance score on mobile. Handles API error states gracefully with user-friendly fallback UI.",
      shortDescription: "Real-time weather app using OpenWeather API — 95+ Lighthouse performance score, dynamic icons, handles API errors gracefully.",
      image: "/projects/weather.webp",
      tags: ["HTML", "CSS", "JavaScript", "Bootstrap", "OpenWeather API"],
      category: "Web",
      role: "Frontend Dev",
      team: "Solo Dev",
      timeline: "3 Days",
      liveUrl: "https://dininduakalanka.github.io/Weather-App/",
      githubUrl: "https://github.com/DininduAkalanka/Weather-App"
    },
    {
      id: "8",
      title: "Bank Account ATM System",
      description: "Java OOP console application implementing a 2-account ATM system (Savings & Current) demonstrating inheritance, polymorphism, and encapsulation. Menu-driven interface handles deposits, withdrawals, balance inquiries, and account info. Written to match real-world banking logic with input validation and edge-case handling.",
      shortDescription: "Java OOP ATM system demonstrating inheritance & polymorphism — Savings & Current accounts with full deposit/withdrawal/inquiry operations.",
      image: "/projects/bankatm.webp",
      tags: ["Java", "OOP"],
      category: "Desktop",
      role: "Developer",
      team: "Solo Dev",
      timeline: "1 Week",
      liveUrl: "",
      githubUrl: "https://github.com/DininduAkalanka/Bank-ATM-Management-System"
    }
  ],

  experience: [
    // Education first: as a current student, the degree is the primary credential
    {
      id: "1",
      type: "education",
      role: "Bachelor of Science Honours, Computer Science",
      company: "University of Jaffna",
      companyUrl: "https://csc.jfn.ac.lk/",
      logo: "/logos/university-of-jaffna.webp",
      location: "Jaffna, Sri Lanka",
      startDate: "2023",
      endDate: "2027 (Expected)",
      description: "Pursuing a 4-year Special Degree Program in Computer Science (Direct Intake) with a strong focus on full-stack development, artificial intelligence, and software engineering. Building real-world projects that combine modern web technologies with AI/ML capabilities.",
      highlights: [
        "Core Foundations: Mathematics for Computer Science, Data Structures & Algorithms, and Relational Database Systems.",
        "Advanced Modules: Software Engineering methodologies, Machine Learning, Artificial Intelligence, and Computer Networks.",
        "Practical Application: Hands-on implementation of full-stack web applications, AI models, and algorithmic problem solving.",
        "Specialized Track: Enrolled in the rigorous 4-year Special Degree Program designed for direct-intake computer science majors."
      ],
      liveUrl: "",
      curriculumUrl: "https://csc.jfn.ac.lk/courses-direct-intake/"
    },
    {
      id: "2",
      type: "work",
      role: "React Native & React.js Engineer",
      company: "Upwork",
      companyUrl: "https://www.upwork.com",
      logo: "/logos/upwork.webp",
      location: "Remote",
      startDate: "2025",
      endDate: "Present",
      description: "Frontend Developer specializing in React.js, React Native, JavaScript, HTML, and CSS. Creating clean, responsive, and user-friendly interfaces for modern web and mobile applications with growing expertise in AI and Machine Learning integrations.",
      highlights: [
        "Built dynamic, reusable UI components using React.js and Hooks, smoothly managing asynchronous data flows and REST APIs.",
        "Converted Figma designs into pixel-perfect, responsive layouts utilizing Tailwind CSS, Styled-Components, and Bootstrap.",
        "Explored and integrated AI-powered tools and simple ML models to enhance development workflows and automate intelligent UI behaviors.",
        "Delivered scalable, maintainable code on-time with strong problem-solving skills, clear communication, and Git collaboration."
      ],
      skills: ["React.js", "React Native", "JavaScript", "Tailwind CSS", "Styled-Components", "Bootstrap", "REST APIs", "Git"],
      liveUrl: "",
      githubUrl: ""
    }
  ],

  certifications: [
    // ★ HIGH PRIORITY — Specialization Certificates
    {
      id: "11",
      title: "Deep Learning Specialization",
      issuer: "DeepLearning.AI / Coursera",
      date: "Jun 2026",
      image: "/certificates/deep-learning-specialization.webp",
      credentialUrl: "https://www.coursera.org/account/accomplishments/specialization/certificate/LDXMZ5BHZ5JF"
    },
    {
      id: "12",
      title: "Prompt Engineering Specialization",
      issuer: "Vanderbilt University / Coursera",
      date: "Jun 2026",
      image: "/certificates/prompt-engineering-specialization.webp",
      credentialUrl: "https://www.coursera.org/account/accomplishments/specialization/6NK5MJGC01HS"
    },
    // AI & Deep Learning Courses
    {
      id: "1",
      title: "Neural Networks and Deep Learning",
      issuer: "DeepLearning.AI / Coursera",
      date: "Jun 2026",
      image: "/certificates/neural-networks-and-deep-learning.webp",
      credentialUrl: "https://www.coursera.org/account/accomplishments/verify/Y83URI0HMOE5"
    },
    {
      id: "2",
      title: "Convolutional Neural Networks",
      issuer: "DeepLearning.AI / Coursera",
      date: "Jun 2026",
      image: "/certificates/convolutional-neural-networks.webp",
      credentialUrl: "https://www.coursera.org/account/accomplishments/verify/Y4DD3I8HIT3W"
    },
    {
      id: "5",
      title: "Introduction to Large Language Models",
      issuer: "Google Cloud / Coursera",
      date: "Jun 2026",
      image: "/certificates/intro-to-large-language-models.webp",
      credentialUrl: "https://www.coursera.org/account/accomplishments/verify/JXNJ7AHFR9NO"
    },
    {
      id: "4",
      title: "Develop Generative AI Applications",
      issuer: "IBM / Coursera",
      date: "Jun 2026",
      image: "/certificates/develop-generative-ai-applications.webp",
      credentialUrl: "https://www.coursera.org/account/accomplishments/verify/L24Q32YZFYE6"
    },
    {
      id: "3",
      title: "Build RAG Applications: Get Started",
      issuer: "IBM / Coursera",
      date: "Jun 2026",
      image: "/certificates/build-rag-applications.webp",
      credentialUrl: "https://www.coursera.org/account/accomplishments/verify/CEGDLYQXY7F3"
    },
    {
      id: "6",
      title: "Machine Learning with Python",
      issuer: "LinkedIn Learning",
      date: "2026",
      image: "/certificates/machine-learning-with-python.webp",
      credentialUrl: "https://www.linkedin.com/learning/certificates/29af197a94296e911f2847754ed9f96e5969af393a0ecaac5d0b184bcb3291db?trk=share_certificate"
    },
    // Web & Frontend Certifications
    {
      id: "8",
      title: "React.js Certification",
      issuer: "HackerRank",
      date: "2024",
      image: "/certificates/hackerrank-react.webp",
      credentialUrl: "https://www.hackerrank.com/certificates/iframe/43c7c6feeed7"
    },
    {
      id: "10",
      title: "React Native, v3",
      issuer: "Frontend Masters",
      date: "2024",
      image: "/certificates/react-native-v3.webp",
      credentialUrl: "https://static.frontendmasters.com/ud/c/bf3eef5f85/YHzGPPlJYC/react-native-v3.pdf"
    },
    // DevOps & Other
    {
      id: "7",
      title: "DevOps Foundations",
      issuer: "LinkedIn Learning",
      date: "Feb 2026",
      image: "/certificates/devops-foundations.webp",
      credentialUrl: "https://www.linkedin.com/learning/certificates/2c5e793a4c6eaf0a7e2a3ad1a95e076f528c97edd0490fa3766a21a15db4f137?trk=share_certificate"
    },
    {
      id: "9",
      title: "SQL (Intermediate)",
      issuer: "HackerRank",
      date: "2024",
      image: "/certificates/hackerrank-sql-intermediate.webp",
      credentialUrl: "https://www.hackerrank.com/certificates/35f697abe301?test_finished=true"
    }
  ],

  testimonials: [],

  services: [
    {
      id: "1",
      icon: "brain",
      title: "AI & LLM Systems",
      description: "Grounded AI features that stay accurate on real business data, delivered as a secure, independently deployable microservice.",
      features: ["RAG and vector search (pgvector)", "LLM tool calling with answer verification", "Prompt-injection guardrails and graceful fallbacks", "Demand forecasting (Holt-Winters)"],
      proof: "Smart Textile Automation Platform · CommercePilot"
    },
    {
      id: "2",
      icon: "code",
      title: "Full-Stack Product Engineering",
      description: "End-to-end web platforms, from database schema to UI, built to stay correct under real traffic and real payments.",
      features: ["Next.js and React with TypeScript", "NestJS and FastAPI REST APIs", "PostgreSQL with Prisma and transactional workflows", "Payments, authentication and role-based access"],
      proof: "Smart Textile Automation Platform · CommercePilot · CrisisFlow"
    },
    {
      id: "3",
      icon: "cloud",
      title: "Cloud & DevOps",
      description: "Reproducible infrastructure and automated, verifiable releases on AWS and modern cloud platforms.",
      features: ["AWS: ECS Fargate, RDS, ALB, ECR, IAM", "Terraform infrastructure as code", "Docker and keyless GitHub Actions CI/CD (OIDC)", "Runbooks, monitoring and cost control"],
      proof: "AWS Cloud Deployment & Multi-Service CI/CD"
    },
    {
      id: "4",
      icon: "mobile",
      title: "Mobile & Frontend Engineering",
      description: "Cross-platform apps and responsive, accessible interfaces turned from design into production-ready code.",
      features: ["React Native and Expo", "Firebase authentication and cloud data", "Accessible, responsive UI with Tailwind CSS", "Figma-to-code delivery for clients"],
      proof: "UniMatePro · Upwork client work"
    }
  ]
};
