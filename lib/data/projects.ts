export interface Project {
  id: number
  title: string
  category: string
  year: string
  description: string
  url: string
  techStack: string[]
  gradient: string
  gradientDark: string
  slug: string
  image?: string // Tambahkan path gambar disini, misal: '/stubia-thumb.png'
}

export const projects: Project[] = [
  {
    id: 1,
    title: 'Stubia.id',
    category: 'EdTech Platform',
    year: '2026',
    description: 'An online CBT & IRT exam prep platform for UTBK-SNBT, TKA, SKD CPNS, and Ujian Mandiri with 24/7 AI tutoring and national rankings.',
    url: 'https://stubia.id',
    techStack: ['Next.js', 'React.js', 'Tailwind CSS', 'PostgreSQL'],
    gradient: 'linear-gradient(135deg, #EDE0FA 0%, #D4B8F0 100%)',
    gradientDark: 'linear-gradient(135deg, #2d1f42 0%, #3d2558 100%)',
    slug: 'stubia',
    image: '/stubia.id.webp',
  },
  {
    id: 2,
    title: 'Vizo AI',
    category: 'AI Learning Platform',
    year: '2026',
    description: 'An AI-powered study workspace that turns documents into structured learning roadmaps, concise summaries, quizzes, and flashcards.',
    url: 'https://vizo.ai.id',
    techStack: ['Next.js', 'TypeScript'],
    gradient: 'linear-gradient(135deg, #DAEEDE 0%, #B8E0BE 100%)',
    gradientDark: 'linear-gradient(135deg, #1a2e1e 0%, #1f3824 100%)',
    slug: 'vizo',
    image: '/vizo.webp',
  },
  {
    id: 3,
    title: 'WebSentinel ID',
    category: 'Cybersecurity / OSINT',
    year: '2026',
    description: 'A defensive OSINT and passive forensic triage workbench for investigating illegal websites, detecting cloaking, and packaging regulatory reports.',
    url: 'https://github.com/ahmdmzki12/websentinel-id',
    techStack: ['Rust', 'React.js', 'TypeScript', 'PostgreSQL'],
    gradient: 'linear-gradient(135deg, #E0E8F4 0%, #C4D0E8 100%)',
    gradientDark: 'linear-gradient(135deg, #1a1f2e 0%, #1f2538 100%)',
    slug: 'websentinel',
    image: '/websentinel.webp',
  },
  {
    id: 4,
    title: 'Coolspace',
    category: 'Service Booking Web',
    year: '2026',
    description: 'An AC cleaning and maintenance service booking platform featuring transparent pricelists, service packages, and instant WhatsApp ordering.',
    url: 'https://coolspace.my.id',
    techStack: ['Tailwind CSS', 'JavaScript'],
    gradient: 'linear-gradient(135deg, #E0E8F4 0%, #C4D0E8 100%)',
    gradientDark: 'linear-gradient(135deg, #1A1F2E 0%, #1F2538 100%)',
    slug: 'coolspace',
    image: '/coolspace.png',
  },
]
