export interface EducationItem {
  period: string;
  level: string;
  institution: string;
  program: string;
  honors?: string;
}

export interface SeminarItem {
  title: string;
  organizer: string;
  year: string;
  description: string;
}

export interface ReferenceItem {
  name: string;
  role: string;
  phone: string;
}

export interface CourseworkModule {
  id: string;
  index: string;
  title: string;
  category: 'capstone' | 'systems' | 'web';
  categoryLabel: string;
  tools: string[];
  summary: string;
  details: string[];
  outcome: string;
}

export const PROFILE = {
  fullName: 'Richard Jel B. Adoracion',
  shortName: 'Richard Jel Adoracion',
  role: 'BS Information Technology Student · WVSU Lambunao Campus',
  courseTag: 'CIT 240 Open Source Programming',
  location: 'Lambunao, Iloilo, Philippines',
  phone: '09468938111',
  email: 'richardjel.adoracion@wvsu.edu.ph',
  photoUrl:
    '/assets/aistudio/Messenger_creation_471EB3E7-662B-4409-AC5F-F95F049DAA14_c77539e5.jpeg',
  cvPdfUrl: '/assets/aistudio/ADORACION_CV_8441b93e.pdf',
  summary:
    'Results-driven ICT student skilled in hardware troubleshooting, digital productivity tools, and systems administration. Combines academic coursework with practical problem-solving to deliver efficient tech solutions. Looking to leverage technical aptitude in an entry-level OJT role within a dynamic organization.',
};

export const HERO_HIGHLIGHTS = [
  { value: '2023 – Present', label: 'BS Information Technology' },
  { value: 'With Honors', label: 'Elementary through Senior High (STEM)' },
  { value: '2026 Seminars', label: 'AI & Cloud Computing (SICT / WVSU)' },
  { value: 'OJT Ready', label: 'Hardware, Networking & Systems Admin' },
];

export const SKILL_GROUPS = [
  {
    index: '01',
    title: 'Technical & Systems',
    subtitle: 'Core ICT & infrastructure skills',
    items: [
      'Hardware Troubleshooting',
      'Basic Networking',
      'Structured Cabling',
      'Basic Troubleshooting',
      'Systems Administration',
      'Digital Productivity Tools',
    ],
  },
  {
    index: '02',
    title: 'Workplace & Collaboration',
    subtitle: 'OJT readiness & team habits',
    items: [
      'Adaptability & Quick Learning',
      'Interpersonal Skills',
      'Time Management',
      'Practical Problem-Solving',
    ],
  },
  {
    index: '03',
    title: 'Open Source & Web Coursework',
    subtitle: 'CIT 240 programming foundations',
    items: [
      'HTML5 & Semantic Structure',
      'CSS3, Flexbox & Responsive Grid',
      'JavaScript & DOM Scripting',
      'Git & GitHub Version Control',
      'Linux & Command-Line Basics',
    ],
  },
];

export const EDUCATION: EducationItem[] = [
  {
    period: '2023 – Present',
    level: 'Tertiary',
    institution: 'West Visayas State University – Lambunao Campus',
    program: 'Bachelor of Science in Information Technology',
  },
  {
    period: '2021 – 2023',
    level: 'Secondary',
    institution: 'Janiuay National Comprehensive High School – Senior High',
    program: 'Science, Technology, Engineering and Mathematics',
    honors: 'With Honors',
  },
  {
    period: '2017 – 2021',
    level: 'Secondary',
    institution: 'Janiuay National Comprehensive High School – Junior High',
    program: 'Junior High School Curriculum',
    honors: 'With Honors',
  },
  {
    period: '2011 – 2017',
    level: 'Elementary',
    institution: 'Tambal Elementary School',
    program: 'Elementary Education',
    honors: 'With Honors',
  },
];

export const SEMINARS: SeminarItem[] = [
  {
    title: 'AI and Emerging Technologies',
    organizer: 'SICT / WVSU Lambunao',
    year: '2026',
    description:
      'A seminar focused on understanding AI and emerging technologies and their role in driving future digital innovation.',
  },
  {
    title: 'Cloud Computing and Data Technologies',
    organizer: 'SICT / WVSU Lambunao',
    year: '2026',
    description:
      'A seminar focused on understanding cloud computing and data technologies and their application in modern digital infrastructure.',
  },
];

export const CAPSTONE_DETAILS = {
  parish: 'San Nicolas de Tolentino Parish · Lambunao, Iloilo',
  institution: 'West Visayas State University – Lambunao Campus (SICT)',
  methodology: 'Agile Software Development Model (Kanban)',
  architecture: 'Three-Tier Web Architecture (Presentation, Application, Data)',
  techStack: ['React.js', 'Node.js', 'JavaScript', 'HTML5 & CSS3', 'MySQL', 'Figma', 'Git & GitHub'],
  respondentsSummary: '15 Evaluators (5 IT Experts, 1 Parish Secretary, 1 Parish Finance, 8 Parishioners)',
  grandMean: '4.22',
  interpretation: 'Very Good',
  userRoles: [
    {
      role: 'Parish Secretary (Admin)',
      scope: 'Digitizes wedding, baptism, confirmation, and burial records, manages mausoleum vault/bonebox occupancy, processes certificate requests, and generates reports.',
    },
    {
      role: 'Parish Finance (Treasurer)',
      scope: 'Tracks daily/monthly collections, intentions, donations, mausoleum payments, fund allocations, and overall financial reports.',
    },
    {
      role: 'Parishioners (Client Portal)',
      scope: 'Submits online requests for official baptism/confirmation certificates and mausoleum bonebox reservations while tracking release status.',
    },
  ],
  evaluationScores: [
    { criterion: 'Usability', mean: '4.42', rating: 'Very Good' },
    { criterion: 'Functional Suitability', mean: '4.34', rating: 'Very Good' },
    { criterion: 'Reliability', mean: '4.26', rating: 'Very Good' },
    { criterion: 'Performance Efficiency', mean: '4.24', rating: 'Very Good' },
    { criterion: 'Security', mean: '4.16', rating: 'Very Good' },
    { criterion: 'Portability', mean: '4.10', rating: 'Very Good' },
    { criterion: 'Maintainability', mean: '4.06', rating: 'Very Good' },
  ],
};

