import { ReactNode, ButtonHTMLAttributes } from "react"

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode
}

export default function Button({
  children,
  className = "",
  ...props
}: ButtonProps) {
  return (
    <button
      {...props}
      className={`flex items-center gap-1 px-3 py-1.5 text-sm rounded-md transition ${className}`}
    >
      {children}
    </button>
  )
}

