import * as React from "react";
import {
    Coffee,
    LayoutDashboard,
    ShoppingBag,
    Users,
    Settings,
    MoreHorizontal,
    ChevronRight,
    LogOut,
    UserCircle,
    Users2,
    UserSquare2,
} from "lucide-react";

import {
    Sidebar,
    SidebarContent,
    SidebarFooter,
    SidebarHeader,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
    SidebarMenuSub,
    SidebarMenuSubButton,
    SidebarMenuSubItem,
    SidebarProvider,
    SidebarRail,
} from "@/components/ui/sidebar";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
    Collapsible,
    CollapsibleContent,
    CollapsibleTrigger,
} from "@/components/ui/collapsible";
import { Link } from "@inertiajs/react";
import logoKopiPos from "@/assets/logo.png";
import bgLogin from "@/assets/bg-login.jpg";

export function AppSidebar({ user, ...props }) {
    const data = {
        user: {
            name: user.name,
            email: user.email,
        },
        navMain: [
            {
                title: "Dashboard",
                url: route("dashboard"),
                icon: LayoutDashboard,
                isActive: route().current("dashboard"),
            },
            {
                title: "Transactions Management",
                url: "#",
                icon: ShoppingBag,
                isActive: route().current("transactions.*"),
                items: [
                    { title: "Cashier / POS", url: "#" },
                    { title: "Order History", url: "#" },
                ],
            },
            {
                title: "Product Management",
                url: "#",
                icon: Coffee,
                // Menghitung isActive jika salah satu sub-item sedang dibuka
                isActive:
                    route().current("categories.*") ||
                    route().current("units.*") ||
                    route().current("products.*") ||
                    route().current("stocks.*"),
                items: [
                    {
                        title: "Category",
                        url: route("categories.index"),
                        isActive: route().current("categories.*"),
                    },
                    {
                        title: "Unit/Satuan",
                        url: route("units.index"),
                        isActive: route().current("units.*"),
                    },
                    {
                        title: "Product List",
                        url: route("products.index"),
                        isActive: route().current("products.*"),
                    },
                    // {
                    //     title: "Stock Management",
                    //     url: route("stocks.index"),
                    //     isActive: route().current("stocks.*"),
                    // },
                ],
            },
            {
                title: "User Management",
                url: "#",
                icon: UserSquare2,
                isActive: route().current("users.*"),
                items: [
                    {
                        title: "Users",
                        url: route("users.index"),
                        isActive: route().current("users.index"),
                    },
                    { title: "Roles", url: "#" },
                    { title: "Permissions", url: "#" },
                ],
            },
        ],
    };

    return (
        <Sidebar
            collapsible="icon"
            {...props}
            style={{
                position: "relative",
                backgroundImage: `linear-gradient(to bottom, rgba(0, 0, 0, 0.7), rgba(0, 0, 0, 0.42)), url(${bgLogin})`,
                backgroundSize: "cover",
                backgroundPosition: "center",
            }}
            className="border-r border-coffee-800 text-white backdrop-blur-[4px]"
        >
            <SidebarHeader className="text-white">
                <SidebarMenu>
                    <SidebarMenuItem>
                        <img
                            src={logoKopiPos}
                            alt="Logo Kopi POS"
                            className="w-40 object-contain mx-2 my-4 mb-6"
                        />
                    </SidebarMenuItem>
                </SidebarMenu>
            </SidebarHeader>

            <SidebarContent className="text-coffee-100 px-2">
                <SidebarMenu>
                    {data.navMain.map((item) => {
                        if (item.items && item.items.length > 0) {
                            return (
                                <Collapsible
                                    key={item.title}
                                    asChild
                                    defaultOpen={item.isActive}
                                    className="group/collapsible"
                                >
                                    <SidebarMenuItem>
                                        <CollapsibleTrigger asChild>
                                            <SidebarMenuButton
                                                tooltip={item.title}
                                                className={
                                                    item.isActive
                                                        ? "bg-white/20 text-white"
                                                        : "hover:bg-white/20"
                                                }
                                            >
                                                {item.icon && <item.icon />}
                                                <span>{item.title}</span>
                                                <ChevronRight className="ml-auto transition-transform duration-200 group-data-[state=open]/collapsible:rotate-90" />
                                            </SidebarMenuButton>
                                        </CollapsibleTrigger>
                                        <CollapsibleContent>
                                            <SidebarMenuSub>
                                                {item.items.map((subItem) => (
                                                    <SidebarMenuSubItem
                                                        key={subItem.title}
                                                    >
                                                        <SidebarMenuSubButton
                                                            asChild
                                                            isActive={
                                                                subItem.isActive
                                                            }
                                                        >
                                                            <Link
                                                                href={
                                                                    subItem.url
                                                                }
                                                                className={
                                                                    subItem.isActive
                                                                        ? "text-white font-medium"
                                                                        : "text-white/70 hover:text-white"
                                                                }
                                                            >
                                                                <span>
                                                                    {
                                                                        subItem.title
                                                                    }
                                                                </span>
                                                            </Link>
                                                        </SidebarMenuSubButton>
                                                    </SidebarMenuSubItem>
                                                ))}
                                            </SidebarMenuSub>
                                        </CollapsibleContent>
                                    </SidebarMenuItem>
                                </Collapsible>
                            );
                        }

                        return (
                            <SidebarMenuItem key={item.title}>
                                <SidebarMenuButton
                                    asChild
                                    tooltip={item.title}
                                    isActive={item.isActive}
                                    className={
                                        item.isActive
                                            ? "border border-white/30 bg-white/20 text-white"
                                            : "hover:bg-white/20"
                                    }
                                >
                                    <Link href={item.url}>
                                        {item.icon && <item.icon />}
                                        <span>{item.title}</span>
                                    </Link>
                                </SidebarMenuButton>
                            </SidebarMenuItem>
                        );
                    })}
                </SidebarMenu>
            </SidebarContent>

            <SidebarFooter className="p-2">
                <SidebarMenu>
                    <SidebarMenuItem>
                        <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                                <SidebarMenuButton
                                    size="lg"
                                    className="h-100 hover:bg-white/30 text-white border border-white/20 bg-white/10 backdrop-blur-sm transition-all"
                                >
                                    {/* Pengganti UserCircle: Inisial Lingkaran */}
                                    <div className="flex aspect-square size-8 items-center justify-center rounded-lg bg-coffee-800 text-primary-foreground font-bold text-xs">
                                        {user.name
                                            .split(" ")
                                            .map((n) => n[0])
                                            .join("")
                                            .toUpperCase()
                                            .substring(0, 2)}
                                    </div>

                                    <div className="grid flex-1 text-left text-md leading-tight ml-2">
                                        <span className="truncate font-semibold text-white">
                                            {user.name}
                                        </span>
                                        <span className="truncate text-s text-white/70">
                                            {user.email}
                                        </span>
                                    </div>
                                    <MoreHorizontal className="ml-auto size-4 text-white/70" />
                                </SidebarMenuButton>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent
                                align="end"
                                className="w-56 bg-white border-coffee-100"
                            >
                                <DropdownMenuItem>
                                    <Link
                                        href={route("profile.edit")}
                                        className="flex w-full items-center gap-2"
                                    >
                                        <Settings className="size-4" /> Profil
                                    </Link>
                                </DropdownMenuItem>
                                <DropdownMenuItem className="text-red-600">
                                    <Link
                                        href={route("logout")}
                                        method="post"
                                        as="button"
                                        className="flex w-full items-center gap-2"
                                    >
                                        <LogOut className="size-4" /> Logout
                                    </Link>
                                </DropdownMenuItem>
                            </DropdownMenuContent>
                        </DropdownMenu>
                    </SidebarMenuItem>
                </SidebarMenu>
            </SidebarFooter>
            <SidebarRail />
        </Sidebar>
    );
}
