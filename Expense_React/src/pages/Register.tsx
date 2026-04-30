import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import { RegisterFormData, registerSchema } from "../schema/auth"
import { useNavigate } from "react-router-dom"
import { useState } from "react"
import api from "../api/axios"
import FormInput from "../components/FormInput"

const Register = () => {
    const navigate = useNavigate()
    const [apiError, setApiError] = useState<string | null>(null)
    const { register, handleSubmit, reset, formState: { errors, isSubmitting } } =
        useForm<RegisterFormData>({ resolver: zodResolver(registerSchema) })

    const onSubmit = async (data: RegisterFormData) => {
        try {
            setApiError(null)
            await api.post('/users/addUser', {
                name: data.name,
                email: data.email,
                password: data.password
            })
            reset()
            navigate('/login')
        } catch (error: any) {
            setApiError(error.response?.data?.detail || "Registration failed. Try again")
        }
    }

    return (
        <div className="min-h-screen bg-linear-to-br from-indigo-50 via-white to-slate-50 flex items-center justify-center px-4">
            <div className="w-full max-w-md">

                {/* Logo */}
                <div className="text-center mb-8">
                    <h1 className="text-2xl font-bold text-slate-900">Create your account</h1>
                    <p className="text-slate-500 text-sm mt-1">Start tracking your expenses today</p>
                </div>

                {/* Card */}
                <div className="bg-white rounded-2xl shadow-lg border border-slate-100 p-8">
                    {apiError && (
                        <div className="mb-4 px-4 py-3 bg-red-50 border border-red-200 rounded-lg text-red-600 text-sm">
                            {apiError}
                        </div>
                    )}

                    <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-5">
                        <FormInput
                            label="Full Name"
                            error={errors.name}
                            placeholder="Your full name"
                            {...register("name")}
                        />
                        <FormInput
                            label="Email"
                            error={errors.email}
                            placeholder="your@email.com"
                            {...register("email")}
                        />
                        <FormInput
                            type="password"
                            label="Password"
                            error={errors.password}
                            placeholder="Min 8 characters"
                            {...register("password")}
                        />
                        <FormInput
                            type="password"
                            label="Confirm Password"
                            error={errors.confirmPassword}
                            placeholder="Confirm your password"
                            {...register("confirmPassword")}
                        />

                        <button
                            type="submit"
                            disabled={isSubmitting}
                            className="w-full py-3 bg-indigo-600 hover:bg-indigo-700 disabled:opacity-60 text-white font-semibold rounded-xl transition-colors shadow-sm shadow-indigo-200 mt-1"
                        >
                            {isSubmitting ? "Creating account..." : "Create Account"}
                        </button>
                    </form>

                    <p className="text-center text-sm text-slate-500 mt-6">
                        Already a member?{" "}
                        <button
                            type="button"
                            onClick={() => navigate('/login')}
                            className="text-indigo-600 font-semibold hover:underline"
                        >
                            Sign in
                        </button>
                    </p>
                </div>

            </div>
        </div>
    )
}

export default Register
