import { MetadataRoute } from 'next'

const SITE_URL = 'https://ahmdmzki.my.id'

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/api/'],
      },
      // Explicit rules for AI Crawlers / LLM Bots
      {
        userAgent: [
          'GPTBot',
          'ChatGPT-User',
          'ClaudeBot',
          'Claude-Web',
          'anthropic-ai',
          'PerplexityBot',
          'Google-Extended',
          'Applebot',
          'Applebot-Extended',
          'CCBot',
          'cohere-ai',
          'Diffbot',
          'Bytespider',
          'FacebookBot',
          'Meta-ExternalAgent',
        ],
        allow: ['/', '/blog', '/blog/*', '/llms.txt', '/llms-full.txt', '/feed.xml'],
      },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  }
}

