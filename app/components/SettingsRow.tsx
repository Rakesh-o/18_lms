import { Pencil } from "lucide-react"
import Button from "../ui/Button"
import { ReactNode } from "react"

interface Props {
  label: string
  value?: string
  description?: string
  action?: ReactNode
}

export default function SettingsRow({
  label,
  value,
  description,
  action,
}: Props) {
  return (
    <div className="bg-white rounded-lg shadow-sm flex items-center justify-between px-6 py-4 mb-4">
      {/* Left side */}
      <div>
        <p className="font-medium text-gray-900">{label}</p>
        {value && <p className="text-sm text-gray-700 mt-1">{value}</p>}
        {description && (
          <p className="text-sm text-gray-500 mt-1">{description}</p>
        )}
      </div>

      {/* Right side */}
      <div className="flex items-center gap-3">
        {action}
        <Button className="bg-yellow-400 text-black hover:bg-yellow-500 flex items-center gap-1 px-3 py-1 rounded-md">
          <Pencil size={16} />
          Edit
        </Button>
      </div>
    </div>
  )
}