export const CAPSTONE_PROJECT: CourseworkModule = {
  id: 'faithpoint-capstone',
  index: 'Thesis Capstone',
  title:
    'FaithPoint: Development of Parish Data Analytics-Based System for Recollection, Sacramental, and Mausoleum Records',
  category: 'capstone',
  categoryLabel: 'San Nicolas de Tolentino Parish · WVSU Lambunao',
  tools: ['React.js', 'Node.js', 'MySQL', 'HTML/CSS/JS', 'Figma', 'Git/GitHub'],
  summary:
    'A web-based parish management and data analytics platform developed for San Nicolas de Tolentino Parish in Lambunao, Iloilo. Centralizes recollection fund transactions, sacramental records (baptism, confirmation, wedding, funeral), mausoleum occupancy and payment tracking, automated PDF reporting, and predictive trend forecasting.',
  details: [
    'Built with a three-tier web architecture (React.js presentation tier, Node.js application tier, and MySQL database via XAMPP) using the Agile Kanban methodology.',
    'Implements role-based workflows for the Parish Secretary (Admin), Parish Finance (Treasurer), and Parishioner client portal for certificate and bonebox reservation requests.',
    'Provides automated PDF reporting alongside data analytics dashboards for monthly income trends, yearly comparisons, and 5-year projected sacrament counts.',
    'Evaluated under adapted ISO/IEC 25010:2011 software quality standards across 15 respondents (IT Experts, Parish Staff, and Parishioners), earning a 4.22 ("Very Good") overall grand mean.',
  ],
  outcome:
    'Replaced manual paper logbooks at San Nicolas de Tolentino Parish with an organized, data-driven administrative platform rated "Very Good" across all seven ISO/IEC 25010 quality characteristics.',
};

export const COURSEWORK_MODULES: CourseworkModule[] = [
  {
    id: 'cit240-portfolio',
    index: '01',
    title: 'CIT 240 Personal Portfolio & Open Source Workflow',
    category: 'web',
    categoryLabel: 'Web & Open Source',
    tools: ['HTML5', 'CSS3', 'JavaScript', 'Git'],
    summary:
      'Responsive personal portfolio developed for CIT 240: Open Source Programming with semantic structure, accessible theme switching, and interactive category filtering.',
    details: [
      'Structured semantic landmarks (header, nav, main, section, footer) for screen-reader clarity and keyboard accessibility.',
      'Implemented mobile-first responsive CSS Grid layouts, dark/light mode state persistence, and interactive coursework filters.',
      'Practiced clean commit history, repository documentation, and static deployment readiness with Git.',
    ],
    outcome: 'Consolidates academic milestones and OJT qualifications into a live, accessible web presence.',
  },
  {
    id: 'networking-cabling',
    index: '02',
    title: 'Structured Cabling & Basic Networking Lab',
    category: 'systems',
    categoryLabel: 'Systems & Hardware',
    tools: ['Ethernet Cabling', 'RJ45 Termination', 'LAN Diagnostics'],
    summary:
      'Hands-on networking practice covering twisted-pair cabling standards, physical link testing, and foundational workstation connectivity troubleshooting.',
    details: [
      'Terminated and tested straight-through and crossover Ethernet cables following T568A/T568B pinout standards.',
      'Verified physical connectivity, IP configuration, and local network reachability across lab workstations.',
      'Documented cable runs and fault-isolation steps to speed up routine link troubleshooting.',
    ],
    outcome: 'Built dependable hands-on habits for entry-level IT support and local network maintenance.',
  },
  {
    id: 'hardware-sysadmin',
    index: '03',
    title: 'Hardware Diagnostics & Systems Administration',
    category: 'systems',
    categoryLabel: 'Systems & Hardware',
    tools: ['PC Assembly', 'OS Maintenance', 'Productivity Suites'],
    summary:
      'Practical troubleshooting of desktop hardware components, operating system configuration, and digital productivity tools for day-to-day user support.',
    details: [
      'Diagnosed common boot, storage, peripheral, and thermal issues during guided hardware maintenance exercises.',
      'Configured user accounts, file permissions, and essential office productivity software for smooth workstation readiness.',
      'Applied systematic step-by-step isolation to separate hardware faults from software misconfigurations.',
    ],
    outcome: 'Prepared to assist IT teams with workstation setup, preventive checks, and end-user support during OJT.',
  },
];

export const REFERENCES: ReferenceItem[] = [
  {
    name: 'Isauro S. Sindol Jr.',
    role: 'Director, School of Information & Communications Technology',
    phone: '09064120265',
  },
  {
    name: 'Lovelyn F. Castro',
    role: 'Instructor / SICT, WVSU – Lambunao Campus',
    phone: '09106696539',
  },
  {
    name: 'Fritz John B. Luis',
    role: 'Instructor / SICT, WVSU – Lambunao Campus',
    phone: '09482589062',
  },
];
