import { Card } from "@/components/ui/card";

const products = [
    { name: "Coffee Latte", sales: 120 },
    { name: "Americano", sales: 98 },
    { name: "Croissant", sales: 76 },
];

export function TopProducts() {
    return (
        <Card className="p-6">
            <h2 className="font-semibold mb-4">
                Top Products
            </h2>

            <div className="space-y-3">
                {products.map((p) => (
                    <div
                        key={p.name}
                        className="flex justify-between"
                    >
                        <span>{p.name}</span>
                        <span className="text-primary font-medium">
                            {p.sales}
                        </span>
                    </div>
                ))}
            </div>
        </Card>
    );
}