"use client"

import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { verifyJwt } from "@/lib/verifyJwt"
import { api } from "@/trpc/react"
import type { Message } from "@prisma/client"
import { AvatarImage } from "@radix-ui/react-avatar"
import { useSearchParams } from "next/navigation"
import { Suspense, useEffect, useRef, useState } from "react"
import { z } from "zod"
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import {
    Form,
    FormControl,
    FormField,
    FormItem,
    FormMessage,
} from "@/components/ui/form"
import { X } from "lucide-react"

const formSchema = z.object({
    message: z.string()
        .min(1, {
            message: "Message is required",
        }),
})

function Page() {
    const [access, setAccess] = useState(true)

    const [currentChatId, setCurrentChatId] = useState<string | null>(null)
    const [currentProductId, setCurrentProductId] = useState<string | null>(null)

    const [accepted, setAccepted] = useState(false)

    const searchParams = useSearchParams()
    const scrollableDivRef = useRef<HTMLDivElement | null>(null);

    const productQuery = api.product.getProduct.useQuery({
        productId: currentProductId!
    }, {
        enabled: !!currentProductId,
    })
    const messagesQuery = api.chat.getMessages.useQuery({
        chatId: currentChatId!
    }, {
        enabled: !!currentChatId,
    })
    const chatMutation = api.chat.createChat.useMutation()
    const messageMutation = api.chat.addMessage.useMutation()

    useEffect(() => {
        const process = async () => {
            if (!searchParams.get("token")) return setAccess(false)

            const res = await verifyJwt(searchParams.get("token")!) as unknown as {
                productId: string
            }

            if (!res) return setAccess(false)

            setCurrentProductId(res.productId)
        }

        if (!currentChatId) {
            void process()
        }
    }, [currentChatId, searchParams]);

    useEffect(() => {
        const process = async () => {
            const res = await verifyJwt(searchParams.get("token")!) as unknown as {
                productId: string
            };

            if (
                window.parent.origin === productQuery.data?.project.allowedSiteUrl &&
                document.referrer.startsWith(productQuery.data?.project.allowedSiteUrl) &&
                res.productId === productQuery.data?.id
            ) {
                const chat = await chatMutation.mutateAsync({
                    productId: currentProductId!
                });

                setCurrentChatId(chat.id);
            } else {
                setAccess(false);
            }
        }

        if (currentProductId && productQuery.data && !currentChatId) {
            void process();
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [productQuery.data, currentProductId, currentChatId]);

    const form = useForm<z.infer<typeof formSchema>>({
        resolver: zodResolver(formSchema),
        defaultValues: {
            message: "",
        },
    })

    async function onSubmit(values: z.infer<typeof formSchema>) {
        const chat = await messageMutation.mutateAsync({
            chatId: currentChatId!,
            message: values.message,
        })

        await messagesQuery.refetch()

        if (chat.negotiation.accepted) {
            setAccepted(true)
        }

        window.parent.postMessage({
            secretKey: productQuery.data?.secretKey,
            type: chat.negotiation.accepted ? "accepted" : "message",
            message: chat.negotiation.accepted ? "Negotiation accepted" : values.message,
            data: {
                price: chat.negotiation.price,
                accepted: chat.negotiation.accepted
            }
        }, productQuery.data ? productQuery.data.project?.allowedSiteUrl : "")

        form.reset()
    }

    useEffect(() => {
        if (scrollableDivRef.current) {
            scrollableDivRef.current.scrollTop = scrollableDivRef.current.scrollHeight;
        }
    }, [messagesQuery.data]);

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
            <CardHeader className="flex items-center justify-between gap-x-2">
                <div className="flex items-center gap-2">
                    <Avatar className="size-8">
                        <AvatarImage src="/logo.png" />
                        <AvatarFallback>P</AvatarFallback>
                    </Avatar>
                    <h1 className="text-base font-semibold">
                        Chat with Parley
                    </h1>
                </div>
                <Button variant={"ghost"} size={"icon"} onClick={() => {
                    window.parent.postMessage({
                        secretKey: productQuery.data?.secretKey,
                        type: "widget-close",
                        message: "Widget closed",
                        data: {}
                    }, productQuery.data ? productQuery.data.project?.allowedSiteUrl : "")
                }}>
                    <X className="size-6" />
                </Button>
            </CardHeader>
            <CardContent className="space-y-4 overflow-y-auto min-h-[300px]" ref={scrollableDivRef}>
                {
                    messagesQuery.data?.map((message: Message) => (
                        <div key={message.id} className={`flex items-start ${message.side === "user" ? "justify-end" : "space-x-4"}`}>
                            {message.side === "assistant" && (
                                <Avatar className="size-6 mt-1.5">
                                    <AvatarImage src="/logo.png" />
                                </Avatar>
                            )}
                            <div className={`p-4 ${message.side === "user" ? "flex items-center gap-2" : ""} border rounded-lg shadow-sm`}>
                                <p className="text-sm">{message.content}</p>
                            </div>
                        </div>
                    ))
                }
            </CardContent>
            <CardFooter className="grid grid-cols-1 gap-y-2">
                {
                    accepted ? (
                        <div className="flex items-center justify-center">
                            <p className="text-sm text-green-500">Negotiation accepted</p>
                        </div>
                    ) : (
                        <Form {...form}>
                            <form onSubmit={form.handleSubmit(onSubmit)} className="flex items-center gap-x-2">
                                <FormField
                                    control={form.control}
                                    disabled={accepted}
                                    name="message"
                                    render={({ field }) => (
                                        <FormItem className="w-full">
                                            <FormControl>
                                                <Input autoComplete="off" className="col-span-2 placeholder:text-xs text-sm" placeholder="Type your message here..." {...field} />
                                            </FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />
                                <Button type="submit" disabled={messageMutation.isPending || accepted}>
                                    Send
                                </Button>
                            </form>
                        </Form>
                    )
                }
                <p className="text-center mx-auto text-[.6rem]">
                    Provided by ParleyAI
                </p>
            </CardFooter>
        </Card>
    )
}

export default function WidgetPage() {
    return (
        <Suspense>
            <Page />
        </Suspense>
    )
}