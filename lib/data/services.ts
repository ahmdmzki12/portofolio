export interface Service {
  id: string
  name: string
  description: string
}

export const services: Service[] = [
  {
    id: '01',
    name: 'Frontend Development',
    description: 'Building responsive, interactive user interfaces with React.js, Next.js, and TypeScript. Pixel-perfect implementation with Tailwind CSS and modern CSS.',
  },
  {
    id: '02',
    name: 'Backend Development',
    description: 'Scalable server-side applications with Node.js, PHP, and Laravel. RESTful APIs, authentication, and business logic that powers reliable digital products.',
  },
  {
    id: '03',
    name: 'Database Design',
    description: 'Efficient data modeling and management with MySQL and PostgreSQL. Optimized queries, migrations, and architecture for data integrity and performance.',
  },
  {
    id: '04',
    name: 'Full-Stack Solutions',
    description: 'End-to-end web applications from concept to deployment. Combining frontend craft with backend reliability for complete, production-ready products.',
  },
]
