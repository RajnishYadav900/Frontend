export interface SkillItem {
  name: string;
  level: number; // percentage 0-100
  proficiency: "Advanced" | "Proficient" | "Intermediate" | "Exploring";
  description: string;
  iconName: string;
}

export interface SkillCategory {
  id: string;
  category: string;
  description: string;
  icon: string;
  accentColor: string;
  skills: SkillItem[];
}

export const skillCategories: SkillCategory[] = [
  {
    id: "frontend",
    category: "Frontend Development",
    description: "Building responsive, modern, and accessible user interfaces with clean architecture.",
    icon: "Layout",
    accentColor: "from-cyan-500 to-blue-600",
    skills: [
      {
        name: "React",
        level: 90,
        proficiency: "Advanced",
        description: "Component architecture, hooks, state management, SPA routing, and performance optimization.",
        iconName: "Atom",
      },
      {
        name: "JavaScript (ES6+)",
        level: 88,
        proficiency: "Proficient",
        description: "Modern JS features, asynchronous programming, DOM APIs, Closures, and Promises.",
        iconName: "Code2",
      },
      {
        name: "Tailwind CSS",
        level: 92,
        proficiency: "Advanced",
        description: "Utility-first modern styling, responsive layouts, theme configurations, and custom design systems.",
        iconName: "Palette",
      },
      {
        name: "HTML5",
        level: 95,
        proficiency: "Advanced",
        description: "Semantic markup, accessibility (a11y), SEO-friendly structure, and web standards.",
        iconName: "FileCode",
      },
      {
        name: "CSS3",
        level: 90,
        proficiency: "Advanced",
        description: "Flexbox, CSS Grid, keyframe animations, transitions, and responsive fluid typography.",
        iconName: "Layers",
      },
    ],
  },
  {
    id: "programming",
    category: "Programming Languages",
    description: "Solid algorithmic and computer science foundations across key languages.",
    icon: "Terminal",
    accentColor: "from-blue-500 to-indigo-600",
    skills: [
      {
        name: "Python",
        level: 85,
        proficiency: "Proficient",
        description: "Data manipulation, scripting, OOP, AI libraries, algorithm design, and automation.",
        iconName: "FileTerminal",
      },
      {
        name: "JavaScript",
        level: 88,
        proficiency: "Proficient",
        description: "Core algorithms, data structures, full-stack prototyping, and event-driven patterns.",
        iconName: "Code2",
      },
      {
        name: "C Programming",
        level: 80,
        proficiency: "Intermediate",
        description: "Low-level memory management, pointers, data structures, and procedural computing.",
        iconName: "Cpu",
      },
      {
        name: "Java",
        level: 78,
        proficiency: "Intermediate",
        description: "Object-Oriented Programming (OOP), inheritance, interfaces, and backend principles.",
        iconName: "Coffee",
      },
    ],
  },
  {
    id: "backend",
    category: "Backend Fundamentals",
    description: "Server architecture understanding, RESTful paradigms, and API consumption.",
    icon: "Server",
    accentColor: "from-emerald-500 to-teal-600",
    skills: [
      {
        name: "Node.js",
        level: 75,
        proficiency: "Intermediate",
        description: "Runtime environment, event loop, asynchronous file I/O, npm packages, and server scripts.",
        iconName: "Server",
      },
      {
        name: "Express.js",
        level: 76,
        proficiency: "Intermediate",
        description: "REST API routing, middleware chaining, JSON request handling, and error handling.",
        iconName: "Network",
      },
    ],
  },
  {
    id: "database",
    category: "Databases & Storage",
    description: "Data modeling, schema design, relational and document-based queries.",
    icon: "Database",
    accentColor: "from-amber-500 to-orange-600",
    skills: [
      {
        name: "SQL",
        level: 82,
        proficiency: "Proficient",
        description: "Relational queries, joins, filtering, schema design, table relationships, and indexing basics.",
        iconName: "Database",
      },
      {
        name: "MongoDB",
        level: 75,
        proficiency: "Intermediate",
        description: "NoSQL document collections, CRUD operations, BSON structures, and Mongoose modeling.",
        iconName: "Boxes",
      },
    ],
  },
  {
    id: "tools",
    category: "Developer Tools & Workflow",
    description: "Version control, development environments, and collaborative workflows.",
    icon: "Wrench",
    accentColor: "from-purple-500 to-pink-600",
    skills: [
      {
        name: "Git",
        level: 86,
        proficiency: "Proficient",
        description: "Branching strategies, commit history, merge conflict resolution, and staging workflows.",
        iconName: "GitBranch",
      },
      {
        name: "GitHub",
        level: 88,
        proficiency: "Proficient",
        description: "Repository hosting, pull requests, project tracking, and open-source collaboration.",
        iconName: "Github",
      },
      {
        name: "VS Code",
        level: 92,
        proficiency: "Advanced",
        description: "Debugging tools, snippets, extension ecosystem, terminal integration, and formatting.",
        iconName: "Code",
      },
    ],
  },
  {
    id: "future-focus",
    category: "Future Focus: AI & Data Engineering",
    description: "Active study & deep dive into Artificial Intelligence, Data Pipelines, and Systems.",
    icon: "BrainCircuit",
    accentColor: "from-violet-500 to-cyan-500",
    skills: [
      {
        name: "Artificial Intelligence",
        level: 75,
        proficiency: "Exploring",
        description: "Neural networks fundamentals, LLM integration, prompt engineering, and AI toolchains.",
        iconName: "Sparkles",
      },
      {
        name: "Data Engineering",
        level: 72,
        proficiency: "Exploring",
        description: "Data pipelines (ETL/ELT), data cleaning, transformation, and structured storage workflows.",
        iconName: "Workflow",
      },
      {
        name: "Data Science",
        level: 74,
        proficiency: "Exploring",
        description: "Exploratory data analysis (EDA), Pandas, NumPy, statistical modeling, and insights extraction.",
        iconName: "LineChart",
      },
      {
        name: "Machine Learning",
        level: 70,
        proficiency: "Exploring",
        description: "Supervised & unsupervised learning models, regression, classification, and evaluation metrics.",
        iconName: "Binary",
      },
      {
        name: "Cybersecurity Basics",
        level: 70,
        proficiency: "Exploring",
        description: "Web security principles, OWASP Top 10 awareness, data sanitization, and secure coding.",
        iconName: "ShieldCheck",
      },
      {
        name: "Problem Solving",
        level: 88,
        proficiency: "Proficient",
        description: "Analytical thinking, algorithmic problem breakdown, debugging, and edge-case resolution.",
        iconName: "CheckCircle2",
      },
    ],
  },
];
