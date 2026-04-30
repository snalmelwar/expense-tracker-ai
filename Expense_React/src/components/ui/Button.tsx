interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "danger" | "secondary" | "outline"
  isLoading?: boolean
  children: React.ReactNode
}

const variants = {
  primary:   "bg-indigo-600 hover:bg-indigo-700 text-white shadow-sm",
  danger:    "bg-red-500 hover:bg-red-600 text-white shadow-sm",
  secondary: "bg-slate-100 hover:bg-slate-200 text-slate-700",
  outline:   "border border-slate-300 hover:border-indigo-300 hover:text-indigo-600 text-slate-600 bg-white"
}

const baseClasses = "text-sm font-semibold px-4 py-2 rounded-lg transition-colors duration-150 disabled:opacity-50 disabled:cursor-not-allowed"

const Button = ({ variant = "primary", isLoading = false, children, ...rest }: ButtonProps) => {
  return (
    <button
      className={`${baseClasses} ${variants[variant]}`}
      disabled={isLoading || rest.disabled}
      {...rest}
    >
      {isLoading ? "Loading..." : children}
    </button>
  )
}

export default Button
