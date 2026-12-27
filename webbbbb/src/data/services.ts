export interface ServiceItem {
  id: string;
  title: string;
  category: string;
  description: string;
  icon: string;
  features: string[];
  gradient: string;
  ctaText: string;
}

export const services: ServiceItem[] = [
  {
    id: "web-dev",
    title: "Web Development",
    category: "Full Stack & Core Web",
    description:
      "Crafting modern, robust, and standards-compliant web applications tailored to deliver real business impact and seamless digital experiences.",
    icon: "Globe",
    features: [
      "Custom Web Architecture",
      "Semantic & SEO-first Code",
      "Performance & Speed Optimization",
      "API & Service Integrations",
    ],
    gradient: "from-cyan-500 to-blue-600",
    ctaText: "Discuss Web Project",
  },
  {
    id: "frontend-dev",
    title: "Frontend Development",
    category: "User Experience & Architecture",
    description:
      "Building high-performance, modular client-side architectures using modern JavaScript and TypeScript with uncompromising attention to detail.",
    icon: "Layout",
    features: [
      "Modular Component Structure",
      "State Management Architecture",
      "Cross-Browser Compatibility",
      "Fast Render Performance",
    ],
    gradient: "from-blue-500 to-indigo-600",
    ctaText: "Build Frontend",
  },
  {
    id: "responsive-design",
    title: "Responsive Website Development",
    category: "Mobile-First Design",
    description:
      "Creating fluid, pixel-perfect interfaces that adapt effortlessly across mobile phones, tablets, laptops, and ultra-wide desktop displays.",
    icon: "Smartphone",
    features: [
      "Mobile-First Methodology",
      "Touch-Optimized Interactions",
      "Fluid Typography & Flex/Grid",
      "Tested on Multiple Screen Sizes",
    ],
    gradient: "from-indigo-500 to-purple-600",
    ctaText: "Make It Responsive",
  },
  {
    id: "react-dev",
    title: "React Development",
    category: "Single Page Apps (SPA)",
    description:
      "Developing reactive, high-speed single-page applications with clean hooks, reusable custom components, and smooth page transitions.",
    icon: "Atom",
    features: [
      "Custom Hook Pipelines",
      "Tailwind CSS Theming",
      "Framer Motion Animations",
      "Clean TypeScript / JSX Code",
    ],
    gradient: "from-cyan-400 to-teal-500",
    ctaText: "Start React Project",
  },
  {
    id: "portfolio-dev",
    title: "Portfolio Development",
    category: "Personal & Brand Presence",
    description:
      "Designing high-impact, standout portfolio websites for professionals, developers, and creators to showcase achievements and land opportunities.",
    icon: "Sparkles",
    features: [
      "Futuristic Cyber Aesthetics",
      "Interactive Project Modals",
      "Dark / Light Mode Support",
      "EmailJS Contact Integration",
    ],
    gradient: "from-purple-500 to-pink-600",
    ctaText: "Build My Portfolio",
  },
  {
    id: "ui-implementation",
    title: "UI Implementation",
    category: "Design to Code Precision",
    description:
      "Transforming Figma/Adobe XD mockups and wireframes into clean, interactive, and accessible production-ready web interfaces.",
    icon: "Paintbrush",
    features: [
      "Pixel-Accurate Translation",
      "Interactive Micro-Animations",
      "Accessible ARIA Compliance",
      "Clean CSS & Tailwind Utility Classes",
    ],
    gradient: "from-teal-500 to-emerald-600",
    ctaText: "Implement UI",
  },
  {
    id: "ai-data-services",
    title: "Future AI/Data Engineering Services",
    category: "Intelligent Systems",
    description:
      "Integrating AI model APIs, exploring automated data pipelines, ETL workflows, and data-driven insights for forward-looking tech solutions.",
    icon: "BrainCircuit",
    features: [
      "AI API & LLM Integrations",
      "Data Cleaning & Processing (Python)",
      "Automated Data Ingestion Pipelines",
      "Data Science Visualizations",
    ],
    gradient: "from-violet-500 to-blue-600",
    ctaText: "Explore AI Solutions",
  },
];
