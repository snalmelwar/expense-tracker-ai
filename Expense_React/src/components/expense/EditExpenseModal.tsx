import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { expenseSchema, ExpenseFormData } from "../../schema/expense"
import { useUpdateExpense } from "../../hooks/useExpenseMutations"
import Modal from "../ui/Modal"
import FormInput from "../FormInput" 
import Button from "../ui/Button"
import { ExpenseResponse } from "../../types/expense"
import { useEffect } from "react"

export interface EditExpenseModalProps {
  isOpen: boolean
  onClose: () => void
  expense: ExpenseResponse | null
}

const EditExpenseModal = ({ isOpen, onClose, expense }: EditExpenseModalProps) => {
  const {register, handleSubmit, reset, formState: { errors }} = useForm<ExpenseFormData>(
    {
    resolver: zodResolver(expenseSchema)
  })

  const updateExpense = useUpdateExpense()

  useEffect(() => {
    if (expense) {
      reset({
        Transaction_Name: expense.Transaction_Name,
        Transaction_Date: expense.Transaction_Date,
        Transaction_Amount: expense.Transaction_Amount,
        Transaction_Type: expense.Transaction_Type,
        Transaction_Category: expense.Transaction_Category,
      })
    }
  }, [expense])

  const onSubmit = async (data: ExpenseFormData) => {
    if (!expense) return
    try {
      await updateExpense.mutateAsync({
        id: expense.id,
        data: data
      })
      reset()
      onClose()
    } catch (error) {}
  }

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Edit Expense">
      <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">

        <FormInput
          label="Name"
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
          label="Amount"
          type="number"
          error={errors.Transaction_Amount}
          placeholder="0.00"
          {...register("Transaction_Amount", { valueAsNumber: true })}
        />

        <FormInput
          label="Type"
          error={errors.Transaction_Type}
          placeholder="e.g. Income or Expense"
          {...register("Transaction_Type")}
        />

        <FormInput
          label="Category"
          error={errors.Transaction_Category}
          placeholder="e.g. Food, Transport"
          {...register("Transaction_Category")}
        />

        <div className="flex justify-end gap-2 mt-2">
          <Button type="button" variant="secondary" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit" variant="primary" isLoading={updateExpense.isPending}>
            Update Expense
          </Button>
        </div>

      </form>
    </Modal>
  )
}

export default EditExpenseModal