import type {
  Education,
  ExperienceItem,
  NavItem,
  PersonalInfo,
  Project,
  SoftwareSkill,
  SoftwareSkillCategory,
} from '@/types';

export const personalInfo: PersonalInfo = {
  name: 'Kurt Russel Dizon De Asis',
  title: 'Full-Stack Developer | Software Engineer',
  location: 'Santa Rosa, Laguna, Philippines',
  email: 'kurtrussel644@gmail.com',
  github: 'https://github.com/Kurt-De-Asis',
  linkedin: 'https://www.linkedin.com/in/de-asis-kurt-russel-dizon',
  website: 'https://kurt-de-asis.vercel.app',
};

export const siteUrl = personalInfo.website;

export const navigation: NavItem[] = [
  { id: 'home', label: 'Home', href: '#home' },
  { id: 'about', label: 'About', href: '#about' },
  { id: 'skills', label: 'Skills', href: '#skills' },
  { id: 'projects', label: 'Projects', href: '#projects' },
  { id: 'experience', label: 'Experience', href: '#experience' },
  { id: 'contact', label: 'Contact', href: '#contact' },
];

export const professionalSummary = `I am a Software Developer and Full-Stack Developer with 3+ years of experience building web applications and software solutions for freelance, academic, and business projects.

I specialize in frontend and backend development, database management, API integration, testing, debugging, deployment, and system maintenance. I enjoy building practical, reliable, and maintainable software solutions that solve real-world problems.

I also have professional experience in Virtual Assistance, Executive Support, and Customer Service, giving me a combination of technical expertise, communication skills, and business operations experience.`;

export const aboutHighlights = [
  {
    title: 'Full-Stack Development',
    description:
      'End-to-end web applications — responsive interfaces, REST APIs, authentication, and relational database design.',
  },
  {
    title: 'Freelance & Commissioned Work',
    description:
      'Requirements gathering, implementation, testing, documentation, and maintenance for business and academic clients.',
  },
  {
    title: 'Reliability & Craft',
    description:
      'Unit testing, systematic debugging, code reviews, deployment, and ongoing system maintenance.',
  },
  {
    title: 'Problem-Solving & Communication',
    description:
      'Translating real-world requirements into maintainable technical solutions, backed by customer-facing and support experience.',
  },
];

export const education: Education = {
  id: 'bs-it',
  degree: 'Bachelor of Science in Information Technology',
  institution: 'Saint Louis Anne Colleges of San Pedro Laguna Inc.',
  startDate: '2022',
  endDate: '2026',
  achievements: [
    'Best Programmer',
    'Best in Capstone and Project Research',
    'Computer Studies President, National Service Training Program (2022–2023)',
    '1.50 Minimum Average from First Year to Fourth Year',
    'Top 1 Most Outstanding Student, Second Semester 2023',
    'Community Leadership Awardee',
    'Rites Coordination Awardee',
  ],
};

export const experience: ExperienceItem[] = [
  {
    id: 't-mobile-icqor',
    role: 'Customer Care Representative',
    company: 'T-Mobile / iQor',
    location: 'Santa Rosa, Laguna',
    startDate: 'June 2026',
    endDate: 'December 2026',
    current: false,
    summary:
      'Resolved customer inquiries and service concerns through troubleshooting and clear communication.',
    responsibilities: [
      'Resolved customer inquiries and service concerns through troubleshooting and clear communication.',
      'Assisted customers with billing, account management, and service-related issues.',
      'Managed high-volume customer interactions and maintained accurate call documentation.',
      'Followed company procedures and customer service standards.',
    ],
  },
  {
    id: 'virtual-assistant',
    role: 'Virtual Assistant / Executive Support Specialist',
    company: 'Freelance',
    location: 'Remote',
    startDate: 'January 2026',
    endDate: 'June 2026',
    summary:
      'Provided remote executive support, inbox and calendar management, lead qualification, and accurate database upkeep.',
    responsibilities: [
      'Managed client email inboxes and calendars.',
      'Organized 50+ weekly tasks and appointments.',
      'Generated and qualified leads through research and data entry.',
      'Maintained databases with 95%+ accuracy.',
      'Scheduled meetings across multiple time zones.',
      'Provided administrative and technical support.',
    ],
  },
  {
    id: 'web-developer-intern',
    role: 'Web Developer Intern',
    company: 'C-Choice Construction Supply',
    location: 'General Trias, Cavite',
    startDate: 'March 2026',
    endDate: 'June 2026',
    summary:
      'Developed and maintained an e-commerce platform, resolving 20+ bugs and contributing to inventory, authentication, checkout, and loyalty features.',
    responsibilities: [
      'Developed and maintained an e-commerce platform using Go, Chi, Templ, sqlc, SQLite, HTMX, and Tailwind CSS.',
      'Implemented inventory management, stock adjustment, product search, and filtering.',
      'Improved shopping cart and checkout functionality.',
      'Integrated customer loyalty points, QR code generation, and OTP email verification.',
      'Resolved 20+ application bugs across inventory, authentication, checkout, and promotions.',
      'Improved code quality, error handling, and service-layer organization.',
    ],
  },
  {
    id: 'software-developer-part-time',
    role: 'Software Developer (Part-time)',
    company: 'Freelance',
    location: 'Santa Rosa, Laguna, Philippines',
    startDate: '2023',
    endDate: '2026',
    summary:
      'Built software and web applications for academic and business projects, from requirements through documentation and deployment.',
    responsibilities: [
      'Developed software and web applications for academic and business projects.',
      'Built applications using Java, Python, PHP, HTML, CSS, and JavaScript.',
      'Designed and implemented MySQL databases.',
      'Gathered client requirements and translated them into technical solutions.',
      'Debugged applications and improved performance.',
      'Conducted testing and code reviews.',
      'Prepared project documentation.',
    ],
  },
];

