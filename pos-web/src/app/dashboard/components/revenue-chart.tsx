"use client";

import { Card } from "@/components/ui/card";

export function RevenueChart() {
    return (
        <Card className="p-6">
            <h2 className="font-semibold mb-4">
                Revenue Overview
            </h2>

            <div className="h-[250px] flex items-end gap-2">
                {[40, 65, 30, 80, 55, 90, 70].map((h, i) => (
                    <div
                        key={i}
                        className="flex-1 bg-primary/80 rounded-md hover:bg-primary transition"
                        style={{ height: `${h}%` }}
                    />
                ))}
            </div>

            <p className="text-xs text-muted-foreground mt-2">
                Last 7 days revenue trend
            </p>
        </Card>
    );
}