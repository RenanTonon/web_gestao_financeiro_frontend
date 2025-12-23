import { Sidebar } from "lucide-react"
import { SidebarContent, SidebarFooter, SidebarGroup, SidebarGroupLabel, SidebarHeader, SidebarMenuItem, SidebarTrigger, useSidebar } from "../ui/sidebar"

export const MenuInside = () => {
    const { open, setOpen } = useSidebar()

    const handleToggle = () => setOpen(!open)
    return (
        <div className="flex w-[200px] text-black">
            <Sidebar>
                <SidebarHeader>Menu</SidebarHeader>

                <SidebarContent>
                    <SidebarGroup>
                        <SidebarGroupLabel>Renan</SidebarGroupLabel>
                        <SidebarMenuItem />
                    </SidebarGroup>
                </SidebarContent>

                <SidebarFooter />
            </Sidebar>

            <SidebarTrigger onClick={handleToggle } />
        </div>
    )
    
}