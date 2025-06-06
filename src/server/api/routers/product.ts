import { z } from "zod";

import { createTRPCRouter, publicProcedure } from "@/server/api/trpc";
import crypto from "crypto";

const editProductSchema = z.object({
    productId: z.string().min(1),
    projectId: z.string().min(1),
    name: z.string().min(1),
    description: z.string().min(1),
    currency: z.string().min(1),
    minimumPrice: z.number().min(0),
    price: z.number().min(0),
})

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
            if (!ctx.auth.userId) {
                throw new Error("User not authenticated");
            }

            const project = await ctx.db.project.findUnique({
                where: {
                    id: input.projectId,
                    user: {
                        clerkUserId: ctx.auth.userId
                    }
                },
                include: {
                    products: true,
                }
            }).catch(() => {
                throw new Error("Error fetching project");
            });

            if (!project) {
                throw new Error("Project not found")
            }

            const user = await ctx.db.user.findUnique({
                where: {
                    clerkUserId: ctx.auth.userId
                }
            });

            // subscription limit
            if (project.products.length >= 2 && !user?.subscribed) {
                throw new Error("You can only have 2 products per project, upgrade to add more");
            }

            const product = await ctx.db.product.create({
                data: {
                    name: input.name,
                    description: input.description,
                    currency: input.currency,
                    minimumPrice: input.minimumPrice,
                    price: input.price,
                    projectId: project.id,
                    secretKey: crypto.randomBytes(16).toString('hex'),
                },
            }).catch(() => {
                throw new Error("Error creating product");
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
                },
                include: {
                    project: {
                        select: {
                            allowedSiteUrl: true,
                        }
                    }
                }
            });

            if (!product) {
                throw new Error("Product not found")
            }

            return product
        }),

    getAllProducts: publicProcedure
        .input(z.object({
            projectId: z.string().min(1),
            page: z.number().min(0).default(0),
        }))
        .query(async ({ ctx, input }) => {
            if (!ctx.auth.userId) {
                throw new Error("User not authenticated");
            }

            const products = await ctx.db.product.findMany({
                where: {
                    project: {
                        id: input.projectId,
                        user: {
                            clerkUserId: ctx.auth.userId
                        }
                    }
                },
                skip: input.page * 10,
                take: 10,
            });

            return products
        }),

    edit: publicProcedure
        .input(editProductSchema)
        .mutation(async ({ ctx, input }) => {
            if (!ctx.auth.userId) {
                throw new Error("User not authenticated");
            }

            const product = await ctx.db.product.update({
                where: {
                    id: input.productId,
                    project: {
                        id: input.projectId,
                        user: {
                            clerkUserId: ctx.auth.userId
                        }
                    }
                },
                data: {
                    name: input.name,
                    description: input.description,
                    currency: input.currency,
                    minimumPrice: input.minimumPrice,
                    price: input.price,
                }
            });

            return product
        }),

    delete: publicProcedure
        .input(z.object({
            productId: z.string().min(1),
            projectId: z.string().min(1),
        }))
        .mutation(async ({ ctx, input }) => {
            if (!ctx.auth.userId) {
                throw new Error("User not authenticated");
            }

            const product = await ctx.db.product.delete({
                where: {
                    id: input.productId,
                    project: {
                        id: input.projectId,
                        user: {
                            clerkUserId: ctx.auth.userId
                        }
                    }
                }
            });

            return product
        }),
});
