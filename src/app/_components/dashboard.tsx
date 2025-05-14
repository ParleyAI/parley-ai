"use client"

import { DashboardAppSidebar } from "@/components/dashboard-app-sidebar"
import { DashboardSiteHeader } from "@/components/dashboard-site-header"
import {
    SidebarInset,
    SidebarProvider,
} from "@/components/ui/sidebar"
import { api } from "@/trpc/react"

export default function DashboardLayout({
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
            <DashboardAppSidebar variant="inset" />
            <SidebarInset>
                <DashboardSiteHeader />
                <div className="py-4 md:gap-6 md:py-6 px-4 lg:px-6">
                    {children}
                </div>
            </SidebarInset>
        </SidebarProvider>
    )
}
