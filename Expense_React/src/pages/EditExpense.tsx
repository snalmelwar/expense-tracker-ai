import { useEffect } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { useNavigate, useLocation } from "react-router-dom"
import { expenseSchema, ExpenseFormData, TransactionType, TransactionTypeValue } from "../schema/expense"
import { useUpdateExpense } from "../hooks/useExpenseMutations"
import { ExpenseResponse } from "../types/expense"
import FormInput from "../components/FormInput"
import SelectInput from "../components/SelectInput"
import Button from "../components/ui/Button"

const EditExpense = () => {
  const navigate = useNavigate()
  const location = useLocation()
  const expense = (location.state as { expense: ExpenseResponse } | null)?.expense

  const { register, handleSubmit, reset, formState: { errors } } =
    useForm<ExpenseFormData>({ resolver: zodResolver(expenseSchema) })

  const updateExpense = useUpdateExpense()

  useEffect(() => {
    if (!expense) {
      navigate('/dashboard')
      return
    }
    reset({
      Transaction_Name: expense.Transaction_Name,
      Transaction_Date: expense.Transaction_Date,
      Transaction_Amount: expense.Transaction_Amount,
      Transaction_Type: expense.Transaction_Type as TransactionTypeValue ,
      Transaction_Category: expense.Transaction_Category,
    })
  }, [expense])

  const onSubmit = async (data: ExpenseFormData) => {
    if (!expense) return
    try {
      await updateExpense.mutateAsync({data ,id: expense.id})
      navigate('/dashboard')
    } catch (error) {}
  }

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-lg">

        <div className="mb-6">
          <h1 className="text-2xl font-bold text-slate-900">Edit Expense</h1>
          <p className="text-slate-500 text-sm mt-1">Update transaction details</p>
        </div>

        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-8">
          <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-5">
            <FormInput
              label="Transaction Name"
              error={errors.Transaction_Name}
              placeholder="e.g. Groceries"
              {...register("Transaction_Name")}
            />
            <FormInput
              label="Date"
              type="date"
              error={errors.Transaction_Date}
              {...register("Transaction_Date")}
            />
            <FormInput
              label="Amount ($)"
              type="number"
              step="any"
              error={errors.Transaction_Amount}
              placeholder="0.00"
              {...register("Transaction_Amount", { valueAsNumber: true })}
            />
            <SelectInput
              label="Type"
              options={TransactionType}
              error={errors.Transaction_Type}
              {...register("Transaction_Type")}
            />
            <FormInput
              label="Category"
              error={errors.Transaction_Category}
              placeholder="e.g. Food, Transport, Utilities"
              {...register("Transaction_Category")}
            />

            <div className="flex justify-end gap-3 pt-2 border-t border-slate-100 mt-2">
              <Button type="button" variant="secondary" onClick={() => navigate('/dashboard')}>
                Cancel
              </Button>
              <Button type="submit" variant="primary" isLoading={updateExpense.isPending} onClick={() => navigate('/dashboard')}>
                Save Changes
              </Button>
            </div>
          </form>
        </div>

      </div>
    </div>
  )
}

export default EditExpense
