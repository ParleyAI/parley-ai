"use client"

import { Home, Settings, Blocks, Plus, MessageSquare, Bot } from "lucide-react"

import * as React from "react"
import { Check, ChevronsUpDown } from "lucide-react"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import {
    Command,
    CommandEmpty,
    CommandGroup,
    CommandInput,
    CommandItem,
    CommandList,
    CommandSeparator,
} from "@/components/ui/command"
import {
    Popover,
    PopoverContent,
    PopoverTrigger,
} from "@/components/ui/popover"
import {
    Sidebar,
    SidebarContent,
    SidebarFooter,
    SidebarGroup,
    SidebarGroupContent,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
} from "@/components/ui/sidebar"
import Image from "next/image"
import Link from "next/link"
import { CurrentProjectStore } from "@/stores/currentProject"
import { api } from "@/trpc/react"
import UpgradePlan from "./upgrade-plan"

// Menu items.
const items = [
    {
        title: "Overview",
        url: "/dashboard",
        icon: Home,
    },
    {
        title: "Products",
        url: "/dashboard/products",
        icon: Blocks,
    },
    {
        title: "AI Agents",
        url: "/dashboard/agents",
        icon: Bot,
    },
    {
        title: "Widgets",
        url: "/dashboard/widgets",
        icon: MessageSquare,
    },
    {
        title: "Settings",
        url: "/dashboard/settings",
        icon: Settings,
    },
]

export function AppSidebar() {
    const [open, setOpen] = React.useState(false)
    const projects = api.project.getAll.useQuery()
    const { currentProject, setCurrentProject } = React.useContext(CurrentProjectStore)
    const user = api.user.getCurrentUser.useQuery()

    React.useEffect(() => {
        if (!currentProject) {
            setCurrentProject(projects.data?.[0] ?? null)
        }
    }, [currentProject, projects.data, setCurrentProject])

    return (
        <Sidebar collapsible="offcanvas" variant="inset" className="top-(--header-height) h-[calc(100svh-var(--header-height))]!">
            <SidebarContent>
                <SidebarGroup className="block md:hidden">
                    <SidebarContent className="pt-2">
                        <div className="flex items-center gap-2">
                            <Image src="/logo.png" alt="Logo" width={32} height={32} />
                            <Link href={"/dashboard"} className="text-base font-medium">ParleyAI</Link>
                        </div>
                    </SidebarContent>
                </SidebarGroup>
                <SidebarGroup>
                    <SidebarGroupContent>
                        <Popover open={open} onOpenChange={setOpen}>
                            <PopoverTrigger asChild>
                                <Button
                                    variant="outline"
                                    role="combobox"
                                    aria-expanded={open}
                                    className="w-full justify-between"
                                >
                                    {currentProject
                                        ? currentProject.name
                                        : "Select project..."}
                                    <ChevronsUpDown className="opacity-50" />
                                </Button>
                            </PopoverTrigger>
                            <PopoverContent className="w-full p-0">
                                <Command>
                                    <CommandInput placeholder="Search project..." className="h-9" />
                                    <CommandList>
                                        <CommandEmpty>No project found.</CommandEmpty>
                                        <CommandGroup>
                                            <Link href="/dashboard/create-project" onClick={() => setOpen(false)}>
                                                <CommandItem
                                                >
                                                    <Plus className="mr-2 size-4" />
                                                    <span className="flex-1">Create new project</span>
                                                </CommandItem>
                                            </Link>
                                            <CommandSeparator className="my-1" />
                                            {projects.data?.map((p) => (
                                                <CommandItem
                                                    key={p.id}
                                                    value={p.id}
                                                    onSelect={(currentValue) => {
                                                        if (currentProject?.id === p.id) {
                                                            return
                                                        }
                                                        setCurrentProject(currentValue === currentProject?.id ? null : p)
                                                        setOpen(false)
                                                    }}
                                                >
                                                    {p.name}
                                                    <Check
                                                        className={cn(
                                                            "ml-auto",
                                                            currentProject?.id === p.id ? "opacity-100" : "opacity-0"
                                                        )}
                                                    />
                                                </CommandItem>
                                            ))}

                                        </CommandGroup>
                                    </CommandList>
                                </Command>
                            </PopoverContent>
                        </Popover>
                    </SidebarGroupContent>
                </SidebarGroup>
                <SidebarGroup>
                    <SidebarGroupContent className="">
                        <SidebarMenu>
                            {items.map((item) => (
                                <SidebarMenuItem key={item.title}>
                                    <SidebarMenuButton asChild>
                                        <Link href={item.url}>
                                            <item.icon />
                                            <span>{item.title}</span>
                                        </Link>
                                    </SidebarMenuButton>
                                </SidebarMenuItem>
                            ))}
                        </SidebarMenu>
                    </SidebarGroupContent>
                </SidebarGroup>
            </SidebarContent>
            <SidebarFooter>
                {
                    !user.data?.subscribed && (
                        <UpgradePlan />
                    )
                }
            </SidebarFooter>
        </Sidebar>
    )
}