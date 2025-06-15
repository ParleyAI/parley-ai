"use client"

import { Button } from '@/components/ui/button'
import { Check } from 'lucide-react'
import Link from 'next/link'
import { initWidget } from '@parleyai/nodejs-sdk'
import { useEffect, useState } from 'react'

export default function Pricing() {
    const [config, setConfig] = useState<{
        widgetSource?: string;
        token: string;
    }>({
        widgetSource: "http://localhost:3000/widget",
        token: "eyJhbGciOiJIUzI1NiJ9.eyJwcm9kdWN0SWQiOiIwZjg4NTU0OC03MTUxLTRjN2ItOGI0ZC0wNDNjNDFjNWI4YTAiLCJpYXQiOjE3NTAwMDA3ODIsImlzcyI6Imh0dHBzOi8vcGFybGV5YWkubmV0IiwiYXVkIjoiaHR0cHM6Ly9wYXJsZXlhaS5uZXQvd2lkZ2V0In0.ZQS4pp_CQQh8ZgkP8rwR8KHNV7V7mIv0emQdEIoDeh0",
    });

    useEffect(() => {
        const isLocalhost = typeof window !== "undefined" ? window.location.hostname === "localhost" : false;

        if (!isLocalhost) {
            setConfig({
                token: "eyJhbGciOiJIUzI1NiJ9.eyJwcm9kdWN0SWQiOiI1MjU1ZjBjMy1hYzg2LTQ1N2EtODJjNS1hNzIzYmQ1YmJmNzIiLCJpYXQiOjE3NDg2MjY0OTMsImlzcyI6Imh0dHBzOi8vcGFybGV5YWkubmV0IiwiYXVkIjoiaHR0cHM6Ly9wYXJsZXlhaS5uZXQvd2lkZ2V0In0.pO-iQifIqbOg8ma1rvNY2EJasy-20RjTKV2KxN8ErOg",
            })
        }
    }, [])

    const [price, setPrice] = useState("")

    function initNegotiate() {
        initWidget({
            token: config.token,
            widgetSource: config.widgetSource,
            onAccept: (data) => {
                const message = data.data.price.toString()
                setPrice(message)
            }
        })
    }

    return (
        <section className="py-16 md:py-32">
            <div className="mx-auto max-w-5xl px-6">
                <div className="mx-auto max-w-2xl space-y-6 text-center">
                    <h1 className="text-center text-4xl font-semibold lg:text-5xl">Pricing that Scales with You</h1>
                    <p>
                        We offer a variety of pricing plans to suit your needs. Whether you&apos;re a small business or a large enterprise, we have a plan that fits your budget and requirements.
                    </p>
                </div>

                <div className="mt-8 grid gap-6 md:mt-20 md:grid-cols-5 md:gap-0">
                    <div className="rounded-(--radius) flex flex-col justify-between space-y-8 border p-6 md:col-span-2 md:my-2 md:rounded-r-none md:border-r-0 lg:p-10">
                        <div className="space-y-4">
                            <div>
                                <h2 className="font-medium">Free</h2>
                                <span className="my-3 block text-2xl font-semibold">$0 / mo</span>
                            </div>

                            <Button
                                asChild
                                variant="outline"
                                className="w-full">
                                <Link href="/dashboard">Get Started</Link>
                            </Button>

                            <hr className="border-dashed" />

                            <ul className="list-outside space-y-3 text-sm">
                                {[
                                    "1 Project",
                                    "2 Products",
                                    "Unlimited Chats",
                                    "Unlimited Messages",
                                    "All Currencies",
                                    "All Languages",
                                ].map((item, index) => (
                                    <li
                                        key={index}
                                        className="flex items-center gap-2">
                                        <Check className="size-3" />
                                        {item}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>

                    <div className="dark:bg-muted rounded-(--radius) border p-6 shadow-lg shadow-gray-950/5 md:col-span-3 lg:p-10 dark:[--color-muted:var(--color-zinc-900)]">
                        <div className="grid gap-6 sm:grid-cols-2">
                            <div className="space-y-4">
                                <div>
                                    <h2 className="font-medium">Pro</h2>
                                    <span className="my-3 block text-2xl font-semibold">${price ? `${price} / mo` : "30 / mo"}</span>
                                </div>

                                {
                                    !price ? (
                                        <Button
                                            onClick={initNegotiate}
                                            className="w-full">
                                            <p>
                                                Start Negotiation
                                            </p>
                                        </Button>
                                    ) : (
                                        <Link
                                            href="/dashboard"
                                            className="w-full">
                                            <Button variant="outline">
                                                Get Started
                                            </Button>
                                        </Link>
                                    )
                                }

                            </div>

                            <div>
                                <div className="text-sm font-medium">Everything in free plus :</div>

                                <ul className="mt-4 list-outside space-y-3 text-sm">
                                    {[
                                        'Everything in Free Plan',
                                        'Unlimited Projects',
                                        'Unlimited Products',
                                        "Custom Profile",
                                        "Custom Greeting",
                                        "Custom Widget Theme",
                                        "View Chats",
                                        "View Messages",
                                    ].map((item, index) => (
                                        <li
                                            key={index}
                                            className="flex items-center gap-2">
                                            <Check className="size-3" />
                                            {item}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}
