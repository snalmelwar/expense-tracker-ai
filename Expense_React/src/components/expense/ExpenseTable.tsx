import { useState } from "react"
import { useGetExpenses } from "../../hooks/useExpense"
import { ExpenseResponse } from "../../types/expense"
import ExpenseCard from "./ExpenseCard"

export interface ExpenseTableProps {
    onEdit: (expense: ExpenseResponse) => void
    onDelete: (id: number) => void
    expenses?: ExpenseResponse[]
}

const ExpenseTable = ({ onEdit, onDelete, expenses }: ExpenseTableProps) => {
    const { data: fetchedData, isLoading, error } = useGetExpenses()
    const data = expenses ?? fetchedData
    const [showAll, setShowAll] = useState(false)

    if (!expenses && isLoading) return (
        <div className="flex items-center justify-center py-12 text-slate-400 text-sm gap-2">
            <div className="w-4 h-4 border-2 border-slate-300 border-t-indigo-500 rounded-full animate-spin" />
            Loading transactions...
        </div>
    )
    if (!expenses && error) return (
        <p className="text-center py-12 text-red-400 text-sm">Failed to load expenses</p>
    )
    if (!data || data.length === 0) return (
        <div className="text-center py-12">
            <p className="text-slate-400 text-sm">No transactions found</p>
        </div>
    )

    const displayedExpenses = showAll ? data : data.slice(0, 10)

    return (
        <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
                <thead>
                    <tr className="border-b border-slate-200">
                        <th className="px-5 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wide ">Date</th>
                        <th className="px-5 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wide">Name</th>
                        <th className="px-5 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wide">Type</th>
                        <th className="px-5 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wide">Category</th>
                        <th className="px-5 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wide">Amount</th>
                        <th className="px-5 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wide">Actions</th>
                    </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                    {displayedExpenses.map(expense => (
                        <ExpenseCard
                            key={expense.id}
                            expense={expense}
                            onEdit={onEdit}
                            onDelete={onDelete}
                        />
                    ))}
                </tbody>
            </table>

            {data.length > 10 && (
                <div className="text-center py-4 border-t border-slate-100">
                    <button
                        onClick={() => setShowAll(prev => !prev)}
                        className="text-indigo-600 hover:text-indigo-800 text-sm font-semibold transition-colors"
                    >
                        {showAll ? "Show Less ▲" : `Show All ${data.length} transactions ▼`}
                    </button>
                </div>
            )}
        </div>
    )
}

export default ExpenseTable
