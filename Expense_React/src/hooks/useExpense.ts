import {useQuery} from "@tanstack/react-query"
import api from "../api/axios"
import { ExpenseResponse } from '../types/expense'

export const useGetExpenses = () =>{
    return useQuery<ExpenseResponse[]>({
        queryKey: ['expenses'],
        queryFn: () => api.get("/expense/getExpenses").then(res => res.data)
    })
}

export const useGetExpenseById = (id: number) => {
    return useQuery<ExpenseResponse>({
        queryKey : ['expenses', id],
        queryFn : () => api.get(`/expense/getExpenses/${id}`).then(res => res.data),
        enabled: !!id
    })

}

export const useSearchExpenses = (query: string) => {
    return useQuery<ExpenseResponse[] | string>({
        queryKey :['expenses', query],
        queryFn: () => api.get('/expense/getExpensebyQuery', {
            params: { query } }).then(res => res.data),
        enabled : !!query
    })


}


