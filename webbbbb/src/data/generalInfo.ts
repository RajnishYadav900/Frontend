export interface AchievementItem {
  id: string;
  title: string;
  category: "Academic" | "Scholarship" | "Project" | "Technical";
  organization: string;
  year: string;
  description: string;
  icon: string;
  badge: string;
}

export const achievements: AchievementItem[] = [
  {
    id: "academic-excellence",
    title: "Academic Excellence Recognition",
    category: "Academic",
    organization: "Lincoln International College / Lincoln University Malaysia",
    year: "Academic Track",
    description:
      "Consistently achieved top-tier academic performance in Bachelor of Information Technology core computer science and software engineering modules.",
    icon: "Award",
    badge: "BIT Academic Achievement",
  },
  {
    id: "scholarship-achievement",
    title: "Merit Scholarship Achievement",
    category: "Scholarship",
    organization: "Academic Board & Institution",
    year: "Undergraduate",
    description:
      "Awarded competitive merit-based scholarship for distinguished academic track record and commitment to technology and computer science studies.",
    icon: "Medal",
    badge: "Merit Scholar",
  },
  {
    id: "project-award",
    title: "Engineering Project Recognition",
    category: "Project",
    organization: "Institutional Technology Exhibition",
    year: "Technical Milestone",
    description:
      "Recognized for practical design and engineering in the Solar Panel Tracking with Smart Street Light hardware-software prototype demonstration.",
    icon: "Trophy",
    badge: "Hardware & IoT Project",
  },
  {
    id: "technical-milestones",
    title: "Full-Stack & Web Technical Milestones",
    category: "Technical",
    organization: "Independent Development & Academic Portfolios",
    year: "Continuous",
    description:
      "Built 5+ comprehensive web applications, exploring 20+ modern technologies across frontend, backend, databases, and AI data engineering foundations.",
    icon: "Code2",
    badge: "5+ Built Projects",
  },
];

export interface WhyChooseItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  icon: string;
  points: string[];
  gradient: string;
}

export const whyChooseMeList: WhyChooseItem[] = [
  {
    id: "continuous-learner",
    title: "Continuous Learner",
    subtitle: "Always evolving with the tech horizon",
    description:
      "Constantly exploring emerging paradigms in Artificial Intelligence, modern frontend frameworks, and data pipeline technologies to build future-ready solutions.",
    icon: "Zap",
    points: [
      "Rapidly masters new frameworks and libraries",
      "Actively transitions theory into functional code",
      "Deep curiosity for AI and data engineering",
    ],
    gradient: "from-cyan-500 to-blue-600",
  },
  {
    id: "problem-solver",
    title: "Analytical Problem Solver",
    subtitle: "Root-cause thinking and algorithmic rigor",
    description:
      "Strong foundation in science, mathematics, and data structures enabling structured breakdown of complex software challenges and edge cases.",
    icon: "Cpu",
    points: [
      "Rigorous debugging and performance profiling",
      "Clean algorithmic implementation",
      "Data-driven decision making",
    ],
    gradient: "from-blue-500 to-indigo-600",
  },
  {
    id: "modern-tech",
    title: "Modern Technology Stack",
    subtitle: "High standards for speed and architecture",
    description:
      "Building with modern tools like React, Tailwind CSS, Motion, and clean modular code for maximum maintainability and fast load times.",
    icon: "Flame",
    points: [
      "Component-driven modular frontend architecture",
      "Fluid responsive styling across all devices",
      "SEO, accessibility (a11y), and web vitals focus",
    ],
    gradient: "from-purple-500 to-pink-600",
  },
  {
    id: "user-focused",
    title: "User-Focused Development",
    subtitle: "Empathetic, intuitive digital experiences",
    description:
      "Prioritizing real human interactions, intuitive user journeys, aesthetic excellence, and zero-friction responsiveness in every build.",
    icon: "Users",
    points: [
      "Pixel-perfect visual execution",
      "Accessible touch and keyboard navigation",
      "Clear feedback, states, and smooth micro-interactions",
    ],
    gradient: "from-emerald-500 to-teal-600",
  },
];

export interface TestimonialItem {
  id: string;
  placeholderText: string;
  invitation: string;
  badge: string;
  type: string;
}

export const testimonialPlaceholders: TestimonialItem[] = [
  {
    id: "test-1",
    placeholderText: "Your testimonial could appear here.",
    invitation: "Have we worked together on a web project or academic collaboration? Share your feedback here.",
    badge: "Client / Collaborator Endorsement",
    type: "Web Development Collaboration",
  },
  {
    id: "test-2",
    placeholderText: "Your review or recommendation will be highlighted here.",
    invitation: "Collaborated on an engineering project or open-source repo? Let's showcase our successful milestone.",
    badge: "Academic / Peer Feedback",
    type: "Technical Project Partnership",
  },
  {
    id: "test-3",
    placeholderText: "Future client testimonial placeholder.",
    invitation: "Let's build something remarkable together and feature your feedback in this showcase.",
    badge: "Future Client Feedback",
    type: "Frontend & AI Integration",
  },
];
