"use client"

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts"

/* -------------------- DATA -------------------- */
const data = [
  { month: "Jan", payments: 40000, penalties: 2400 },
  { month: "Feb", payments: 32000, penalties: 1800 },
  { month: "Mar", payments: 28000, penalties: 1500 },
  { month: "Apr", payments: 35000, penalties: 2000 },
  { month: "May", payments: 180000, penalties: 8000 },
  { month: "Jun", payments: 60000, penalties: 3000 },
  { month: "Jul", payments: 25000, penalties: 1200 },
  { month: "Aug", payments: 18000, penalties: 900 },
  { month: "Sep", payments: 12000, penalties: 600 },
  { month: "Oct", payments: 22000, penalties: 1100 },
  { month: "Nov", payments: 35000, penalties: 2400 },
  { month: "Dec", payments: 40000, penalties: 2500 },
]

/* -------------------- CUSTOM TOOLTIP -------------------- */
const CustomTooltip = ({ active, payload, label }: any) => {
  if (!active || !payload || !payload.length) return null

  return (
    <div className="bg-white border border-gray-300 rounded-md px-3 py-2 shadow-md text-sm">
      {/* Month label (FIXED VISIBILITY) */}
      <p className="text-gray-900 font-semibold mb-1">{label}</p>

      <p className="text-blue-600">
        payments : ₹{payload[0].value.toLocaleString()}
      </p>

      <p className="text-red-600">
        penalties : ₹{payload[1].value.toLocaleString()}
      </p>
    </div>
  )
}

/* -------------------- COMPONENT -------------------- */
export default function MonthlyPaymentsChart() {
  return (
    <div className="bg-white p-5 rounded-xl shadow-sm">
      <h3 className="text-sm font-semibold text-gray-800 mb-4">
        Monthly Payments and Penalties
      </h3>

      <div className="h-[260px]">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data}>
            <XAxis
              dataKey="month"
              tick={{ fill: "#374151", fontSize: 12 }}
              axisLine={{ stroke: "#D1D5DB" }}
              tickLine={{ stroke: "#D1D5DB" }}
            />

            <YAxis
              tick={{ fill: "#374151", fontSize: 12 }}
              axisLine={{ stroke: "#D1D5DB" }}
              tickLine={{ stroke: "#D1D5DB" }}
            />

            {/* 🔥 FIXED TOOLTIP */}
            <Tooltip content={<CustomTooltip />} />

            <Bar
              dataKey="payments"
              fill="#2563EB"
              radius={[4, 4, 0, 0]}
            />
            <Bar
              dataKey="penalties"
              fill="#DC2626"
              radius={[4, 4, 0, 0]}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}
