/**
 * ============================================================================
 * PORTFOLIO DATA CONFIGURATION — RAKSHA CHHETRI
 * ============================================================================
 */
import profilePhotoImg from '../assets/profile-photo.jpg';
import codefestCertImg from '../assets/certificates/codefest-2026.jpg';
import hultPrizeCertImg from '../assets/certificates/hult-prize-2025.jpg';

export const isPlaceholderValue = (value) => {
  if (!value || typeof value !== 'string') return true;
  const trimmed = value.trim();
  return (
    trimmed.length === 0 ||
    trimmed.startsWith('[') ||
    trimmed.includes('[Your ') ||
    trimmed === '#'
  );
};

export const navLinks = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'academics', label: 'Education' },
  { id: 'skills', label: 'Skills' },
  { id: 'featured-project', label: 'Projects' },
  { id: 'achievements', label: 'Certificates' },
  { id: 'contact', label: 'Contact' },
];

export const bimSchedule = {
  autoAdvance: true,
  manualSemester: null, // null = automatic schedule; or set 6, 7, 8, or 'graduated'
  baseSemester: 5,
  baseDate: '2026-12-01', // Start reference of 5th Semester (advances to 6th after ~6 months)
  monthsPerSemester: 6,
  maxSemester: 8,
  graduateAfterMax: true,
};

export const semesterDefaults = {
  1: { result: 'Completed' },
  2: { result: 'Completed' },
  3: { result: 'Nepal Topper (2083)', highlight: true },
  4: { result: 'Completed' },
  5: { result: 'In Progress' },
  6: { result: 'Upcoming' },
  7: { result: 'Upcoming' },
  8: { result: 'Upcoming' },
};

export const personalInfo = {
  fullName: 'Raksha Chhetri',
  initials: 'RC',
  identity: 'BIM Student | Aspiring Software Developer | Technology Enthusiast',
  availabilityBadge: 'Pokhara, Nepal • Open to Internships',
  course: 'Bachelor of Information Management (BIM)',
  courseShort: 'BIM',
  currentSemester: '{semesterFull}',
  currentSemesterShort: '{semesterShort}',
  college: 'Janapriya Multiple Campus',
  university: 'Tribhuvan University',
  location: 'Pokhara, Nepal',
  email: 'raksha.chhetri@janapriya.edu.np',
  githubUsername: 'Raksha123isavailable',
  github: 'https://github.com/Raksha123isavailable',
  linkedinName: 'Raksha Chhetri',
  linkedin: '', // Add your exact LinkedIn profile URL (https://www.linkedin.com/in/...) when ready
  profileImage: profilePhotoImg,
  cvUrl: '', // Add '/assets/cv.pdf' once your CV PDF is placed in public/assets/
  heroHeadline: 'Building practical web',
  heroHighlight: '& database systems.',
  heroSummary:
    'I am Raksha Chhetri — a {semesterHyphen} BIM student at Janapriya Multiple Campus (Tribhuvan University), Pokhara, and 3rd Semester Nepal Topper (2083). Passionate about full-stack web development, databases, and building practical digital solutions.',
};

export const aboutData = {
  paragraphs: [
    'I am a {semesterHyphen} Bachelor of Information Management (BIM) undergraduate at Janapriya Multiple Campus, affiliated with Tribhuvan University in Pokhara, Nepal, where I ranked as the 3rd Semester Nepal Topper in 2083 BS. My degree combines core software development with organizational information systems.',
    'I enjoy translating practical community and business requirements into maintainable applications using React.js, Python, PHP, MySQL, and SQLite. Outside the classroom, I refine my engineering and leadership skills through provincial hackathons and campus organizing committees.',
  ],
  focusAreas: [
    {
      title: 'Full-Stack Web Engineering',
      description:
        'Structuring responsive React.js user interfaces backed by Python and PHP server-side logic.',
    },
    {
      title: 'Relational Database Architecture',
      description:
        'Designing normalized schemas, constraints, and efficient queries in MySQL and SQLite.',
    },
    {
      title: 'Information Systems & Civic Tech',
      description:
        'Digitizing multi-role reporting and resolution workflows to improve accountability and transparency.',
    },
    {
      title: 'Leadership & Hackathon Execution',
      description:
        'Collaborating under tight deadlines at regional hackathons and coordinating campus-wide tech events.',
    },
  ],
};

