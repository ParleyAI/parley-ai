"use client"

import { api } from "@/trpc/react"
import { z } from "zod"
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import { Button } from "@/components/ui/button"
import {
    Form,
    FormControl,
    FormDescription,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
} from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { toast } from "sonner"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import DeleteProject from "@/components/delete-project"
import { useContext } from "react"
import { CurrentProjectStore } from "@/stores/currentProject"
import { Separator } from "@/components/ui/separator"

const formSchema = z.object({
    name: z.string().min(1, { message: "Name is required" }),
    allowedSiteUrl: z
        .string()
        .url({ message: "Invalid URL" })
        .refine((url) => url.startsWith("http://") || url.startsWith("https://"), {
            message: "URL must start with http:// or https://",
        }),
})

export default function SettingsPage() {
    const { currentProject } = useContext(CurrentProjectStore)
    const projectQuery = api.project.getById.useQuery({
        projectId: currentProject?.id ?? "",
    }, {
        enabled: !!currentProject?.id,
    })
    const projectMutation = api.project.edit.useMutation()

    const form = useForm<z.infer<typeof formSchema>>({
        resolver: zodResolver(formSchema),
        values: {
            name: projectQuery.data?.name ?? "",
            allowedSiteUrl: projectQuery.data?.allowedSiteUrl ?? "",
        },
    })

    function onSubmit(values: z.infer<typeof formSchema>) {
        projectMutation.mutate({
            name: values.name,
            allowedSiteUrl: values.allowedSiteUrl,
            projectId: projectQuery.data?.id ?? "",
            greetingMessage: projectQuery.data?.greetingMessage ?? "",
        }, {
            onSuccess: () => {
                toast.success("Project updated successfully")
            },
            onError: () => {
                toast.error("Failed to update project")
            },
        })
    }

    return (
        <main>
            <div>
                <h1 className="text-2xl font-medium">
                    Settings
                </h1>
                <Separator className="my-4" />
            </div>

            <Card>
                <CardHeader>
                    <CardTitle>Project Settings</CardTitle>
                </CardHeader>
                <CardContent>
                    <Form {...form}>
                        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
                            <FormField
                                control={form.control}
                                name="name"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>
                                            Project Name
                                        </FormLabel>
                                        <FormControl>
                                            <Input placeholder="Project Name" {...field} />
                                        </FormControl>
                                        <FormDescription>
                                            This is the name of your project. It will be used to
                                            identify your project in the dashboard.
                                        </FormDescription>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                            <FormField
                                control={form.control}
                                name="allowedSiteUrl"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>
                                            Allowed Site URL
                                        </FormLabel>
                                        <FormControl>
                                            <Input placeholder="Allowed Site URL" {...field} />
                                        </FormControl>
                                        <FormDescription>
                                            This is the URL that will be allowed to access your product.
                                        </FormDescription>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                            <Button type="submit" className="w-full" disabled={projectMutation.isPending}>
                                {projectMutation.isPending ? "Saving..." : "Save Changes"}
                            </Button>
                        </form>
                    </Form>
                </CardContent>
            </Card>

            <Card className="mt-4">
                <CardHeader>
                    <CardTitle>Danger Zone</CardTitle>
                </CardHeader>
                <CardContent>
                    <DeleteProject projectId={currentProject?.id ?? ""}>
                        <Button variant="destructive">
                            Delete Project
                        </Button>
                    </DeleteProject>
                </CardContent>
            </Card>
        </main>
    )
}
