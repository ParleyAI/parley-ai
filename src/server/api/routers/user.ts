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
                apiKey: "eyJ0eXAiOiJKV1QiLCJhbGciOiJSUzI1NiJ9.eyJhdWQiOiI5NGQ1OWNlZi1kYmI4LTRlYTUtYjE3OC1kMjU0MGZjZDY5MTkiLCJqdGkiOiJjNmQ2M2UyZDA0MWUwMGU3OTk0ZDMxNTU1MDU2ZTc0ODBmNGEzNzE3ZTM3Mjc4ZmZkNDRjMWE0MzBkZTY4MWJiYmU3ZTM2ZjZiNWJjNjkwZSIsImlhdCI6MTc0OTEzNDI5Ny45NjE5MjIsIm5iZiI6MTc0OTEzNDI5Ny45NjE5MjUsImV4cCI6MjA2NDY2NzA5Ny45MTUyMTksInN1YiI6IjQ3MzU1ODgiLCJzY29wZXMiOltdfQ.FlLATovWxZKCJLiU_xrPlPgu6A9IHyyTOe_MxM21ZFau-Syz4P8qmjzIwfe-30sO41yarzNUZE5wzf2ucHTC6IIkVvRPMyOISL9dLJRPRuNh1pQD6S-c3_fpZT8H3Im6-NanAg2g-9jNEzPbQAs3jBXrbM9ndazNUeEpXO9HNSTmI7R6olaS5s4-c26JpswySgmUIK2xvFznusTEuxrst2j2xoYUg3DRPJ8WhCcLEgZSdO5NpNCdiTQtvxOlMG4lDbq-Q8KXgzCoUSe19W4Q1DhJC4svrkBidpiy_e-qQumZpS4R1NABk6p1Sfsy-4tlbX9-c3xFnyVvdCeruT83D8A3luki3JpHe77basOhnyZnj8VYVVyDpIY65m188aOS-BBsH2UNX5TffL2bLWs_oUhC1guqZjU11LD8ow2a8psX4kQNfg29eWJ8hJ-roWkyUi-W1HNfJmRDEayBEr9bTigFMKsYZwwxeSZbCszgNfhIGkUWfXBPvNeQo65z81d0",
            });

            console.log({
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
            })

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