export const academicData = {
  highlights: [
    {
      label: 'Current Program',
      value: 'BIM ({semesterShort})',
      detail: 'Janapriya Multiple Campus • Tribhuvan University',
    },
    {
      label: 'National Distinction',
      value: 'Nepal Topper',
      detail: '3rd Semester BIM — 2083 BS (TU)',
      highlight: true,
    },
    {
      label: 'Grade 12 (+2 Science)',
      value: '3.40 GPA',
      detail: 'Prativa Secondary School',
      highlight: true,
    },
    {
      label: 'SEE (2078 BS)',
      value: '3.65 GPA',
      detail: 'Himanchal Boarding School',
      highlight: true,
    },
  ],
  timeline: [
    {
      id: 'bim',
      period: 'Current — {semesterFull}',
      title: 'Bachelor of Information Management (BIM)',
      institution: 'Janapriya Multiple Campus',
      affiliation: 'Tribhuvan University',
      location: 'Pokhara, Nepal',
      status: '3rd Sem Nepal Topper (2083)',
      description:
        'Undergraduate coursework focused on structured programming, object-oriented design, web technologies, relational database management systems, and enterprise information systems.',
      highlights: [
        '3rd Semester Nepal Topper — 2083 BS (Tribhuvan University)',
        'Architected and built Community Issue Tracker as a flagship academic system',
      ],
    },
    {
      id: 'codefest-timeline',
      period: '23–25 July, 2026',
      title: 'Codefest 2026 — Gandaki Province 2nd Runner-Up',
      institution: 'Team SolveX • Code for Change Pokhara',
      affiliation: 'In association with Pokhara Engineering College',
      location: 'Pokhara, Nepal',
      status: '2nd Runner-Up',
      description:
        'Collaborated within Team SolveX during the Gandaki Provincial Hackathon to design, build, and pitch a practical software prototype under competition constraints.',
      highlights: ['Awarded Gandaki Province 2nd Runner-Up (2026)'],
    },
    {
      id: 'hult-timeline',
      period: 'February 19, 2025',
      title: 'Hult Prize Organizing Committee — Event Team Member',
      institution: 'Janapriya Multiple Campus (OnCampus Program)',
      affiliation: 'Hult Prize Foundation',
      location: 'Pokhara, Nepal',
      status: 'Organizing Committee',
      description:
        'Served on the 2024–2025 Hult Prize OnCampus Organizing Committee, managing event logistics, team coordination, and student outreach initiatives.',
      highlights: ['2024–2025 OnCampus Program Event Team Member'],
    },
    {
      id: 'grade-12',
      period: 'Completed',
      title: 'Grade 12 (+2) — Science Stream',
      institution: 'Prativa Secondary School',
      affiliation: 'NEB',
      location: 'Pokhara, Nepal',
      status: 'GPA: 3.40',
      description:
        'Completed Higher Secondary Education in the Science stream, strengthening analytical reasoning and quantitative foundations prior to BIM.',
      highlights: ['Grade 12 Board GPA: 3.40 (Science Stream)'],
    },
    {
      id: 'see',
      period: '2078 BS',
      title: 'Secondary Education Examination (SEE)',
      institution: 'Himanchal Boarding School',
      affiliation: 'NEB',
      location: 'Pokhara, Nepal',
      status: 'GPA: 3.65',
      description:
        'Completed secondary schooling at Himanchal Boarding School with consistent academic performance across core subjects.',
      highlights: ['SEE GPA: 3.65 (2078 BS)'],
    },
  ],
  distinctionsPanel: {
    title: 'Academic Distinctions & Focus',
    summary:
      'Consistent academic performance paired with hands-on software projects and collaborative tech events.',
    cards: [
      {
        badge: '2083 BS',
        title: '3rd Semester Nepal Topper',
        detail: 'Ranked top nationally in the BIM 3rd Semester examination.',
        highlight: true,
      },
      {
        badge: 'Campus & University',
        title: 'Janapriya Multiple Campus',
        detail: 'BIM ({semesterFull}) • Tribhuvan University, Pokhara.',
      },
      {
        badge: '+2 Science',
        title: '3.40 GPA — Prativa Secondary School',
        detail: 'Higher secondary studies in Science (NEB).',
      },
      {
        badge: 'SEE 2078',
        title: '3.65 GPA — Himanchal Boarding School',
        detail: 'Secondary Education Examination.',
      },
    ],
  },
};

