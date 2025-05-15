"use client"

import { api } from "@/trpc/react"
import { useParams } from "next/navigation"
import { DataTable } from "./data-table"
import { columns } from "./columns"

export default function ProductsPage() {
    const params = useParams()
    const products = api.product.getAllProducts.useQuery({
        projectId: params.projectId as string,
    }, {
        enabled: !!params.projectId,
    })

    return (
        <main className="">
            <h1 className="text-2xl font-bold mb-6">Products</h1>
            <DataTable columns={columns} data={products.data ?? []} />
        </main>
    )
}
