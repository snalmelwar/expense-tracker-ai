import axios from "axios";

const api = axios.create({
    baseURL :  'http://127.0.0.1:8000',
    timeout : 100000,
})

api.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem('token')
        if(token) {
            config.headers.Authorization = `Bearer ${token}`
        }
        return config
    },
    (error) => Promise.reject(error)
)

api.interceptors.response.use(
    (response) => {
        return response
    },
    (error) => {
        const status = error.response?.status
        if(status === 401){
            localStorage.removeItem('token')
            window.location.replace('/login') 
        }
        if(status === 500){
            console.error("server crashed")
        }
        return Promise.reject(error)
    }
)

export default api