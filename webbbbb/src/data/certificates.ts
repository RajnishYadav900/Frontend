export interface CertificateItem {
  id: string;
  title: string;
  issuer: string;
  date: string;
  image: string;
  credentialId: string;
  link: string;
  isSample: boolean;
  category: "Web Development" | "Programming" | "Data & AI" | "Computer Science";
  skillsCovered: string[];
  description: string;
}

export const certificates: CertificateItem[] = [
  {
    id: "cert-1",
    title: "Responsive Web Design & Modern Frontend",
    issuer: "FreeCodeCamp / Technical Certification (Sample)",
    date: "2024",
    image: "/src/assets/certificates/certificate-1.svg",
    credentialId: "SAMPLE-FCC-WEB-98214",
    link: "https://www.freecodecamp.org/certification/sample",
    isSample: true,
    category: "Web Development",
    skillsCovered: ["HTML5", "CSS3", "Flexbox", "CSS Grid", "Responsive UI", "Accessibility"],
    description:
      "Comprehensive verification covering semantic markup, visual design rules, responsive CSS layouts, and modern accessibility standards.",
  },
  {
    id: "cert-2",
    title: "JavaScript Algorithms and Data Structures",
    issuer: "Online Developer Academy (Sample)",
    date: "2024",
    image: "/src/assets/certificates/certificate-2.svg",
    credentialId: "SAMPLE-JS-DSA-44102",
    link: "https://example.com/certificate/sample-js",
    isSample: true,
    category: "Programming",
    skillsCovered: ["ES6+ JavaScript", "Algorithms", "Data Structures", "Recursion", "OOP", "Functional Programming"],
    description:
      "In-depth coursework and practical problem solving in JavaScript fundamentals, algorithmic thinking, and core data structure operations.",
  },
  {
    id: "cert-3",
    title: "Python for Data Science & AI Foundations",
    issuer: "Cognitive AI Learning Platform (Sample)",
    date: "2025",
    image: "/src/assets/certificates/certificate-3.svg",
    credentialId: "SAMPLE-PY-DATA-71089",
    link: "https://example.com/certificate/sample-python",
    isSample: true,
    category: "Data & AI",
    skillsCovered: ["Python", "Pandas", "NumPy", "Data Cleaning", "Data Visualization", "AI Concepts"],
    description:
      "Core training in Python programming for data analysis, numerical arrays, data transformation pipelines, and introductory artificial intelligence models.",
  },
  {
    id: "cert-4",
    title: "Full Stack Web & Database Engineering",
    issuer: "Tech Certification Authority (Sample)",
    date: "2025",
    image: "/src/assets/certificates/certificate-4.svg",
    credentialId: "SAMPLE-FULLSTACK-33821",
    link: "https://example.com/certificate/sample-fullstack",
    isSample: true,
    category: "Web Development",
    skillsCovered: ["React", "Node.js Basics", "SQL / Database Queries", "REST APIs", "Git Workflow"],
    description:
      "Foundational program covering client-server communication, database schemas, full stack integration, and version control collaboration.",
  },
];
