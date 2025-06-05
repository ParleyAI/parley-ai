"use server"

import { env } from "@/env";
import { db } from "@/server/db";
import { NextResponse, type NextRequest } from "next/server";
import crypto from "node:crypto";

export async function POST(request: NextRequest) {
    const secret = env.LEMON_SQUEEZY_WEBHOOK_SECRET;

    const rawBody = await request.text();
    const signature = Buffer.from(
        request.headers.get("X-Signature") ?? "",
        "hex"
    );

    const hmac = Buffer.from(
        crypto.createHmac("sha256", secret).update(rawBody).digest("hex"),
        "hex"
    );

    if (!crypto.timingSafeEqual(hmac, signature)) {
        return NextResponse.json("Invalid request", { status: 400 });
    }

    const data = request.body as unknown as {
        meta: {
            event_name: string;
            custom_data: {
                user_id: string;
            };
        };
    };

    if (
        data.meta.event_name !== "subscription_created" &&
        data.meta.event_name !== "subscription_expired"
    ) {
        return NextResponse.json("Unsupported event type", { status: 400 });
    }

    const subscribed = data.meta.event_name === "subscription_created" ?
        true :
        data.meta.event_name === "subscription_expired" ?
            false :
            undefined;

    await db.user.update({
        where: {
            clerkUserId: data.meta.custom_data.user_id,
        },
        data: {
            subscribed,
        },
    }).catch(() => {
        return NextResponse.json("Error updating user", { status: 500 });
    })

    return NextResponse.json("OK", { status: 200 });
}
