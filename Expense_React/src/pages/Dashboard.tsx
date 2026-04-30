import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { useAuth } from "../hooks/useAuth"
import { ExpenseResponse } from "../types/expense"
import { useDeleteExpense } from "../hooks/useExpenseMutations"
import { useSearchExpenses, useGetExpenses } from "../hooks/useExpense"
import ExpenseTable from "../components/expense/ExpenseTable"

const StatCard = ({ label, value, color }: { label: string; value: string; color: string }) => (
    <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-5 flex flex-col gap-1">
        <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide">{label}</p>
        <p className={`text-2xl font-bold ${color}`}>{value}</p>
    </div>
)

const Dashboard = () => {
    const navigate = useNavigate()
    const { user } = useAuth()
    const deleteExpense = useDeleteExpense()
    const [searchQuery, setSearchQuery] = useState("")
    const { data: searchResults } = useSearchExpenses(searchQuery)
    const { data: allExpenses } = useGetExpenses()

    const income = allExpenses
        ?.filter(e => e.Transaction_Type.toLowerCase() === 'income')
        .reduce((sum, e) => sum + e.Transaction_Amount, 0) ?? 0
    const expenses = allExpenses
        ?.filter(e => e.Transaction_Type.toLowerCase() !== 'income')
        .reduce((sum, e) => sum + e.Transaction_Amount, 0) ?? 0
    const balance = income - expenses

    const handleEdit = (expense: ExpenseResponse) => {
        navigate('/editExpense', { state: { expense } })
    }
    const handleDelete = (id: number) => deleteExpense.mutate(id)
    const handleSearch = (query: string) => setSearchQuery(query)

    return (
        <div className="min-h-screen bg-slate-50">
            <main className="max-w-7xl mx-auto px-6 py-8">

                {/* Page Header */}
                <div className="flex items-center justify-between mb-8">
                    <div>
                        <h1 className="text-2xl font-bold text-slate-900">
                            Good day, {user} 👋
                        </h1>
                        <p className="text-slate-500 text-sm mt-0.5">Here's your financial overview</p>
                    </div>
                </div>

                {/* Stat Cards */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
                    <StatCard label="Total Expenses" value={`$${expenses.toFixed(2)}`} color="text-red-500" />
                </div>

                {/* Search + Table */}
                <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
                    <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between gap-4">
                        <h2 className="text-base font-semibold text-slate-900">Transactions</h2>
                      
                    </div>

                    <div className="p-4">
                        {searchQuery ? (
                            <div>
                                <p className="text-xs text-slate-400 mb-3 px-2">
                                    Results for "{searchQuery}"
                                </p>
                                {typeof searchResults === 'string'
                                    ? <p className="text-center py-8 text-slate-500">{searchResults}</p>
                                    : searchResults?.length === 0
                                        ? <p className="text-center py-8 text-slate-400">No results found</p>
                                        : <ExpenseTable expenses={searchResults} onEdit={handleEdit} onDelete={handleDelete} />
                                }
                            </div>
                        ) : (
                            <ExpenseTable onEdit={handleEdit} onDelete={handleDelete} />
                        )}
                    </div>
                </div>

            </main>
        </div>
    )
}

export default Dashboard
