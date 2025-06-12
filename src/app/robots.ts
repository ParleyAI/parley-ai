import type { MetadataRoute } from 'next'

export default function robots(): MetadataRoute.Robots {
    return {
        rules: {
            userAgent: '*',
            allow: '/',
        },
        sitemap: [
            'https://parleyai.net/sitemap.xml',
            'https://parleyai.net/blog/sitemap.xml',
        ],
    }
}