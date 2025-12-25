import { AppSidebar } from "@/components/app-sidebar";
import {
    SidebarInset,
    SidebarProvider,
    SidebarTrigger,
} from "@/components/ui/sidebar";
import { Separator } from "@/components/ui/separator";
import { Toaster } from "@/components/ui/sonner";
import { Link } from "@inertiajs/react";
import {
    Breadcrumb,
    BreadcrumbItem,
    BreadcrumbLink,
    BreadcrumbList,
    BreadcrumbPage,
    BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import bgLogin from "@/assets/bg-login.jpg";

export default function Authenticated({ user, header, children }) {
    return (
        <SidebarProvider className=" h-screen w-full overflow-hidden">
            <AppSidebar user={user} />

            <SidebarInset className="bg-[#fdfaf8] flex flex-col h-full overflow-hidden">
                <header
                    style={{
                        position: "relative",
                        backgroundImage: `url(${bgLogin})`,
                        backgroundSize: "cover",
                        backgroundPosition: "center",
                    }}
                    className="flex h-16 shrink-0 items-center gap-2 border-b border-coffee-800 bg-white px-4 z-20"
                >
                    <div className="flex items-center gap-2">
                        <SidebarTrigger className="-ml-1 text-coffee-700 hover:bg-white/20 hover:border-white/30 hover:border hover:color-coffee-800 !text-white" />
                        <Separator
                            orientation="vertical"
                            className="mr-2 h-4 bg-coffee-200"
                        />

                        <Breadcrumb>
                            <BreadcrumbList>
                                <BreadcrumbItem className="hidden md:block text-white">
                                    <BreadcrumbLink asChild>
                                        <Link
                                            href={route("dashboard")}
                                            className="text-white/80 hover:text-white"
                                        >
                                            Kopi POS
                                        </Link>
                                    </BreadcrumbLink>
                                </BreadcrumbItem>
                                <BreadcrumbSeparator className="hidden md:block !text-white" />
                                <BreadcrumbItem>
                                    <BreadcrumbPage className="text-white font-bold uppercase">
                                        {header}
                                    </BreadcrumbPage>
                                </BreadcrumbItem>
                            </BreadcrumbList>
                        </Breadcrumb>
                    </div>
                </header>

                <main className="flex-1 overflow-y-auto overflow-x-hidden relative scrollbar-thin scrollbar-thumb-coffee-800 bg-white">
                    <div className="mx-auto w-full max-w-7xl">{children}</div>
                </main>

                <Toaster
                    position="top-center"
                    richColors
                    toastOptions={{
                        className: "w-auto content-center max-w-[90vw] whitespace-nowrap",
                    }}
                />
            </SidebarInset>
        </SidebarProvider>
    );
}
