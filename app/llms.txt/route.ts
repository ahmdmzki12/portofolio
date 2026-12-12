import { blogPosts } from '@/lib/data/blog'
import { projects } from '@/lib/data/projects'
import { services } from '@/lib/data/services'

const SITE_URL = 'https://ahmdmzki.my.id'

export async function GET() {
  const content = `# Ahmad Muzaki — Portfolio & Blog

> Full-stack web developer and founder of STUBIA.ID, specializing in React.js, Next.js, TypeScript, and modern web applications.

## About
- Name: Ahmad Muzaki
- Role: Full-Stack Web Developer & Founder
- Founder: STUBIA.ID (https://stubia.id)
- Website: ${SITE_URL}
- GitHub: https://github.com/ahmdmzkiid
- Location: Indonesia
- Specialization: React.js, Next.js, TypeScript, Tailwind CSS, PostgreSQL, RESTful APIs, Performance & SEO optimization.

## Key Projects
${projects
  .map(
    (p) => `- [${p.title}](${p.url}): ${p.description} (Tech: ${p.techStack.join(', ')})`
  )
  .join('\n')}

## Services Offered
${services.map((s) => `- **${s.name}**: ${s.description}`).join('\n')}

## Blog Articles & Guides
Comprehensive guides on UTBK/SNBT preparation, study platforms, CPNS exams, and web development insights:

${blogPosts
  .map(
    (post) => `### [${post.title}](${SITE_URL}/blog/${post.slug})
- **Published**: ${post.publishedAt}
- **Category**: ${post.category}
- **Reading Time**: ${post.readingTime} min
- **Summary**: ${post.description}
- **Tags**: ${post.tags.join(', ')}
`
  )
  .join('\n')}

## Full Knowledge Base
For the complete text of all articles and guides formatted for LLM consumption, visit:
- Full LLM Document: ${SITE_URL}/llms-full.txt
- RSS Feed: ${SITE_URL}/feed.xml
- Sitemap: ${SITE_URL}/sitemap.xml
`

  return new Response(content, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=3600, s-maxage=86400',
    },
  })
}
