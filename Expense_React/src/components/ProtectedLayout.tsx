import { Navigate, Outlet } from "react-router-dom"
import { useAuth } from "../hooks/useAuth"
import Navbar from "./Navbar"

const ProtectedLayout = () => {
    const { isAuthenticated } = useAuth()

    if (!isAuthenticated) {
        return <Navigate to="/login" replace />
    }

    return (
        <div className="min-h-screen bg-slate-50">
            <Navbar />
            <Outlet />
        </div>
    )
}

export default ProtectedLayout
