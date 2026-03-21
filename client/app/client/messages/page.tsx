import { Button } from "@/components/ui/button";
import { Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from "@/components/ui/empty";
import { MessageCircleIcon, PlusCircleIcon } from "lucide-react";

export default function MessagesPage() {
    return <Empty>
        <EmptyHeader>
            <EmptyMedia>
                <MessageCircleIcon />
            </EmptyMedia>
            <EmptyTitle className="font-medium">No messages</EmptyTitle>
            <EmptyDescription className="font-regular">
                You have no message selected.
            </EmptyDescription>
        </EmptyHeader>
        <EmptyContent>
            <Button><PlusCircleIcon /> Start a conversation</Button>
        </EmptyContent>
    </Empty>
}