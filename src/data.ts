import { Project, TimelineEvent, Achievement, SkillCategory } from "./types";

export const PROJECTS: Project[] = [
  {
    id: "disease-detection",
    title: "AI-Powered Healthy Disease Detection System",
    category: "AI & Healthcare / Deep Learning",
    description: "National-level Hackathon project designed for early high-throughput prediction of health diseases via data-driven deep neural models.",
    longDescription: "Selected for the prestigious Smart India Hackathon (SIH) internal college round. This system leverages advanced neural networks and deep-learning classification trees to parse multi-parametric patient data. By running secure correlation algorithms, it identifies biomarkers indicating high susceptibility to heart, liver, or renal chronic conditions up to 40% sooner than traditional checklist reviews.",
    role: "System Architect & AI-ML Model Designer",
    technologies: ["Python", "TensorFlow", "scikit-learn", "Pandas", "Matplotlib", "FastAPI"],
    githubUrl: "https://github.com/kodurisravya06",
    liveUrl: "https://github.com/kodurisravya06",
    previewUrl: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=1200&q=80",
    highlights: [
      "Secured Mallas Reddy internal round selection for Smart India Hackathon (SIH).",
      "Maintained 94.2% binary model accuracy for early detection of cardiac anomalies.",
      "Engineered clean REST APIs to serve predictions dynamically with sub-200ms latency.",
      "Contributed heavily to architectural blueprint mapping and classification logic paths."
    ]
  },
  {
    id: "smart-cart",
    title: "Smart Autonomous Cart System",
    category: "IoT & Computer Vision",
    description: "Award-winning physical-digital hybrid solution utilizing local automation to streamline grocery scan & checkout pipelines.",
    longDescription: "Awarded Second Prize in a college-level technical showcase. The system pairs weight detectors and proximity scans with a localized database to register and tally groceries in real time as they enter the cart. This effectively eliminates terminal queue delays and streamlines localized inventory management via reactive automation.",
    role: "Full-Stack & Hardware Logic Developer",
    technologies: ["C++", "Python", "Microcontrollers", "SQLite", "RFID Integration", "Streamlit"],
    githubUrl: "https://github.com/kodurisravya06",
    liveUrl: "https://github.com/kodurisravya06",
    previewUrl: "https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=1200&q=80",
    highlights: [
      "Awarded Second Prize in the high-stakes college technical showcase.",
      "Successfully processed parallel item entries with under 50ms verification feedback.",
      "Implemented localized state registers preventing inventory desynchronization.",
      "Optimized standard RF-scan routines for rapid cross-talk avoidance."
    ]
  },
  {
    id: "maasuraksha",
    title: "MaaSuraksha – Maternal Health Monitor",
    category: "Predictive Analytics & Remote Care",
    description: "An AI-powered maternal alert pipeline safeguarding high-risk pregnancies through immediate hypertensive classification.",
    longDescription: "MaaSuraksha is a high-impact social-service project built to address critical remote healthcare access hurdles. It implements highly efficient predictive algorithms trained on cardiovascular markers to screen for early warning signs of preeclampsia and pregnancy-induced hypertension.",
    role: "Machine Learning Research & Conceptual Designer",
    technologies: ["Python", "scikit-learn", "NumPy", "Flask", "React Native"],
    githubUrl: "https://github.com/kodurisravya06",
    liveUrl: "https://github.com/kodurisravya06",
    previewUrl: "https://images.unsplash.com/photo-1516627145497-ae6968895b74?auto=format&fit=crop&w=1200&q=80",
    highlights: [
      "Conceptualized an AI-first responsive alert engine with proactive SOS triggers.",
      "Formulated strict threshold models reducing diagnostic false alarms by 18%.",
      "Prioritized rural inclusion by designing a low-bandwidth, text-based fallback notifications map.",
      "Structured critical disease classification matrices based on clinical guidelines."
    ]
  }
];

