"use client"

import {
    AlertDialog,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogHeader,
    AlertDialogTitle,
} from "@/components/ui/alert-dialog"
import NewProjectComponent from "./create-project/component"
import { useState } from "react"

export default function NoProject({
    shouldOpen
}: {
    shouldOpen: boolean
}) {
    const [open, setOpen] = useState(shouldOpen)

    return (
        <AlertDialog open={open} onOpenChange={setOpen}>
            <AlertDialogContent>
                <AlertDialogHeader>
                    <AlertDialogTitle>No Projects Found</AlertDialogTitle>
                    <AlertDialogDescription>
                        You currently have no projects. Please create a new project to continue.
                    </AlertDialogDescription>
                </AlertDialogHeader>
                <div>
                    <NewProjectComponent onSuccess={() => {
                        setOpen(false)
                        window.location.reload()
                    }} />
                </div>
            </AlertDialogContent>
        </AlertDialog>
    )
}