// Single source of truth for all portfolio content.
// Every value here is taken directly from Hiba Fathima CP's resume —
// nothing invented, nothing assumed.

export const profile = {
  name: 'Hiba Fathima CP',
  title: 'Computer Science Student · Data Analytics',
  location: 'Kozhikode, Kerala, India',
  phone: '8921069757',
  email: 'Hibafathimacp2005@gmail.com',
  tagline:
    'Final-year B.Tech Computer Science student specializing in Data Analytics, with hands-on Full Stack Development internship experience and a track record of leading campus-wide innovation initiatives.',
}

export const about = {
  summary:
    'Final-year B.Tech Computer Science student (S7) specializing in Data Analytics with hands-on Full Stack Development internship experience. Proven campus leader driving innovation and creative strategy as IEDC Lead. Skilled in C, C++, SQL, and database management, with a strong ability to translate data into strategic insights and lead cross-functional initiatives.',
  highlights: [
    { label: 'Focus', value: 'Data Analytics & Full Stack Development' },
    { label: 'Currently', value: 'Semester 7, B.Tech CSE' },
    { label: 'Leadership', value: 'Creative & Innovation Lead, IEDC' },
  ],
}

export const skills = [
  {
    category: 'Languages',
    items: ['C', 'C++', 'SQL', 'JavaScript', 'HTML5', 'CSS3'],
  },
  {
    category: 'Analytics & Databases',
    items: [
      'Data Analytics Concepts',
      'DBMS',
      'MySQL',
      'Database Design',
      'Query Optimization',
    ],
  },
  {
    category: 'Web & Tools',
    items: ['Full Stack Development', 'Git', 'GitHub', 'VS Code', 'MS Excel'],
  },
]

export const experience = [
  {
    role: 'Full Stack Development Intern',
    org: null,
    period: '2026',
    type: 'Internship',
    points: [
      'Developed responsive front-end interfaces and integrated back-end database services.',
      'Wrote optimized SQL queries and routines for data storage, retrieval, and application logic.',
      'Collaborated using Git for version control and code reviews within an agile workflow.',
    ],
  },
]

export const leadership = [
  {
    role: 'Creative & Innovation Lead',
    org: 'Innovation & Entrepreneurship Development Centre (IEDC)',
    period: '2026 – Present',
    points: [
      'Direct creative campaigns, innovation initiatives, and event branding across campus.',
      'Host and anchor flagship technical summits, entrepreneurship drives, and innovation challenges.',
    ],
  },
  {
    role: 'Student Lead',
    org: 'Innovation & Entrepreneurship Development Centre (IEDC)',
    period: '2025 – 2026',
    points: [
      'Managed cross-functional student committees to plan and execute campus-wide tech events.',
      'Led public communication, event anchoring, and outreach to drive student participation.',
    ],
  },
]

export const projects = [
  {
    name: 'MedFinder',
    subtitle: 'Online Medicine Availability & Tracking System',
    description:
      'A web platform tracking real-time pharmacy inventories and medicine locations, built with structured relational database schemas and location-filtering SQL queries for fast, reliable data access.',
    points: [
      'Built a web platform tracking real-time pharmacy inventories and medicine locations.',
      'Structured relational database schemas and location-filtering SQL queries for fast data access.',
    ],
    tech: ['SQL', 'Database Design', 'Web Platform'],
    link: null,
  },
]

export const education = [
  {
    degree: 'B.Tech in Computer Science & Engineering',
    institution: 'APJ Abdul Kalam Technological University (KTU)',
    period: '2023 – 2027 (Semester 7)',
    details: [
      'Data Analytics',
      'Database Management Systems',
      'Data Structures',
      'Computer Networks',
    ],
  },
]

export const contact = {
  email: 'Hibafathimacp2005@gmail.com',
  phone: '8921069757',
  location: 'Kozhikode, Kerala, India',
}
