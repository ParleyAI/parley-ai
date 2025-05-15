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
import { useParams, useRouter } from "next/navigation"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select"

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
})

export const currencies = [
    { value: "AED", label: "AED - United Arab Emirates Dirham" },
    { value: "AUD", label: "AUD - Australian Dollar" },
    { value: "BHD", label: "BHD - Bahraini Dinar" },
    { value: "BRL", label: "BRL - Brazilian Real" },
    { value: "CAD", label: "CAD - Canadian Dollar" },
    { value: "CHF", label: "CHF - Swiss Franc" },
    { value: "CNY", label: "CNY - Chinese Yuan" },
    { value: "DZD", label: "DZD - Algerian Dinar" },
    { value: "EUR", label: "EUR - Euro" },
    { value: "GBP", label: "GBP - British Pound" },
    { value: "HKD", label: "HKD - Hong Kong Dollar" },
    { value: "IDR", label: "IDR - Indonesian Rupiah" },
    { value: "INR", label: "INR - Indian Rupee" },
    { value: "JOD", label: "JOD - Jordanian Dinar" },
    { value: "JPY", label: "JPY - Japanese Yen" },
    { value: "KWD", label: "KWD - Kuwaiti Dinar" },
    { value: "MAD", label: "MAD - Moroccan Dirham" },
    { value: "MXN", label: "MXN - Mexican Peso" },
    { value: "MYR", label: "MYR - Malaysian Ringgit" },
    { value: "NOK", label: "NOK - Norwegian Krone" },
    { value: "NZD", label: "NZD - New Zealand Dollar" },
    { value: "OMR", label: "OMR - Omani Rial" },
    { value: "PHP", label: "PHP - Philippine Peso" },
    { value: "PLN", label: "PLN - Polish Zloty" },
    { value: "QAR", label: "QAR - Qatari Rial" },
    { value: "RUB", label: "RUB - Russian Ruble" },
    { value: "SAR", label: "SAR - Saudi Riyal" },
    { value: "SEK", label: "SEK - Swedish Krona" },
    { value: "SGD", label: "SGD - Singapore Dollar" },
    { value: "THB", label: "THB - Thai Baht" },
    { value: "TND", label: "TND - Tunisian Dinar" },
    { value: "TRY", label: "TRY - Turkish Lira" },
    { value: "USD", label: "USD - US Dollar" },
    { value: "ZAR", label: "ZAR - South African Rand" },
]

export default function NewProductPage() {
    const productMutation = api.product.createProduct.useMutation()
    const router = useRouter()
    const params = useParams()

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
        console.log(values)

        await productMutation.mutateAsync({
            name: values.name,
            description: values.description,
            currency: values.currency,
            minimumPrice: parseFloat(values.minimumPrice),
            price: parseFloat(values.price),
            projectId: params.projectId as string,
        })

        router.push(`/dashboard/projects/${params.projectId as string}/products`)
    }

    return (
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
    );
}