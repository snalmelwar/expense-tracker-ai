import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { expenseSchema, ExpenseFormData } from "../../schema/expense"
import { useAddExpense } from "../../hooks/useExpenseMutations"
import Modal from "../ui/Modal"
import FormInput from "../FormInput"
import Button from "../ui/Button"

export interface AddExpenseProps{
    isOpen: boolean 
    onClose: () => void
}

const AddExpenseModal = ({isOpen, onClose}: AddExpenseProps) => {
    const {register,handleSubmit,reset,formState: { errors, isSubmitting }} = 
    useForm<ExpenseFormData>({resolver: zodResolver(expenseSchema)})

    const addExpense = useAddExpense()
    const onSubmit = async (data: ExpenseFormData) => {
    try {
        await addExpense.mutateAsync(data)
        reset()
        onClose()
        } catch (error) {
    }
}
    return (
    <Modal isOpen={isOpen} onClose={onClose} title="Add Expense">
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
        <Button
          type="button"
          variant="secondary"
          onClick={onClose}>
          Cancel
        </Button>
        <Button
          type="submit"
          variant="primary"
          isLoading={addExpense.isPending}>
            Add Expense
        </Button>
      </div>

    </form>
  </Modal>
)
}
export default AddExpenseModal