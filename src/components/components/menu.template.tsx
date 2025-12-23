import { SidebarProvider } from "../ui/sidebar"
import { MenuInside } from "./menu.inside"

export const MenuTemplate = () => {
    return (
        <SidebarProvider defaultOpen={true}>
            <MenuInside />
        </SidebarProvider>
    )
}