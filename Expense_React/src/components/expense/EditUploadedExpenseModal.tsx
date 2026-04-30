import { useEffect } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { expenseSchema, ExpenseFormData, TransactionType, TransactionTypeValue } from "../../schema/expense"
import { ExpenseResponse } from "../../types/expense"
import FormInput from "../FormInput"
import SelectInput from "../SelectInput"
import Button from "../ui/Button"

interface Props {
  expense: ExpenseResponse
  onSave: (updated: ExpenseResponse) => void
  onClose: () => void
}

const EditUploadedExpenseModal = ({ expense, onSave, onClose }: Props) => {
  const { register, handleSubmit, reset, formState: { errors } } =
    useForm<ExpenseFormData>({ resolver: zodResolver(expenseSchema) })

  useEffect(() => {
    reset({
      Transaction_Name: expense.Transaction_Name,
      Transaction_Date: expense.Transaction_Date,
      Transaction_Amount: expense.Transaction_Amount,
      Transaction_Type: expense.Transaction_Type as TransactionTypeValue,
      Transaction_Category: expense.Transaction_Category,
    })
  }, [expense])

  const onSubmit = (data: ExpenseFormData) => {
    onSave({ ...expense, ...data })
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-4">
      <div className="w-full max-w-lg bg-white rounded-2xl shadow-xl border border-slate-200 p-8">
        <div className="mb-6">
          <h2 className="text-xl font-bold text-slate-900">Edit Expense</h2>
          <p className="text-slate-500 text-sm mt-1">Changes are local only — not saved to the database</p>
        </div>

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
            <Button type="button" variant="secondary" onClick={onClose}>
              Cancel
            </Button>
            <Button type="submit" variant="primary">
              Save Changes
            </Button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default EditUploadedExpenseModal
