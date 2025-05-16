"use client"
import {
    Sheet,
    SheetContent,
    SheetHeader,
    SheetTitle,
    SheetTrigger,
} from "@/components/ui/sheet"
import { Input } from "@/components/ui/input"
import { api } from "@/trpc/react";
import { useState } from "react";
import { toast } from "sonner";
import { z } from "zod"
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select"
import {
    Form,
    FormControl,
    FormDescription,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
} from "@/components/ui/form"
import { currencies } from "@/app/dashboard/projects/[projectId]/products/new/page";
import { Button } from "./ui/button";
import type { Product } from "@prisma/client";

const editProductSchema = z.object({
    productId: z.string().min(1),
    name: z.string().min(1),
    description: z.string().min(1),
    currency: z.string().min(1),
    minimumPrice: z.string().min(1),
    price: z.string().min(1),
})

export default function EditProduct({
    children,
    product
}: {
    children: React.ReactNode,
    product: Product
}) {
    const [open, setOpen] = useState(false)
    const productMutation = api.product.edit.useMutation()

    const form = useForm<z.infer<typeof editProductSchema>>({
        resolver: zodResolver(editProductSchema),
        defaultValues: {
            currency: product.currency,
            description: product.description,
            minimumPrice: product.minimumPrice.toString(),
            name: product.name,
            price: product.price.toString(),
            productId: product.id,
        },
    })

    function onSubmit(values: z.infer<typeof editProductSchema>) {
        productMutation.mutate({
            ...values,
            projectId: product.projectId,
            minimumPrice: parseFloat(values.minimumPrice),
            price: parseFloat(values.price),
        }, {
            onSuccess: () => {
                setOpen(false)
                toast.success("Product updated successfully")
            },
            onError: () => {
                toast.error(`Error updating product`)
            }
        })
    }

    return (
        <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
                {children}
            </SheetTrigger>
            <SheetContent>
                <SheetHeader>
                    <SheetTitle>
                        Edit Product
                    </SheetTitle>
                </SheetHeader>
                <div className="grid gap-4 pb-6 overflow-y-auto px-4">
                    <Form {...form}>
                        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
                            <FormField
                                control={form.control}
                                name="name"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>
                                            Product Name
                                        </FormLabel>
                                        <FormControl>
                                            <Input placeholder="Basic Subscription" {...field} />
                                        </FormControl>
                                        <FormDescription>
                                            This is the name of your product. It will be used to
                                            identify your product in the dashboard.
                                        </FormDescription>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                            <FormField
                                control={form.control}
                                name="description"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>
                                            Product Description
                                        </FormLabel>
                                        <FormControl>
                                            <Input placeholder="It makes you money" {...field} />
                                        </FormControl>
                                        <FormDescription>
                                            This is the description of your product. It will be used to
                                            identify your product in the dashboard, and tell the AI what
                                            the product is about.
                                        </FormDescription>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                            <FormField
                                control={form.control}
                                name="currency"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>
                                            Currency
                                        </FormLabel>
                                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                                            <FormControl>
                                                <SelectTrigger className="w-full">
                                                    <SelectValue placeholder="Select a currency" />
                                                </SelectTrigger>
                                            </FormControl>
                                            <SelectContent>
                                                {
                                                    currencies.map((currency) => (
                                                        <SelectItem key={currency.value} value={currency.value}>
                                                            {currency.label}
                                                        </SelectItem>
                                                    ))
                                                }
                                            </SelectContent>
                                        </Select>
                                        <FormDescription>
                                            This is the currency of your product. It will be used to
                                            identify your product in the dashboard and tell the AI how to
                                            negotiate on your behalf.
                                        </FormDescription>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                            <FormField
                                control={form.control}
                                name="minimumPrice"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>
                                            Minimum Price
                                        </FormLabel>
                                        <FormControl>
                                            <Input type="number" min={1} placeholder="35" {...field} />
                                        </FormControl>
                                        <FormDescription>
                                            This is the minimum price of your product. It will be used for AI
                                            to not negotiate below this price.
                                        </FormDescription>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                            <FormField
                                control={form.control}
                                name="price"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>
                                            Product Price
                                        </FormLabel>
                                        <FormControl>
                                            <Input type="number" min={1} placeholder="50" {...field} />
                                        </FormControl>
                                        <FormDescription>
                                            This is the price of your product. It will be used for AI
                                            to negotiate on behalf of your product.
                                        </FormDescription>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                            <Button disabled={productMutation.isPending} type="submit" className="w-full">
                                Update Product
                            </Button>
                        </form>
                    </Form>
                </div>
            </SheetContent>
        </Sheet>

    );
}