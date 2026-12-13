export const profile = {
  name: "Shikshit Gupta",
  role: "Senior AI Architect",
  location: "New York, NY",
  email: "guptashikshit@gmail.com",
  phone: "(917) 536-4813",
  linkedin: "https://www.linkedin.com/in/shikshit-gupta-52794913a/",
  github: "https://github.com/ALFAMODO?tab=repositories",
  resume: "/resume",
  resumePdf: "/assets/resume.pdf",
  portrait: "/assets/About.png",
  logo: "/assets/logo.jpeg",
};

export const heroRoles = [
  "Senior AI Architect",
  "Graph RAG Engineer",
  "LLM Systems Builder",
  "GenAI Product Engineer",
  "Data Scientist",
  "Full-Stack Developer",
];

export const heroImages = {
  city:
    "https://images.unsplash.com/photo-1501594907352-04cda38ebc29?auto=format&fit=crop&w=1600&q=80",
  neural:
    "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=1400&q=80",
  lab:
    "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1200&q=80",
};

export const stats = [
  { value: "5+", label: "Years building" },
  { value: "12", label: "Certifications" },
  { value: "10+", label: "AI/Data products" },
  { value: "4", label: "Industries" },
];

export const domains = ["Biopharma", "Ecommerce", "Fitness", "Edtech"];

export const capabilities = [
  {
    title: "AI Engineering",
    body: "LLM orchestration, RAG and Graph RAG pipelines, knowledge graphs, multimodal systems, fine-tuning, memory layers, and structured outputs.",
  },
  {
    title: "Production Systems",
    body: "Fast APIs, observability, retries, fallbacks, secure data handling, cloud deployment, and performance tuning.",
  },
  {
    title: "Data Products",
    body: "Analytics platforms, ML pipelines, predictive modeling, experimentation, visualization, and user-facing insight tools.",
  },
];

export const skills = [
  {
    title: "AI & LLMs",
    image: "/assets/skills/AI.jpg",
    items: ["LangChain", "LangGraph", "RAG", "Fine-tuning", "Transformers", "Multimodal AI"],
  },
  {
    title: "Machine Learning",
    image: "/assets/skills/MachineLearning.png",
    items: ["PyTorch", "Computer Vision", "NLP", "Embeddings", "Model Evaluation", "Scikit-learn"],
  },
  {
    title: "Data Science",
    image: "/assets/skills/DataScience.png",
    items: ["EDA", "Statistics", "A/B Testing", "Visualization", "Pandas", "Forecasting"],
  },
  {
    title: "Software & Cloud",
    image: "/assets/skills/nextjs.png",
    items: ["Next.js", "React Native", "Node.js", "AWS", "Docker", "MongoDB"],
  },
];

export const experiences = [
  {
    company: "UsefulBI Corporation",
    role: "Senior AI Architect",
    location: "New York, NY",
    duration: "Oct 2026 - Present",
    image: "/assets/usefulbi.jpg",
    website: "https://www.usefulbi.com/",
    summary:
      "Architecting AI applications on AWS (Bedrock AgentCore, EKS, IAM) for clinical biopharma clients across CSR authoring, protocol drafting, semantic layers, and IT financial management.",
    highlights: [
      "Engineered a Graph RAG pipeline for pharma data: an OWL/RDF ontology of core business entities, source-to-class mapping, and entity/relationship extraction into a knowledge graph.",
      "Delivered an end-to-end ITFM assistant on Bedrock AgentCore with MCP tools, DynamoDB, and bulk budget imports.",
      "Secured agents with a custom JWT authorizer on AgentCore Gateway, delegated-actor identity checks, and Bedrock Guardrails.",
    ],
  },
  {
    company: "Alfamodo Lifestyle",
    role: "Lead Forward Deployed Engineer",
    location: "New York, NY",
    duration: "Dec 2024 - Sep 2026",
    image: "/assets/alfamodo.jpg",
    website: "https://www.alfamodo.com/",
    summary:
      "Architecting production-grade agentic AI platforms with LangGraph/LangChain, memory layers, RAG, and personalized decision workflows.",
    highlights: [
      "Designed modular LLM orchestration with caching, batching, async execution, monitoring, retries, and fallbacks.",
      "Benchmarked LLM and multimodal models across latency, cost, and quality, reducing inference cost by roughly 40%.",
      "Built governance controls including audit logging, fallback strategies, and structured output validation.",
    ],
  },
  {
    company: "ZSAnalytics",
    role: "AI Engineer Intern",
    location: "New York, NY",
    duration: "Jan 2024 - Dec 2024",
    image: "/assets/ZSAnalytics.png",
    website: "https://zsanalytics.com/",
    summary:
      "Built multimodal AI teaching and attendance systems using LLaVA, GPS tracking, real-time sync, and production AI workflows.",
    highlights: [
      "Fine-tuned LLaVA on teacher audio, slide text, and images for interactive Q&A and slide explanations.",
      "Engineered smart attendance with GPS tracking for 15,000+ concurrent users and 99.8% uptime.",
    ],
  },
  {
    company: "Optiontools",
    role: "Data Scientist",
    location: "Noida, India",
    duration: "Dec 2022 - Aug 2023",
    image: "/assets/Optiontools.png",
    website: "https://www.optiontools.in",
    summary:
      "Developed financial intelligence and user analytics systems for option trading, onboarding, retention, and organic growth.",
    highlights: [
      "Built a RAG and LLM financial intelligence platform for premium users.",
      "Partnered with marketing and product teams to reduce churn and improve organic traffic.",
    ],
  },
  {
    company: "Capgemini",
    role: "Software Engineer",
    location: "Orlando, FL",
    duration: "Dec 2020 - Dec 2022",
    image: "/assets/Capgemini.png",
    website: "https://www.capgemini.com",
    summary:
      "Delivered cloud-native services, AWS migrations, fraud detection infrastructure, and high-availability deployment pipelines.",
    highlights: [
      "Productionized a fraud detection microservice on AWS with Python, REST APIs, logging, IAM, and monitoring.",
      "Led migration of Disney production workloads from on-prem infrastructure to AWS.",
    ],
  },
];

