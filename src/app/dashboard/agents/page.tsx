"use client"

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import {
    Form,
    FormControl,
    FormDescription,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
} from "@/components/ui/form"
import { z } from "zod";
import { useForm } from "react-hook-form";
import { api } from "@/trpc/react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useContext } from "react";
import { CurrentProjectStore } from "@/stores/currentProject";
import { toast } from "sonner";

const formSchema = z.object({
    greeting: z.string().min(1, { message: "Greeting message is required" }),
})

export default function Page() {
    const { currentProject } = useContext(CurrentProjectStore)
    const project = api.project.getById.useQuery({
        projectId: currentProject?.id ?? "",
    }, {
        enabled: !!currentProject?.id,
    });
    const projectMutation = api.project.edit.useMutation()

    const form = useForm<z.infer<typeof formSchema>>({
        resolver: zodResolver(formSchema),
        values: {
            greeting: project.data?.greetingMessage ?? "",
        }
    });

    function onSubmit(values: z.infer<typeof formSchema>) {
        projectMutation.mutate({
            name: project.data?.name ?? "",
            allowedSiteUrl: project.data?.allowedSiteUrl ?? "",
            projectId: project.data?.id ?? "",
            greetingMessage: values.greeting,
        }, {
            onSuccess: () => {
                toast.success("Agents updated successfully")
            },
            onError: () => {
                toast.error("Failed to update project")
            },
        })
    }

    return (
        <>
            <header>
                <h1 className="text-2xl font-medium">
                    Agents
                </h1>
                <p className="text-sm text-muted-foreground">
                    Manage your agents, their configurations, and interactions.
                </p>
                <Separator className="my-4" />
            </header>

            <section>
                <Card>
                    <CardContent>
                        <Form {...form}>
                            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
                                {/* <FormField
                                    control={form.control}
                                    name="name"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>
                                                Agent Name
                                            </FormLabel>
                                            <FormControl>
                                                <Input placeholder="Agent Name" {...field} />
                                            </FormControl>
                                            <FormDescription>
                                                This is the name of your agent. It will used as the name of the bot in widget.
                                            </FormDescription>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                /> */}
                                <FormField
                                    control={form.control}
                                    name="greeting"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>
                                                Greeting Message
                                            </FormLabel>
                                            <FormControl>
                                                <Input placeholder="Greeting Message" {...field} />
                                            </FormControl>
                                            <FormDescription>
                                                This is the message that will be displayed as the agent&apos;s greeting.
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
            </section>
        </>
    )
}