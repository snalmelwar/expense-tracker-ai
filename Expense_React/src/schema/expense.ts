import {z} from "zod"

export const TransactionType = ['CREDITS', 'PAYMENTS', 'PURCHASES'] as const
export type TransactionTypeValue = typeof TransactionType[number]

export const expenseSchema = z.object({
  Transaction_Name: z.string().min(1, "Name is required"),
  Transaction_Date: z.string().min(1, "Date is required"),
  Transaction_Amount: z.number().positive("Amount must be positive"),
  Transaction_Type: z.enum(TransactionType, { error: "Please select a type" }),
  Transaction_Category: z.string().min(1, "Category is required")
})

export type ExpenseFormData = z.infer<typeof expenseSchema>