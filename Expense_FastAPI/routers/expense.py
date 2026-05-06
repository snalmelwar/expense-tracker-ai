from fastapi import APIRouter, UploadFile
from typing import Annotated, List
from Oauth2.oauth2 import get_current_user
from entities import Expense, ExpenseResponse, User
from fastapi import  Depends, status, HTTPException
from database import get_db
from sqlalchemy.orm import Session
import models
import json
from repository import expense
from helper import pdf_reader, api_call

router = APIRouter(
    prefix= '/expense',
    tags = ['expense']
)

db_dependency = Annotated[Session, Depends(get_db)]


@router.post('/addExpense', status_code=status.HTTP_200_OK)
def addExpense(new_expense: Expense, db:db_dependency, current_user: User = Depends(get_current_user)):
    print (current_user.id)
    return expense.add_expense(new_expense, db, current_user.id)

@router.post('/uploadExpense', status_code=status.HTTP_200_OK)
def uploadExpense(file: UploadFile, current_user: User = Depends(get_current_user)):
    pdf_text = pdf_reader.pdf_text_extraction(file.file)
    return api_call.llm_expense_extractor(pdf_text)

@router.post('/addUploadedExpenses', status_code=status.HTTP_200_OK)
def addUploadedExpenses(new_expense: List[Expense], db:db_dependency, current_user: User = Depends(get_current_user)):
    return expense.add_expense_dataframe(new_expense, db, current_user.id)
    
@router.get('/getExpensebyQuery')
async def getExpensebyQuery(query: str, current_user: User = Depends(get_current_user)):
    result = await expense.get_expense_query(query, current_user.id)
    return result

@router.get('/getExpenses', response_model= List[ExpenseResponse])
def getExpense(db: db_dependency, get_current_user: User = Depends(get_current_user)):
    return expense.get_expense(db, get_current_user.id)

@router.get('/getExpenses/{id}',response_model= ExpenseResponse)
def getExpenseById(id:int, db: db_dependency, get_current_user: User = Depends(get_current_user)):
    return expense.get_expense_id(id, db)

@router.delete('/deleteExpenses/{id}')
def deleteExpense(id: int, db: db_dependency, get_current_user: User = Depends(get_current_user)):
    return expense.delete_expense(id, db)

@router.put('/updateExpense/{id}')
def updateExpense(updated_expense: Expense, id: int, db: db_dependency, get_current_user: User = Depends(get_current_user)):
    return expense.update_expense(updated_expense, id, db)