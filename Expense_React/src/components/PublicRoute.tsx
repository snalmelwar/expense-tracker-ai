import { useAuth } from "../hooks/useAuth";
import { Navigate } from "react-router-dom";

interface PublicRouteProps{
    children : React.ReactNode
} 

const PublicRoute = ({children} : PublicRouteProps) =>{
    const {isAuthenticated} = useAuth()
    if(isAuthenticated) {
        return <Navigate to="/dashboard" replace />
    }

    return <>{children}</>


}

export default PublicRoute