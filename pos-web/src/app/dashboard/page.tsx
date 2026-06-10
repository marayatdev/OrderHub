"use client";

import { useState } from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
} from "recharts";

import { Card } from "@/components/ui/card";

const revenueData = [
  { name: "Mon", revenue: 1200 },
  { name: "Tue", revenue: 2100 },
  { name: "Wed", revenue: 1800 },
  { name: "Thu", revenue: 2400 },
  { name: "Fri", revenue: 3200 },
  { name: "Sat", revenue: 2800 },
  { name: "Sun", revenue: 3500 },
];

const orderData = [
  { name: "Mon", orders: 20 },
  { name: "Tue", orders: 35 },
  { name: "Wed", orders: 28 },
  { name: "Thu", orders: 40 },
  { name: "Fri", orders: 55 },
  { name: "Sat", orders: 50 },
  { name: "Sun", orders: 65 },
];

const productData = [
  { name: "Coffee", value: 40 },
  { name: "Tea", value: 25 },
  { name: "Cake", value: 20 },
  { name: "Snack", value: 15 },
];

const COLORS = ["#4f46e5", "#10b981", "#f59e0b", "#ef4444"];

export default function DashboardPage() {
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");

  const today = new Date().toISOString().split("T")[0];
  const isInvalidRange =
    !startDate ||
    !endDate ||
    new Date(startDate) > new Date(endDate);

  return (
    <div className="space-y-6">
      {/* HEADER */}
      <div>
        <h1 className="text-2xl font-bold">
          Dashboard
        </h1>
        <p className="text-muted-foreground">
          Business overview analytics
        </p>
      </div>

      {/* DATE FILTER */}
      <Card className="p-4">
        <div className="flex flex-col md:flex-row gap-4 md:items-end">

          {/* START DATE */}
          <div className="flex flex-col gap-1">
            <label className="text-sm text-muted-foreground">
              Start Date
            </label>

            <input
              type="date"
              value={startDate}
              max={today}   // ❌ ห้ามเลือกอนาคต
              onChange={(e) => setStartDate(e.target.value)}
              className="border rounded-md px-3 py-2 bg-background"
            />
          </div>

          {/* END DATE */}
          <div className="flex flex-col gap-1">
            <label className="text-sm text-muted-foreground">
              End Date
            </label>

            <input
              type="date"
              value={endDate}
              max={today}   // ❌ ห้ามเลือกอนาคต
              onChange={(e) => setEndDate(e.target.value)}
              className="border rounded-md px-3 py-2 bg-background"
            />
          </div>

          {/* APPLY BUTTON */}
          <button
            disabled={isInvalidRange}
            className={`px-4 py-2 rounded-md transition ${isInvalidRange
                ? "bg-gray-300 text-gray-500 cursor-not-allowed"
                : "bg-primary text-white hover:bg-primary/80"
              }`}
          >
            Apply Filter
          </button>

          {/* DISPLAY */}
          <div className="text-sm text-muted-foreground ml-auto">
            {startDate && endDate
              ? `${startDate} → ${endDate}`
              : "Select date range"}
          </div>
        </div>
      </Card>

      {/* KPI */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="p-4">
          <p className="text-sm text-muted-foreground">
            Revenue
          </p>
          <p className="text-2xl font-bold text-primary">
            $18,200
          </p>
        </Card>

        <Card className="p-4">
          <p className="text-sm text-muted-foreground">
            Orders
          </p>
          <p className="text-2xl font-bold">
            285
          </p>
        </Card>

        <Card className="p-4">
          <p className="text-sm text-muted-foreground">
            Avg Order
          </p>
          <p className="text-2xl font-bold">
            $63.80
          </p>
        </Card>
      </div>

      {/* REVENUE */}
      <Card className="p-4">
        <h2 className="font-semibold mb-4">
          Revenue (7 Days)
        </h2>

        <div className="h-[300px]">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={revenueData}>
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Line
                type="monotone"
                dataKey="revenue"
                stroke="#4f46e5"
                strokeWidth={3}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </Card>

      {/* ORDERS */}
      <Card className="p-4">
        <h2 className="font-semibold mb-4">
          Orders Trend
        </h2>

        <div className="h-[300px]">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={orderData}>
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="orders" fill="#10b981" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </Card>

      {/* PRODUCT MIX */}
      <Card className="p-4">
        <h2 className="font-semibold mb-4">
          Product Mix
        </h2>

        <div className="h-[300px]">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={productData}
                dataKey="value"
                nameKey="name"
                outerRadius={100}
              >
                {productData.map((_, index) => (
                  <Cell
                    key={index}
                    fill={COLORS[index % COLORS.length]}
                  />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </Card>
    </div>
  );
}