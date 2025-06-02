"use client"

import { api } from "@/trpc/react"
import { useParams } from "next/navigation"
import { DataTable } from "./data-table"
import { columns } from "./columns"
import { Separator } from "@/components/ui/separator"
import { useContext } from "react"
import { CurrentProjectStore } from "@/stores/currentProject"
import { Button } from "@/components/ui/button"
import Link from "next/link"

export default function ProductsPage() {
    const { currentProject } = useContext(CurrentProjectStore)
    const products = api.product.getAllProducts.useQuery({
        projectId: currentProject?.id ?? "",
    }, {
        enabled: !!currentProject?.id,
    })

    return (
        <main className="">
            <div className="flex items-center justify-between">
                <h1 className="text-2xl font-medium">
                    Products
                </h1>
                <Link href={"/dashboard/products/new"}>
                    <Button variant={"outline"}>
                        New Product
                    </Button>
                </Link>
            </div>
            <Separator className="my-4" />
            <DataTable columns={columns} data={products.data ?? []} />
        </main>
    )
}
