export const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000'

export const SOCIAL_LINKS = {
  github: 'https://github.com/rajnishyadav',
  linkedin: 'https://linkedin.com/in/rajnishyadav',
  email: 'rajnish@example.com',
  twitter: 'https://twitter.com/rajnishyadav'
}

export const SKILLS = {
  programming: ['C', 'Java', 'Python', 'JavaScript'],
  frontend: ['HTML', 'CSS', 'React', 'Tailwind CSS'],
  backend: ['Node.js', 'Express.js'],
  database: ['MySQL', 'MongoDB'],
  tools: ['Git', 'GitHub', 'VS Code', 'Linux'],
  cybersecurity: [
    'Linux', 'Kali Linux', 'Parrot OS', 'Nmap', 
    'Burp Suite', 'OSINT tools', 'Web Security'
  ],
  other: ['Data Structures', 'Algorithms', 'Computer Networks', 'DBMS']
}

export const PROJECTS = [
  {
    id: 1,
    name: 'Hospital Management System',
    description: 'A comprehensive hospital management solution with patient records, appointment scheduling, and billing.',
    image: '/projects/hospital.jpg',
    technologies: ['React', 'Node.js', 'MongoDB', 'Express.js'],
    category: ['Full Stack', 'Web', 'React'],
    features: ['Patient Management', 'Appointment Booking', 'Billing System', 'Staff Management'],
    github: 'https://github.com/rajnishyadav/hospital-management',
    live: 'https://hospital-management-demo.com'
  },
  {
    id: 2,
    name: 'E-Commerce Website',
    description: 'Modern e-commerce platform with product catalog, shopping cart, and payment integration.',
    image: '/projects/ecommerce.jpg',
    technologies: ['React', 'Node.js', 'MongoDB', 'Stripe'],
    category: ['Full Stack', 'Web', 'React'],
    features: ['Product Catalog', 'Shopping Cart', 'Payment Integration', 'Order Management'],
    github: 'https://github.com/rajnishyadav/ecommerce',
    live: 'https://ecommerce-demo.com'
  },
  {
    id: 3,
    name: 'Blogging Website',
    description: 'Dynamic blogging platform with user authentication, article management, and commenting system.',
    image: '/projects/blog.jpg',
    technologies: ['React', 'Node.js', 'MongoDB'],
    category: ['Full Stack', 'Web', 'JavaScript'],
    features: ['Article Management', 'User Authentication', 'Comments', 'Categories'],
    github: 'https://github.com/rajnishyadav/blog',
    live: 'https://blog-demo.com'
  },
  {
    id: 4,
    name: 'Freelancer Platform',
    description: 'Marketplace connecting freelancers with clients for project-based work.',
    image: '/projects/freelancer.jpg',
    technologies: ['React', 'Node.js', 'MongoDB', 'Stripe'],
    category: ['Full Stack', 'Web'],
    features: ['Project Bidding', 'Payment Processing', 'Reviews', 'Portfolio'],
    github: 'https://github.com/rajnishyadav/freelancer',
    live: ''
  },
  {
    id: 5,
    name: 'Solar Panel Tracking System',
    description: 'IoT-based system for optimizing solar panel angle with real-time monitoring.',
    image: '/projects/solar.jpg',
    technologies: ['Python', 'IoT', 'Arduino', 'MongoDB'],
    category: ['Other', 'Python'],
    features: ['Auto-tracking', 'Real-time Monitoring', 'Data Logging', 'Efficiency Reports'],
    github: 'https://github.com/rajnishyadav/solar-tracking',
    live: ''
  },
  {
    id: 6,
    name: 'Smart Street Light',
    description: 'Intelligent street lighting system that adjusts brightness based on ambient light and traffic.',
    image: '/projects/streetlight.jpg',
    technologies: ['Python', 'IoT', 'Sensors', 'Node.js'],
    category: ['Other', 'Python'],
    features: ['Auto Brightness', 'Motion Detection', 'Energy Saving', 'Remote Control'],
    github: 'https://github.com/rajnishyadav/smart-streetlight',
    live: ''
  }
]

export const EDUCATION = [
  {
    degree: 'BIT (Hons)',
    field: 'Bachelor of Information Technology',
    institution: 'Lincoln International College, Kathmandu',
    affiliated: 'Affiliated with Lincoln University Malaysia',
    year: '2023 - Present',
    status: 'Pursuing'
  },
  {
    degree: '+2 Science',
    field: 'Science Stream',
    institution: 'Dhanusha Science Campus, Janakpur',
    year: '2021 - 2023',
    status: 'Completed'
  }
]

export const ACHIEVEMENTS = [
  {
    title: 'Academic Excellence Award',
    organization: 'Lincoln International College',
    date: '2024',
    description: 'Recognition for outstanding academic performance',
    certificate: ''
  },
  {
    title: 'Full-Stack Development Achievement',
    organization: 'Personal Projects',
    date: '2024',
    description: 'Completed multiple full-stack projects',
    certificate: ''
  }
]

export const LEARNING = {
  completed: [
    'Full Stack Development',
    'Python Programming',
    'Data Structures & Algorithms',
    'Networking Fundamentals',
    'DBMS Basics'
  ],
  inProgress: [
    'Cybersecurity & Ethical Hacking',
    'Advanced React Patterns',
    'Cloud Deployment (AWS/Azure)',
    'System Design',
    'DevOps Fundamentals'
  ]
}

export const SERVICES = [
  {
    icon: 'Code2',
    title: 'Web Development',
    description: 'Building responsive and modern websites with latest technologies'
  },
  {
    icon: 'Layout',
    title: 'Full-Stack Development',
    description: 'Complete end-to-end development with frontend and backend'
  },
  {
    icon: 'Zap',
    title: 'React Development',
    description: 'Creating interactive and dynamic React applications'
  },
  {
    icon: 'Palette',
    title: 'Website Design',
    description: 'Modern UI/UX design for web applications'
  },
  {
    icon: 'Database',
    title: 'Database Development',
    description: 'Designing and implementing scalable databases'
  },
  {
    icon: 'Server',
    title: 'Backend Development',
    description: 'Building robust APIs and server-side applications'
  },
  {
    icon: 'Shield',
    title: 'Security Assessment',
    description: 'Basic security testing and vulnerability assessment'
  }
]

export const CYBERSECURITY_TOPICS = [
  {
    category: 'Core Concepts',
    topics: ['Ethical Hacking', 'Network Security', 'Information Gathering']
  },
  {
    category: 'Tools & Platforms',
    topics: ['Linux', 'Kali Linux', 'Parrot OS']
  },
  {
    category: 'Techniques',
    topics: ['Reconnaissance', 'Vulnerability Assessment', 'Penetration Testing']
  },
  {
    category: 'Tools',
    topics: ['Nmap', 'Burp Suite', 'OSINT Tools']
  },
  {
    category: 'Specializations',
    topics: ['Web Security', 'Secure Coding', 'Security Auditing']
  }
]
