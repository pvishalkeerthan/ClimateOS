"use client";

import {
  Radar,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  ResponsiveContainer,
} from "recharts";

interface BrutalistRadarProps {
  data: {
    subject: string;
    A: number;
    B: number;
    fullMark: number;
  }[];
}

export default function BrutalistRadar({ data }: BrutalistRadarProps) {
  return (
    <div className="w-full h-[300px] md:h-[400px]">
      <ResponsiveContainer width="100%" height="100%">
        <RadarChart cx="50%" cy="50%" outerRadius="80%" data={data}>
          <PolarGrid 
            stroke="#e2e8f0" 
            strokeWidth={1}
            gridType="polygon"
          />
          <PolarAngleAxis 
            dataKey="subject" 
            tick={{ fill: "#94a3b8", fontSize: 10, fontWeight: "900", letterSpacing: "0.1em" }}
          />
          {/* Baseline Area */}
          <Radar
            name="Baseline"
            dataKey="A"
            stroke="#000000"
            strokeWidth={2}
            fill="#000000"
            fillOpacity={0.05}
          />
          {/* Projected Area */}
          <Radar
            name="Projected"
            dataKey="B"
            stroke="#10b981"
            strokeWidth={3}
            fill="#10b981"
            fillOpacity={0.3}
          />
        </RadarChart>
      </ResponsiveContainer>
    </div>
  );
}
