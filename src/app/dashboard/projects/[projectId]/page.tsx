"use client"

import DashboardLayout from "@/app/_components/dashboard"
import { Card, CardFooter, CardHeader } from "@/components/ui/card"
import { api } from "@/trpc/react"
import { useParams } from "next/navigation"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import ProjectDashboardLayout from "@/app/_components/project-dashboard"
import AnalyticsPage from "./analytics/page"

export default function ProjectPage() {
    return (
        <AnalyticsPage />
    )
}