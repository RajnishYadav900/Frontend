export interface EducationItem {
  id: string;
  degree: string;
  field: string;
  institution: string;
  affiliation?: string;
  location: string;
  period: string;
  status: string;
  description: string;
  highlights: string[];
  icon: string;
}

export interface JourneyStep {
  id: string;
  stepNumber: number;
  title: string;
  category: "Foundations" | "Frontend" | "Backend" | "Data & AI" | "Next Horizon";
  description: string;
  skills: string[];
  status: "Mastered" | "Proficient" | "In Progress" | "Upcoming";
  year: string;
}

export const educationList: EducationItem[] = [
  {
    id: "bit-lincoln",
    degree: "Bachelor of Information Technology (BIT)",
    field: "Information Technology & Computer Science",
    institution: "Lincoln International College, Kathmandu",
    affiliation: "Affiliated to Lincoln University Malaysia",
    location: "Kathmandu, Nepal",
    period: "Undergraduate Program",
    status: "Currently Pursuing",
    description:
      "Comprehensive curriculum focusing on Software Engineering, Data Structures & Algorithms, Database Management Systems, Computer Networks, Object-Oriented Programming, and Web Technologies.",
    highlights: [
      "Rigorous hands-on technical coursework in programming, database design, and web development",
      "Collaborative software engineering academic projects and system design presentations",
      "Active exploration of Artificial Intelligence, Data Pipelines, and Machine Learning subjects",
    ],
    icon: "GraduationCap",
  },
  {
    id: "plus-two-science",
    degree: "+2 Science",
    field: "Physical Sciences & Mathematics",
    institution: "Dhanusha Science Campus",
    location: "Janakpur, Nepal",
    period: "Higher Secondary Education",
    status: "Completed",
    description:
      "Intensive foundation in Physics, Chemistry, Mathematics, and Computer Science principles, developing strong analytical thinking, quantitative analysis, and scientific problem-solving abilities.",
    highlights: [
      "Strong foundation in Calculus, Algebra, and Logical Problem Solving",
      "Introduced to fundamental computer programming and computational logic",
      "Analytical thinking and scientific inquiry methodologies",
    ],
    icon: "BookOpen",
  },
];

export const journeySteps: JourneyStep[] = [
  {
    id: "journey-html-css",
    stepNumber: 1,
    title: "HTML & CSS Architecture",
    category: "Foundations",
    description: "Mastered semantic web markup, box modeling, CSS Grid, Flexbox, responsive layouts, and cross-browser styling.",
    skills: ["HTML5", "CSS3", "Semantic Tags", "Flexbox & Grid", "Media Queries"],
    status: "Mastered",
    year: "Foundations",
  },
  {
    id: "journey-js",
    stepNumber: 2,
    title: "JavaScript Programming",
    category: "Foundations",
    description: "Deepened core algorithmic programming, ES6+ features, asynchronous JavaScript (Promises, async/await), DOM events, and OOP.",
    skills: ["ES6+", "Async/Await", "DOM Manipulation", "Event Loop", "Closures"],
    status: "Mastered",
    year: "Core Logic",
  },
  {
    id: "journey-react",
    stepNumber: 3,
    title: "React & Component Engineering",
    category: "Frontend",
    description: "Built reactive Single Page Applications with reusable components, custom hooks, context state management, and modern styling.",
    skills: ["React", "Custom Hooks", "State Management", "Tailwind CSS", "Vite"],
    status: "Proficient",
    year: "Frontend Expansion",
  },
  {
    id: "journey-frontend-systems",
    stepNumber: 4,
    title: "Frontend Systems & UI/UX",
    category: "Frontend",
    description: "Refining user-centric UI/UX design, accessible ARIA components, micro-animations with Motion, and clean design systems.",
    skills: ["Motion", "Responsive Architecture", "Accessibility (a11y)", "Design Systems"],
    status: "Proficient",
    year: "Refinement",
  },
  {
    id: "journey-python",
    stepNumber: 5,
    title: "Python & Core Programming",
    category: "Data & AI",
    description: "Extending technical capabilities with Python for data manipulation, algorithmic problem solving, scripting, and system utilities.",
    skills: ["Python", "Data Structures", "OOP in Python", "Scripting & Automation"],
    status: "Proficient",
    year: "Computation",
  },
  {
    id: "journey-backend",
    stepNumber: 6,
    title: "Backend Fundamentals",
    category: "Backend",
    description: "Understanding server runtimes, RESTful API architecture, HTTP methods, Node.js, and Express.js routing.",
    skills: ["Node.js", "Express.js", "REST APIs", "JSON", "Client-Server Arch"],
    status: "Proficient",
    year: "Backend Basics",
  },
  {
    id: "journey-fullstack",
    stepNumber: 7,
    title: "Full Stack & Database Engineering",
    category: "Backend",
    description: "Connecting frontend client applications to relational and document databases (SQL & MongoDB) for robust data storage.",
    skills: ["SQL", "MongoDB", "Data Modeling", "CRUD Workflows"],
    status: "Proficient",
    year: "Integration",
  },
  {
    id: "journey-data-engineering",
    stepNumber: 8,
    title: "Data Engineering Pipelines",
    category: "Data & AI",
    description: "Actively studying ETL/ELT data pipelines, data ingestion, transformation workflows, and large-scale data structuring.",
    skills: ["ETL Pipelines", "Data Ingestion", "Pandas", "Data Cleaning", "Data Structuring"],
    status: "In Progress",
    year: "Active Focus",
  },
  {
    id: "journey-ai",
    stepNumber: 9,
    title: "Artificial Intelligence & ML",
    category: "Next Horizon",
    description: "Exploring machine learning algorithms, deep learning principles, LLM tool integration, and AI-powered web solutions.",
    skills: ["Machine Learning", "Neural Networks", "LLM APIs", "AI Prompt Engineering"],
    status: "In Progress",
    year: "Future Horizon",
  },
];
