import { createTRPCRouter, publicProcedure } from "@/server/api/trpc";
import { env } from "@/env";
import {
    createCheckout,
    lemonSqueezySetup,
} from "@lemonsqueezy/lemonsqueezy.js";
import { z } from "zod";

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

    getCurrentUser: publicProcedure
        .query(async ({ ctx }) => {
            if (!ctx.auth.userId) {
                throw new Error("User not authenticated");
            }

            const user = await ctx.db.user.findUnique({
                where: {
                    clerkUserId: ctx.auth.userId
                }
            });

            return user;
        }),

    upgradePlan: publicProcedure
        .input(z.object({
            customPrice: z.number().min(20),
        }))
        .mutation(async ({ ctx, input }) => {
            if (!ctx.auth.userId) {
                throw new Error("User not authenticated");
            }

            const user = await ctx.clerk.users.getUser(ctx.auth.userId);

            lemonSqueezySetup({
                apiKey: env.LEMON_SQUEEZY_API_KEY,
            });

            const response = await createCheckout(182364, 857050, {
                checkoutData: {
                    custom: {
                        user_id: user.id,
                        email: user.emailAddresses[0]?.emailAddress,
                    },
                    email: user.emailAddresses[0]?.emailAddress,
                },
                productOptions: {
                    name: "Pro Plan",
                    description: "Upgrade to Pro Plan",
                },
                customPrice: input.customPrice * 100,
            }).catch((error) => {
                console.error("Error creating LemonSqueezy checkout:", error);
                throw new Error("Failed to create checkout");
            });

            console.log("LemonSqueezy checkout response:", response);

            return {
                other: response,
                data: response.data?.data
            };
        }),
});
