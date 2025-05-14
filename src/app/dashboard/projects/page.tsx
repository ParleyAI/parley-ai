"use client"

import DashboardLayout from "@/app/_components/dashboard"
import { Card, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { api } from "@/trpc/react"
import Link from "next/link"

export default function ProjectPage() {
    const projectQuery = api.project.getAll.useQuery()

    return (
        <DashboardLayout>
            <h1 className="text-2xl font-bold">Project Page</h1>
            <section className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
                {projectQuery.data?.map((project) => (
                    <Link key={project.id} href={`/dashboard/projects/${project.id}`} passHref>
                        <Card className="">
                            <CardHeader>
                                <CardTitle>{project.name}</CardTitle>
                                <CardDescription>{project.id}</CardDescription>
                            </CardHeader>
                            <CardFooter>
                                <p className="text-sm text-gray-500">Created on: {new Date(project.createdAt).toLocaleDateString()}</p>
                            </CardFooter>
                        </Card>
                    </Link>
                ))}
            </section>
        </DashboardLayout>
    )
}