"use client";

import PricingComparator from "@/components/pricing-comparator";
import { Button } from "@/components/ui/button";
import { Card, CardAction, CardHeader } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { api } from "@/trpc/react";

export default function Page() {
    const user = api.user.getCurrentUser.useQuery();

    return (
        <>
            <header>
                <h1 className="text-2xl font-medium">
                    Billing
                </h1>
                <p className="text-sm text-muted-foreground">
                    Manage your billing information, plans, and limits.
                </p>
                <Separator className="my-4" />
            </header>

            <section>
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                    <div>
                        <p>
                            Billing plan
                        </p>
                        <p className="text-sm text-muted-foreground">
                            Manage your billing plan and payment methods.
                        </p>
                    </div>
                    <Card className="w-full">
                        <CardHeader>
                            Current plan: <span className="font-semibold">
                                {user.data?.subscribed ? "Pro Plan" : "Free Plan"}
                            </span>
                            <CardAction>
                                <Button variant="outline" className="mt-2">
                                    Manage Billing
                                </Button>
                            </CardAction>
                        </CardHeader>
                    </Card>
                </div>
                <Separator className="my-4" />
                <PricingComparator />
            </section>
        </>
    )
}