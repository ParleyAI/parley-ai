"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ChartContainer, ChartTooltip, ChartTooltipContent, ChartLegend, ChartLegendContent } from "@/components/ui/chart"
import { Bar, BarChart, CartesianGrid, XAxis } from "recharts"
import { type ChartConfig } from "@/components/ui/chart"
import { api } from "@/trpc/react"
import { useParams } from "next/navigation"

export default function AnalyticsPage() {
    const params = useParams()
    const chatsQuery = api.project.chats.useQuery({
        projectId: params.projectId as string,
    }, {
        enabled: !!params.projectId,
    });
    const messagesQuery = api.project.messages.useQuery({
        projectId: params.projectId as string,
    }, {
        enabled: !!params.projectId,
    });
    const productsQuery = api.product.getAllProducts.useQuery({
        projectId: params.projectId as string,
    }, {
        enabled: !!params.projectId,
    });

    const chatChartConfig = {
        chat: {
            label: "Chats",
        }
    } satisfies ChartConfig

    const chatChartData = chatsQuery.data?.reduce((acc, chat) => {
        const month = chat.createdAt.toLocaleString("default", { month: "short" });
        const existingMonth = acc.find((item) => item.month === month);

        if (existingMonth) {
            existingMonth.chats += 1;
        } else {
            acc.push({ month, chats: 1 });
        }

        return acc;
    }, [] as { month: string; chats: number }[])?.sort((a, b) => a.month.localeCompare(b.month)) ?? [];

    const messageChartConfig = {
        message: {
            label: "Messages",
        }
    } satisfies ChartConfig

    const messageChartData = messagesQuery.data?.reduce((acc, message) => {
        const month = message.createdAt.toLocaleString("default", { month: "short" });
        const existingMonth = acc.find((item) => item.month === month);

        if (existingMonth) {
            existingMonth.messages += 1;
        } else {
            acc.push({ month, messages: 1 });
        }

        return acc;
    }, [] as { month: string; messages: number }[])?.sort((a, b) => a.month.localeCompare(b.month)) ?? [];

    return (
        <main className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Card className="md:col-span-2">
                <CardHeader>
                    <CardDescription>
                        Products count
                    </CardDescription>
                    <CardTitle className="text-2xl font-semibold">
                        {productsQuery.data?.length ?? 0}
                    </CardTitle>
                </CardHeader>
            </Card>
            <Card>
                <CardHeader>
                    <CardDescription>
                        Chats
                    </CardDescription>
                    <CardTitle className="text-2xl font-semibold tabular-nums @[250px]/card:text-3xl">
                        {chatsQuery.data?.length ?? 0}
                    </CardTitle>
                </CardHeader>
                <CardContent>
                    <ChartContainer config={chatChartConfig} className="h-[200px] w-full">
                        <BarChart accessibilityLayer data={chatChartData}>
                            <CartesianGrid vertical={false} />
                            <XAxis
                                dataKey="month"
                                tickLine={false}
                                tickMargin={10}
                                axisLine={false}
                                // eslint-disable-next-line @typescript-eslint/no-unsafe-return, @typescript-eslint/no-unsafe-call, @typescript-eslint/no-unsafe-member-access
                                tickFormatter={(value) => value.slice(0, 3)}
                            />
                            <ChartTooltip content={<ChartTooltipContent />} />
                            <ChartLegend content={<ChartLegendContent />} />
                            <Bar dataKey="chats" radius={4} className="fill-primary" />
                        </BarChart>
                    </ChartContainer>
                </CardContent>
            </Card>
            <Card>
                <CardHeader>
                    <CardDescription>
                        Messages
                    </CardDescription>
                    <CardTitle className="text-2xl font-semibold tabular-nums @[250px]/card:text-3xl">
                        {messagesQuery.data?.length ?? 0}
                    </CardTitle>
                </CardHeader>
                <CardContent>
                    <ChartContainer config={messageChartConfig} className="h-[200px] w-full">
                        <BarChart accessibilityLayer data={messageChartData}>
                            <CartesianGrid vertical={false} />
                            <XAxis
                                dataKey="month"
                                tickLine={false}
                                tickMargin={10}
                                axisLine={false}
                                // eslint-disable-next-line @typescript-eslint/no-unsafe-return, @typescript-eslint/no-unsafe-call, @typescript-eslint/no-unsafe-member-access
                                tickFormatter={(value) => value.slice(0, 3)}
                            />
                            <ChartTooltip content={<ChartTooltipContent />} />
                            <ChartLegend content={<ChartLegendContent />} />
                            <Bar dataKey="messages" radius={4} className="fill-primary" />
                        </BarChart>
                    </ChartContainer>
                </CardContent>
            </Card>
        </main>
    )
}