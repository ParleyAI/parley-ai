import Image from "next/image";

export default function TestimonialsSection() {
    return (
        <section className="py-16 md:py-32">
            <div className="mx-auto max-w-5xl px-6">
                <div className="mx-auto max-w-2xl">
                    <blockquote>
                        <p className="text-lg font-semibold sm:text-xl md:text-3xl">
                            Sometime buyer doesnt know what price they want, it can be hard to negotiate with them. Parley can help you with that.
                        </p>

                        <div className="mt-12 flex items-center gap-6">
                            <Image className="h-7 w-fit" src="/logo-long.png" alt="Parley Logo" height="20" width={"50"} />
                            <div className="space-y-1 border-l pl-6">
                                <cite className="font-medium">
                                    Stevan, Founder
                                </cite>
                                <span className="text-muted-foreground block text-sm">
                                    Founder of Parley
                                </span>
                            </div>
                        </div>
                    </blockquote>
                </div>
            </div>
        </section>
    )
}