export const skillCategories = [
  {
    id: 'languages',
    title: 'Programming Languages',
    description: 'Core languages used across BIM coursework and problem-solving.',
    skills: [
      { name: 'C', iconKey: 'c', note: 'Structured programming & fundamentals' },
      { name: 'Java', iconKey: 'java', note: 'Object-oriented programming' },
      { name: 'PHP', iconKey: 'php', note: 'Server-side web scripting' },
      { name: 'Python', iconKey: 'python', note: 'Backend development & scripting' },
      { name: 'JavaScript', iconKey: 'javascript', note: 'Interactive web applications' },
    ],
  },
  {
    id: 'frontend',
    title: 'Frontend Development',
    description: 'Building clean, responsive, and accessible web user interfaces.',
    skills: [
      { name: 'HTML', iconKey: 'html', note: 'Semantic document structure' },
      { name: 'CSS', iconKey: 'css', note: 'Responsive layouts & styling' },
      { name: 'JavaScript', iconKey: 'javascript', note: 'DOM & client-side logic' },
      { name: 'React.js', iconKey: 'react', note: 'Component-based UI' },
    ],
  },
  {
    id: 'backend',
    title: 'Backend Development',
    description: 'Server-side application logic, routing, and API handling.',
    skills: [
      { name: 'Python', iconKey: 'python', note: 'Backend application logic' },
      { name: 'PHP', iconKey: 'php', note: 'Dynamic server rendering' },
      { name: 'Django / Flask', iconKey: 'django', note: 'Python web frameworks' },
    ],
  },
  {
    id: 'database',
    title: 'Database Management',
    description: 'Relational database design, querying, and persistence.',
    skills: [
      { name: 'MySQL', iconKey: 'mysql', note: 'Relational database management' },
      { name: 'SQLite', iconKey: 'sqlite', note: 'Lightweight embedded SQL database' },
    ],
  },
  {
    id: 'tools',
    title: 'Tools & Technologies',
    description: 'Daily workflow tools for coding, version control, and local servers.',
    skills: [
      { name: 'Visual Studio Code', iconKey: 'vscode', note: 'Primary code editor' },
      { name: 'Git', iconKey: 'git', note: 'Version control' },
      { name: 'GitHub', iconKey: 'github', note: 'Repository hosting & collaboration' },
      { name: 'XAMPP', iconKey: 'xampp', note: 'Local Apache & MySQL stack' },
    ],
  },
  {
    id: 'other',
    title: 'Other Technical Skills',
    description: 'Core engineering fundamentals and editable space for growing skills.',
    skills: [
      { name: 'Relational DB Design', iconKey: 'mysql', note: 'Normalization & SQL queries' },
      { name: 'Responsive UI', iconKey: 'css', note: 'Mobile-first web layouts' },
      { name: 'OOP Concepts', iconKey: 'java', note: 'Object-oriented design' },
      { name: '[Add Custom Skill]', iconKey: 'default', note: 'Editable placeholder' },
    ],
  },
];

export const sampleProjects = [
  {
    id: 'sample-1',
    isPlaceholder: true,
    badge: 'Editable Sample Project #1',
    title: '[Sample Project — Student & Academic Portal]',
    description:
      'Editable project slot for showcasing a PHP & MySQL or Python web application built during BIM coursework. Replace with your project summary.',
    technologies: ['PHP', 'MySQL', 'HTML', 'CSS', 'XAMPP'],
    githubUrl: '[Add Project GitHub URL]',
    demoUrl: '[Add Live Demo URL]',
  },
  {
    id: 'sample-2',
    isPlaceholder: true,
    badge: 'Editable Sample Project #2',
    title: '[Sample Project — Interactive Web App / Hackathon Build]',
    description:
      'Editable project slot for your Codefest 2026 prototype or upcoming React.js + Python application. Update title, stack, and links anytime.',
    technologies: ['React.js', 'Python', 'SQLite', 'JavaScript'],
    githubUrl: '[Add Project GitHub URL]',
    demoUrl: '[Add Live Demo URL]',
  },
];

