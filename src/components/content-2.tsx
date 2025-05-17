import { Cpu, Zap } from 'lucide-react'
import Image from 'next/image'

export default function ContentSection() {
    return (
        <section className="py-16 md:py-32" id="solution">
            <div className="mx-auto max-w-5xl space-y-8 px-6 md:space-y-16">
                <h2 className="relative z-10 max-w-xl text-4xl font-medium lg:text-5xl">
                    Parley will help your business grow.
                </h2>
                <div className="relative">
                    <div className="relative z-10 space-y-4 md:w-1/2">
                        <p className="text-body">
                            Parley will change your normal sales process to a new level, with negotiation you can win more deals.
                        </p>
                        <p>
                            It support all the currencies and languages, so you can reach out to your customers in their own language.
                        </p>

                        <div className="grid grid-cols-2 gap-3 pt-6 sm:gap-4">
                            <div className="space-y-3">
                                <div className="flex items-center gap-2">
                                    <Zap className="size-4" />
                                    <h3 className="text-sm font-medium">
                                        Language Support
                                    </h3>
                                </div>
                                <p className="text-muted-foreground text-sm">
                                    Not only English, but also Spanish, French, German, and many more.
                                </p>
                            </div>
                            <div className="space-y-2">
                                <div className="flex items-center gap-2">
                                    <Cpu className="size-4" />
                                    <h3 className="text-sm font-medium">
                                        Currency Support
                                    </h3>
                                </div>
                                <p className="text-muted-foreground text-sm">
                                    Not only USD, but also EUR, JPY, and many more.
                                </p>
                            </div>
                        </div>
                    </div>
                    <div className="mt-12 h-fit md:absolute md:-inset-y-12 md:inset-x-0 md:mt-0">
                        <div aria-hidden className="bg-linear-to-l z-1 to-background absolute inset-0 hidden from-transparent to-55% md:block"></div>
                        <div className="border-border/50 relative rounded-2xl border border-dotted p-2">
                            <Image src="/chat.png" className=" rounded-[12px] mx-auto md:ml-[450px] lg:ml-[600px]" alt="chat" width={300} height={0} />
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}
