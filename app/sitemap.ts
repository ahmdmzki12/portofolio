import { MetadataRoute } from 'next'
import { blogPosts } from '@/lib/data/blog'

const SITE_URL = 'https://ahmdmzki.my.id'

export default function sitemap(): MetadataRoute.Sitemap {
  const currentDate = new Date()

  // Dynamic blog post entries
  const blogUrls: MetadataRoute.Sitemap = blogPosts.map((post) => ({
    url: `${SITE_URL}/blog/${post.slug}`,
    lastModified: new Date(post.publishedAt),
    changeFrequency: 'monthly',
    priority: post.featured ? 0.9 : 0.8,
  }))

  return [
    {
      url: SITE_URL,
      lastModified: currentDate,
      changeFrequency: 'weekly',
      priority: 1.0,
    },
    {
      url: `${SITE_URL}/blog`,
      lastModified: currentDate,
      changeFrequency: 'daily',
      priority: 0.9,
    },
    ...blogUrls,
  ]
}

