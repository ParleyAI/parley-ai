import { Button } from '@/components/ui/button'
import Link from 'next/link'

export default function CallToAction() {
    return (
        <section className="py-16">
            <div className="mx-auto max-w-5xl rounded-3xl border px-6 py-12 md:py-20 lg:py-32">
                <div className="text-center">
                    <h2 className="text-balance text-4xl font-semibold lg:text-5xl">
                        Start selling more with Parley AI
                    </h2>
                    <p className="mt-6 text-lg text-muted-foreground max-w-xl mx-auto">
                        Parley AI is a powerful assistant that helps you selling more products and services by making negotiation with your customer easier.
                    </p>

                    <div className="mt-12 flex flex-wrap justify-center gap-4">
                        <Button
                            asChild
                            size="lg">
                            <Link href="/dashboard">
                                <span>
                                    Start selling more
                                </span>
                            </Link>
                        </Button>

                        <Button
                            asChild
                            size="lg"
                            variant="outline">
                            <Link href="/pricing">
                                <span>View Parley in action</span>
                            </Link>
                        </Button>
                    </div>
                </div>
            </div>
        </section>
    )
}