export const education = [
  {
    degree: "Master of Science in Artificial Intelligence",
    school: "Yeshiva University",
    location: "New York, NY",
    duration: "Aug 2023 - Dec 2024",
    image: "/assets/Education.jpg",
    notes: ["Advanced AI systems", "Machine learning specialization", "Production AI applications"],
  },
  {
    degree: "Bachelor of Technology in Information Technology",
    school: "Lovely Professional University",
    location: "Punjab, India",
    duration: "Aug 2017 - Aug 2021",
    image: heroImages.neural,
    notes: ["Software engineering foundations", "Systems thinking", "Application development"],
  },
];

export const certifications = [
  {
    title: "AI & Machine Learning",
    images: ["/assets/certifications/ai1.png", "/assets/certifications/ai2.png", "/assets/certifications/ai3.png", "/assets/certifications/ai4.png"],
  },
  {
    title: "Data Science & Analytics",
    images: ["/assets/certifications/ds1.png", "/assets/certifications/ds2.png", "/assets/certifications/ds3.png", "/assets/certifications/ds4.png"],
  },
  {
    title: "Software Engineering",
    images: ["/assets/certifications/sd1.png", "/assets/certifications/sd2.png", "/assets/certifications/sd3.png", "/assets/certifications/sd4.png"],
  },
];

export const productShowcases = [
  {
    id: "onlynyla",
    name: "OnlyNyla",
    eyebrow: "Women’s fashion ecommerce",
    title: "AI personalization for premium women’s clothing.",
    description:
      "A fashion commerce experience designed around personal styling, conversational discovery, and recommendation systems that adapt to style intent, occasion, fit preferences, and browsing behavior.",
    logo: "https://www.onlynyla.com/images/logo.jpg",
    href: "https://www.onlynyla.com",
    image:
      "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=1400&q=85",
    capabilities: ["AI stylist chatbot", "Personalized product ranking", "Recommendation engine", "Semantic catalog search"],
    palette: "rose",
  },
  {
    id: "swayamvar",
    name: "Swayamvar",
    eyebrow: "Semantic matchmaking app",
    title: "Finding compatible brides and grooms with embeddings.",
    description:
      "A matchmaking product that uses vector embeddings and semantic search to compare values, preferences, family context, lifestyle signals, and long-form partner intent beyond basic filters.",
    logo: null,
    href: null,
    image:
      "https://images.unsplash.com/photo-1529634806980-85c3dd6d34ac?auto=format&fit=crop&w=1400&q=85",
    capabilities: ["Vector embeddings", "Semantic compatibility search", "Preference-aware profiles", "Trust-first matching workflows"],
    palette: "amber",
  },
];

