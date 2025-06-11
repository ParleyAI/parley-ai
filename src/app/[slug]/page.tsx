"use server"

import { HeroHeader } from "@/components/header";
import { api } from "@/trpc/server";
import { strapi } from "@strapi/client";
import { redirect } from "next/navigation";

export async function generateStaticParams() {
    const client = strapi({
        baseURL: 'https://cms.parleyai.net/api',
        auth: "01c6fee9694667ed24a19939499c441e91e3f2cf23fb3d459454759b4dbdb6ff297fd9d45e62680e4f8274638d6ebe1f502ed538f076c0fc5301f9c40c284567f560bc250d81c24c231d5501f15bf1e122cd0e95e5373726d30eb3f4f968b81eb2f87583562ee609e04bdeb9a004bbd32c42802feb173c27ebce86689de46bbe"
    })

    const articles = await client.collection("articles").find({
        pagination: {
            pageSize: 100,
        },
    }) as unknown as {
        data: {
            slug: string;
        }[];
    }

    return articles.data.map((post) => ({
        slug: post.slug,
    }))
}

export default async function Page({
    params,
}: {
    params: Promise<{ slug: string }>
}) {
    const { slug } = await params;

    const blog = await api.blog.getBlogPost({
        slug,
    }).catch(() => {
        return null; // Handle the case where the blog post is not found
    })

    if (!blog) {
        redirect("/");
    }

    return (
        <>
            <HeroHeader />
            <main className="py-16 md:py-32">
                <div className="mx-auto max-w-5xl px-6">
                    <h1>{slug}</h1>
                    <p>The blog post you are looking for does not exist.</p>
                </div>
            </main>
        </>
    );
}   