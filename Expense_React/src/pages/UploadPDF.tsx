import { useState } from 'react'
import UploadPDFModal from '../components/expense/UploadPDFModal'
import ExpenseTable from '../components/expense/ExpenseTable'
import EditUploadedExpenseModal from '../components/expense/EditUploadedExpenseModal'
import { ExpenseResponse } from '../types/expense'

const UploadPDF = () => {
  const [expenses, setExpenses] = useState<ExpenseResponse[]>([])
  const [editingExpense, setEditingExpense] = useState<ExpenseResponse | null>(null)

  const handleDelete = (id: number) => {
    setExpenses(prev => prev.filter(e => e.id !== id))
  }

  const handleSaveEdit = (updated: ExpenseResponse) => {
    setExpenses(prev => prev.map(e => e.id === updated.id ? updated : e))
    setEditingExpense(null)
  }

  return (
    <div>
      <UploadPDFModal onExtracted={(extracted) => setExpenses(extracted.map((e, i) => ({ ...e, id: i })))} />
      {expenses.length > 0 && (
        <ExpenseTable
          expenses={expenses}
          onEdit={setEditingExpense}
          onDelete={handleDelete}
        />
      )}
      {editingExpense && (
        <EditUploadedExpenseModal
          expense={editingExpense}
          onSave={handleSaveEdit}
          onClose={() => setEditingExpense(null)}
        />
      )}
    </div>
  )
}

export default UploadPDF
