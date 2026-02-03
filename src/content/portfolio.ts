export type Project = {
  title: string
  subtitle: string
  stack: string[]
  highlights: string[]
  category: 'full‑stack' | 'frontend' | 'backend' | 'data-ai' | 'product'
  liveHref?: string
  codeHref?: string
}

export type SkillGroup = {
  label: string
  skills: string[]
}

export type Testimonial = {
  name: string
  role: string
  relation: string
  quote: string
}

export const portfolio = {
  name: 'Dharshan V',
  role: 'Software Developer • Full‑Stack',
  headline: 'Building calm, premium web experiences with modern engineering.',
  subheadline:
    'Full‑stack developer with a UI/UX mindset—focused on clean architecture, responsive design, and client‑ready delivery.',
  location: 'India',
  contact: {
    email: 'dharshan.vreddy2819@gmail.com',
    phone: '+91 63825 46285',
    github: 'https://github.com/Dharsh606',
    linkedin: 'https://linkedin.com/in/dharshanvreddy',
    portfolio: 'https://dharshanvportfolio.netlify.app/',
  },
  aboutPoints: [
    'Full‑stack web development with modern JS frameworks',
    'Performance‑minded UI with subtle motion and depth',
    'API integration, data handling, and clean component architecture',
  ],
  experience: [
    {
      company: 'White and Box Tech',
      title: 'Full Stack Intern',
      timeframe: 'Internship',
      bullets: [
        'Contributed to real‑world web apps across frontend and backend.',
        'Integrated APIs and improved UX through responsive UI refinement.',
        'Worked with an engineering mindset: quality, clarity, and iteration.',
      ],
    },
  ],
  process: [
    {
      label: 'Discover & clarify',
      description: 'Understand goals, constraints, and success metrics before writing code.',
    },
    {
      label: 'Design & plan',
      description: 'Sketch flows, define components, and choose a clean architecture.',
    },
    {
      label: 'Build & refine',
      description: 'Implement the solution with attention to UX, performance, and code quality.',
    },
    {
      label: 'Ship & iterate',
      description: 'Deploy, gather feedback, and ship small, thoughtful improvements.',
    },
  ] as const,
  skills: [
    {
      label: 'Frontend',
      skills: ['HTML5', 'CSS3', 'JavaScript', 'React', 'Angular', 'Bootstrap', 'UI/UX Design'],
    },
    {
      label: 'Backend',
      skills: ['Node.js', 'Express.js', 'Python', 'Java', 'MySQL', 'MongoDB'],
    },
    {
      label: 'Tools & Cloud',
      skills: ['Git', 'AWS (EC2)', 'Flutter', 'Dart', 'Microsoft Excel', 'Canva'],
    },
  ] satisfies SkillGroup[],
  projects: [
    {
      title: 'RC World',
      subtitle: 'E‑commerce website for customizable RC vehicles',
      stack: ['Full‑stack', 'Responsive UI', 'Commerce'],
      highlights: ['Product browsing and shopping experience', 'Modern responsive layout', 'Client‑ready presentation'],
      category: 'full‑stack',
      liveHref: 'https://rcworld.example.com',
      codeHref: 'https://github.com/Dharsh606/rc-world',
    },
    {
      title: 'D SkyCast',
      subtitle: 'Weather forecast app (OpenWeatherMap API)',
      stack: ['API', 'UX', 'Frontend'],
      highlights: ['Real‑time weather data', 'Clean forecast UI', 'Fast, minimal experience'],
      category: 'frontend',
      liveHref: 'https://d-skycast.example.com',
      codeHref: 'https://github.com/Dharsh606/d-skycast',
    },
    {
      title: 'D lifesync',
      subtitle: 'AI mood tracker (Python + SQLite)',
      stack: ['Python', 'SQLite', 'Product thinking'],
      highlights: ['Lightweight local data storage', 'Mood logging workflow', 'Simple, focused UX'],
      category: 'data-ai',
      codeHref: 'https://github.com/Dharsh606/d-lifesync',
    },
    {
      title: 'D‑Write AI',
      subtitle: 'AI‑powered web writing assistant',
      stack: ['Web app', 'AI tools', 'UX'],
      highlights: ['Writing assistance flow', 'Clean editor experience', 'Professional tone and layout'],
      category: 'product',
      liveHref: 'https://d-write-ai.example.com',
      codeHref: 'https://github.com/Dharsh606/d-write-ai',
    },
    {
      title: 'Wander Dharsh',
      subtitle: 'Travel booking website (HTML + Tailwind + JS)',
      stack: ['Tailwind', 'Frontend', 'Responsive'],
      highlights: ['Explore, plan, and book trips', 'Premium landing‑page layout', 'Smooth section flow'],
      category: 'frontend',
      liveHref: 'https://wander-dharsh.example.com',
      codeHref: 'https://github.com/Dharsh606/wander-dharsh',
    },
    {
      title: 'Binlytics',
      subtitle: 'Waste analytics web app (React + Node + Express)',
      stack: ['React', 'Node.js', 'Express.js'],
      highlights: ['Analytics‑first UI', 'Dashboard‑style components', 'API‑driven data views'],
      category: 'full‑stack',
      codeHref: 'https://github.com/Dharsh606/binlytics',
    },
    {
      title: 'Smart Hotel Management System',
      subtitle: 'Flask + SQLite + Tailwind web app',
      stack: ['Flask', 'SQLite', 'Tailwind'],
      highlights: ['Operational workflows UI', 'Lightweight backend', 'Modern responsive styling'],
      category: 'backend',
      codeHref: 'https://github.com/Dharsh606/smart-hotel-management',
    },
  ] satisfies Project[],
  testimonials: [
    {
      name: 'Mentor, White and Box Tech',
      role: 'Senior Engineer',
      relation: 'Internship mentor',
      quote:
        'Dharshan quickly picked up our stack, communicated clearly, and shipped features with a strong sense of UI quality.',
    },
    {
      name: 'Team Lead',
      role: 'Full‑stack Developer',
      relation: 'Academic project lead',
      quote:
        'He took ownership of the critical pieces of our project and consistently pushed for a smoother user experience.',
    },
    {
      name: 'Peer Collaborator',
      role: 'Frontend Developer',
      relation: 'Project collaborator',
      quote:
        'Great to work with: calm, reliable, and always willing to refine details until the interface feels polished.',
    },
  ] satisfies Testimonial[],
} as const

