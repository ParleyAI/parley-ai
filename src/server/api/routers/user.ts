import { createTRPCRouter, publicProcedure } from "@/server/api/trpc";
import { z } from "zod";
import axios from "axios";

export interface ResponseData {
    jsonapi: Jsonapi;
    links: DataLinks;
    data: Data;
}

export interface Data {
    type: string;
    id: string;
    attributes: Attributes;
    relationships: Relationships;
    links: DataLinks;
}

export interface Attributes {
    store_id: number;
    variant_id: number;
    custom_price: number;
    product_options: ProductOptions;
    checkout_options: CheckoutOptions;
    checkout_data: CheckoutData;
    preview: boolean;
    expires_at: null;
    created_at: Date;
    updated_at: Date;
    test_mode: boolean;
    url: string;
}

export interface CheckoutData {
    email: string;
    name: string;
    billing_address: never[];
    tax_number: string;
    discount_code: string;
    custom: Custom;
    variant_quantities: never[];
}

export interface Custom {
    user_id: string;
}

export interface CheckoutOptions {
    embed: boolean;
    media: boolean;
    logo: boolean;
    desc: boolean;
    discount: boolean;
    skip_trial: boolean;
    quantity: number;
    subscription_preview: boolean;
    locale: string;
}

export interface ProductOptions {
    name: string;
    description: string;
    media: never[];
    redirect_url: string;
    receipt_button_text: string;
    receipt_link_url: string;
    receipt_thank_you_note: string;
    enabled_variants: never[];
    confirmation_title: string;
    confirmation_message: string;
    confirmation_button_text: string;
}

export interface DataLinks {
    self: string;
}

export interface Relationships {
    store: Store;
    variant: Store;
}

export interface Store {
    links: StoreLinks;
}

export interface StoreLinks {
    related: string;
    self: string;
}

export interface Jsonapi {
    version: string;
}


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

            const data = JSON.stringify({
                "data": {
                    "type": "checkouts",
                    "attributes": {
                        "custom_price": input.customPrice * 100,
                        "checkout_data": {
                            "custom": {
                                "user_id": user.id,
                            }
                        }
                    },
                    "relationships": {
                        "store": {
                            "data": {
                                "type": "stores",
                                "id": "182364"
                            }
                        },
                        "variant": {
                            "data": {
                                "type": "variants",
                                "id": "857050"
                            }
                        }
                    }
                }
            });

            const config = {
                method: 'post',
                maxBodyLength: Infinity,
                url: 'https://api.lemonsqueezy.com/v1/checkouts',
                headers: {
                    'Accept': 'application/vnd.api+json',
                    'Content-Type': 'application/vnd.api+json',
                    'Authorization': 'Bearer eyJ0eXAiOiJKV1QiLCJhbGciOiJSUzI1NiJ9.eyJhdWQiOiI5NGQ1OWNlZi1kYmI4LTRlYTUtYjE3OC1kMjU0MGZjZDY5MTkiLCJqdGkiOiIwOWM5NmQyZjRiMTVkMWM1MmE2MmY0ZmZhYWNjNjJjYzQ2ZTZmZGQ5YjAwYWYxY2FiYTIyMDI2Nzk2OWYzMjFiNjUwMGY0YWNlMWRhNWQ0ZiIsImlhdCI6MTc1MDE0NTIzMC4zMTAwOTIsIm5iZiI6MTc1MDE0NTIzMC4zMTAwOTQsImV4cCI6MjA2NTY3ODAzMC4yNjI0NjksInN1YiI6IjQ3MzU1ODgiLCJzY29wZXMiOltdfQ.XaL91q1wCLnSbq5bUZDEnirUcDe56onarahqcsiBwBHoPLOtJGGY5cP75nuXB1MBpyBsY8HyG5mm14QnoZxHuRPLyujawU9Sgvh1J6l2Xf05lh-63rwBm7adUhGziTON6J_Q2KD2gsip_6eCTNOxv453IgP8rM7agmxRtACTLVDLAn01bZZyUegDovf0i-1WuQSH5XGE0SiqUZkl0dez2pxAKqsZvrL8PxzOcGs8mGrmdc9AtrxJ9kI0ZAPRfjbD71eQgiDI9lcCT8oxSaEgTSig-7Ibtp7vEdsFKb1AP3Al94BrGGpBTrF5Z4VW-r1WU7HT08dTcg4aYEYAiSpIFSLmwnTZ30q_ps2cAWyQVNKwfM3MLFbKUjVEZ3ITeNDh0eRACk27EuhsCri2FFAv2Kb54m6ytV9DBhoe4jCQXUWwGlT3tXQmdg5ZCbvKaxtMICLIdRbFKXZcxHN68q7a-zJCC6MdI6hUDwRa5V_ZrKo_D22VKJc-d9pU9nStKkwg'
                },
                data: data
            };

            const response = await axios<ResponseData>(config).catch(error => {
                console.error("Error upgrading plan:", error);
                throw new Error("Failed to upgrade plan");
            });

            return {
                other: response.data,
                data: response.data?.data
            };
        }),
});
