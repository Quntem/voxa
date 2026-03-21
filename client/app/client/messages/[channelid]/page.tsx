import { ChatHeader, ChatInput, MessageItem } from "@/components/chatcomponents";

export default function MessagesPage() {
    return <>
        <ChatHeader />
        <div className="flex-1 p-6">
            <MessageItem />
        </div>
        <ChatInput />
    </>
}