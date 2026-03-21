import { Sidebar, SidebarContent, SidebarFooter, SidebarGroup, SidebarGroupContent, SidebarGroupLabel, SidebarMenuButton, SidebarTrigger } from "@/components/ui/sidebar";
import { BotIcon, MicIcon, OctagonAlertIcon, PhoneIcon, PhoneOffIcon, SendIcon, UserIcon, UserPlusIcon, UsersIcon, VideoIcon } from "lucide-react";
import { SidebarItem } from "@/components/custom/sidebar";
import { Button } from "@/components/ui/button";
import { InputGroup, InputGroupButton, InputGroupInput } from "@/components/ui/input-group";

export default function ClientPage() {
    return <div className="flex flex-row flex-1">
        <Sidebar className="static">
            {/* <SidebarTrigger className="ml-2 mt-2" /> */}
            <SidebarContent>
                <SidebarGroup>
                    <SidebarGroupLabel>
                        Uncategorised
                    </SidebarGroupLabel>
                    <SidebarGroupContent>
                        <SidebarItem Icon={UserIcon} label="User 1" />
                        <SidebarItem Icon={UserIcon} label="User 2" />
                        <SidebarItem Icon={UserIcon} label="User 3" isActive />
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
            <ChatHeader />
            <div className="flex-1 p-6">
                <MessageItem />
            </div>
            <ChatInput />
        </div>
    </div>
}

function MessageItem() {
    return <div className="flex flex-row">
        <div className="h-[40px] w-[40px] rounded-lg bg-primary">

        </div>
        <div className="pl-3">
            <div className="text-sm font-bold text-foreground-2">
                User 1
            </div>
            <div className="font-medium">
                Message
            </div>
        </div>
    </div>
}

function SidebarCallItem() {
    return <div className="bg-background border rounded-lg w-full h-[150px] flex flex-col">
        <div className="flex-1" />
        <div className="flex flex-row items-center p-2 gap-2 pl-2 border-t">
            <Button variant="outline" size="icon">
                <MicIcon />
            </Button>
            <Button variant="outline" size="icon">
                <VideoIcon />
            </Button>
            <div className="flex-1" />
            <Button variant="default" size="icon">
                <PhoneOffIcon />
            </Button>
        </div >
    </div >
}

function ChatHeader() {
    return <div className="flex items-center gap-4 m-6 mb-0 pb-6 font-medium text-lg border-b border-neutral-200" style={{ width: 'calc(100% - 48px)' }}>
        <div className="w-10 h-10 rounded-lg bg-neutral-200 flex items-center justify-center">
            <UserIcon className="w-5 h-5 text-neutral-500" />
        </div>
        <div>
            <div className="text-xl font-bold text-foreground">
                User 1 <span className="text-foreground-2 pl-1">(@user1)</span>
            </div>
            <div className="text-sm font-medium text-foreground-2">
                Offline - Last seen at 12:00 PM
            </div>
        </div>
        <div className="flex items-center gap-2 ml-auto">
            <Button variant="ghost" size="icon" className="bg-neutral-100 hover:bg-neutral-200 dark:bg-neutral-800 dark:hover:bg-neutral-700">
                <PhoneIcon />
            </Button>
            <Button variant="ghost" size="icon" className="bg-neutral-100 hover:bg-neutral-200 dark:bg-neutral-800 dark:hover:bg-neutral-700">
                <VideoIcon />
            </Button>
            <Button variant="ghost" size="icon" className="bg-neutral-100 hover:bg-neutral-200 dark:bg-neutral-800 dark:hover:bg-neutral-700">
                <UserPlusIcon />
            </Button>
            <Button variant="ghost" size="icon" className="bg-neutral-100 hover:bg-neutral-200 dark:bg-neutral-800 dark:hover:bg-neutral-700">
                <OctagonAlertIcon />
            </Button>
        </div>
    </div>
}

function ChatInput() {
    return <div className="flex items-center gap-4 m-6 mt-0 pt-6 font-medium text-lg border-t border-neutral-200" style={{ width: 'calc(100% - 48px)' }}>
        <InputGroup className="h-[45px] flex flex-row rounded-lg">
            <InputGroupInput placeholder="Send a message..." className="w-full pl-4" />
            <InputGroupButton variant="default" size="icon-sm" className="mr-1.5">
                <SendIcon />
            </InputGroupButton>
        </InputGroup>
    </div>
}
