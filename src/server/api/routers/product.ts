import { z } from "zod";

import { createTRPCRouter, publicProcedure } from "@/server/api/trpc";

export const productRouter = createTRPCRouter({
    createProduct: publicProcedure
        .input(z.object({
            name: z.string().min(1),
            description: z.string().min(1),
            currency: z.string().min(1),
            minimumPrice: z.number().min(0),
            price: z.number().min(0),
            projectId: z.string().min(1),
        }))
        .mutation(async ({ ctx, input }) => {
            const product = await ctx.db.product.create({
                data: {
                    name: input.name,
                    description: input.description,
                    currency: input.currency,
                    minimumPrice: input.minimumPrice,
                    price: input.price,
                    projectId: input.projectId,
                }
            });

            return product
        }),

    getProduct: publicProcedure
        .input(z.object({
            productId: z.string().min(1)
        }))
        .query(async ({ ctx, input }) => {
            const product = await ctx.db.product.findUnique({
                where: {
                    id: input.productId
                }
            });

            if (!product) {
                throw new Error("Product not found")
            }

            return product
        }),

    getAllProducts: publicProcedure
        .input(z.object({
            projectId: z.string().min(1)
        }))
        .query(async ({ ctx, input }) => {
            const products = await ctx.db.product.findMany({
                where: {
                    projectId: input.projectId
                }
            });

            return products
        }),
});
