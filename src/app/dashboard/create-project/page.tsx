"use client"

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
import { api } from "@/trpc/react"
import { useRouter } from "next/navigation"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import DashboardLayout from "@/app/_components/dashboard"
import { toast } from "sonner"

const formSchema = z.object({
    name: z.string().min(1, { message: "Name is required" }),
    allowedSiteUrl: z
        .string()
        .url({ message: "Invalid URL" })
        .refine((url) => url.startsWith("http://") || url.startsWith("https://"), {
            message: "URL must start with http:// or https://",
        }),
})

export default function NewProjectPage() {
    const projectMutation = api.project.create.useMutation()
    const router = useRouter()

    const form = useForm<z.infer<typeof formSchema>>({
        resolver: zodResolver(formSchema),
        defaultValues: {
            name: "",
            allowedSiteUrl: "",
        },
    })

    async function onSubmit(values: z.infer<typeof formSchema>) {
        await projectMutation.mutateAsync({
            name: values.name,
            allowedSiteUrl: values.allowedSiteUrl,
        })

        router.push("/dashboard")
        toast.success("Project created successfully")
    }

    return (
        <DashboardLayout>
            <main className="max-w-xl mx-auto py-10 px-6">
                <Card>
                    <CardHeader className="">
                        <CardTitle>Create Project</CardTitle>
                        <CardDescription>This is the create project page.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <Form {...form}>
                            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
                                <FormField
                                    control={form.control}
                                    name="name"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>Project Name</FormLabel>
                                            <FormControl>
                                                <Input placeholder="Cool Project" {...field} />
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
                                            <FormLabel>Allowed Site URL</FormLabel>
                                            <FormControl>
                                                <Input placeholder="https://example.com" {...field} />
                                            </FormControl>
                                            <FormDescription>
                                                This is the URL of your site, where the AI will be allowed to
                                                negotiate on behalf of your product. It must be a valid URL.
                                            </FormDescription>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />
                                <Button disabled={projectMutation.isPending} type="submit" className="w-full">Create Project</Button>
                            </form>
                        </Form>
                    </CardContent>
                </Card>
            </main>
        </DashboardLayout>
    );
}