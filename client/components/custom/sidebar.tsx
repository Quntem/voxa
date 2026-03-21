import { SidebarMenuButton } from "@/components/ui/sidebar";

export function SidebarItem({ Icon, label, isActive }: { Icon: React.JSX.ElementType, label: string, isActive?: boolean }) {
    return <SidebarMenuButton isActive={isActive} className="font-bold">
        <Icon absoluteStrokeWidth strokeWidth={2.5} />
        {label}
    </SidebarMenuButton>
}