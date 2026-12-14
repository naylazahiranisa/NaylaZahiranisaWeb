export const navItems = [
  { label: 'Home', id: 'home' },
  { label: 'About', id: 'about' },
  { label: 'Expertise', id: 'expertise' },
  { label: 'Projects', id: 'projects' },
  { label: 'Experience', id: 'experience' },
  { label: 'Contact', id: 'contact' },
] as const

export const roles = ['Project Management', 'UI/UX Design', 'Software Engineering'] as const

export const profile = {
  name: 'Nayla Zahiranisa',
  firstName: 'Nayla',
  initials: 'NZ',
  location: 'Bogor, Indonesia',
  institution: 'Cakrawala University',
  degree: 'Bachelor of Information Technology System',
  period: 'June 2024 – Present',
  email: 'naylazahiranisaa@gmail.com',
  linkedin: 'https://linkedin.com/in/nayla-zahiranisa',
  linkedinLabel: 'linkedin.com/in/nayla-zahiranisa',
}

export const expertise = [
  {
    number: '01',
    id: 'project-management',
    title: 'Project Management',
    kicker: 'Structure & momentum',
    summary:
      'Turning ambiguity into a shared plan. I frame requirements, sequence the work, and keep teams moving with clear priorities and honest communication.',
    skills: [
      'Project Planning',
      'Task Management',
      'Team Coordination',
      'Agile Methodologies',
      'Requirement Analysis',
      'Product Thinking',
    ],
    tools: ['Jira', 'Trello', 'Notion'],
    visual: 'network' as const,
    note: 'The connective tissue between an idea and a shipped product.',
  },
  {
    number: '02',
    id: 'ui-ux-design',
    title: 'UI/UX Design',
    kicker: 'Empathy & clarity',
    summary:
      'Designing around real people. I research, map journeys, and shape interfaces that make complex tasks feel calm, obvious, and considered.',
    skills: [
      'UX Research',
      'User-Centered Design',
      'Wireframing',
      'Prototyping',
      'User Journey Mapping',
      'Interface Design',
      'Visual Hierarchy',
    ],
    tools: ['Figma', 'FigJam'],
    visual: 'interface' as const,
    note: 'Every screen earns its place by answering a user need.',
  },
  {
    number: '03',
    id: 'software-engineering',
    title: 'Software Engineering',
    kicker: 'Logic & craft',
    summary:
      'Bringing the design to life with technical curiosity. I work across frontend fundamentals, databases, and implementation, always with the product in view.',
    skills: [
      'Software Development',
      'Frontend Development',
      'Database Fundamentals',
      'Technical Problem Solving',
      'Digital Product Implementation',
    ],
    tools: ['HTML', 'CSS', 'JavaScript', 'PHP', 'MySQL', 'GitHub'],
    visual: 'code' as const,
    note: 'Concepts become real only when they work for the people using them.',
  },
]

export const experiences = [
  {
    number: '01',
    role: 'Field Education Consultant',
    organization: 'Cakrawala University',
    period: 'March 2025 – August 2025',
    year: '2025',
    summary:
      'Guiding prospective students through the decision to study — with clarity, care, and consistent follow-through.',
    responsibilities: [
      'Provided information and guidance to prospective students regarding educational programs and admission procedures.',
      'Built and maintained relationships with prospective students and parents.',
      'Conducted follow-ups throughout the enrollment process.',
      'Collaborated with teams in educational events and promotional activities.',
    ],
    tags: ['Communication', 'Relationship Building', 'Event Collaboration'],
  },
  {
    number: '02',
    role: 'Head of Treasury',
    organization: 'Student Government Association — Cakrawala University',
    period: 'December 2024 – December 2025',
    year: '2024 — 2025',
    summary:
      'Stewarding organizational resources with structure — budgets, reporting, and documentation that people can actually use.',
    responsibilities: [
      'Managed organizational operational budgets.',
      'Prepared financial reports.',
      'Monitored budget allocation.',
      'Collaborated with student leaders and committee members.',
      'Improved financial documentation through digital spreadsheets.',
    ],
    tags: ['Budget Management', 'Financial Reporting', 'Team Collaboration'],
  },
]

export const workflow = [
  {
    number: '01',
    title: 'Discover',
    description:
      'Understand users, needs, business goals, and challenges.',
    details: ['Stakeholder conversations', 'Context mapping', 'Needs & constraints'],
  },
  {
    number: '02',
    title: 'Define',
    description:
      'Identify problems and establish clear project requirements.',
    details: ['Problem framing', 'Scope & priorities', 'Requirements'],
  },
  {
    number: '03',
    title: 'Design',
    description:
      'Develop user flows, wireframes, and digital experiences.',
    details: ['User journeys', 'Wireframes', 'Interface direction'],
  },
  {
    number: '04',
    title: 'Develop',
    description:
      'Translate concepts and designs into functional solutions.',
    details: ['Implementation', 'Iteration', 'Cross-team collaboration'],
  },
  {
    number: '05',
    title: 'Deliver',
    description:
      'Evaluate, improve, and refine the final experience.',
    details: ['Review & feedback', 'Refinement', 'Handover'],
  },
]

export const toolGroups = [
  {
    label: 'Project & Collaboration',
    tools: [
      { name: 'Jira', icon: 'kanban', note: 'Project tracking' },
      { name: 'Trello', icon: 'layout-grid', note: 'Task boards' },
      { name: 'Notion', icon: 'file-text', note: 'Documentation' },
    ],
  },
  {
    label: 'Design',
    tools: [
      { name: 'Figma', icon: 'figma', note: 'Interface design' },
      { name: 'FigJam', icon: 'sticky-note', note: 'Research & flows' },
    ],
  },
  {
    label: 'Development',
    tools: [
      { name: 'HTML', icon: 'code-2', note: 'Structure' },
      { name: 'CSS', icon: 'palette', note: 'Styling' },
      { name: 'JavaScript', icon: 'braces', note: 'Interaction' },
      { name: 'PHP', icon: 'server', note: 'Backend basics' },
      { name: 'MySQL', icon: 'database', note: 'Databases' },
      { name: 'GitHub', icon: 'github', note: 'Version control' },
      { name: 'VS Code', icon: 'terminal', note: 'Development' },
    ],
  },
  {
    label: 'Analysis',
    tools: [{ name: 'Tableau', icon: 'chart', note: 'Data visualization' }],
  },
]
