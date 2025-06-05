"use client"

import { MenuIcon } from "lucide-react"
import { useSidebar } from "@/components/ui/sidebar"
import Image from "next/image"
import Link from "next/link"
import { useClerk } from "@clerk/nextjs"
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuGroup,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar"
import { IconBook, IconCreditCard, IconLogout, IconNotification, IconUserCircle } from "@tabler/icons-react"

export function SiteHeader() {
    const { toggleSidebar } = useSidebar()
    const { user, openUserProfile, signOut } = useClerk()

    return (
        <header className="bg-background sticky top-0 z-50 flex w-full items-center">
            <div className="flex h-(--header-height) w-full items-center justify-between px-4">
                <div className="flex items-center gap-x-4">
                    <button
                        onClick={toggleSidebar}
                    >
                        <MenuIcon className="size-6" />
                    </button>
                    <div className="gap-x-1 items-center hidden md:flex">
                        <Image src={"/logo.png"} alt="Logo" width={32} height={32} className="size-8" />
                        <Link href="/dashboard" className="text-base font-medium">
                            ParleyAI
                        </Link>
                    </div>
                </div>
                <div className="flex items-center gap-x-6">
                    <span className="flex items-center gap-x-1 text-sm text-muted-foreground">
                        <IconBook className="inline size-4" />
                        <Link href={"https://docs.parleyai.net"}>
                            Documentations
                        </Link>
                    </span>
                    <DropdownMenu>
                        <DropdownMenuTrigger>
                            <Avatar className="size-9 rounded-lg">
                                <AvatarImage src={user?.imageUrl} alt={"Image"} />
                                <AvatarFallback className="rounded-lg">
                                    {user?.fullName?.charAt(0).toUpperCase()}
                                </AvatarFallback>
                            </Avatar>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent className="p-4 py-2 mr-4">
                            <DropdownMenuLabel className="p-0 font-normal">
                                <div className="flex items-center gap-2 px-1 py-1.5 text-left text-sm">
                                    <Avatar className="h-8 w-8 rounded-lg">
                                        <AvatarImage src={user?.imageUrl} alt={"Image"} />
                                        <AvatarFallback className="rounded-lg">
                                            {user?.fullName?.charAt(0).toUpperCase()}
                                        </AvatarFallback>
                                    </Avatar>
                                    <div className="grid flex-1 text-left text-sm leading-tight">
                                        <span className="truncate font-medium">{user?.fullName}</span>
                                        <span className="text-muted-foreground truncate text-xs">
                                            {user?.emailAddresses[0]?.emailAddress}
                                        </span>
                                    </div>
                                </div>
                            </DropdownMenuLabel>
                            <DropdownMenuSeparator />
                            <DropdownMenuGroup>
                                <DropdownMenuItem onClick={() => openUserProfile()}>
                                    <IconUserCircle />
                                    Account
                                </DropdownMenuItem>
                                <Link href="/dashboard/billing">
                                    <DropdownMenuItem>
                                        <IconCreditCard />
                                        Billing
                                    </DropdownMenuItem>
                                </Link>
                                <DropdownMenuItem>
                                    <IconNotification />
                                    Notifications
                                </DropdownMenuItem>
                            </DropdownMenuGroup>
                            <DropdownMenuSeparator />
                            <DropdownMenuItem onClick={() => signOut()}>
                                <IconLogout />
                                Log out
                            </DropdownMenuItem>
                        </DropdownMenuContent>
                    </DropdownMenu>
                </div>
            </div>
        </header >
    )
}
