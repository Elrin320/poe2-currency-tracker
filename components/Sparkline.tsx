"use client";

import { LineChart, Line, ResponsiveContainer } from "recharts";

export default function Sparkline({ values }: { values: number[] | null }) {
  if (!values || values.length < 2) {
    return <span className="text-[var(--text-muted)] text-xs">—</span>;
  }
  const data = values.map((v, i) => ({ i, v }));
  const trendUp = values[values.length - 1] >= values[0];

  return (
    <ResponsiveContainer width="100%" height={28}>
      <LineChart data={data}>
        <Line
          type="monotone"
          dataKey="v"
          stroke={trendUp ? "#4ade80" : "#8c2a2a"}
          strokeWidth={1.5}
          dot={false}
        />
      </LineChart>
    </ResponsiveContainer>
  );
}
