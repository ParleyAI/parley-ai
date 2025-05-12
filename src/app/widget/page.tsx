"use client"

import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { AvatarImage } from "@radix-ui/react-avatar"
import { useEffect, useState } from "react"

export default function Page() {
    const [access, setAccess] = useState(false)

    useEffect(() => {
        if (window.parent.origin === "http://localhost:3000") {
            setAccess(true)
        }
    }, [])

    function handleClick() {
        window.parent.postMessage({
            message: "Hello from the iframe!",
        }, "*") // Use "*" to allow all origins, or specify the origin of the parent window
    }

    useEffect(() => {
        const chatContainer = document.getElementById('chat-container');
        if (chatContainer) {
            chatContainer.scrollTop = chatContainer.scrollHeight;
        }
    }, []);

    if (!access) {
        return (
            <Card className="h-screen">
                <CardContent className="flex items-center justify-center h-full">
                    <div className="*:text-center space-y-2">
                        <h1 className="text-2xl">Access Denied</h1>
                        <p className="text-sm">
                            You don&apos;t have access to this widget.
                        </p>
                    </div>
                </CardContent>

                <CardFooter>
                    <p className="text-center mx-auto text-[.6rem]">
                        Provided by ParleyAI
                    </p>
                </CardFooter>
            </Card>
        )
    }

    return (
        <Card className="h-screen">
            <CardHeader className="flex items-center gap-x-2">
                <Avatar className="size-8">
                    <AvatarImage src="https://github.com/shadcn.png" />
                    <AvatarFallback>CN</AvatarFallback>
                </Avatar>
                <h1 className="text-base font-semibold">
                    Chat with Parley
                </h1>
            </CardHeader>
            <CardContent className="space-y-4 overflow-y-auto" id="chat-container">
                <div className="flex items-start space-x-4">
                    <Avatar className="size-6 mt-1.5">
                        <AvatarImage src="https://github.com/shadcn.png" />
                        <AvatarFallback>CN</AvatarFallback>
                    </Avatar>
                    <div className="p-4 border rounded-lg shadow-sm">
                        <p className="text-sm">Hello! How can I assist you today?</p>
                    </div>
                </div>
                <div className="flex items-start justify-end space-x-4">
                    <div className="p-4 flex items-center gap-2 border rounded-lg shadow-sm">
                        <p className="text-sm">I need help with my account.</p>
                    </div>
                </div>
                <div className="flex items-start space-x-4">
                    <Avatar className="size-6 mt-1.5">
                        <AvatarImage src="https://github.com/shadcn.png" />
                        <AvatarFallback>CN</AvatarFallback>
                    </Avatar>
                    <div className="p-4 border rounded-lg shadow-sm">
                        <p className="text-sm">Sure! Can you provide more details?</p>
                    </div>
                </div>
                <div className="flex items-start justify-end space-x-4">
                    <div className="p-4 flex items-center gap-2 border rounded-lg shadow-sm">
                        <p className="text-sm">I need help with my account.</p>
                    </div>
                </div>
                <div className="flex items-start space-x-4">
                    <Avatar className="size-6 mt-1.5">
                        <AvatarImage src="https://github.com/shadcn.png" />
                        <AvatarFallback>CN</AvatarFallback>
                    </Avatar>
                    <div className="p-4 border rounded-lg shadow-sm">
                        <p className="text-sm">Sure! Can you provide more details?</p>
                    </div>
                </div>
                <div className="flex items-start justify-end space-x-4">
                    <div className="p-4 flex items-center gap-2 border rounded-lg shadow-sm">
                        <p className="text-sm">I need help with my account.</p>
                    </div>
                </div>
                <div className="flex items-start space-x-4">
                    <Avatar className="size-6 mt-1.5">
                        <AvatarImage src="https://github.com/shadcn.png" />
                        <AvatarFallback>CN</AvatarFallback>
                    </Avatar>
                    <div className="p-4 border rounded-lg shadow-sm">
                        <p className="text-sm">Sure! Can you provide more details?</p>
                    </div>
                </div>
            </CardContent>
            <CardFooter className="grid grid-cols-1 gap-y-2">
                <Input placeholder="Type your offer here..." className="w-full" />
                <p className="text-center mx-auto text-[.6rem]">
                    Provided by ParleyAI
                </p>
            </CardFooter>
        </Card>
    )
}