export const TIMELINE: TimelineEvent[] = [
  {
    id: "edu-1",
    year: "2025 - PRESENT",
    title: "AI-Powered Healthy Disease Detection",
    subtitle: "Smart India Hackathon Development Round",
    type: "hackathon",
    description: "Developing system logic prototypes, feature scaling models, and testing multi-class classification accuracies in stressful competitive settings.",
    details: [
      "Collaborated on backend telemetry setups and pipeline orchestration.",
      "Presented structural logic to institutional evaluation panels."
    ]
  },
  {
    id: "edu-2",
    year: "2024 - 2025",
    title: "Smart Autonomous Cart Core Design",
    subtitle: "Undergraduate Practical Showcase",
    type: "career",
    description: "Spearheaded low-latency software development, hardware synchronization, and compiled binary operations on target microchips.",
    details: [
      "Built reliable databases for immediate grocery lookup.",
      "Drafted functional schematics and won the coveted college Second Prize."
    ]
  },
  {
    id: "edu-3",
    year: "2024",
    title: "MaaSuraksha System Concept Phase",
    subtitle: "Maternal Health Engineering Track",
    type: "achievement",
    description: "Engineered critical algorithm models checking for maternal arterial pressure spikes to avoid sudden vascular emergencies.",
    details: [
      "Curated historical datasets to train foundational gradient boost models.",
      "Spearheaded remote-first UI blueprints for rural clinical centers."
    ]
  },
  {
    id: "edu-4",
    year: "2024 - 2028",
    title: "B.Tech in Computer Science & Engineering (AI & ML)",
    subtitle: "Malla Reddy Engineering College, Hyderabad",
    type: "academic",
    description: "Undergrad specializing in major pillars of modern intelligence systems. Rigorous focus on Data Structures, Object-Oriented paradigms, and Core Mathematics of Neural Nets.",
    details: [
      "Secured outstanding academic ratings across core technical curriculums.",
      "Active participant in competitive coding leagues (HackerRank and LeetCode)."
    ]
  }
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    title: "Programming Languages",
    icon: "Code2",
    skills: [
      { name: "Python", level: 92, category: "Programming" },
      { name: "C++", level: 88, category: "Programming" },
      { name: "Java", level: 82, category: "Programming" },
      { name: "C", level: 85, category: "Programming" }
    ]
  },
  {
    title: "Artificial Intelligence & ML",
    icon: "BrainCircuit",
    skills: [
      { name: "Supervised Learning", level: 85, category: "AI/ML" },
      { name: "Unsupervised Learning", level: 80, category: "AI/ML" },
      { name: "Data Analyis / Pandas", level: 88, category: "AI/ML" },
      { name: "Scikit-Learn models", level: 84, category: "AI/ML" }
    ]
  },
  {
    title: "Core Computer Science",
    icon: "Cpu",
    skills: [
      { name: "Data Structures", level: 90, category: "Core CS" },
      { name: "Algorithms", level: 87, category: "Core CS" },
      { name: "OOPS (Object Oriented Spec)", level: 89, category: "Core CS" },
      { name: "Competitive Coding", level: 86, category: "Core CS" }
    ]
  },
  {
    title: "Tools & Platforms",
    icon: "Terminal",
    skills: [
      { name: "Git & GitHub", level: 80, category: "Tools" },
      { name: "VS Code Suite", level: 90, category: "Tools" },
      { name: "SQLite & Relational Base", level: 75, category: "Tools" },
      { name: "FastAPI / Flask", level: 78, category: "Tools" }
    ]
  }
];

export const ACHIEVEMENTS: Achievement[] = [
  {
    id: "ach-1",
    title: "5-Star DSA Specialist",
    issuer: "HackerRank League",
    date: "2024",
    description: "Achieved the prestigious five-star ranking in Data Structures & Algorithms, representing elite algorithmic proficiency and optimal time/space computational strategies.",
    badge: "star"
  },
  {
    id: "ach-2",
    title: "Second Prize Laureate",
    issuer: "College Technical Project Arena",
    date: "2025",
    description: "Awarded top silver honours for the Smart Cart Systems, recognized by industry criteria for innovation and scalability.",
    badge: "trophy"
  },
  {
    id: "ach-3",
    title: "SIH Selection",
    issuer: "Malla Reddy internal SIH selection panel",
    date: "2025",
    description: "Chosen among thousands of competing students to represent the MREC institution in the national-round development challenges under Smart India Hackathon frameworks.",
    badge: "award"
  },
  {
    id: "ach-4",
    title: "Elite Algorithmic Solver",
    issuer: "LeetCode Competitive System",
    date: "2024",
    description: "Mastered algorithmic patterns spanning high-dimensional matrices, recursive graphs, binary divisions, and sub-sequence lookups.",
    badge: "terminal"
  }
];
