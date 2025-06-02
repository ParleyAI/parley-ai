"use client"

import { CurrentProjectStore } from "@/stores/currentProject"
import type { Project } from "@prisma/client"
import { useState } from "react"

export default function ProjectStore({
    children,
}: {
    children: React.ReactNode
}) {
    const [currentProject, setCurrentProject] = useState<Project | null>(null)

    return (
        <CurrentProjectStore.Provider
            value={{ currentProject, setCurrentProject }}
        >
            {children}
        </CurrentProjectStore.Provider>
    )
}