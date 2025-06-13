import { strapiClient } from '@/server/strapi'
import type { MetadataRoute } from 'next'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
    const articles = await strapiClient.collection("articles").find({
        pagination: {
            pageSize: 1000,
        },
    }) as unknown as {
        data: {
            slug: string;
            updatedAt: string;
        }[];
    }

    return articles.data.map((post) => ({
        url: `https://www.parleyai.net/${post.slug}`,
        lastModified: new Date(post.updatedAt),
        changeFrequency: 'weekly',
        priority: 0.7,
    }))
}