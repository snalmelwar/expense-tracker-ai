import { FieldError } from "react-hook-form"

interface FormInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
    label: string
    error?: FieldError
}

const FormInput = ({ label, error, type = "text", ...rest }: FormInputProps) => {
    return (
        <div className="flex flex-col gap-1.5">
            <label className="text-sm font-semibold text-slate-700">{label}</label>
            <input
                type={type}
                className={`border rounded-xl px-4 py-2.5 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition w-full ${
                    error ? "border-red-400 bg-red-50" : "border-slate-300 bg-white hover:border-slate-400"
                }`}
                {...rest}
            />
            {error && <p className="text-red-500 text-xs font-medium">{error.message}</p>}
        </div>
    )
}

export default FormInput
