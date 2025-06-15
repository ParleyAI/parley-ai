"use server"

import { HeroHeader } from "@/components/header";
import { redirect } from "next/navigation";
import type { Metadata } from 'next'
import Image from "next/image";
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import FooterSection from "@/components/footer";
import CallToAction from "@/components/call-to-action";
import { strapiClient } from "@/server/strapi";

type Props = {
    params: Promise<{
        slug: string
    }>
}

export async function generateMetadata(
    { params }: Props,
): Promise<Metadata> {
    const { slug } = await params

    const article = await strapiClient.collection("articles").find({
        filters: {
            slug: {
                $eq: slug
            }
        },
        populate: "*"
    }) as unknown as {
        data: {
            id: string;
            title: string;
            description: string;
            slug: string;
            cover: {
                url: string;
            }
        }[]
    }

    return {
        title: article.data[0]?.title,
        description: article.data[0]?.description,
        openGraph: {
            images: [article.data[0]?.cover?.url ?? `/api/og?title=${article.data[0]?.title}`],
            siteName: "ParleyAI Blog",
            title: article.data[0]?.title,
            description: article.data[0]?.description,
            type: "article",
        },
        robots: {
            follow: true,
            index: true,
        }
    }
}

export async function generateStaticParams() {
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
        slug: post.slug,
    }))
}

export interface Blog {
    id: number;
    documentId: string;
    title: string;
    description: string;
    slug: string;
    createdAt: Date;
    updatedAt: Date;
    publishedAt: Date;
    cover: Cover;
    author: null;
    category: null;
    blocks: Block[];
}

export interface Block {
    __component: string;
    id: number;
    body: string;
}

export interface Cover {
    id: number;
    documentId: string;
    name: string;
    alternativeText: null;
    caption: null;
    width: number;
    height: number;
    formats: Formats;
    hash: string;
    ext: string;
    mime: string;
    size: number;
    url: string;
    previewUrl: null;
    provider: string;
    provider_metadata: ProviderMetadata;
    createdAt: Date;
    updatedAt: Date;
    publishedAt: Date;
}

export interface Formats {
    large: Large;
    small: Large;
    medium: Large;
    thumbnail: Large;
}

export interface Large {
    ext: string;
    url: string;
    hash: string;
    mime: string;
    name: string;
    path: null;
    size: number;
    width: number;
    height: number;
    sizeInBytes: number;
    provider_metadata: ProviderMetadata;
}

export interface ProviderMetadata {
    public_id: string;
    resource_type: string;
}


export default async function Page({ params }: Props) {
    const { slug } = await params;

    const blog = await strapiClient.collection("articles").find({
        filters: {
            slug: {
                $eq: slug
            }
        },
        populate: "*"
    }) as unknown as {
        data: Blog[];
    } | null;

    if (!blog?.data || blog.data.length === 0) {
        redirect("/");
    }

    return (
        <>
            <HeroHeader />
            <main className="py-16 md:py-32">
                <div className="mx-auto max-w-5xl px-6 mt-10">
                    <div>
                        <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-foreground mb-4">
                            {blog.data[0]?.title}
                        </h1>
                        <p className="text-lg md:text-xl text-muted-foreground mb-8">
                            {blog.data[0]?.description}
                        </p>
                    </div>
                    <Image
                        src={blog.data[0]?.cover?.url ?? `/api/og?title=${blog.data[0]?.title}`}
                        alt={blog.data[0]?.title ?? 'Blog Cover Image'}
                        width={600}
                        height={400}
                        className="rounded-lg w-full"
                    />
                    <article className="prose text-foreground dark:prose-invert mt-20">
                        <ReactMarkdown remarkPlugins={[remarkGfm]}>
                            {blog.data[0]?.blocks.find(block => block.__component === 'shared.rich-text')?.body ?? 'Blog content not available.'}
                        </ReactMarkdown>
                    </article>
                </div>
            </main>

            <CallToAction />

            <FooterSection />
        </>
    );
}   