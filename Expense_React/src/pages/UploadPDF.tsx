import { useState } from 'react'
import UploadPDFModal from '../components/expense/UploadPDFModal'
import ExpenseTable from '../components/expense/ExpenseTable'
import EditUploadedExpenseModal from '../components/expense/EditUploadedExpenseModal'
import { ExpenseResponse } from '../types/expense'
import Button from '../components/ui/Button'
import { useAddUploadedData, useUploadPDF } from '../hooks/useExpenseMutations'
import { ExpenseFormData, expenseSchema } from '../schema/expense'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'

const UploadPDF = () => {
  const [expenses, setExpenses] = useState<ExpenseResponse[]>([])
  const [editingExpense, setEditingExpense] = useState<ExpenseResponse | null>(null)
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null)

  const addUploadedExpense = useAddUploadedData()

   const { register, handleSubmit, reset, formState: { errors } } =
      useForm<ExpenseFormData>({ resolver: zodResolver(expenseSchema) })
      
    const handleDelete = (id: number) => {
    setExpenses(prev => prev.filter(e => e.id !== id))
  }

  const handleSaveEdit = (updated: ExpenseResponse) => {
    setExpenses(prev => prev.map(e => e.id === updated.id ? updated : e))
    setEditingExpense(null)
  }
  const handleSaveAll = async () => {
    const payload = expenses.map(({ id, user_id, ...rest }) => rest) as ExpenseFormData[]
    try {
      await addUploadedExpense.mutateAsync(payload)
      setExpenses([])
      setMessage({ type: 'success', text: 'All expenses added successfully!' })
    } catch {
      setMessage({ type: 'error', text: 'Failed to add expenses. Please try again.' })
    }
  }
  

  return (
    <div>
      <UploadPDFModal onExtracted={(extracted) => {setMessage(null); setExpenses(extracted.map((e, i) => ({ ...e, id: i }))) }} />
      {expenses.length > 0 && (
        <>
        <ExpenseTable
          expenses={expenses}
          onEdit={setEditingExpense}
          onDelete={handleDelete}
        />
        <Button onClick = {handleSaveAll}>Add All Expenses</Button>
        </>
      )}
      {message && (
        <div>
          {message.text}
        </div>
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