export const skillCategories: Record<SoftwareSkillCategory, { label: string; description: string }> = {
  'Programming Languages': {
    label: 'Programming Languages',
    description: 'Core languages used across backend, scripting, and application development.',
  },
  'Frontend Development': {
    label: 'Frontend Development',
    description: 'Component-driven interfaces, styling systems, and server-rendered web applications.',
  },
  'Backend Development': {
    label: 'Backend Development',
    description: 'Server-side application logic, web frameworks, and API design.',
  },
  Databases: {
    label: 'Databases',
    description: 'Relational schema design, queries, and managed data stores.',
  },
  'Tools and Development Environment': {
    label: 'Tools and Development Environment',
    description: 'Version control, containerization, build tooling, and AI-assisted development.',
  },
  'Development Practices': {
    label: 'Development Practices',
    description: 'Engineering workflows that keep systems secure, tested, and maintainable.',
  },
};

export const softwareSkills: SoftwareSkill[] = [
  { id: 'lang-go', name: 'Go', category: 'Programming Languages' },
  { id: 'lang-python', name: 'Python', category: 'Programming Languages' },
  { id: 'lang-javascript', name: 'JavaScript', category: 'Programming Languages' },
  { id: 'lang-typescript', name: 'TypeScript', category: 'Programming Languages' },
  { id: 'lang-php', name: 'PHP', category: 'Programming Languages' },
  { id: 'lang-java', name: 'Java', category: 'Programming Languages' },

  { id: 'fe-react', name: 'React', category: 'Frontend Development' },
  { id: 'fe-nextjs', name: 'Next.js', category: 'Frontend Development' },
  { id: 'fe-vue', name: 'Vue.js', category: 'Frontend Development' },
  { id: 'fe-html5', name: 'HTML5', category: 'Frontend Development' },
  { id: 'fe-css3', name: 'CSS3', category: 'Frontend Development' },
  { id: 'fe-tailwind', name: 'Tailwind CSS', category: 'Frontend Development' },
  { id: 'fe-htmx', name: 'HTMX', category: 'Frontend Development' },

  { id: 'be-node', name: 'Node.js', category: 'Backend Development' },
  { id: 'be-express', name: 'Express.js', category: 'Backend Development' },
  { id: 'be-django', name: 'Django', category: 'Backend Development' },
  { id: 'be-go', name: 'Go', category: 'Backend Development' },
  { id: 'be-php', name: 'PHP', category: 'Backend Development' },
  { id: 'be-rest', name: 'REST APIs', category: 'Backend Development' },

  { id: 'db-postgresql', name: 'PostgreSQL', category: 'Databases' },
  { id: 'db-mysql', name: 'MySQL', category: 'Databases' },
  { id: 'db-sqlite', name: 'SQLite', category: 'Databases' },
  { id: 'db-firebase', name: 'Firebase', category: 'Databases' },
  { id: 'db-sql', name: 'SQL', category: 'Databases' },

  { id: 'tool-git', name: 'Git', category: 'Tools and Development Environment' },
  { id: 'tool-github', name: 'GitHub', category: 'Tools and Development Environment' },
  { id: 'tool-docker', name: 'Docker', category: 'Tools and Development Environment' },
  { id: 'tool-vite', name: 'Vite', category: 'Tools and Development Environment' },
  { id: 'tool-wsl', name: 'WSL', category: 'Tools and Development Environment' },
  { id: 'tool-linux', name: 'Linux', category: 'Tools and Development Environment' },
  { id: 'tool-copilot', name: 'GitHub Copilot', category: 'Tools and Development Environment' },
  { id: 'tool-cursor', name: 'Cursor', category: 'Tools and Development Environment' },
  { id: 'tool-claude', name: 'Claude', category: 'Tools and Development Environment' },
  { id: 'tool-chatgpt', name: 'ChatGPT', category: 'Tools and Development Environment' },
  { id: 'tool-opencode', name: 'OpenCode', category: 'Tools and Development Environment' },

  { id: 'practice-dbdesign', name: 'Database Design', category: 'Development Practices' },
  { id: 'practice-auth', name: 'Authentication and Authorization', category: 'Development Practices' },
  { id: 'practice-api', name: 'API Integration', category: 'Development Practices' },
  { id: 'practice-unit-testing', name: 'Unit Testing', category: 'Development Practices' },
  { id: 'practice-debugging', name: 'Debugging', category: 'Development Practices' },
  { id: 'practice-system-integration', name: 'System Integration', category: 'Development Practices' },
  { id: 'practice-deployment', name: 'Deployment and Maintenance', category: 'Development Practices' },
];

