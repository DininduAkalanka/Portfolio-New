import profilePhoto from '../assets/ProfilePhoto.jpg';

export const defaultData = {
  profile: {
    name: "Dinindu Akalanka",
    roles: ["Full Stack Developer", "AI/ML Enthusiast", "Computer Science Undergraduate"],
    bio: "Computer Science Undergraduate at the University of Jaffna with a passion for building exceptional digital experiences. I specialize in full-stack web development, AI-powered applications, and interactive data visualizations — combining modern frameworks with intelligent solutions to create impactful software.",
    shortBio: "CS Undergraduate at University of Jaffna · Building intelligent, beautiful software at the intersection of AI and modern web development.",
    avatar: profilePhoto,
    location: "Sri Lanka",
    email: "dininduakalanka@gmail.com",
    resumeUrl: "/Dinindu_Akalanka_Resume.pdf",
    social: {
      github: "https://github.com/DininduAkalanka",
      linkedin: "https://www.linkedin.com/in/dinindu-akalanka-990610270/"
    },
    certificationsUrl: "https://www.linkedin.com/in/dinindu-akalanka-990610270/details/certifications/",
    stats: [
      { label: "Projects Completed", value: "7+" },
      { label: "Technologies", value: "15+" },
      { label: "GitHub Repos", value: "10+" },
      { label: "AI/ML Projects", value: "3+" }
    ]
  },

  skills: [
    // Languages
    { id: "1", name: "JavaScript (ES6+)", level: 90, category: "Languages", icon: "🟨", iconKey: "javascript" },
    { id: "2", name: "TypeScript", level: 85, category: "Languages", icon: "🟦", iconKey: "typescript" },
    { id: "3", name: "PHP", level: 85, category: "Languages", icon: "🐘", iconKey: "php" },
    { id: "4", name: "Python", level: 90, category: "Languages", icon: "🐍", iconKey: "python" },
    { id: "5", name: "Java", level: 85, category: "Languages", icon: "☕", iconKey: "java" },
    { id: "6", name: "SQL", level: 85, category: "Languages", icon: "🗄️", iconKey: "mysql" },
    // Frontend
    { id: "7", name: "React.js", level: 90, category: "Frontend", icon: "⚛️", iconKey: "react" },
    { id: "8", name: "React Native", level: 85, category: "Frontend", icon: "📱", iconKey: "react" },
    { id: "9", name: "Expo", level: 80, category: "Frontend", icon: "🚀", iconKey: "expo" },
    { id: "10", name: "Tailwind CSS", level: 90, category: "Frontend", icon: "💨", iconKey: "tailwindcss" },
    { id: "11", name: "HTML5", level: 95, category: "Frontend", icon: "🌐", iconKey: "html5" },
    { id: "12", name: "CSS3", level: 90, category: "Frontend", icon: "🎨", iconKey: "css3" },
    { id: "13", name: "Next.js", level: 85, category: "Frontend", icon: "▲", iconKey: "nextjs" },
    { id: "14", name: "AngularJS", level: 75, category: "Frontend", icon: "🅰️", iconKey: "angular" },
    // Backend
    { id: "15", name: "Node.js", level: 85, category: "Backend", icon: "🟢", iconKey: "nodejs" },
    { id: "16", name: "Express.js", level: 85, category: "Backend", icon: "🚂", iconKey: "expressjs" },
    { id: "17", name: "FastAPI", level: 80, category: "Backend", icon: "⚡", iconKey: "fastapi" },
    { id: "18", name: "RESTful APIs", level: 90, category: "Backend", icon: "🔌", iconKey: "api" },
    { id: "19", name: "JWT Auth", level: 85, category: "Backend", icon: "🔐", iconKey: "jwt" },
    { id: "21", name: "PostgreSQL", level: 85, category: "Backend", icon: "🐘", iconKey: "postgresql" },
    { id: "22", name: "MySQL", level: 90, category: "Backend", icon: "🐬", iconKey: "mysql" },
    // AI & ML
    { id: "23", name: "RAG Systems", level: 80, category: "AI & ML", icon: "🔍", iconKey: "rag" },
    { id: "24", name: "Vector Databases", level: 80, category: "AI & ML", icon: "🗃️", iconKey: "vector" },
    { id: "25", name: "LLM", level: 85, category: "AI & ML", icon: "🤖", iconKey: "llm" },
    { id: "26", name: "LLM Application", level: 85, category: "AI & ML", icon: "📱", iconKey: "llmapp" },
    { id: "27", name: "Embeddings", level: 80, category: "AI & ML", icon: "🔢", iconKey: "embeddings" },
    { id: "28", name: "PyTorch", level: 75, category: "AI & ML", icon: "🔥", iconKey: "pytorch" },
    { id: "29", name: "Computer Vision", level: 80, category: "AI & ML", icon: "👁️", iconKey: "vision" },
    { id: "30", name: "AI Workflows", level: 80, category: "AI & ML", icon: "⚙️", iconKey: "workflows" },
    // Deep Learning (Merged with AI & ML)
    { id: "31", name: "Deep Learning", level: 85, category: "AI & ML", icon: "🧠", iconKey: "deeplearning" },
    { id: "32", name: "TensorFlow", level: 85, category: "AI & ML", icon: "🟠", iconKey: "tensorflow" },
    { id: "33", name: "Generative AI", level: 85, category: "AI & ML", icon: "✨", iconKey: "genai" },
    { id: "34", name: "Model Optimization", level: 80, category: "AI & ML", icon: "📈", iconKey: "optimization" },
    // DevOps & Tools
    { id: "35", name: "Docker", level: 85, category: "DevOps & Tools", icon: "🐋", iconKey: "docker" },
    { id: "36", name: "Git", level: 90, category: "DevOps & Tools", icon: "📦", iconKey: "git" },
    { id: "37", name: "GitHub", level: 90, category: "DevOps & Tools", icon: "🐙", iconKey: "github" },
    { id: "38", name: "Postman", level: 90, category: "DevOps & Tools", icon: "📮", iconKey: "postman" },
    { id: "39", name: "Linux", level: 85, category: "DevOps & Tools", icon: "🐧", iconKey: "linux" },
    { id: "40", name: "CI/CD pipelines", level: 80, category: "DevOps & Tools", icon: "🔄", iconKey: "cicd" },
    { id: "41", name: "VS Code", level: 95, category: "DevOps & Tools", icon: "💻", iconKey: "vscode" },
    { id: "42", name: "Antigravity", level: 85, category: "DevOps & Tools", icon: "🚀", iconKey: "antigravity" }
  ],

  projects: [
    {
      id: "1",
      title: "CrisisFlow — AI-Powered Disaster Response Platform",
      description: "An intelligent disaster response platform that leverages state-of-the-art AI/ML models to analyze, classify, and coordinate emergency incidents in real-time. Built with React and FastAPI on the frontend, TensorFlow for image classification, Leaflet for interactive mapping, and PostgreSQL for data persistence. Features real-time incident reporting with photo upload, AI-driven urgency classification, and interactive map visualization with incident clustering.",
      shortDescription: "Intelligent disaster response platform using AI/ML to analyze, classify, and coordinate emergency incidents in real-time with interactive mapping.",
      image: "/projects/crisisflow.png",
      tags: ["React", "FastAPI", "Python", "PostgreSQL", "TensorFlow", "Docker"],
      category: "AI/ML",
      liveUrl: "",
      githubUrl: "https://github.com/DininduAkalanka/CrisisFlow-AI-Powered-Disaster-Response-Platform"
    },
    {
      id: "2",
      title: "UniMatePro — AI-Powered University Companion",
      description: "A cross-platform mobile application combining task management with AI and machine learning to provide predictive insights and automated academic assistance. It features a predictive analytics engine for deadline risks, burnout detection, a RAG system for context-aware Q&A, and a smart notification framework. Built with React Native, Firebase, and integrating Hugging Face's machine learning models including Meta Llama 3.",
      shortDescription: "AI-powered mobile app helping university students optimize academic performance with smart scheduling, AI tutoring, and performance analytics.",
      image: "/projects/unimate.png",
      tags: ["React Native", "Firebase", "Llama 3", "Machine Learning", "Mobile"],
      category: "AI/ML",
      liveUrl: "https://youtu.be/E3zwa5xyZ9k?si=zxRQH7ERwgfq-S6A",
      githubUrl: "https://github.com/DininduAkalanka/UniMatePro-AI-Powered-University-Companion-"
    },
    {
      id: "3",
      title: "SeqSync — Sequence Alignment Visualizer",
      description: "A professional bioinformatics visualization tool for biological sequence alignment analysis. It implements and visualizes Needleman-Wunsch and Smith-Waterman algorithms, providing real-time dynamic programming matrix visualization. Features include custom scoring matrices, side-by-side comparison, and optimal path traceback.",
      shortDescription: "Interactive visualization of Needleman-Wunsch & Smith-Waterman sequence alignment algorithms for bioinformatics education.",
      image: "/projects/seqsync.png?v=2",
      tags: ["React 19", "Vite", "JavaScript", "Bioinformatics", "Algorithms"],
      category: "Web",
      liveUrl: "https://dininduakalanka.github.io/SeqSync/",
      githubUrl: "https://github.com/DininduAkalanka/SeqSync"
    },
    {
      id: "4",
      title: "CeylonTour.com — Tourism Management Platform",
      description: "A comprehensive platform to showcase Sri Lankan tourism packages, handle bookings, manage customer inquiries, and collect feedback. Features interactive booking system, real-time availability, secure backend processing with SQL injection protection, automated email notifications via SMTP, and WhatsApp integration.",
      shortDescription: "Full-stack tourism management web application for Sri Lankan tour packages with booking system and admin dashboard.",
      image: "/projects/ceylontour.jpg",
      tags: ["PHP", "MySQL", "JavaScript", "HTML5", "CSS3", "Bootstrap"],
      category: "Web",
      liveUrl: "https://ceylontour.infinityfreeapp.com/",
      githubUrl: "https://github.com/DininduAkalanka/Ceylon-Tour-Project"
    },
    {
      id: "5",
      title: "Smart Textile Business Management & E-Commerce",
      description: "An integrated, intelligent business management system for a textile and uniform manufacturing business. The system combines customer-facing e-commerce capabilities with comprehensive backend business management tools, enhanced by artificial intelligence for predictive analytics and automated decision support.",
      shortDescription: "Integrated business management system combining customer-facing e-commerce with AI-powered predictive analytics for backend operations.",
      image: "",
      tags: ["AI Intelligence", "E-Commerce", "Business Management"],
      category: "Web",
      liveUrl: "",
      githubUrl: ""
    },
    {
      id: "6",
      title: "To-Do List Application",
      description: "A simple and interactive task manager built with React, CSS, and JavaScript, using the useState hook to manage dynamic task updates. It allows users to add, delete, and reorder tasks with intuitive controls, providing a clean and responsive interface for managing daily tasks. Features task prioritization with up/down controls and persistent state management.",
      shortDescription: "Interactive React task manager with add, delete, and reorder functionality using hooks and responsive design.",
      image: "/projects/todolist.png",
      tags: ["React", "CSS", "JavaScript"],
      category: "Web",
      liveUrl: "https://dininduakalanka.github.io/To-Do-List-React/",
      githubUrl: "https://github.com/DininduAkalanka/To-Do-List-React"
    },
    {
      id: "7",
      title: "Weather Application",
      description: "A simple and interactive weather application that fetches real-time weather data using the OpenWeather API. The app provides details about temperature, humidity, and wind speed and dynamically updates the weather icon based on the current weather conditions. Built with HTML, CSS, JavaScript, and Bootstrap for a clean, responsive interface.",
      shortDescription: "Real-time weather app using OpenWeather API with dynamic icons, temperature, humidity, and wind speed display.",
      image: "/projects/weather.png",
      tags: ["HTML", "CSS", "JavaScript", "Bootstrap", "OpenWeather API"],
      category: "Web",
      liveUrl: "https://dininduakalanka.github.io/Weather-App/",
      githubUrl: "https://github.com/DininduAkalanka/Weather-App"
    },
    {
      id: "8",
      title: "Bank Account ATM System",
      description: "A Java-based ATM system implementing Saving Account and Current Account types using object-oriented programming principles. Users interact through a menu-driven console interface to perform deposits, withdrawals, balance inquiries, and view detailed account information. Demonstrates strong understanding of OOP concepts including inheritance, polymorphism, and encapsulation.",
      shortDescription: "Java OOP-based ATM system with Saving & Current accounts, deposits, withdrawals, and account management.",
      image: "/projects/bankatm.png",
      tags: ["Java", "OOP"],
      category: "Desktop",
      liveUrl: "",
      githubUrl: "https://github.com/DininduAkalanka/Bank-ATM-Management-System"
    }
  ],

  experience: [
    {
      id: "1",
      role: "Bachelor of Science Honours, Computer Science",
      company: "University of Jaffna",
      companyUrl: "https://csc.jfn.ac.lk/",
      logo: "/projects/Jaffna_university_logo.png",
      location: "Jaffna, Sri Lanka",
      startDate: "2023-01",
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
      role: "React Native & React.js Engineer",
      company: "Upwork",
      companyUrl: "https://www.upwork.com",
      logo: "/projects/upworkLogo.png",
      location: "Remote",
      startDate: "2023-01",
      endDate: "Present",
      description: "Frontend Developer specializing in React.js, React Native, JavaScript, HTML, and CSS. Creating clean, responsive, and user-friendly interfaces for modern web and mobile applications with growing expertise in AI and Machine Learning integrations.",
      highlights: [
        "Built dynamic, reusable UI components using React.js and Hooks, smoothly managing asynchronous data flows and REST APIs.",
        "Converted Figma designs into pixel-perfect, responsive layouts utilizing Tailwind CSS, Styled-Components, and Bootstrap.",
        "Explored and integrated AI-powered tools and simple ML models to enhance development workflows and automate intelligent UI behaviors.",
        "Delivered scalable, maintainable code on-time with strong problem-solving skills, clear communication, and Git collaboration."
      ],
      liveUrl: "",
      githubUrl: ""
    }
  ],

  certifications: [
    {
      id: "1",
      title: "Neural Networks and Deep Learning",
      issuer: "DeepLearning.AI / Coursera",
      date: "Jun 2026",
      image: "/projects/Neural Networks and Deep Learning.png",
      issuerLogo: "https://upload.wikimedia.org/wikipedia/commons/9/97/Coursera-Logo_600x600.svg",
      credentialUrl: "https://www.coursera.org/account/accomplishments/verify/Y83URI0HMOE5"
    },
    {
      id: "2",
      title: "Convolutional Neural Networks",
      issuer: "DeepLearning.AI / Coursera",
      date: "Jun 2026",
      image: "/projects/Convolutional Neural Networks.png",
      issuerLogo: "https://upload.wikimedia.org/wikipedia/commons/9/97/Coursera-Logo_600x600.svg",
      credentialUrl: "https://www.coursera.org/account/accomplishments/verify/Y4DD3I8HIT3W"
    },
    {
      id: "3",
      title: "Build RAG Applications: Get Started",
      issuer: "IBM / Coursera",
      date: "Jun 2026",
      image: "/projects/Build RAG Applications Get Started.png",
      issuerLogo: "https://upload.wikimedia.org/wikipedia/commons/9/97/Coursera-Logo_600x600.svg",
      credentialUrl: "https://www.coursera.org/account/accomplishments/verify/CEGDLYQXY7F3"
    },
    {
      id: "4",
      title: "Develop Generative AI Applications",
      issuer: "IBM / Coursera",
      date: "Jun 2026",
      image: "/projects/Develop Generative AI Applications Get Started.png",
      issuerLogo: "https://upload.wikimedia.org/wikipedia/commons/9/97/Coursera-Logo_600x600.svg",
      credentialUrl: "https://www.coursera.org/account/accomplishments/verify/L24Q32YZFYE6"
    },
    {
      id: "5",
      title: "Introduction to Large Language Models",
      issuer: "Google Cloud / Coursera",
      date: "Jun 2026",
      image: "/projects/Introduction to Large Language Models.png",
      issuerLogo: "https://upload.wikimedia.org/wikipedia/commons/9/97/Coursera-Logo_600x600.svg",
      credentialUrl: "https://www.coursera.org/account/accomplishments/verify/JXNJ7AHFR9NO"
    },
    {
      id: "6",
      title: "Machine Learning with Python",
      issuer: "LinkedIn Learning",
      date: "2026",
      image: "/projects/Machine Learning with Python Foundations.png",
      issuerLogo: "https://upload.wikimedia.org/wikipedia/commons/c/ca/LinkedIn_logo_initials.png",
      credentialUrl: "https://www.linkedin.com/learning/certificates/29af197a94296e911f2847754ed9f96e5969af393a0ecaac5d0b184bcb3291db?trk=share_certificate"
    },
    {
      id: "7",
      title: "DevOps Foundations",
      issuer: "LinkedIn Learning",
      date: "Feb 2026",
      image: "/projects/DevOps Foundations.png",
      issuerLogo: "https://upload.wikimedia.org/wikipedia/commons/c/ca/LinkedIn_logo_initials.png",
      credentialUrl: "https://www.linkedin.com/learning/certificates/2c5e793a4c6eaf0a7e2a3ad1a95e076f528c97edd0490fa3766a21a15db4f137?trk=share_certificate"
    },
    {
      id: "8",
      title: "React.js Certification",
      issuer: "HackerRank",
      date: "2024",
      image: "/projects/React.png",
      issuerLogo: "https://upload.wikimedia.org/wikipedia/commons/4/40/HackerRank_Icon-1000px.png",
      credentialUrl: "https://www.hackerrank.com/certificates/iframe/43c7c6feeed7"
    },
    {
      id: "9",
      title: "SQL (Intermediate)",
      issuer: "HackerRank",
      date: "2024",
      image: "/projects/SQL(Intermediate).png",
      issuerLogo: "https://upload.wikimedia.org/wikipedia/commons/4/40/HackerRank_Icon-1000px.png",
      credentialUrl: "https://www.hackerrank.com/certificates/35f697abe301?test_finished=true"
    },
    {
      id: "10",
      title: "React Native, v3",
      issuer: "Frontend Masters",
      date: "2024",
      image: "/projects/React Native, v3.png",
      issuerLogo: "",
      credentialUrl: "https://static.frontendmasters.com/ud/c/bf3eef5f85/YHzGPPlJYC/react-native-v3.pdf"
    }
  ],

  testimonials: [],

  services: [
    { id: "1", icon: "code", title: "Full Stack Development", description: "End-to-end web application development using modern frameworks like React, Node.js, PHP, and database systems.", features: ["React & Vite", "PHP & Node.js", "MySQL & MongoDB", "REST API Development"] },
    { id: "2", icon: "brain", title: "AI & Machine Learning", description: "Building intelligent applications with AI/ML integration for real-world problem solving.", features: ["TensorFlow & TF Lite", "Gemini AI Integration", "Image Classification", "Smart Recommendations"] },
    { id: "3", icon: "palette", title: "UI/UX Design", description: "Crafting visually stunning, responsive interfaces with focus on user experience and modern design principles.", features: ["Responsive Design", "Interactive Animations", "Dark Mode Themes", "Mobile-First Approach"] },
    { id: "4", icon: "lightbulb", title: "Mobile Development", description: "Cross-platform mobile application development with Flutter and Dart for iOS and Android.", features: ["Flutter & Dart", "Firebase Integration", "On-Device ML", "Material Design"] }
  ],

  settings: {
    // Password is SHA-256 hashed (password + '_portfolio_salt_2026').
    // Raw password is NOT stored here. Use Admin Login form to authenticate.
    adminPassword: "0aecaf51274008c33aa3c1871712b47cf0b812a2c7b8440b102ca080fb511ead",
    siteName: "Dinindu Akalanka Portfolio",
    siteDescription: "Computer Science Undergraduate & Full Stack Developer"
  }
};
