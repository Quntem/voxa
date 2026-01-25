import { SidebarItem } from "@/components/custom/sidebar";
import { Sidebar, SidebarContent, SidebarGroup, SidebarGroupContent, SidebarGroupLabel, SidebarHeader, SidebarInput, SidebarMenuButton, SidebarProvider, SidebarRail } from "@/components/ui/sidebar";
import { DiamondPlusIcon, GroupIcon, MessageCircleIcon, SettingsIcon, UsersIcon } from "lucide-react";

export default function ClientLayout({ children }: { children: React.ReactNode }) {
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
            <SidebarRail />
        </Sidebar>
        {children}
    </SidebarProvider>
}