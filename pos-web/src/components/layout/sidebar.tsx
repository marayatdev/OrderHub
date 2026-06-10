"use client";

import {
    Home,
    ShoppingCart,
    Package,
    Users,
    Settings,
    Salad,
    LogOut,
    Armchair,
} from "lucide-react";

import {
    Sheet,
    SheetContent,
    SheetTrigger,
} from "@/components/ui/sheet";

import { Button } from "@/components/ui/button";
import { useState } from "react";
import Link from "next/link";
import { useAuthStore } from "@/store/auth.store";
import { api } from "@/lib/axios";
import { useRouter } from "next/navigation";
const menu = [
    { name: "Dashboard", icon: Home, href: "/dashboard" },
    { name: "POS", icon: ShoppingCart, href: "/pos" },
    { name: "Menu", icon: Salad, href: "/menu" },
    { name: "Tables", icon: Armchair, href: "/tables" },
    { name: "Users", icon: Users, href: "/users" },
    { name: "Settings", icon: Settings, href: "/settings" },
];

export function Sidebar() {
    const [open, setOpen] = useState(false);

    return (
        <>
            {/* MOBILE TOP BAR */}
            <div className="md:hidden flex items-center justify-between p-4 border-b">
                <Sheet open={open} onOpenChange={setOpen}>
                    <SheetTrigger asChild>
                        <Button variant="ghost">☰</Button>
                    </SheetTrigger>

                    <SheetContent side="left" className="w-64 p-0">
                        <SidebarContent />
                    </SheetContent>
                </Sheet>
            </div>

            {/* DESKTOP */}
            <aside className="hidden md:flex w-64 flex-col border-r bg-card">
                <SidebarContent />
            </aside>
        </>
    );
}

function SidebarContent() {


    const router = useRouter();

    const handleLogout = async () => {
        try {
            await api.post("/auth/logout");

            useAuthStore.getState().logout();

            router.push("/"); // Next.js navigation
        } catch (error) {
            console.error("Logout failed:", error);
        }
    };
    return (
        <div className="flex h-full flex-col">
            {/* BRAND */}
            <div className="p-6 border-b">
                <h1 className="text-xl font-bold text-primary">
                    POS System
                </h1>
                <p className="text-xs text-muted-foreground">
                    Modern Dashboard
                </p>
            </div>

            {/* MENU */}
            <nav className="flex-1 p-3 space-y-1">
                {menu.map((item) => (
                    <Link
                        key={item.name}
                        href={item.href}
                        className="
                            flex items-center gap-3
                            rounded-lg px-3 py-2
                            text-sm
                            text-muted-foreground
                            hover:bg-muted
                            hover:text-foreground
                            transition
                        "
                    >
                        <item.icon className="size-4" />
                        {item.name}
                    </Link>
                ))}

                <button
                    onClick={handleLogout}
                    className="
                        flex items-center gap-3
                        rounded-lg px-3 py-2
                        text-sm
                        hover:bg-red-50
                        cursor-pointer
                        transition
                        w-full
                        "
                >
                    <LogOut className="size-4" />
                    Logout
                </button>
            </nav>

            {/* FOOTER */}
            <div className="p-4 border-t text-xs text-muted-foreground">
                v1.0.0
            </div>
        </div>
    );
}