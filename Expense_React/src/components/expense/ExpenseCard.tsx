import { ExpenseResponse } from "../../types/expense"
import Button from "../ui/Button"

export interface ExpenseCardProps {
  expense: ExpenseResponse
  onEdit: (expense: ExpenseResponse) => void
  onDelete: (id: number) => void
}

const ExpenseCard = ({ expense, onEdit, onDelete }: ExpenseCardProps) => {
  if (!expense) return null


  return (
    <tr className="hover:bg-slate-50 transition-colors duration-100">
      <td className="px-5 py-3.5 text-sm text-slate-500 ">
        {expense.Transaction_Date}
      </td>
      <td className="px-5 py-3.5 text-sm font-medium text-slate-900">
        {expense.Transaction_Name}
      </td>
      <td className="px-5 py-3.5">
        {expense.Transaction_Type}
      </td>
      <td className="px-5 py-3.5">
        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-slate-100 text-slate-600 border border-slate-200">
          {expense.Transaction_Category}
        </span>
      </td>
      <td className="px-5 py-3.5 text-sm text-slate-500">
        {expense.Transaction_Amount}
        </td>
      <td className="px-5 py-3.5">
        <div className="flex gap-2">
          <Button variant="outline" onClick={() => onEdit(expense)}>Edit</Button>
          <Button variant="danger" onClick={() => onDelete(expense.id)}>Delete</Button>
        </div>
      </td>
    </tr>
  )
}

export default ExpenseCard
