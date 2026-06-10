"use client";

import { Card } from "@/components/ui/card";

export function OrdersChart() {
    return (
        <Card className="p-6">
            <h2 className="font-semibold mb-4">
                Orders Trend
            </h2>

            <div className="grid grid-cols-7 gap-2 h-[200px] items-end">
                {[20, 40, 35, 60, 50, 70, 90].map((h, i) => (
                    <div
                        key={i}
                        className="bg-accent rounded-md"
                        style={{ height: `${h}%` }}
                    />
                ))}
            </div>
        </Card>
    );
}