export const featuredProject = {
  badge: 'Major Academic Project',
  title: 'Community Issue Tracker',
  subtitle: 'Community Issue Reporting & Civic Operations System',
  overview:
    'A role-based civic issue reporting and workflow tracking platform enabling residents to submit local problems with photographic evidence while equipping administrators, supervisors, and field staff to assign, monitor, and resolve complaints transparently.',
  problemStatement:
    'Municipalities and local wards frequently encounter sanitation delays, damaged roads, drainage blockages, water supply disruptions, and public infrastructure issues. Without a centralized multi-role system, complaints remain fragmented and resolution status lacks visibility.',
  githubUrl: 'https://github.com/Raksha123isavailable',
  techStack: [
    { layer: 'Frontend', name: 'React.js', iconKey: 'react' },
    { layer: 'Backend', name: 'Python', iconKey: 'python' },
    { layer: 'Database', name: 'SQLite', iconKey: 'sqlite' },
  ],
  objectives: [
    'Make community issue reporting simple and accessible for citizens.',
    'Bridge communication between residents and local authorities.',
    'Increase transparency and accountability throughout resolution.',
    'Help authorities organize, assign, and manage complaints efficiently.',
    'Monitor pending and completed issue progress in real time.',
  ],
  features: [
    'User Registration and Login',
    'Citizen Issue Reporting',
    'Uploading Photographs of Issues',
    'Issue Categorization',
    'Complaint Status Tracking',
    'Admin Dashboard',
    'Supervisor Dashboard',
    'Cleaner/Worker Dashboard',
    'Complaint Assignment and Management',
    'Pending and Completed Issue Statistics',
    'Monitoring and Reporting',
  ],
  screenshots: [
    {
      id: 'citizen-portal',
      title: 'Citizen Issue Reporting & Feed',
      caption:
        'Citizens register, categorize local problems, upload issue photographs, and track live resolution status.',
      roleTag: 'Citizen View',
      imageSrc: '',
    },
    {
      id: 'admin-dashboard',
      title: 'Admin Dashboard & Statistics',
      caption:
        'Centralized overview displaying pending and completed issue statistics alongside complaint assignment controls.',
      roleTag: 'Admin View',
      imageSrc: '',
    },
    {
      id: 'supervisor-worker',
      title: 'Supervisor & Cleaner/Worker Workflow',
      caption:
        'Dedicated views for supervisors and field workers to manage assigned complaints and update task completion.',
      roleTag: 'Operations View',
      imageSrc: '',
    },
  ],
  futureImprovements: [
    'Interactive map pinning and geolocation tagging for reported issues',
    'Automated email or SMS alerts on complaint status updates',
    'Exportable monthly analytics reports (PDF / CSV) for authorities',
    'Mobile-friendly Progressive Web App (PWA) support for field workers',
  ],
};

export const achievementsSummary = [
  {
    id: 'nepal-topper',
    category: 'Academic Distinction',
    title: '3rd Semester Nepal Topper',
    issuer: 'BIM Program • Janapriya Multiple Campus (TU)',
    date: '2083 BS',
    description:
      'Achieved the highest national examination rank across the BIM 3rd Semester cohort under Tribhuvan University.',
    highlight: true,
  },
  {
    id: 'codefest-2026',
    category: 'Provincial Hackathon',
    title: 'Gandaki Province 2nd Runner-Up',
    issuer: 'Codefest 2026 • Team SolveX (Code for Change Pokhara)',
    date: '23–25 July, 2026',
    description:
      'Secured 2nd Runner-Up honors in the Gandaki Provincial Hackathon representing Team SolveX through collaborative rapid prototyping.',
    highlight: true,
  },
  {
    id: 'hult-prize',
    category: 'Campus Leadership',
    title: 'Hult Prize Organizing Committee',
    issuer: 'Event Team Member • Janapriya Multiple Campus',
    date: 'February 19, 2025',
    description:
      'Executed event coordination and student outreach as an Event Team Member for the 2024–2025 Hult Prize OnCampus Program.',
    highlight: false,
  },
];

export const certificateShowcase = [
  {
    id: 'codefest-cert',
    badge: 'Hackathon • 2nd Runner-Up',
    title: 'Codefest 2026 — Gandaki Provincial Hackathon',
    subtitle: 'Gandaki Province 2nd Runner-Up • Team SolveX • Code for Change Pokhara',
    date: '23–25 July, 2026',
    imageSrc: codefestCertImg,
    imageAlt:
      'Codefest 2026 Gandaki Provincial Hackathon certificate awarded to Raksha Chhetri from Team SolveX',
  },
  {
    id: 'hult-prize-cert',
    badge: 'Organizing Committee',
    title: 'Hult Prize OnCampus Program (2024–2025)',
    subtitle: 'Event Team Member • Organizing Committee • Janapriya Multiple Campus',
    date: 'February 19, 2025',
    imageSrc: hultPrizeCertImg,
    imageAlt: 'Hult Prize Organizing Committee certificate awarded to Raksha Chhetri',
  },
];

export const portfolioDefaults = {
  bimSchedule,
  semesterDefaults,
  personalInfo,
  aboutData,
  academicData,
  skillCategories,
  sampleProjects,
  featuredProject,
  achievementsSummary,
  certificateShowcase,
};
