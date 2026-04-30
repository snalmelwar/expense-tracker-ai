from fastapi import APIRouter
from typing import Annotated, List
from entities import Expense, ExpenseResponse
from fastapi import  Depends, status, HTTPException
from database import get_db, engine
from sqlalchemy.orm import Session
import models
from google.adk.runners import InMemoryRunner
from agents import root_agent
import pandas as pd

runner = InMemoryRunner(agent=root_agent.root_agent)


def add_expense(new_expense: Expense, db: Session, user_id: int):
    expense_data = new_expense.model_dump()
    expense_data["user_id"] = user_id 
    added_expense = models.Expense(**expense_data)
    db.add(added_expense)
    db.commit()
    db.refresh(added_expense)
    return added_expense

def add_expense_dataframe(expense_json, user_id: int):
    expense_df = pd.read_json(expense_json)
    expense_df['user_id'] = user_id
    expense_df.to_sql(name='expense', con=engine, if_exists='append', index=False)


def get_expense(db: Session, user_id: int):
    all_expenses = db.query(models.Expense).filter_by(user_id = user_id).all()
    if len(all_expenses) == 0:
        raise HTTPException(status_code = status.HTTP_404_NOT_FOUND, detail = "no expenses present")
    return all_expenses

async def get_expense_query(query: str, user_id: int):
    updated_query = f""" {query}
    Only return data where user_id = {user_id} """
    response = await runner.run_debug(updated_query)
    return response[-1].content.parts[0].text



def get_expense_id(id: int, db: Session):
    expense = db.query(models.Expense).filter_by(id = id).first()
    if not expense:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail = f"details not present with id {id}")
    return expense

def delete_expense(id: int, db: Session):
    deleted_expense = db.query(models.Expense).filter_by(id = id).first()
    db.delete(deleted_expense)
    db.commit()
    return {'deleted successfully'}

def update_expense(updated_expense: Expense, id: int, db: Session):
    expense = db.query(models.Expense).filter(models.Expense.id == id).first()
    expense.Transaction_Name = updated_expense.Transaction_Name
    expense.Transaction_Date = updated_expense.Transaction_Date
    expense.Transaction_Amount = updated_expense.Transaction_Amount
    expense.Transaction_Type = updated_expense.Transaction_Type
    expense.Transaction_Category = updated_expense.Transaction_Category
    db.commit()
    db.refresh(expense)
    return {'message':'updated expense successfully'}
