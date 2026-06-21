// =================== NAVIGATION ===================
export const navLinks = [
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'contact', label: 'Contact' },
  { id: 'game', label: 'Play' },
]

// =================== STATS ===================
export const stats = [
  { value: '4+', label: 'Years Experience' },
  { value: '100+', label: 'Clients Served' },
  { value: '15+', label: 'Technologies' },
]

// =================== EXPERIENCE ===================
export const experiences = [
  {
    role: 'Web Developer',
    company: 'Vegan Solutions',
    period: 'Jul 2025 \u2014 Present',
    location: 'Milan \u00b7 Hybrid',
    highlights: [
      'Build and maintain complex full-stack platforms for major banking, fashion, and retail clients, delivering robust back-end systems in PHP, Node.js, and TypeScript.',
      'Engineer responsive, accessible interfaces with Vue.js, Next.js, and WordPress, applying component-based architecture and cross-device optimization.',
      'Contribute to AWS cloud architecture and automated CI/CD pipelines, ensuring secure, scalable, and maintainable production environments.',
      'Drive architectural discussions, performance audits, and internal knowledge-sharing initiatives.',
    ],
  },
  {
    role: 'Technical Services Software Engineer',
    company: 'Fanplayr',
    period: '2021 \u2014 2025',
    location: 'Milan \u00b7 Hybrid',
    note: 'Promoted from Jr. Integration Engineer',
    highlights: [
      'Delivered technical services and integration support to 100+ enterprise and individual clients, resolving complex challenges through cross-functional collaboration.',
      'Built front-end interfaces with Vue.js and SASS and developed dynamic web applications with Next.js and Node.js.',
      'Developed SaaS solutions and cloud-based analytics systems; applied sales engineering and technical consultancy across diverse platforms.',
      'Created data-driven marketing tools extracting, processing, and visualising data for actionable insights and efficient campaigns.',
    ],
  },
]

// =================== SKILL CATEGORIES ===================
export const skillCategories = [
  {
    title: 'Languages',
    icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="m5 8 6 6M4 14l6-6 2-3M2 5h12M7 2h1M22 22l-5-10-5 10M14 18h6"/></svg>',
    items: ['TypeScript', 'JavaScript', 'PHP', 'SQL', 'NoSQL'],
    color: '#818cf8',
  },
  {
    title: 'Frontend',
    icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18M9 21V9"/></svg>',
    items: ['Vue.js', 'Nuxt.js', 'Next.js', 'React.js', 'HTML5', 'CSS3 / SASS'],
    color: '#42b883',
  },
  {
    title: 'Backend',
    icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5v14a9 3 0 0 0 18 0V5"/><path d="M3 12a9 3 0 0 0 18 0"/></svg>',
    items: ['Node.js', 'Laravel', 'WordPress', 'REST APIs'],
    color: '#339933',
  },
  {
    title: 'Cloud & DevOps',
    icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z"/></svg>',
    items: ['AWS', 'CI/CD', 'BigQuery', 'Git', 'NPM / Composer'],
    color: '#2496ed',
  },
  {
    title: 'AI & Productivity',
    icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M12 8V4H8"/><rect x="2" y="8" width="20" height="12" rx="2"/><path d="M6 12h4M6 16h8M16 12h2M16 16h2"/></svg>',
    items: ['GitHub Copilot', 'Cursor', 'Claude', 'ChatGPT', 'LLM Integration'],
    color: '#f5576c',
  },
]

// =================== EDUCATION ===================
export const education = [
  {
    title: 'Full-Stack Web Developer',
    institution: 'Boolean Careers',
    type: 'Certification',
  },
  {
    title: 'Diploma \u2014 Applied Sciences',
    institution: 'Liceo Scientifico G. Marconi',
    location: 'Foligno, Italy',
    type: 'Education',
  },
]
