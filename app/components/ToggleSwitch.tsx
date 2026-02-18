"use client"

import { useState } from "react"

export default function ToggleSwitch({
  defaultChecked = false,
}: {
  defaultChecked?: boolean
}) {
  const [enabled, setEnabled] = useState(defaultChecked)

  return (
    <button
      onClick={() => setEnabled(!enabled)}
      className={`w-10 h-5 rounded-full relative transition ${
        enabled ? "bg-blue-600" : "bg-gray-300"
      }`}
    >
      <span
        className={`absolute top-0.5 left-0.5 w-4 h-4 bg-white rounded-full transition ${
          enabled ? "translate-x-5" : ""
        }`}
      />
    </button>
  )
}