export const projects = [
  {
    title: "Agentic AI Recommendation & Search Platform",
    category: "AI",
    description:
      "Gemini-powered agents for real-time deal discovery, intent interpretation, cross-source comparison, vector similarity ranking, and long-running memory.",
    tech: ["LangChain", "MCP", "Pinecone", "Gemini", "Agents"],
    href: "https://github.com/ALFAMODO?tab=repositories",
  },
  {
    title: "Real-time AI Fitness Streaming Engine",
    category: "AI",
    description:
      "Scalable fitness pipeline with tool-using LLM orchestration, embeddings, OAuth, rate limiting, API Gateway, and observability.",
    tech: ["TypeScript", "AWS", "LLMs", "Prometheus"],
    href: "https://www.alfamodo.com/fitness/ai-tools/workout",
  },
  {
    title: "Geo-Facial Attendance App",
    category: "Mobile",
    description:
      "Attendance automation using geolocation and facial recognition for students and faculty, built with React Native, PyTorch, and Firebase.",
    tech: ["React Native", "PyTorch", "Firebase", "Computer Vision"],
  },
  {
    title: "Fitness Tracking App",
    category: "Mobile",
    description:
      "Workout, diet, and body analytics platform with trainer dashboards and an AI chatbot for personalized fitness recommendations.",
    tech: ["React Native", "Node.js", "AI/ML", "Analytics"],
  },
  {
    title: "Clothing Ecommerce Brand",
    category: "Web",
    description:
      "Fitness commerce platform with product discovery, robust transaction flow, detailed product content, and personalized recommendations.",
    tech: ["Next.js", "MongoDB", "AWS", "Stripe"],
    href: "https://www.alfamodo.com/",
  },
  {
    title: "Olympics Analysis",
    category: "Data",
    description:
      "Interactive Streamlit analytics app covering 120 years of Olympic performance, medal trends, athletes, and country insights.",
    tech: ["Python", "Streamlit", "Pandas", "Plotly"],
    href: "https://olympics-analysis-project.streamlit.app",
  },
  {
    title: "Healthcare Fraud Anomaly Detection",
    category: "ML",
    description:
      "Fraud detection workflow using PCA, KNN, statistical analysis, and anomaly detection to surface risky transaction patterns.",
    tech: ["Python", "PCA", "KNN", "Scikit-learn"],
    href: "https://github.com/ALFAMODO/Fraud-Detection",
  },
  {
    title: "Sentiment Analysis",
    category: "AI",
    description:
      "NLP sentiment analysis combining VADER and RoBERTa for quick rule-based signals and deeper contextual understanding.",
    tech: ["Python", "RoBERTa", "VADER", "NLP"],
    href: "https://github.com/ALFAMODO/Sentiment-Analysis-using-Roberta-Model",
  },
];

