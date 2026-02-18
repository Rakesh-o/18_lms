"use client"

import { PieChart, Pie, Cell } from "recharts"

const data = [
  { name: "Occupied", value: 73 },
  { name: "Vacant", value: 27 },
]

const COLORS = ["#15803d", "#9ca3af"]

export default function PlotStatusPie() {
  return (
  <div className="flex items-center justify-center w-full">
    <PieChart width={200} height={200}>
      <Pie
        data={data}
        dataKey="value"
        cx="50%"
        cy="50%"
        outerRadius={75}
        label
      >
        {data.map((_, i) => (
          <Cell key={i} fill={COLORS[i]} />
        ))}
      </Pie>
    </PieChart>
  </div>
  )
}
