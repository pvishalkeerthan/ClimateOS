"use client";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from "recharts";

interface ImpactChartProps {
  data: {
    title: string;
    impact: number;
  }[];
}

export default function ImpactChart({ data }: ImpactChartProps) {
  const chartData = data.map((d) => ({
    name: d.title.length > 20 ? d.title.substring(0, 17) + "..." : d.title,
    impact: d.impact,
  }));

  return (
    <div className="h-[350px] w-full bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
      <h3 className="text-slate-400 font-bold text-xs uppercase mb-8 tracking-widest">
        Impact Spectrum (kg/mo)
      </h3>
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={chartData} layout="vertical" margin={{ left: 10, right: 30, top: 0, bottom: 20 }}>
          <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#f1f5f9" />
          <XAxis type="number" hide />
          <YAxis
            dataKey="name"
            type="category"
            width={120}
            tick={{ fill: "#64748b", fontSize: 11, fontWeight: 600 }}
            axisLine={false}
            tickLine={false}
          />
          <Tooltip
            contentStyle={{
              backgroundColor: "#ffffff",
              border: "1px solid #e2e8f0",
              borderRadius: "12px",
              boxShadow: "0 10px 15px -3px rgb(0 0 0 / 0.1)",
              fontSize: "12px",
              fontWeight: "bold"
            }}
            cursor={{ fill: "#f8fafc" }}
          />
          <Bar dataKey="impact" radius={[0, 4, 4, 0]} barSize={24}>
            {chartData.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={index === 0 ? "#10b981" : "#059669"} fillOpacity={1 - index * 0.15} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
