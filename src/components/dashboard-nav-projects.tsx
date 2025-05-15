"use client"

import {
  IconBlocks,
  IconDots,
  IconFolder,
  IconShare3,
  IconTrash,
} from "@tabler/icons-react"

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  SidebarGroup,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuAction,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from "@/components/ui/sidebar"
import { api } from "@/trpc/react"
import Link from "next/link"
import DeleteProject from "./delete-project"

export function DashboardNavProject() {
  const { isMobile } = useSidebar()
  const projects = api.project.getAll.useQuery()

  return (
    <SidebarGroup className="group-data-[collapsible=icon]:hidden">
      <SidebarGroupLabel>
        Projects
      </SidebarGroupLabel>
      <SidebarMenu>
        {
          projects.data?.map((project) => (
            <SidebarMenuItem key={project.id}>
              <Link href={`/dashboard/projects/${project.id}`} passHref>
                <SidebarMenuButton>
                  <IconBlocks />
                  <span>{project.name}</span>
                </SidebarMenuButton>
              </Link>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <SidebarMenuAction
                    showOnHover
                    className="data-[state=open]:bg-accent rounded-sm"
                  >
                    <IconDots />
                    <span className="sr-only">More</span>
                  </SidebarMenuAction>
                </DropdownMenuTrigger>
                <DropdownMenuContent
                  className="w-24 rounded-lg"
                  side={isMobile ? "bottom" : "right"}
                  align={isMobile ? "end" : "start"}
                >
                  <Link href={`/dashboard/projects/${project.id}`} passHref>
                    <DropdownMenuItem>
                      <IconFolder />
                      <span>Open</span>
                    </DropdownMenuItem>
                  </Link>
                  <DropdownMenuSeparator />
                  <DeleteProject projectId={project.id}>
                    <DropdownMenuItem variant="destructive" onSelect={(e) => e.preventDefault()}>
                      <IconTrash />
                      <span>Delete</span>
                    </DropdownMenuItem>
                  </DeleteProject>
                </DropdownMenuContent>
              </DropdownMenu>
            </SidebarMenuItem>
          ))}
      </SidebarMenu>
    </SidebarGroup>
  )
}
