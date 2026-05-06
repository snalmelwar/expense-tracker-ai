import {useMutation, useQueryClient } from "@tanstack/react-query"
import {ExpenseFormData} from "../schema/expense"
import api from "../api/axios"

export const useUpdateExpense = () => {
    const queryClient = useQueryClient()
    return useMutation({
         mutationFn: ({data, id} :{data: ExpenseFormData, id: number}) => api.put(`/expense/updateExpense/${id}`,data).then(res => res.data),
        onSuccess:(data, variables)=>{
            queryClient.invalidateQueries({ queryKey: ['expenses'] })
             queryClient.invalidateQueries({ queryKey: ['expenses', variables.id] })
        },
        onError:(error) => {
            console.error("Failed to update expense:", error)
        }
    })
}

export const useDeleteExpense = () => {
    const queryClient = useQueryClient()
    return useMutation({
        mutationFn : (id:number) => api.delete(`/expense/deleteExpenses/${id}`).then(res=>res.data),
        onSuccess :()=>{
            queryClient.invalidateQueries({ queryKey: ['expenses'] })
        },
        onError :(error) => {
            console.error("Failed to delete expense:", error)
        }
    })
}

export const useUploadPDF = () =>{
    const queryClient = useQueryClient()
    return useMutation({
        mutationFn: (file:File) =>{
                const formData = new FormData()
                formData.append('file',file)
                 return api.post('/expense/uploadExpense', formData).then(res => res.data)},
        onSuccess :()=>{
            queryClient.invalidateQueries({ queryKey: ['expenses'] })
        },
        onError :(error) =>{
            console.log("Failed to upload expense:", error)
        }

    })

}
export const useAddExpense = () => {
    const queryClient = useQueryClient()
    return useMutation({
        mutationFn: (data: ExpenseFormData) => api.post("/expense/addExpense", data).then(res => res.data),
        onSuccess:()=>{
            queryClient.invalidateQueries({ queryKey: ['expenses'] })
        },
        onError:(error) => {
            console.error("Failed to add expense:", error)
        }
    })
}

export const useAddUploadedData = () =>{
    const queryClient = useQueryClient()
    return useMutation({
        mutationFn: (data: ExpenseFormData[]) => api.post("/expense/addUploadedExpenses", data).then(res => res.data),
        onSuccess:()=>{
            queryClient.invalidateQueries({ queryKey: ['expenses'] })
        },
        onError:(error) => {
            console.error("Failed to add expense:", error)
        }
    })
}