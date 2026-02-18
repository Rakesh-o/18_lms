import { ReactNode } from "react"

export default function SettingsSection({
  title,
  children,
}: {
  title: string
  children: ReactNode
}) {
  return (
    <div className="bg-white rounded-lg shadow-sm mb-6">
      <h2 className="px-6 py-4 border-b text-lg font-medium">{title}</h2>
      <div className="divide-y">{children}</div>
    </div>
  )
}
