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
        <div>
            <div>

                {/* Logo */}
                <div>
                    <h1>Create your account</h1>
                    <p>Start tracking your expenses today</p>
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
                        >
                            {isSubmitting ? "Creating account..." : "Create Account"}
                        </button>
                    </form>

                    <p>
                        Already a member?{" "}
                        <button
                            type="button"
                            onClick={() => navigate('/login')}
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
