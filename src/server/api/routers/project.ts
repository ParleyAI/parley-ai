import { createTRPCRouter, publicProcedure } from "@/server/api/trpc";
import { z } from "zod";

export const projectRouter = createTRPCRouter({
    create: publicProcedure
        .input(z.object({
            name: z.string().min(1),
            allowedSiteUrl: z.string().min(1),
        }))
        .mutation(async ({ ctx, input }) => {
            if (!ctx.auth.userId) {
                throw new Error("User not authenticated");
            }


            const user = await ctx.db.user.findUnique({
                where: {
                    clerkUserId: ctx.auth.userId
                },
                include: {
                    projects: true,
                }
            }).catch(() => {
                throw new Error("User not found");
            });

            if (!user) {
                throw new Error("User not found");
            }

            // subscription limit
            if (user.projects.length >= 1 && !user.subscribed) {
                throw new Error("User has reached the maximum number of projects, upgrade to add more");
            }

            const project = await ctx.db.project.create({
                data: {
                    name: input.name,
                    slug: input.name.toLowerCase().replace(/\s+/g, "-"),
                    allowedSiteUrl: input.allowedSiteUrl,
                    user: {
                        connect: {
                            clerkUserId: ctx.auth.userId
                        }
                    }
                }
            }).catch(() => {
                throw new Error("Failed to create project");
            });

            return project
        }),

    getAll: publicProcedure
        .query(async ({ ctx }) => {
            if (!ctx.auth.userId) {
                throw new Error("User not authenticated");
            }

            const projects = await ctx.db.project.findMany({
                where: {
                    user: {
                        clerkUserId: ctx.auth.userId
                    }
                }
            });

            return projects
        }),

    getById: publicProcedure
        .input(z.object({
            projectId: z.string().min(1)
        }))
        .query(async ({ ctx, input }) => {
            if (!ctx.auth.userId) {
                throw new Error("User not authenticated");
            }

            const project = await ctx.db.project.findUnique({
                where: {
                    id: input.projectId,
                    user: {
                        clerkUserId: ctx.auth.userId
                    }
                }
            });

            if (!project) {
                throw new Error("Project not found")
            }

            return project
        }),

    edit: publicProcedure
        .input(z.object({
            projectId: z.string().min(1),
            name: z.string().min(1),
            allowedSiteUrl: z.string().min(1),
            greetingMessage: z.string().min(1)
        }))
        .mutation(async ({ ctx, input }) => {
            if (!ctx.auth.userId) {
                throw new Error("User not authenticated");
            }

            const project = await ctx.db.project.update({
                where: {
                    id: input.projectId,
                    user: {
                        clerkUserId: ctx.auth.userId
                    }
                },
                data: {
                    name: input.name,
                    allowedSiteUrl: input.allowedSiteUrl,
                    greetingMessage: input.greetingMessage
                }
            });

            return project
        }),

    delete: publicProcedure
        .input(z.object({
            projectId: z.string().min(1)
        }))
        .mutation(async ({ ctx, input }) => {
            if (!ctx.auth.userId) {
                throw new Error("User not authenticated");
            }

            const project = await ctx.db.project.delete({
                where: {
                    id: input.projectId,
                    user: {
                        clerkUserId: ctx.auth.userId
                    }
                }
            });

            return project
        }),

    chats: publicProcedure
        .input(z.object({
            projectId: z.string().min(1)
        }))
        .query(async ({ ctx, input }) => {
            if (!ctx.auth.userId) {
                throw new Error("User not authenticated");
            }

            const chats = await ctx.db.chat.findMany({
                where: {
                    product: {
                        projectId: input.projectId
                    }
                }
            });

            return chats
        }),

    messages: publicProcedure
        .input(z.object({
            projectId: z.string().min(1)
        }))
        .query(async ({ ctx, input }) => {
            if (!ctx.auth.userId) {
                throw new Error("User not authenticated");
            }

            const messages = await ctx.db.chat.findMany({
                where: {
                    product: {
                        projectId: input.projectId
                    }
                },
                include: {
                    messages: true,
                }
            }).then((chats) => {
                return chats.flatMap(chat => chat.messages)
            })

            return messages
        }),
});
