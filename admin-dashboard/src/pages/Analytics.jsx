import { useQuery } from "@tanstack/react-query";
import { fetchAnalytics } from "../api/analytics";
import Card from "../components/ui/Card";
import SkeletonCard from "../components/ui/SkeletonCard";
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer,
  Legend,
} from "recharts";
import { useState } from "react";

const RANGES = ["7d", "30d", "90d"];

export default function Analytics() {
  const [range, setRange] = useState("30d");
  const { data, isLoading } = useQuery({
    queryKey: ["analytics"],
    queryFn: fetchAnalytics,
  });

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div>
          <h2 className="text-3xl font-bold text-gray-900">Analytics</h2>
          <p className="text-sm text-gray-500 mt-1 font-medium">
            Overview of your key metrics
          </p>
        </div>
        <div className="flex gap-2 bg-gray-100 p-1.5 rounded-lg border border-gray-200 shadow-sm">
          {RANGES.map((r) => (
            <button
              key={r}
              onClick={() => setRange(r)}
              className={`px-4 py-2 text-xs font-bold rounded-md transition-all duration-200 ${
                range === r
                  ? "bg-white text-indigo-600 shadow-md"
                  : "text-gray-600 hover:text-gray-900 hover:bg-gray-200"
              }`}
            >
              {r}
            </button>
          ))}
        </div>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
        {isLoading ? (
          [1, 2, 3].map((i) => <SkeletonCard key={i} />)
        ) : (
          <>
            <Card
              title="Total Revenue"
              value={`₹${data.revenue.toLocaleString()}`}
              icon="💰"
              trend="+12%"
            />
            <Card
              title="Total Users"
              value={data.users}
              icon="👥"
              trend="+8%"
            />
            <Card
              title="Total Sales"
              value={data.sales}
              icon="🛒"
              trend="+5%"
            />
          </>
        )}
      </div>

      {/* Charts row */}
      {!isLoading && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white rounded-2xl border border-gray-200 shadow-lg hover:shadow-xl transition-shadow duration-300 p-7">
            <h3 className="text-sm font-bold text-gray-800 mb-5 uppercase tracking-wide">
              Revenue Trend
            </h3>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={data.chartData}>
                  <CartesianGrid
                    strokeDasharray="3 3"
                    stroke="#e5e7eb"
                    opacity={0.5}
                  />
                  <XAxis
                    dataKey="name"
                    tick={{ fontSize: 12, fill: "#9ca3af" }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <YAxis
                    tick={{ fontSize: 12, fill: "#9ca3af" }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <Tooltip
                    contentStyle={{
                      borderRadius: "12px",
                      border: "2px solid #4f46e5",
                      fontSize: "12px",
                      boxShadow: "0 10px 30px rgba(79, 70, 229, 0.2)",
                    }}
                  />
                  <Line
                    type="monotone"
                    dataKey="value"
                    stroke="#4f46e5"
                    strokeWidth={3}
                    dot={{ r: 5, fill: "#4f46e5", strokeWidth: 0 }}
                    activeDot={{
                      r: 7,
                      filter: "drop-shadow(0 0 8px rgba(79, 70, 229, 0.4))",
                    }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-gray-200 shadow-lg hover:shadow-xl transition-shadow duration-300 p-7">
            <h3 className="text-sm font-bold text-gray-800 mb-5 uppercase tracking-wide">
              Revenue vs Sales
            </h3>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={data.chartData}>
                  <CartesianGrid
                    strokeDasharray="3 3"
                    stroke="#e5e7eb"
                    opacity={0.5}
                  />
                  <XAxis
                    dataKey="name"
                    tick={{ fontSize: 12, fill: "#9ca3af" }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <YAxis
                    tick={{ fontSize: 12, fill: "#9ca3af" }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <Tooltip
                    contentStyle={{
                      borderRadius: "12px",
                      border: "2px solid #4f46e5",
                      fontSize: "12px",
                      boxShadow: "0 10px 30px rgba(79, 70, 229, 0.2)",
                    }}
                  />
                  <Legend wrapperStyle={{ fontSize: "12px" }} />
                  <Bar
                    dataKey="value"
                    fill="#4f46e5"
                    radius={[8, 8, 0, 0]}
                    name="Revenue"
                  />
                  <Bar
                    dataKey="sales"
                    fill="#a5b4fc"
                    radius={[8, 8, 0, 0]}
                    name="Sales"
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
