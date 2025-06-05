"use client"

import { Button } from '@/components/ui/button'
import { initWidget } from '@parleyai/nodejs-sdk'
import { useEffect, useState } from 'react'
import { api } from '@/trpc/react'
import { toast } from 'sonner'

export default function UpgradePlan() {
    const upgrade = api.user.upgradePlan.useMutation()
    const [config, setConfig] = useState<{
        widgetSource?: string;
        token: string;
    }>({
        widgetSource: "http://localhost:3000/widget",
        token: "eyJhbGciOiJIUzI1NiJ9.eyJwcm9kdWN0SWQiOiIwZjg4NTU0OC03MTUxLTRjN2ItOGI0ZC0wNDNjNDFjNWI4YTAiLCJpYXQiOjE3NDg3NTAwNjksImlzcyI6Imh0dHBzOi8vcGFybGV5YWkubmV0IiwiYXVkIjoiaHR0cHM6Ly9wYXJsZXlhaS5uZXQvd2lkZ2V0In0.kX8IyxLlWf69bJ2CUtRRIE6RAFPF3rTvcRzshYri-PE",
    });

    useEffect(() => {
        const isLocalhost = typeof window !== "undefined" ? window.location.hostname === "localhost" : false;

        if (!isLocalhost) {
            setConfig({
                token: "eyJhbGciOiJIUzI1NiJ9.eyJwcm9kdWN0SWQiOiI1MjU1ZjBjMy1hYzg2LTQ1N2EtODJjNS1hNzIzYmQ1YmJmNzIiLCJpYXQiOjE3NDg2MjY0OTMsImlzcyI6Imh0dHBzOi8vcGFybGV5YWkubmV0IiwiYXVkIjoiaHR0cHM6Ly9wYXJsZXlhaS5uZXQvd2lkZ2V0In0.pO-iQifIqbOg8ma1rvNY2EJasy-20RjTKV2KxN8ErOg",
            })
        }
    }, [])

    function initNegotiate() {
        initWidget({
            token: config.token,
            widgetSource: config.widgetSource,
            onAccept: (data) => {
                upgrade.mutate({
                    customPrice: data.data.price
                }, {
                    onSuccess: (data) => {
                        console.log(data)
                        window.open(data.data?.attributes.url, "_blank");
                    },
                    onError: () => {
                        toast.error("Failed to upgrade plan");
                    }
                });
            }
        })
    }
    return (
        <Button onClick={initNegotiate} className="w-full" variant="outline">
            Upgrade to Pro
        </Button>
    )
}