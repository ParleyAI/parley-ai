import { z } from "zod";

import { createTRPCRouter, publicProcedure } from "@/server/api/trpc";
import { zodResponseFormat } from "openai/helpers/zod";
import { instruction, type Instruction } from "@/lib/instruction";

export const chatRouter = createTRPCRouter({
    createChat: publicProcedure
        .input(z.object({
            productId: z.string().min(1)
        }))
        .mutation(async ({ ctx, input }) => {
            const product = await ctx.db.product.findUnique({
                where: {
                    id: input.productId
                },
                include: {
                    project: {
                        select: {
                            greetingMessage: true,
                            user: {
                                select: {
                                    id: true,
                                    subscribed: true
                                }
                            }
                        },
                    }
                }
            }).catch((err) => {
                console.error("Error fetching product:", err);
                throw new Error("Product not found")
            })

            if (!product) {
                throw new Error("Product not found")
            }

            const user = await ctx.db.user.findUnique({
                where: {
                    id: product.project.user.id
                }
            }).catch(() => {
                throw new Error("User not found")
            })

            const chats = await ctx.db.chat.findMany({
                where: {
                    productId: input.productId,
                    createdAt: {
                        gte: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000) // last 30 days (1 month)
                    }
                }
            })

            // subscription limit
            if (chats.length >= 100 && !user?.subscribed) {
                throw new Error("You have reached the limit of 100 chats per product in the last 30 days. Please upgrade your subscription.")
            }

            const chat = await ctx.db.chat.create({
                data: {
                    productId: input.productId
                }
            })

            const instructionData: Instruction = {
                minimumPrice: product.minimumPrice,
                price: product.price,
                currency: product.currency,
                productName: product.name,
                description: product.description
            };

            await ctx.db.message.createMany({
                data: [
                    {
                        chatId: chat.id,
                        content: JSON.stringify(instructionData, null, 2),
                        side: "system"
                    },
                    {
                        chatId: chat.id,
                        content: product.project.greetingMessage,
                        side: "assistant"
                    }
                ]
            })

            return chat
        }),

    getChat: publicProcedure
        .input(z.object({
            chatId: z.string().min(1)
        }))
        .query(async ({ ctx, input }) => {
            const chat = await ctx.db.chat.findUnique({
                where: {
                    id: input.chatId
                }
            })

            if (!chat) {
                throw new Error("Chat not found")
            }

            return chat
        }),

    getMessages: publicProcedure
        .input(z.object({
            chatId: z.string().min(1)
        }))
        .query(async ({ ctx, input }) => {
            const messages = await ctx.db.message.findMany({
                where: {
                    chatId: input.chatId
                },
                orderBy: {
                    createdAt: 'asc'
                }
            })

            if (!messages) {
                throw new Error("Messages not found")
            }

            return messages.filter((m) => m.side !== "system")
        }),

    addMessage: publicProcedure
        .input(z.object({
            chatId: z.string().min(1),
            message: z.string().min(1)
        }))
        .mutation(async ({ ctx, input }) => {
            const messages = await ctx.db.message.findMany({
                where: {
                    chatId: input.chatId
                },
                orderBy: {
                    createdAt: 'asc'
                }
            })

            const userDate = new Date()

            const responseFormat = z.object({
                message: z.string(),
                negotiation: z.object({
                    price: z.number(),
                    accepted: z.boolean()
                })
            })

            const response = await ctx.openAi.chat.completions.create({
                model: 'gpt-4.1-mini',
                messages: [
                    {
                        role: "system",
                        content: instruction
                    },
                    ...messages.map((m) => ({
                        role: m.side,
                        content: m.content,
                    })),
                    {
                        role: "user",
                        content: input.message,
                    }
                ],
                response_format: zodResponseFormat(responseFormat, "response_format"),
            })

            const assistantMessage = JSON.parse(response.choices[0]!.message.content!) as z.infer<typeof responseFormat>;

            const assistantDate = new Date()

            await ctx.db.message.createMany({
                data: [
                    {
                        chatId: input.chatId,
                        content: input.message,
                        side: "user",
                        createdAt: userDate
                    },
                    {
                        chatId: input.chatId,
                        content: assistantMessage.message,
                        side: "assistant",
                        createdAt: assistantDate
                    }
                ]
            })

            return assistantMessage
        }),

    chats: publicProcedure
        .query(async ({ ctx }) => {
            if (!ctx.auth.userId) {
                throw new Error("User not authenticated");
            }

            const chats = await ctx.db.chat.findMany({
                where: {
                    product: {
                        project: {
                            user: {
                                clerkUserId: ctx.auth.userId
                            }
                        }
                    }
                }
            })

            return chats
        })
});
