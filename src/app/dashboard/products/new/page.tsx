"use client"

import { z } from "zod"
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import { Button } from "@/components/ui/button"
import {
    Form,
    FormControl,
    FormDescription,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
} from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { api } from "@/trpc/react"
import { useRouter } from "next/navigation"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select"
import { currencies } from "@/lib/currencies"
import { Separator } from "@/components/ui/separator"
import { useContext } from "react"
import { CurrentProjectStore } from "@/stores/currentProject"
import { toast } from "sonner"

const formSchema = z.object({
    name: z.string()
        .min(1, { message: "Name is required" }),
    description: z.string()
        .min(1, { message: "Description is required" }),
    currency: z.string()
        .min(1, { message: "Currency is required" }),
    minimumPrice: z.string()
        .min(1, { message: "Minimum price is required" }),
    price: z.string()
        .min(1, { message: "Price is required" }),
}).refine(
    (data) => {
        const min = parseFloat(data.minimumPrice);
        const price = parseFloat(data.price);
        if (isNaN(min) || isNaN(price)) return true;
        return min < price;
    },
    {
        message: "Minimum price must be lower than price",
        path: ["minimumPrice"],
    }
)

export default function NewProductPage() {
    const productMutation = api.product.createProduct.useMutation()
    const router = useRouter()
    const { currentProject } = useContext(CurrentProjectStore)

    const form = useForm<z.infer<typeof formSchema>>({
        resolver: zodResolver(formSchema),
        defaultValues: {
            name: "",
            description: "",
            currency: "",
            minimumPrice: "",
            price: "",
        },
    })

    async function onSubmit(values: z.infer<typeof formSchema>) {
        await productMutation.mutateAsync({
            name: values.name,
            description: values.description,
            currency: values.currency,
            minimumPrice: parseFloat(values.minimumPrice),
            price: parseFloat(values.price),
            projectId: currentProject?.id ?? "",
        }, {
            onSuccess: () => {
                form.reset()
                router.push("/dashboard/products")
                toast.success("Product created successfully")
            },
            onError: (error) => {
                toast.error(error.message || "Failed to create product")
            },
        })
    }

    return (
        <>
            <h1 className="text-2xl font-medium">
                Create Product
            </h1>
            <Separator className="my-4" />

            <main className="mx-6">
                <Card className="max-w-xl mx-auto my-6">
                    <CardHeader className="">
                        <CardTitle className="text-2xl font-bold">Create Product</CardTitle>
                        <CardDescription className="mt-2 text-gray-600">
                            This is the create product page. Fill in the details below to create a new
                            product for your project.
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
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
                                    Create Product
                                </Button>
                            </form>
                        </Form>
                    </CardContent>
                </Card>
            </main>
        </>
    );
}