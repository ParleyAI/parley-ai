"use client"

import * as React from "react"
import {
    IconChartBar,
    IconDashboard,
    IconFolder,
    IconHelp,
    IconInnerShadowTop,
    IconSearch,
    IconSettings,
} from "@tabler/icons-react"

import { NavUser } from "@/components/nav-user"
import {
    Sidebar,
    SidebarContent,
    SidebarFooter,
    SidebarHeader,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
} from "@/components/ui/sidebar"
import { ProjectNavMain } from "./project-nav-main"
import { ProjectNavProject } from "./project-nav-projects"
import { useParams } from "next/navigation"
import Image from "next/image"
import Link from "next/link"

export function ProjectAppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
    const params = useParams();

    const data = {
        navMain: [
            {
                title: "Dashboard",
                url: "/dashboard",
                icon: IconDashboard,
            },
            {
                title: "Analytics",
                url: `/dashboard/projects/${params.projectId as string}/analytics`,
                icon: IconChartBar,
            },
            {
                title: "Products",
                url: `/dashboard/projects/${params.projectId as string}/products`,
                icon: IconFolder,
            },
            {
                title: "Settings",
                url: `/dashboard/projects/${params.projectId as string}/settings`,
                icon: IconSettings,
            },
        ],
        navSecondary: [
            {
                title: "Settings",
                url: "#",
                icon: IconSettings,
            },
            {
                title: "Get Help",
                url: "#",
                icon: IconHelp,
            },
            {
                title: "Search",
                url: "#",
                icon: IconSearch,
            },
        ],
    }

    return (
        <Sidebar collapsible="offcanvas" {...props}>
            <SidebarHeader>
                <SidebarMenu>
                    <SidebarMenuItem>
                        <SidebarMenuButton
                            asChild
                            className="data-[slot=sidebar-menu-button]:!p-1.5"
                        >
                            <Link href="/">
                                <Image src="/logo.png" alt="Logo" width={32} height={32} />
                                <span className="text-base font-semibold">
                                    ParleyAI
                                </span>
                            </Link>
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                </SidebarMenu>
            </SidebarHeader>
            <SidebarContent>
                <ProjectNavMain items={data.navMain} />
                {/* <ProjectNavProject /> */}
            </SidebarContent>
            <SidebarFooter>
                <NavUser />
            </SidebarFooter>
        </Sidebar>
    )
}
