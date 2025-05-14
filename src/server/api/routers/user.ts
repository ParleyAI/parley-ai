import { createTRPCRouter, publicProcedure } from "@/server/api/trpc";

export const userRouter = createTRPCRouter({
    findOrCreateUser: publicProcedure
        .query(async ({ ctx }) => {
            if (!ctx.auth.userId) {
                throw new Error("User not authenticated");
            }

            await ctx.db.user.upsert({
                where: {
                    clerkUserId: ctx.auth.userId
                },
                update: {},
                create: {
                    clerkUserId: ctx.auth.userId,
                }
            });

            return true;
        }),
});
