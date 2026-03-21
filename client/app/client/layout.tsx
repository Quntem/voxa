"use client"
import { SidebarItem } from "@/components/custom/sidebar";
import { Sidebar, SidebarContent, SidebarFooter, SidebarGroup, SidebarGroupContent, SidebarGroupLabel, SidebarHeader, SidebarInput, SidebarMenuButton, SidebarProvider, SidebarRail } from "@/components/ui/sidebar";
import { DiamondPlusIcon, DoorOpenIcon, GroupIcon, MessageCircleIcon, SettingsIcon, UserIcon, UsersIcon } from "lucide-react";
import { authClient } from "@/lib/auth-client";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

export function UserItem({ user, Extra, onClick }: { user: any, Extra?: JSX.Element, onClick?: () => void }) {
    return (
        <div className="flex items-center gap-2" onClick={onClick}>
            <Avatar className="border border-1" style={{ fontSize: "14px", fontWeight: "400" }}>
                <AvatarFallback style={{ color: "var(--qu-text)" }}>{user.name.charAt(0).toUpperCase() + user.name.charAt(1).toUpperCase()}</AvatarFallback>
            </Avatar>
            <div className="grid flex-1 text-left leading-tight">
                <span className="truncate font-semibold text-sm color-[var(--qu-text)]">{user.name}</span>
                <span className="truncate opacity-70 text-xs color-[var(--qu-text-secondary)]">{user.email}</span>
            </div>
            {Extra}
        </div>
    );
}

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
                                <div className="p-2">
                                    <UserItem user={authState.data?.user} />
                                </div>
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