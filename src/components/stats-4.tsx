export default function StatsSection() {
    return (
        <section className="py-16 md:py-32">
            <div className="mx-auto max-w-5xl space-y-8 px-6 md:space-y-12">
                <div className="relative z-10 max-w-xl space-y-6">
                    <h2 className="text-4xl font-medium lg:text-5xl">
                        Parley handle all your sales process, from negotiation to closing.
                    </h2>
                    <p>
                        Parley is a powerful AI that can help you with your sales process, from negotiation to closing. It can handle all the currencies and languages, so you can reach out to your customers in their own language.
                    </p>
                </div>
                <div className="grid gap-6 sm:grid-cols-2 md:gap-12 lg:gap-24">
                    <div>
                        <p>
                            Parley can chat with your potential customers 24/7 and help you to get more sales.
                        </p>
                        <div className="mb-12 mt-12 grid grid-cols-2 gap-2 md:mb-0">
                            <div className="space-y-4">
                                <div className="bg-linear-to-r from-zinc-950 to-zinc-600 bg-clip-text text-5xl font-bold text-transparent dark:from-white dark:to-zinc-800">+1000</div>
                                <p>Messages</p>
                            </div>
                            <div className="space-y-4">
                                <div className="bg-linear-to-r from-zinc-950 to-zinc-600 bg-clip-text text-5xl font-bold text-transparent dark:from-white dark:to-zinc-800">+200</div>
                                <p>
                                    Chats
                                </p>
                            </div>
                        </div>
                    </div>
                    <div className="relative">
                        <blockquote className="border-l-4 pl-4">
                            <p>
                                Using Parley has been a game changer for our sales team. The AI is incredibly smart and has helped us close more deals than ever before. I highly recommend it to any business looking to improve their sales process.
                            </p>

                            <div className="mt-6 space-y-3">
                                <cite className="block font-medium">
                                    Jason, Sales Manager
                                </cite>
                                {/* <img className="h-5 w-fit dark:invert" src="https://html.tailus.io/blocks/customers/nvidia.svg" alt="Nvidia Logo" height="20" width="auto" /> */}
                            </div>
                        </blockquote>
                    </div>
                </div>
            </div>
        </section>
    )
}
