"use client";

import {
    Home,
    ShoppingCart,
    Package,
    Users,
    Settings,
} from "lucide-react";

import {
    Sheet,
    SheetContent,
    SheetTrigger,
} from "@/components/ui/sheet";

import { Button } from "@/components/ui/button";
import { useState } from "react";

const menu = [
    { name: "Dashboard", icon: Home },
    { name: "POS", icon: ShoppingCart },
    { name: "Products", icon: Package },
    { name: "Users", icon: Users },
    { name: "Settings", icon: Settings },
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
                    <button
                        key={item.name}
                        className="
              flex w-full items-center gap-3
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
                    </button>
                ))}
            </nav>

            {/* FOOTER */}
            <div className="p-4 border-t text-xs text-muted-foreground">
                v1.0.0
            </div>
        </div>
    );
}