export const projects: Project[] = [
  {
    id: 'souvari-clinic-management-system',
    title: 'Integrated Smart Clinic Management System',
    client: 'Souvari Skin Lab',
    featured: true,
    category: 'Full Stack',
    description:
      'A full-stack clinic management and appointment booking system designed for an aesthetic clinic, unifying scheduling, services, memberships, inventory, analytics, and customer communication.',
    keyFeatures: [
      'Online appointment scheduling',
      'Service and membership management',
      'Automated inventory tracking and product deduction based on treatments',
      'Customer notifications and descriptive analytics',
      'Administrative management',
      'AI-powered chatbot that recommends services based on customer skin concerns',
    ],
    technologies: [
      'React 18',
      'TypeScript',
      'Node.js',
      'Express',
      'Prisma ORM',
      'MySQL',
      'Tailwind CSS',
      'Vite',
      'Chart.js',
      'OpenAI API',
      'Vitest',
    ],
    githubUrl: 'https://github.com/Kurt-De-Asis/Clinic-Management-System',
  },
  {
    id: 'alumnet',
    title: 'ALUMNET — Alumni Networking Portal',
    client: 'Laguna Science & Technology College',
    featured: true,
    category: 'Full Stack',
    description:
      'A commissioned capstone project connecting alumni through profiles, events, job listings, and private messaging, with an administrative dashboard.',
    keyFeatures: [
      'User authentication',
      'Profile management',
      'Events and job board',
      'Private messaging',
      'Social media integration',
      'Administrative dashboard',
    ],
    technologies: ['PHP', 'MySQL', 'HTML', 'CSS', 'JavaScript'],
    githubUrl: 'https://github.com/Kurt-De-Asis/ALUMNET---CAPSTONE-COMMISSION',
  },
  {
    id: 'e-library',
    title: 'E-Library — San Roque Elementary School',
    client: 'San Roque Elementary School, San Pedro, Laguna',
    featured: true,
    category: 'Full Stack',
    description:
      'A digital library platform with mobile and web interfaces developed for elementary students, backed by a centralized book database and containerized deployment.',
    keyFeatures: [
      'Digital library management',
      'E-book organization',
      'Web and mobile interfaces',
      'Database integration',
      'Docker deployment configuration',
    ],
    technologies: ['PHP', 'JavaScript', 'CSS', 'Docker'],
    githubUrl: 'https://github.com/Kurt-De-Asis/E-Library---San-Roque-Elementary-School',
  },
  {
    id: 'c-choice-ecommerce',
    title: 'E-Commerce Platform — C-Choice Construction Supply',
    client: 'C-Choice Construction Supply',
    featured: true,
    category: 'Full Stack',
    description:
      'An e-commerce platform developed during my Web Developer Internship, covering inventory, cart and checkout, authentication, and customer loyalty features.',
    highlight: 'Resolved 20+ application bugs and contributed to inventory, authentication, checkout, and loyalty features.',
    keyFeatures: [
      'E-commerce functionality with product search and filtering',
      'Inventory management and stock adjustment',
      'Shopping cart and checkout',
      'Customer loyalty points and QR code generation',
      'OTP email verification',
      'Admin management tools',
    ],
    technologies: ['Go', 'Chi', 'Templ', 'sqlc', 'SQLite', 'HTMX', 'Tailwind CSS'],
  },
  {
    id: 'emotion-music-player',
    title: 'Voice-Activated Music Player with Emotion Detection',
    featured: true,
    category: 'Full Stack',
    description:
      'A web-based application that detects facial emotions using a webcam and automatically plays mood-appropriate music, with voice control and an administrative dashboard.',
    keyFeatures: [
      'Facial emotion detection',
      'Voice commands and music playback controls',
      'Automatic mood-appropriate music selection',
      'Administrative dashboard',
    ],
    technologies: ['Python', 'Flask', 'PHP', 'JavaScript', 'MediaPipe', 'FER', 'MySQL'],
    githubUrl: 'https://github.com/Kurt-De-Asis/Emotion-Music-Player',
  },
  {
    id: 'go-banking-system',
    title: 'GO Banking System',
    featured: true,
    category: 'CLI',
    description: 'A simple command-line banking application written in Go with JSON-based account storage.',
    technologies: ['Go', 'JSON'],
    githubUrl: 'https://github.com/Kurt-De-Asis/GO-Banking-System',
  },
  {
    id: 'ai-chatbot',
    title: 'AI Chatbot',
    description: 'A conversational chatbot application built with Python.',
    technologies: ['Python'],
    category: 'Backend',
    githubUrl: 'https://github.com/Kurt-De-Asis/AI-Chatbot',
  },
  {
    id: 'pos-system',
    title: 'POS System',
    description: 'A point-of-sale application built with Java.',
    technologies: ['Java'],
    category: 'Desktop',
    githubUrl: 'https://github.com/Kurt-De-Asis/POS-using-java',
  },
  {
    id: 'atm-sql',
    title: 'ATM with SQL Database',
    description: 'An ATM application backed by a SQL database, built with Python.',
    technologies: ['Python', 'SQL'],
    category: 'Backend',
    githubUrl: 'https://github.com/Kurt-De-Asis/ATM-WITH-SQL-DATABASE',
  },
  {
    id: 'virtual-assistant-python',
    title: 'Virtual Assistant (Python)',
    description: 'A Python-based virtual assistant application.',
    technologies: ['Python'],
    category: 'Backend',
    githubUrl: 'https://github.com/Kurt-De-Asis/Virtual-Assistant-Python',
  },
  {
    id: 'ecommerce-website',
    title: 'E-Commerce Website',
    description: 'An e-commerce website built with core web technologies.',
    technologies: ['HTML', 'CSS', 'JavaScript'],
    category: 'Frontend',
    githubUrl: 'https://github.com/Kurt-De-Asis/E-COMMERCEWEB',
  },
  {
    id: 'school-management-system',
    title: 'School Management System',
    description: 'A system for managing school operations and records.',
    technologies: ['PHP', 'MySQL'],
    category: 'Full Stack',
    githubUrl: 'https://github.com/Kurt-De-Asis/School-Management-System',
  },
  {
    id: 'slac-student-portal',
    title: 'SLAC Student Portal',
    description: 'A student portal platform for school services.',
    technologies: ['PHP', 'MySQL'],
    category: 'Full Stack',
    githubUrl: 'https://github.com/Kurt-De-Asis/SLAC-Student-Portal',
  },
  {
    id: 'eccd-checklist',
    title: 'ECCD Checklist',
    description: 'A checklist system for early childhood care and development.',
    technologies: ['PHP', 'MySQL'],
    category: 'Full Stack',
    githubUrl: 'https://github.com/Kurt-De-Asis/ECCD_Checklist',
  },
  {
    id: 'gamified-todo-list',
    title: 'Gamified To-do List',
    description: 'A task manager built with gamified progression concepts.',
    technologies: ['PHP', 'JavaScript', 'CSS'],
    category: 'Full Stack',
    githubUrl: 'https://github.com/Kurt-De-Asis/Web-Project',
  },
];
