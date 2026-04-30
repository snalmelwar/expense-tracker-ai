import { forwardRef } from "react"
import { FieldError } from "react-hook-form"

interface SelectInputProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
    label: string
    options: readonly string[]
    error?: FieldError
}

const SelectInput = forwardRef<HTMLSelectElement, SelectInputProps>(
    ({ label, options, error, ...rest }, ref) => {
        return (
            <div className="flex flex-col gap-1.5">
                <label className="text-sm font-semibold text-slate-700">{label}</label>
                <select
                    ref={ref}
                    className={`border rounded-xl px-4 py-2.5 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition w-full bg-white ${
                        error ? "border-red-400 bg-red-50" : "border-slate-300 hover:border-slate-400"
                    }`}
                    {...rest}
                >
                    <option value="">Select type...</option>
                    {options.map(opt => (
                        <option key={opt} value={opt}>{opt}</option>
                    ))}
                </select>
                {error && <p className="text-red-500 text-xs font-medium">{error.message}</p>}
            </div>
        )
    }
)

SelectInput.displayName = "SelectInput"

export default SelectInput
