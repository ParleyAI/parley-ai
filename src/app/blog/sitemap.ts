import { strapiClient } from '@/server/strapi'
import type { MetadataRoute } from 'next'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
    let page = 1
    const pageSize = 100
    let allArticles: { slug: string; updatedAt: string }[] = []
    let totalPages = 1

    while (page <= totalPages) {
        const articles = await strapiClient.collection("articles").find({
            pagination: {
                pageSize,
                page,
            },
        }) as unknown as {
            data: {
                slug: string;
                updatedAt: string;
            }[];
            meta: {
                pagination: {
                    page: number;
                    pageSize: number;
                    pageCount: number;
                    total: number;
                };
            }
        }

        allArticles = allArticles.concat(articles.data)
        totalPages = articles.meta.pagination.pageCount
        page++
    }

    const articles = { data: allArticles }

    return articles.data.map((post) => ({
        url: `https://www.parleyai.net/${post.slug}`,
        lastModified: new Date(post.updatedAt),
        changeFrequency: 'weekly',
        priority: 0.7,
    }))
}