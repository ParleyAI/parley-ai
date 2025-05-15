import { z } from "zod";

import { createTRPCRouter, publicProcedure } from "@/server/api/trpc";
import fs from "node:fs"
import { zodResponseFormat } from "openai/helpers/zod";

export const chatRouter = createTRPCRouter({
    createChat: publicProcedure
        .input(z.object({
            productId: z.string().min(1)
        }))
        .mutation(async ({ ctx, input }) => {
            const chat = await ctx.db.chat.create({
                data: {
                    productId: input.productId
                }
            })

            const instruction = fs.readFileSync("./instruction.md", "utf-8")

            await ctx.db.message.createMany({
                data: [
                    {
                        chatId: chat.id,
                        content: instruction,
                        side: "system"
                    },
                    {
                        chatId: chat.id,
                        content: "Hello!, Tell me what your offer is.",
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

            return messages.slice(1)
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

            const responseFormat = z.object({
                message: z.string(),
                negotiation: z.object({
                    price: z.string(),
                    accepted: z.boolean()
                })
            })

            const response = await ctx.openAi.chat.completions.create({
                model: 'gpt-4.1-mini',
                messages: [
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

            const assistantMessage = JSON.parse(response.choices[0]!.message.content!) as {
                message: string,
                negotiation: {
                    price: string,
                    accepted: string
                }
            }

            await ctx.db.message.createMany({
                data: [
                    {
                        chatId: input.chatId,
                        content: input.message,
                        side: "user"
                    },
                    {
                        chatId: input.chatId,
                        content: assistantMessage.message,
                        side: "assistant"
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
