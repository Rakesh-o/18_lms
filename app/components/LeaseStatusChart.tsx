"use client"

import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Tooltip,
} from "recharts"

const data = [
  { name: "Active", value: 60 },
  { name: "Expiring Soon", value: 5 },
  { name: "Terminated", value: 10 },
]

const COLORS = ["#22c55e", "#f59e0b", "#ef4444"]

export default function LeaseStatusChart() {
  return (
    <div className="bg-white rounded-xl shadow-sm p-4">
      <h3 className="text-sm font-medium text-gray-700 mb-4">
        Lease Status Summary
      </h3>

      <ResponsiveContainer width="100%" height={260}>
        <PieChart>
          <Tooltip />

          <Pie
            data={data}
            dataKey="value"
            innerRadius={70}
            outerRadius={95}
            paddingAngle={3}
          >
            {data.map((_, index) => (
              <Cell
                key={index}
                fill={COLORS[index]}
              />
            ))}
          </Pie>
        </PieChart>
      </ResponsiveContainer>

      {/* Legend */}
      <div className="mt-4 space-y-2 text-sm">
        <div className="flex justify-between">
          <span className="text-gray-600">Active</span>
          <span className="font-medium text-gray-800">60</span>
        </div>
        <div className="flex justify-between">
          <span className="text-gray-600">Expiring Soon</span>
          <span className="font-medium text-gray-800">5</span>
        </div>
        <div className="flex justify-between">
          <span className="text-gray-600">Terminated</span>
          <span className="font-medium text-gray-800">10</span>
        </div>
      </div>
    </div>
  )
}
