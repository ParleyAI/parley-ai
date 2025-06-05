"use server"

import { env } from "@/env";
import { db } from "@/server/db";
import { NextResponse } from "next/server";
import crypto from "node:crypto";

export interface BodyData {
    data: Data;
    meta: Meta;
}

export interface Data {
    id: string;
    type: string;
    links: DataLinks;
    attributes: Attributes;
    relationships: Relationships;
}

export interface Attributes {
    urls: Urls;
    pause: null;
    status: string;
    ends_at: null;
    order_id: number;
    store_id: number;
    cancelled: boolean;
    renews_at: Date;
    test_mode: boolean;
    user_name: string;
    card_brand: string;
    created_at: Date;
    product_id: number;
    updated_at: Date;
    user_email: string;
    variant_id: number;
    customer_id: number;
    product_name: string;
    variant_name: string;
    order_item_id: number;
    trial_ends_at: null;
    billing_anchor: number;
    card_last_four: string;
    status_formatted: string;
    first_subscription_item: FirstSubscriptionItem;
}

export interface FirstSubscriptionItem {
    id: number;
    price_id: number;
    quantity: number;
    created_at: Date;
    updated_at: Date;
    is_usage_based: boolean;
    subscription_id: number;
}

export interface Urls {
    customer_portal: string;
    update_payment_method: string;
    customer_portal_update_subscription: string;
}

export interface DataLinks {
    self: string;
}

export interface Relationships {
    order: Customer;
    store: Customer;
    product: Customer;
    variant: Customer;
    customer: Customer;
    "order-item": Customer;
    "subscription-items": Customer;
    "subscription-invoices": Customer;
}

export interface Customer {
    links: CustomerLinks;
}

export interface CustomerLinks {
    self: string;
    related: string;
}

export interface Meta {
    test_mode: boolean;
    event_name: string;
    webhook_id: string;
    custom_data: CustomData;
}

export interface CustomData {
    email: string;
    user_id: string;
}

export async function POST(request: Request) {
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

    const eventType = request.headers.get('x-event-name');

    const data = JSON.parse(rawBody) as BodyData;

    const subscribed = eventType === "subscription_created" ?
        true :
        eventType === "subscription_expired" ?
            false :
            undefined;

    if (subscribed === undefined) {
        return NextResponse.json("Unsupported event type", { status: 400 });
    }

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