export const resumeData = {
  headline: "Senior AI Architect",
  summary:
    "Senior AI Architect building agentic systems, Graph RAG and knowledge-graph pipelines, secure AWS AI platforms, and data products across clinical biopharma, commerce, education, finance, and fitness.",
  contact: [
    { label: "Phone", value: "(917) 536-4813", href: "tel:9175364813" },
    { label: "Email", value: "guptashikshit@gmail.com", href: "mailto:guptashikshit@gmail.com" },
    { label: "LinkedIn", value: "linkedin.com/in/shikshitgupta", href: "https://www.linkedin.com/in/shikshitgupta" },
    { label: "Portfolio", value: "shikshitgupta.netlify.app", href: "https://shikshitgupta.netlify.app" },
    { label: "GitHub", value: "GitHub", href: profile.github },
  ],
  experience: [
    {
      role: "Senior AI Architect",
      company: "UsefulBI Corporation",
      location: "New York, NY",
      duration: "Oct 2026 - Present",
      bullets: [
        "Architect AI apps on AWS (AgentCore, EKS, IAM) for a biopharma client: CSR, protocol drafting, semantic layer, ITFM.",
        "Engineered a Graph RAG pipeline for pharma data: designed an OWL/RDF ontology of the client's core business entities, mapped structured and unstructured sources to its classes and properties, and extracted entities and relationships into a knowledge graph.",
        "Developed the data accelerator for Exelixis's semantic-layer chatbot, mapping structured and unstructured data into its model.",
        "Implemented Graph RAG accelerators for an executive chatbot with role-based access on the graph, so leaders see only their data.",
        "Delivered an end-to-end ITFM assistant on Bedrock AgentCore with MCP tools, DynamoDB, and bulk budget imports.",
        "Secured agents with a custom JWT authorizer on AgentCore Gateway, delegated-actor identity checks, and Bedrock Guardrails.",
        "Initiated a pharma logistics engagement: created 2+ POCs, a data and system blueprint, and onboarding demos for the client.",
      ],
    },
    {
      role: "Lead Forward Deployed Engineer",
      company: "Alfamodo Lifestyle",
      location: "New York, NY",
      duration: "Dec 2024 - Sep 2026",
      bullets: [
        "Engineered stateful AI Agent system using Gemini and structured memory, replacing manual processes and improving efficiency by 40%.",
        "Built MCP Server-powered backend and client to enable AI agents to autonomously call tools and query databases, supporting 5K+ daily requests with observability via LangSmith.",
        "Scaled platform from 0 to 10K+ users post-launch while maintaining a production-grade personalization engine.",
        "Optimized inference infrastructure to handle 5K+ daily requests, reducing latency from 450ms to 200ms.",
        "Reduced operating costs by 40% and doubled response speeds by building a custom benchmarking framework across 5+ LLMs.",
        "Developed RAG pipelines with multi-layer memory for highly personalized, context-aware user sessions.",
      ],
    },
    {
      role: "AI Engineer Intern",
      company: "ZSAnalytics",
      location: "New York, NY",
      duration: "Jan 2024 - Dec 2024",
      bullets: [
        "Fine-tuned LLaVA using PyTorch and DeepSpeed to enable real-time interactive Q&A for 7,000+ students.",
        "Led development of a multimodal AI system processing audio, text, and visual content to provide contextual explanations.",
        "Designed a GPS-integrated attendance app, reducing proxy attendance by 90% for 15,000+ concurrent users.",
        "Maintained accuracy-speed tradeoffs for low-latency systems supporting 15K+ concurrent users and 7K+ active learners.",
      ],
    },
    {
      role: "Machine Learning Engineer",
      company: "Optiontools",
      location: "Noida, India",
      duration: "Dec 2022 - Aug 2023",
      bullets: [
        "Developed RAG-based financial AI platform, delivering real-time stock and option trading strategies to premium users.",
        "Increased user activation by 20% through automated AI-driven financial intelligence and faster onboarding.",
        "Reduced customer churn by 15% by partnering with marketing and UX teams on personalized outreach for high-risk users.",
        "Drove 40% growth in organic traffic and 1M+ new user interactions by optimizing AI-driven ad targeting and SEO.",
      ],
    },
    {
      role: "Software Engineer",
      company: "Capgemini",
      location: "Orlando, FL",
      duration: "Dec 2020 - Dec 2022",
      bullets: [
        "Designed cloud-native fraud detection microservices on AWS SageMaker, improving detection accuracy by 40%.",
        "Led end-to-end migration of Disney production workloads to AWS, utilizing EC2, S3, and Auto Scaling for global scalability.",
        "Architected fault-tolerant deployment pipelines and monitoring to ensure high availability and operational resilience.",
        "Implemented secure data handling and IAM controls, integrating CloudWatch and failure analytics to track production uptime.",
      ],
    },
  ],
  skills: [
    {
      label: "Programming",
      items: ["Python", "React", "Next.js", "React Native", "TypeScript", "NodeJS", "NestJS", "MySQL"],
    },
    {
      label: "AI & Machine Learning",
      items: ["PyTorch", "LangChain", "LangGraph", "Transformers", "Qdrant", "LLM Integration", "Agentic Systems", "RAG", "Graph RAG", "OWL/RDF Ontologies", "Knowledge Graphs", "MCP"],
    },
    {
      label: "Cloud Architecture",
      items: ["AWS", "Lambda", "Bedrock AgentCore", "Bedrock Guardrails", "DynamoDB", "EKS", "IAM", "SageMaker", "MLFlow", "Airflow", "Docker", "Kubernetes"],
    },
  ],
  certifications: [
    "Natural Language Processing Specialization",
    "Google Advanced Data Analytics Specialization",
    "Deep Learning Specialization",
  ],
  projects: [
    {
      title: "Agentic AI Recommendation & Search Platform",
      stack: "LangChain, MCP, Pinecone, Gemini, Google AI Mode",
      bullets: [
        "Built high-throughput data ingestion with vector similarity ranking for precise search and improving recommendation accuracy by 35%.",
        "Integrated Gemini-powered agents to enable real-time deal discovery, reducing hallucinations by 40% with reference products.",
        "Architected deep agents for task planning, memory systems, and subagent spawning while implementing governance for secure AI operations.",
      ],
    },
    {
      title: "Real-time AI Fitness Streaming Engine",
      stack: "Typescript, Rate Limiting, Embeddings, OAuth, API Gateway, Prometheus",
      bullets: [
        "Improved a scalable streaming pipeline for daily plan generation using Kafka, supporting 10,000+ concurrent users with <250ms latency.",
        "Chained LLMs to external tools and APIs, enabling autonomous multi-tool reasoning with <300ms tool-call latency.",
        "Implemented rate-limited infrastructure with Prometheus monitoring, maintaining 99.9% uptime during high-traffic spikes.",
      ],
    },
  ],
  education: [
    {
      school: "Yeshiva University",
      degree: "Master of Science in Artificial Intelligence",
      duration: "Aug 2023 - Dec 2024",
    },
    {
      school: "Lovely Professional University",
      degree: "Bachelor of Technology in Information Technology",
      duration: "Aug 2017 - Aug 2021",
    },
  ],
};
