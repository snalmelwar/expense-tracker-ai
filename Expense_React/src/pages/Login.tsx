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
    <div>
      <div>

        {/* Logo */}
        <div>

          <h1>Welcome back</h1>
          <p>Sign in to your account</p>
        </div>

        {/* Card */}
        <div>
          {apiError && (
            <div>
              {apiError}
            </div>
          )}

          <form onSubmit={handleSubmit(onSubmit)}>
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
            >
              {isSubmitting ? "Signing in..." : "Sign In"}
            </button>
          </form>

          <p>
            Don't have an account?{" "}
            <button
              type="button"
              onClick={() => navigate('/register')}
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
