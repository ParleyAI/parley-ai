"use client"
import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
    AlertDialogTrigger,
} from "@/components/ui/alert-dialog"
import { api } from "@/trpc/react";
import { useState } from "react";
import { toast } from "sonner";

export default function DeleteProject({
    children,
    projectId
}: {
    children: React.ReactNode,
    projectId: string
}) {
    const [open, setOpen] = useState(false)
    const productMutation = api.project.delete.useMutation()

    const deleteProject = () => {
        productMutation.mutate({
            projectId: projectId
        }, {
            onSuccess: () => {
                toast.success("Project deleted successfully")
            },
            onError: () => {
                toast.error(`Error deleting product`)
            }
        })
    };

    return (
        <AlertDialog open={open} onOpenChange={setOpen}>
            <AlertDialogTrigger asChild>
                {children}
            </AlertDialogTrigger>
            <AlertDialogContent>
                <AlertDialogHeader>
                    <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
                    <AlertDialogDescription>
                        This action cannot be undone. This will permanently delete your project with your products
                        and remove your data from our servers.
                    </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                    <AlertDialogCancel>Cancel</AlertDialogCancel>
                    <AlertDialogAction onClick={deleteProject}>
                        Delete Project
                    </AlertDialogAction>
                </AlertDialogFooter>
            </AlertDialogContent>
        </AlertDialog>
    );
}