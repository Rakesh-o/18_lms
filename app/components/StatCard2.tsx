import { CheckCircle, AlertTriangle, Clock, XCircle } from "lucide-react"

const icons = {
  payments: <CheckCircle className="text-green-500" />,
  penalties: <AlertTriangle className="text-yellow-500" />,
  active: <Clock className="text-blue-500" />,
  expiring: <XCircle className="text-orange-500" />,
}

export default function StatCard({
  title,
  value,
  type,
}: {
  title: string
  value: string
  type: keyof typeof icons
}) {
  return (
    <div className="bg-white rounded-xl shadow-sm p-4 flex justify-between items-center">
      <div>
        <p className="text-sm text-gray-500">{title}</p>
        <p className="text-xl font-semibold text-gray-800">
          {value}
        </p>
      </div>
      {icons[type]}
    </div>
  )
}
