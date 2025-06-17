"use client"

import { z } from "zod"
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import { useRouter } from "next/navigation"
import { toast } from "sonner"
import { Separator } from "@/components/ui/separator"
import NewProjectComponent from "./component"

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
    const router = useRouter()

    const form = useForm<z.infer<typeof formSchema>>({
        resolver: zodResolver(formSchema),
        defaultValues: {
            name: "",
            allowedSiteUrl: "",
        },
    })

    return (
        <>
            <div>
                <h1 className="text-2xl font-medium">
                    Create Project
                </h1>
                <Separator className="my-4" />
            </div>
            <section className="max-w-xl mx-auto py-10 px-6">
                <NewProjectComponent onSuccess={() => {
                    form.reset()
                    toast.success("Project created successfully")
                    router.push("/dashboard")
                }} />
            </section>
        </>
    );
}