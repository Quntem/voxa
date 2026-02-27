"use client"
import { SidebarItem } from "@/components/custom/sidebar";
import { Sidebar, SidebarContent, SidebarFooter, SidebarGroup, SidebarGroupContent, SidebarGroupLabel, SidebarHeader, SidebarInput, SidebarMenuButton, SidebarProvider, SidebarRail } from "@/components/ui/sidebar";
import { DiamondPlusIcon, DoorOpenIcon, GroupIcon, MessageCircleIcon, SettingsIcon, UserIcon, UsersIcon } from "lucide-react";
import { authClient } from "@/lib/auth-client";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";

export default function ClientLayout({ children }: { children: React.ReactNode }) {
    const router = useRouter();
    const authState = authClient.useSession();
    useEffect(() => {
        if (authState.data == null && !authState.isPending && !authState.isRefetching) {
            router.push("/auth/login")
        }
    }, [authState])
    return <SidebarProvider className="flex flex-row flex-1" defaultOpen={false}>
        <Sidebar className="gap-0" collapsible="icon">
            {/* <SidebarHeader className="pb-0">
                <div className="flex items-center gap-2 p-2 pb-0 font-medium text-lg">
                    VOXA
                </div>
                <div className="p-2 pt-0">
                    <SidebarInput placeholder="Search..." />
                </div>
            </SidebarHeader> */}
            <SidebarHeader className="pb-0">
                <img src="/voxalogo.svg" alt="VOXA" className="w-[30px] h-[30px] p-1" />
            </SidebarHeader>
            <SidebarContent className="gap-0">
                <SidebarGroup>
                    <SidebarGroupLabel>
                        Communicate
                    </SidebarGroupLabel>
                    <SidebarGroupContent>
                        <SidebarItem Icon={MessageCircleIcon} label="Direct Messages" isActive />
                        <SidebarItem Icon={UsersIcon} label="Friends" />
                        <SidebarItem Icon={GroupIcon} label="Communities" />
                    </SidebarGroupContent>
                </SidebarGroup>
                <SidebarGroup>
                    <SidebarGroupLabel>
                        VOXA
                    </SidebarGroupLabel>
                    <SidebarGroupContent>
                        <SidebarItem Icon={SettingsIcon} label="Settings" />
                        <SidebarItem Icon={DiamondPlusIcon} label="VOXA+" />
                    </SidebarGroupContent>
                </SidebarGroup>
            </SidebarContent>
            <SidebarFooter className="gap-0 p-0">
                <SidebarGroup>
                    <SidebarGroupLabel>
                        You
                    </SidebarGroupLabel>
                    <SidebarGroupContent>
                        <DropdownMenu>
                            <DropdownMenuTrigger className="w-full">
                                <SidebarItem Icon={UserIcon} label={authState.data?.user.name || "User"} />
                            </DropdownMenuTrigger>
                            <DropdownMenuContent>
                                <DropdownMenuItem onClick={() => authClient.signOut().then(() => router.push("/auth/login"))}>
                                    <DoorOpenIcon /> Sign out
                                </DropdownMenuItem>
                            </DropdownMenuContent>
                        </DropdownMenu>
                    </SidebarGroupContent>
                </SidebarGroup>
            </SidebarFooter>
            <SidebarRail />
        </Sidebar>
        {children}
    </SidebarProvider>
}