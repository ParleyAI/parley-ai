import { strapiClient } from "@/server/strapi";
import { api } from "@/trpc/server";
import { NextResponse, type NextRequest } from "next/server";

export async function POST(request: NextRequest) {
    const body = await request.json() as {
        topic: string;
    };

    const blogRes = await api.blog.createBlog({
        topic: body.topic
    })

    await strapiClient.collection("articles").create({
        title: blogRes.title,
        description: blogRes.description,
        slug: encodeURIComponent(body.topic.toLowerCase().replace(/\s+/g, '-')),
        blocks: [
            {
                __component: "shared.rich-text",
                body: blogRes.content
            }
        ],
        author: {
            connect: ["n9ey1hbfkx5ay5k1bdj0zq2x"]
        }
    })



    return NextResponse.json(blogRes)
}