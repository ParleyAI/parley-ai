import { z } from "zod";

import { createTRPCRouter, publicProcedure } from "@/server/api/trpc";

export const blogRouter = createTRPCRouter({
    getBlogPost: publicProcedure
        .input(z.object({
            slug: z.string().min(1),
        }))
        .query(async ({ ctx, input }) => {
            const article = await ctx.strapi.collection("articles").find({
                filters: {
                    slug: {
                        $eq: input.slug
                    }
                },
                populate: "*"
            })

            if (!article) {
                throw new Error("Article not found")
            }

            return article.data[0]
        }),

    getBlogPosts: publicProcedure
        .query(async ({ ctx }) => {
            const articles = await ctx.strapi.collection("articles").find({
                pagination: {
                    pageSize: 100, // Adjust as needed
                },
            });

            return articles.data as unknown as {
                slug: string;
            }[]
        }),
})