"use client"

import type { Product } from "@prisma/client"
import { type ColumnDef } from "@tanstack/react-table"
import { Button } from "@/components/ui/button"
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { IconDotsVertical } from "@tabler/icons-react"
import { signJwt } from "@/lib/verifyJwt"
import { toast } from "sonner"
import DeleteProduct from "@/components/delete-product"
import EditProduct from "@/components/edit-product"

export const columns: ColumnDef<Product>[] = [
    {
        id: "select",
        header: () => null,
    },
    {
        accessorKey: "name",
        header: "Name",
    },
    {
        accessorKey: "description",
        header: "Description",
        cell: ({ row }) => {
            // eslint-disable-next-line @typescript-eslint/no-unnecessary-type-assertion
            const description = row.getValue("description") as string

            return (
                <div className="text-sm">
                    {description.length > 50
                        ? `${description.slice(0, 50)}...`
                        : description}
                </div>
            )
        }
    },
    {
        accessorKey: "price",
        header: "Price",
        cell: ({ row }) => {
            const amount = parseFloat(row.getValue("price"))
            const formatted = new Intl.NumberFormat("en-US", {
                style: "currency",
                currency: row.original.currency,
            }).format(amount)

            return <div className="font-medium">{formatted}</div>
        }
    },
    {
        accessorKey: "createdAt",
        header: "Created At",
        cell: ({ row }) => {
            return new Date(row.getValue("createdAt")).toUTCString()
        }
    },
    {
        accessorKey: "updatedAt",
        header: "Updated At",
        cell: ({ row }) => {
            return new Date(row.getValue("updatedAt")).toUTCString()
        }
    },
    {
        id: "actions",
        cell: ({ row }) => {
            const product = row.original

            async function createJwt() {
                const jwt = await signJwt({
                    productId: product.id,
                });

                if (!jwt) return

                void navigator.clipboard.writeText(jwt);

                toast.success("Product token copied to clipboard", {
                    description: "You can now use this token to access the product.",
                })
            }

            function copySecretKey() {
                void navigator.clipboard.writeText(product.secretKey);

                toast.success("Product secret key copied to clipboard", {
                    description: "You can now use this key to validate webhooks.",
                })
            }

            return (
                <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                        <Button variant="ghost" className="h-8 w-8 p-0">
                            <span className="sr-only">Open menu</span>
                            <IconDotsVertical className="h-4 w-4" />
                        </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                        <DropdownMenuLabel>Actions</DropdownMenuLabel>
                        <DropdownMenuItem
                            onClick={createJwt}
                        >
                            Copy product token
                        </DropdownMenuItem>
                        <DropdownMenuItem
                            onClick={copySecretKey}
                        >
                            Copy secret key
                        </DropdownMenuItem>
                        <DropdownMenuSeparator />
                        <EditProduct product={product}>
                            <DropdownMenuItem onSelect={(e) => e.preventDefault()}>
                                Edit
                            </DropdownMenuItem>
                        </EditProduct>
                        <DeleteProduct productId={product.id} projectId={product.projectId}>
                            <DropdownMenuItem variant="destructive" onSelect={(e) => e.preventDefault()}>
                                Delete
                            </DropdownMenuItem>
                        </DeleteProduct>
                    </DropdownMenuContent>
                </DropdownMenu>
            )
        },
    },
]
