export interface Expense{
  Transaction_Name : string
  Transaction_Date : string
  Transaction_Amount : number
  Transaction_Type: string
  Transaction_Category: string
}



export interface ExpenseResponse extends Expense{
    id: number
    user_id: number
}