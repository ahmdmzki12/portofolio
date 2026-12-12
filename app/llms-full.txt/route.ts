import { blogPosts, BlogContent } from '@/lib/data/blog'
import { projects } from '@/lib/data/projects'
import { services } from '@/lib/data/services'

const SITE_URL = 'https://ahmdmzki.my.id'

function stripHtml(html: string): string {
  // Convert basic HTML links to markdown links: <a href="url">text</a> -> [text](url)
  let text = html.replace(/<a\s+(?:[^>]*?\s+)?href="([^"]*)"[^>]*>(.*?)<\/a>/gi, '[$2]($1)')
  // Remove remaining HTML tags
  text = text.replace(/<\/?[^>]+(>|$)/g, '')
  return text
}

function renderContentBlockToMarkdown(block: BlogContent): string {
  switch (block.type) {
    case 'paragraph':
      return `${stripHtml(block.text)}\n`
    case 'heading':
      return `\n${'#'.repeat(block.level + 1)} ${stripHtml(block.text)}\n`
    case 'list':
      return block.items.map((item) => `- ${stripHtml(item)}`).join('\n') + '\n'
    case 'callout':
      return `> **[${block.variant.toUpperCase()}]** ${stripHtml(block.text)}\n`
    case 'comparison': {
      const headerRow = `| ${block.headers.map((h) => stripHtml(h)).join(' | ')} |`
      const dividerRow = `| ${block.headers.map(() => '---').join(' | ')} |`
      const dataRows = block.rows
        .map((row) => `| ${row.map((cell) => stripHtml(cell)).join(' | ')} |`)
        .join('\n')
      return `\n${headerRow}\n${dividerRow}\n${dataRows}\n`
    }
    default:
      return ''
  }
}

export async function GET() {
  const articlesMarkdown = blogPosts
    .map((post) => {
      const body = post.content.map(renderContentBlockToMarkdown).join('\n')
      return `---
# ${post.title}
- **URL**: ${SITE_URL}/blog/${post.slug}
- **Author**: Ahmad Muzaki
- **Published**: ${post.publishedAt}
- **Category**: ${post.category}
- **Tags**: ${post.tags.join(', ')}
- **Description**: ${post.description}

${body}
---`
    })
    .join('\n\n')

  const fullContent = `# Full Knowledge Base — Ahmad Muzaki (Portfolio & Blog)
URL: ${SITE_URL}

## Overview
Ahmad Muzaki is a full-stack web developer and founder of STUBIA.ID (https://stubia.id), specializing in building modern web applications, educational platforms (UTBK/SNBT, CPNS prep), and high-performance frontend interfaces.

## Projects
${projects
  .map(
    (p) => `### ${p.title} (${p.year})
- Category: ${p.category}
- URL: ${p.url}
- Tech Stack: ${p.techStack.join(', ')}
- Description: ${p.description}`
  )
  .join('\n\n')}

## Services
${services.map((s) => `### ${s.name}\n${s.description}`).join('\n\n')}

# Complete Blog Articles & Guides

${articlesMarkdown}
`

  return new Response(fullContent, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=3600, s-maxage=86400',
    },
  })
}
