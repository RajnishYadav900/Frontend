export interface ProjectItem {
  id: string;
  title: string;
  shortDescription: string;
  category: "Web" | "React" | "Full Stack" | "Other";
  image: string;
  accentColor: string;
  tags: string[];
  githubUrl: string;
  liveDemoUrl: string;
  overview: string;
  problem: string;
  solution: string;
  features: string[];
  technologies: string[];
  challenges: string;
  status: string;
}

export const projectCategories = ["All", "Web", "React", "Full Stack", "Other"] as const;
export type ProjectCategory = (typeof projectCategories)[number];

export const projects: ProjectItem[] = [
  {
    id: "personal-portfolio",
    title: "Personal Portfolio Website",
    shortDescription:
      "High-end futuristic portfolio built with React, Tailwind CSS, Motion, and EmailJS featuring cyber visuals and dark/light themes.",
    category: "React",
    image: "/src/assets/projects/portfolio-preview.svg",
    accentColor: "from-cyan-500 to-blue-600",
    tags: ["React", "Tailwind CSS", "Motion", "EmailJS", "Responsive UI"],
    githubUrl: "https://github.com/YOUR_GITHUB_URL/personal-portfolio",
    liveDemoUrl: "#",
    overview:
      "A flagship personal website built for showcasing engineering projects, certifications, technical skillsets, and learning roadmaps with smooth animations and dynamic particle background.",
    problem:
      "Standard developer portfolios often look generic, lack responsive polish, and fail to convey a distinctive technical identity in modern Web and AI/Data engineering.",
    solution:
      "Engineered a high-performance, accessible single-page portfolio with interactive particle nodes, dark/light theme switching, filterable showcases, and direct EmailJS integration.",
    features: [
      "Dynamic animated cyber-grid and interactive canvas nodes",
      "Comprehensive filterable project & interactive skill matrices",
      "Verified certificate showcase with high-res modal viewer",
      "Seamless dark/light mode toggle with localStorage persistence",
      "Accessible contact form powered by EmailJS client SDK",
    ],
    technologies: ["React", "Tailwind CSS", "Motion", "Lucide React", "EmailJS", "Canvas API"],
    challenges:
      "Balancing rich futuristic digital aesthetics with strict performance benchmarks and mobile battery efficiency by throttling canvas updates on low-power devices.",
    status: "Completed & Maintained",
  },
  {
    id: "blogging-website",
    title: "Blogging Website",
    shortDescription:
      "A modern content publication platform with category filtering, reading time estimates, responsive typography, and article bookmarking.",
    category: "Web",
    image: "/src/assets/projects/blog-preview.svg",
    accentColor: "from-blue-500 to-indigo-600",
    tags: ["JavaScript", "HTML5", "CSS3", "Responsive Design", "UI/UX"],
    githubUrl: "https://github.com/YOUR_GITHUB_URL/blogging-website",
    liveDemoUrl: "#",
    overview:
      "An intuitive and responsive technology and science blogging platform built to share insights, code walkthroughs, and educational articles.",
    problem:
      "Many blog platforms are cluttered with heavy popups, slow load times, and poor mobile reading experiences.",
    solution:
      "Built a distraction-free, high-speed publishing interface with clean typographical hierarchy, tag filtering, dark mode reading comfort, and instant article search.",
    features: [
      "Clean reader-focused typography with custom line heights",
      "Article categorization by AI, Web Development, and Tech News",
      "Estimated reading time calculation and bookmarking",
      "Responsive author bio cards and interactive comment section UI",
    ],
    technologies: ["HTML5", "CSS3", "JavaScript (ES6+)", "Responsive Grid", "Local Storage"],
    challenges:
      "Structuring seamless client-side state for offline bookmarking and dynamic search filtering without relying on complex heavy dependencies.",
    status: "Completed",
  },
  {
    id: "hospital-management-system",
    title: "Hospital Management System",
    shortDescription:
      "Comprehensive clinical management portal for patient records, doctor scheduling, department directories, and appointment booking.",
    category: "Full Stack",
    image: "/src/assets/projects/hospital-preview.svg",
    accentColor: "from-emerald-500 to-teal-600",
    tags: ["React", "Node.js", "Express", "Database", "Dashboard"],
    githubUrl: "https://github.com/YOUR_GITHUB_URL/hospital-management-system",
    liveDemoUrl: "#",
    overview:
      "A clinical management system designed to streamline healthcare workflows, doctor appointments, patient history logs, and billing summaries.",
    problem:
      "Hospitals and clinics often struggle with fragmented paperwork, appointment overlaps, and chaotic patient intake tracking.",
    solution:
      "Designed a centralized web portal with role-based dashboard views (Admin, Doctor, Patient) that simplifies scheduling, patient logs, and status updates.",
    features: [
      "Patient registration and medical history tracking dashboard",
      "Doctor roster and real-time appointment scheduling interface",
      "Department directory with specialized staff listings",
      "Interactive data cards for bed occupancy and daily patient counts",
    ],
    technologies: ["React", "JavaScript", "CSS Grid", "RESTful Architecture", "SQL / Database Modeling"],
    challenges:
      "Designing clean data models for interrelated doctor schedules, patient records, and appointment statuses while ensuring an intuitive UI for non-technical hospital staff.",
    status: "Academic / Core Project",
  },
  {
    id: "ecommerce-project",
    title: "E-commerce Project",
    shortDescription:
      "Interactive modern online store with product filtering, shopping cart drawer, checkout workflow, and responsive product catalog.",
    category: "React",
    image: "/src/assets/projects/ecommerce-preview.svg",
    accentColor: "from-amber-500 to-orange-600",
    tags: ["React", "Tailwind CSS", "State Management", "Cart UI", "E-Commerce"],
    githubUrl: "https://github.com/YOUR_GITHUB_URL/ecommerce-project",
    liveDemoUrl: "#",
    overview:
      "A dynamic e-commerce frontend interface built with React, providing smooth shopping experiences, instant cart badge updates, and multi-parameter product sorting.",
    problem:
      "Complex e-commerce checkouts often suffer from friction, slow cart updates, and poor mobile touch interactions.",
    solution:
      "Crafted an interactive shopping interface featuring an animated slide-over cart, instant price calculations, category badges, and quick search.",
    features: [
      "Dynamic product catalog with instant price and category filters",
      "Slide-over shopping cart drawer with quantity selectors",
      "Discount code coupon validator and tax calculation engine",
      "Wishlist toggle and responsive product detail modal",
    ],
    technologies: ["React", "Tailwind CSS", "Context API", "Lucide React", "Motion"],
    challenges:
      "Ensuring snappy cart state persistence across page refreshes and smooth entrance animations for the cart drawer across mobile and desktop viewports.",
    status: "Completed",
  },
  {
    id: "freelancer-project",
    title: "Freelancer Project",
    shortDescription:
      "Client showcase and service marketplace platform facilitating client proposals, portfolio showcases, and service package booking.",
    category: "Web",
    image: "/src/assets/projects/freelance-preview.svg",
    accentColor: "from-purple-500 to-pink-600",
    tags: ["Web Design", "JavaScript", "Tailwind CSS", "UI/UX", "Client Portal"],
    githubUrl: "https://github.com/YOUR_GITHUB_URL/freelancer-project",
    liveDemoUrl: "#",
    overview:
      "A customized client portal and showcase website developed for freelance service providers to exhibit their work, quote pricing tiers, and receive direct inquiries.",
    problem:
      "Independent freelancers need a clean, professional web presence that clearly communicates their service offerings without needing expensive third-party platforms.",
    solution:
      "Engineered a polished landing platform with clear pricing tables, interactive testimonials, contact forms, and client project galleries.",
    features: [
      "Custom service tiers with feature breakdown checklist",
      "Interactive project proof-of-work gallery with lightbox view",
      "Client inquiry form with project scope selectors",
      "High conversion CTA sections and social proof widgets",
    ],
    technologies: ["HTML5", "CSS3", "JavaScript", "Tailwind CSS", "Responsive Design"],
    challenges:
      "Creating high-converting visual hierarchy with accessible typography that guides prospective clients seamlessly from service discovery to contact submission.",
    status: "Completed",
  },
  {
    id: "solar-panel-tracking",
    title: "Solar Panel Tracking with Smart Street Light",
    shortDescription:
      "Innovative IoT and hardware-software integration project optimizing solar energy capture via dual-axis sun tracking and automated smart lighting.",
    category: "Other",
    image: "/src/assets/projects/solar-preview.svg",
    accentColor: "from-cyan-400 to-emerald-500",
    tags: ["IoT", "Hardware & Software", "C / Embedded", "Green Energy", "Sensors"],
    githubUrl: "https://github.com/YOUR_GITHUB_URL/solar-panel-tracking-smart-street-light",
    liveDemoUrl: "#",
    overview:
      "An applied engineering project combining hardware sensors with computational logic to rotate solar photovoltaic panels towards optimal sunlight while powering automated smart street lights.",
    problem:
      "Static solar panels lose up to 35% of potential daily solar energy harvest due to fixed angles, and standard street lights waste electricity when unneeded.",
    solution:
      "Implemented a dual-axis tracking system using LDR light sensors and servo actuators to maximize solar exposure, combined with LDR/PIR motion triggers for intelligent night-time street lighting.",
    features: [
      "Active dual-axis solar positioning mechanism for maximum irradiation",
      "Smart street light system with dusk-to-dawn auto illumination",
      "Motion detection dimming to conserve stored battery reserve",
      "Hardware testing, circuit schematics, and embedded C control firmware",
    ],
    technologies: ["C / Embedded", "Microcontrollers", "LDR Sensors", "Servo Motors", "Circuit Design"],
    challenges:
      "Calibrating analog sensor thresholds against changing cloud cover and weather fluctuations to prevent motor jitter and reduce battery drain.",
    status: "Engineering Project Completed",
  },
];
