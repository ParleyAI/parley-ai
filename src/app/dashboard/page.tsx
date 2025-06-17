"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { api } from "@/trpc/react"
import { useClerk } from "@clerk/nextjs"
import { ChartContainer, ChartTooltip, ChartTooltipContent, ChartLegend, ChartLegendContent } from "@/components/ui/chart"
import { Bar, BarChart, CartesianGrid, XAxis } from "recharts"
import { type ChartConfig } from "@/components/ui/chart"
import { Separator } from "@/components/ui/separator"
import { Infinity } from "lucide-react"

export default function Page() {
  const clerk = useClerk()
  const projectsQuery = api.project.getAll.useQuery();
  const chatsQuery = api.chat.chats.useQuery();
  const userQuery = api.user.getCurrentUser.useQuery();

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

  return (
    <>
      <div>
        <h1 className="text-2xl font-medium">
          Overview
        </h1>
        <Separator className="my-4" />
      </div>
      <section className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        <Card>
          <CardHeader>
            <CardDescription>
              Used Projects
            </CardDescription>
            <CardTitle className="text-2xl font-semibold">
              {projectsQuery.data?.length ?? 0}/{userQuery.data?.subscribed ? (
                <Infinity className="inline-flex items-center" />
              ) : 1}
            </CardTitle>
          </CardHeader>
        </Card>
        <Card>
          <CardHeader>
            <CardDescription>
              Last login at
            </CardDescription>
            <CardTitle className="text-2xl font-semibold">
              {clerk.user?.lastSignInAt?.toUTCString() ?? "Never"}
            </CardTitle>
          </CardHeader>
        </Card>
        <Card>
          <CardHeader>
            <CardDescription>
              Last account update at
            </CardDescription>
            <CardTitle className="text-2xl font-semibold">
              {clerk.user?.updatedAt?.toUTCString() ?? "Never"}
            </CardTitle>
          </CardHeader>
        </Card>
      </section>

      <section className="mt-4">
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
      </section>
    </>
  )
}
