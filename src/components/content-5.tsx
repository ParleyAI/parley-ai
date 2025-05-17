import { Cpu, Lock, Sparkles, Zap } from 'lucide-react'
import Image from 'next/image'

export default function AboutSection() {
    return (
        <section className="py-16 md:py-32">
            <div className="mx-auto max-w-5xl space-y-8 px-6 md:space-y-12">
                <div className="mx-auto max-w-xl space-y-6 text-center md:space-y-12">
                    <h2 className="text-balance text-4xl font-medium lg:text-5xl">
                        What is ParleyAI? why use it?
                    </h2>
                    <p>
                        ParleyAI is your intelligent partner for seamless, strategic negotiation. Inspired by the spirit of &quot;parley,&quot; the time-honored practice of dialogue between opposing sides, ParleyAI brings diplomacy into the digital age. Whether you&apos;re closing deals, resolving conflicts, or finding common ground, our AI is designed to understand context, assess positions, and guide conversations toward mutually beneficial outcomes.

                        With advanced natural language processing and negotiation frameworks, ParleyAI doesn&apos;t just talk. It listens, adapts, and persuades with purpose. Ideal for sales teams, legal professionals, customer service, or anyone who needs a reliable, tactful voice in high-stakes interactions.
                    </p>
                </div>
                <Image className="rounded-(--radius) grayscale" src="https://images.unsplash.com/photo-1616587226960-4a03badbe8bf?q=80&w=2940&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" alt="team image" height={1000} width={1000} loading="lazy" />

                <div className="relative mx-auto grid grid-cols-2 gap-x-3 gap-y-6 sm:gap-8 lg:grid-cols-4">
                    <div className="space-y-3">
                        <div className="flex items-center gap-2">
                            <Zap className="size-4" />
                            <h3 className="text-sm font-medium">
                                Multi Language
                            </h3>
                        </div>
                        <p className="text-muted-foreground text-sm">
                            Support multiple languages, including English, Spanish, French, and more.
                        </p>
                    </div>
                    <div className="space-y-2">
                        <div className="flex items-center gap-2">
                            <Cpu className="size-4" />
                            <h3 className="text-sm font-medium">
                                Never Miss a Beat
                            </h3>
                        </div>
                        <p className="text-muted-foreground text-sm">
                            ParleyAI is designed to be your constant companion, always ready to assist you in negotiations.
                        </p>
                    </div>
                    <div className="space-y-2">
                        <div className="flex items-center gap-2">
                            <Lock className="size-4" />
                            <h3 className="text-sm font-medium">
                                Secure and Private
                            </h3>
                        </div>
                        <p className="text-muted-foreground text-sm">
                            Secure and private, ensuring that your sensitive information remains confidential.
                        </p>
                    </div>
                    <div className="space-y-2">
                        <div className="flex items-center gap-2">
                            <Sparkles className="size-4" />

                            <h3 className="text-sm font-medium">AI Powered</h3>
                        </div>
                        <p className="text-muted-foreground text-sm">
                            ParleyAI is powered by advanced AI algorithms, ensuring that you have the best possible support in your negotiations.
                        </p>
                    </div>
                </div>
            </div>
        </section>
    )
}
