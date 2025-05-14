"use client"

import { DashboardAppSidebar } from "@/components/dashboard-app-sidebar"
import { ProjectAppSidebar } from "@/components/project-app-sidebar"
import { DashboardSiteHeader } from "@/components/dashboard-site-header"
import {
    SidebarInset,
    SidebarProvider,
} from "@/components/ui/sidebar"
import { api } from "@/trpc/react"
import { ProjectSiteHeader } from "@/components/project-site-header"

export default function ProjectDashboardLayout({
    children,
}: {
    children: React.ReactNode
}) {
    void api.user.findOrCreateUser.useQuery();

    return (
        <SidebarProvider
            style={
                {
                    "--sidebar-width": "calc(var(--spacing) * 72)",
                    "--header-height": "calc(var(--spacing) * 12)",
                } as React.CSSProperties
            }
        >
            <ProjectAppSidebar variant="inset" />
            <SidebarInset>
                <ProjectSiteHeader />
                <div className="py-4 md:gap-6 md:py-6 px-4 lg:px-6">
                    {children}
                </div>
            </SidebarInset>
        </SidebarProvider>
    )
}
