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

export default function DeleteProduct({
    children,
    productId,
    projectId
}: {
    children: React.ReactNode,
    productId: string,
    projectId: string
}) {
    const [open, setOpen] = useState(false)
    const productMutation = api.product.delete.useMutation()

    const deleteProduct = () => {
        productMutation.mutate({
            productId: productId,
            projectId: projectId
        }, {
            onSuccess: () => {
                toast.success("Product deleted successfully")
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
                        This action cannot be undone. This will permanently delete your product
                        and remove your data from our servers.
                    </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                    <AlertDialogCancel>Cancel</AlertDialogCancel>
                    <AlertDialogAction onClick={deleteProduct}>
                        Delete Product
                    </AlertDialogAction>
                </AlertDialogFooter>
            </AlertDialogContent>
        </AlertDialog>
    );
}