import { z } from "zod";

import { createTRPCRouter, publicProcedure } from "@/server/api/trpc";
import { zodResponseFormat } from "openai/helpers/zod";
import { blogInstruction } from "@/lib/blogInstruction";

export const blogRouter = createTRPCRouter({
    createBlog: publicProcedure
        .input(z.object({
            topic: z.string().min(1),
        }))
        .mutation(async ({ ctx, input }) => {
            const responseFormat = z.object({
                title: z.string().min(1),
                description: z.string().min(1),
                content: z.string().min(1),
            })

            const response = await ctx.openAi.chat.completions.create({
                model: 'gpt-4.1-mini',
                messages: [
                    {
                        role: "system",
                        content: blogInstruction
                    },
                    {
                        role: "system",
                        content: input.topic,
                    }
                ],
                response_format: zodResponseFormat(responseFormat, "response_format"),
            })

            const assistantMessage = JSON.parse(response.choices[0]!.message.content!) as z.infer<typeof responseFormat>;

            return assistantMessage
        }),
});
