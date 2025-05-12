import { z } from "zod";

import { createTRPCRouter, publicProcedure } from "@/server/api/trpc";

export const chatRouter = createTRPCRouter({
    createChat: publicProcedure
        .input(z.object({
            productId: z.string().min(1)
        }))
        .query(async ({ ctx, input }) => {
            await ctx.db.chat.create({
                data: {
                    productId: input.productId
                }
            })
        }),
});
