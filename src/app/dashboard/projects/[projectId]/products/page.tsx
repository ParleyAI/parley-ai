"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { signJwt } from "@/lib/verifyJwt"
import { api } from "@/trpc/react"
import { useParams } from "next/navigation"

export default function ProductsPage() {
    const params = useParams()
    const products = api.product.getAllProducts.useQuery({
        projectId: params.projectId as string,
    }, {
        enabled: !!params.projectId,
    })

    async function handleClick(productId: string) {
        await signJwt({
            productId
        }).then((jwt) => {
            console.log(jwt)
        })
    }

    return (
        <main className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {products.data?.map((product) => (
                <Card key={product.id} className="" onClick={() => handleClick(product.id)}>
                    <CardHeader>
                        <CardTitle className="text-xl font-bold">{product.name}</CardTitle>
                        <CardDescription>{product.description}</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <p>Price: {product.price} {product.currency}</p>
                    </CardContent>
                </Card>
            ))}
        </main>
    )
}
