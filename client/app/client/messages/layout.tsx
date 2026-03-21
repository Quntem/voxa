"use client"
import { Sidebar, SidebarContent, SidebarFooter, SidebarGroup, SidebarGroupContent, SidebarGroupLabel, SidebarMenuButton, SidebarTrigger } from "@/components/ui/sidebar";
import { BotIcon, MicIcon, OctagonAlertIcon, PhoneIcon, PhoneOffIcon, SendIcon, UserIcon, UserPlusIcon, UsersIcon, VideoIcon } from "lucide-react";
import { SidebarItem } from "@/components/custom/sidebar";
import { Button } from "@/components/ui/button";
import { InputGroup, InputGroupButton, InputGroupInput } from "@/components/ui/input-group";
import { SidebarCallItem } from "@/components/chatcomponents";
import { useChannels, useDirects } from "@/lib/channels";

export default function ClientPage({ children }: { children: React.ReactNode }) {
    const directs = useDirects()
    return <div className="flex flex-row flex-1 [&_button]:cursor-pointer">
        <Sidebar className="static">
            {/* <SidebarTrigger className="ml-2 mt-2" /> */}
            <SidebarContent>
                <SidebarGroup>
                    <SidebarGroupLabel>
                        Uncategorised
                    </SidebarGroupLabel>
                    <SidebarGroupContent>
                        {directs.channels.map((channel: any) => {
                            console.log(channel)
                            return <SidebarItem key={channel.id} Icon={UserIcon} label={channel.name} />
                        })}
                    </SidebarGroupContent>
                </SidebarGroup>
                <SidebarGroup>
                    <SidebarGroupLabel>
                        Group 1
                    </SidebarGroupLabel>
                    <SidebarGroupContent>
                        <SidebarItem Icon={UsersIcon} label="Group 1" />
                        <SidebarItem Icon={BotIcon} label="Bot 1" />
                        <SidebarItem Icon={UserIcon} label="User 4" />
                    </SidebarGroupContent>
                </SidebarGroup>
            </SidebarContent>
            <SidebarFooter>
                <SidebarCallItem />
            </SidebarFooter>
        </Sidebar>
        <div className="flex-1 flex flex-col">
            {children}
        </div>
    </div>
}

