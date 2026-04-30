import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import { useNavigate } from "react-router-dom"
import { useState } from "react"
import { LoginFormData, loginSchema } from "../schema/auth"
import api from "../api/axios"
import { useAuth } from "../hooks/useAuth"
import FormInput from "../components/FormInput"

const Login = () => {
  const navigate = useNavigate()
  const auth = useAuth()
  const [apiError, setApiError] = useState<string | null>(null)
  const { register, handleSubmit, formState: { errors, isSubmitting } } =
    useForm<LoginFormData>({ resolver: zodResolver(loginSchema) })

  const onSubmit = async (data: LoginFormData) => {
    try {
      setApiError(null)
      const formData = new URLSearchParams()
      formData.append('username', data.email)
      formData.append('password', data.password)
      const response = await api.post('/users/login', formData, {
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' }
      })
      auth.login(response.data)
      navigate('/dashboard')
    } catch (error: any) {
      setApiError(error.response?.data?.detail || "Login failed. Try again")
    }
  }

  return (
    <div className="min-h-screen bg-linear-to-br from-indigo-50 via-white to-slate-50 flex items-center justify-center px-4">
      <div className="w-full max-w-md">

        {/* Logo */}
        <div className="text-center mb-8">

          <h1 className="text-2xl font-bold text-slate-900">Welcome back</h1>
          <p className="text-slate-500 text-sm mt-1">Sign in to your account</p>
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

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-3 bg-indigo-600 hover:bg-indigo-700 disabled:opacity-60 text-white font-semibold rounded-xl transition-colors shadow-sm shadow-indigo-200 mt-1"
            >
              {isSubmitting ? "Signing in..." : "Sign In"}
            </button>
          </form>

          <p className="text-center text-sm text-slate-500 mt-6">
            Don't have an account?{" "}
            <button
              type="button"
              onClick={() => navigate('/register')}
              className="text-indigo-600 font-semibold hover:underline"
            >
              Sign up
            </button>
          </p>
        </div>

      </div>
    </div>
  )
}

export default Login
