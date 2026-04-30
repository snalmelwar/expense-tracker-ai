from typing import List
from pydantic import BaseModel
from datetime import date


class Expense(BaseModel):
    Transaction_Name: str
    Transaction_Date: date
    Transaction_Amount: float
    Transaction_Type: str
    Transaction_Category: str

class BaseUser(BaseModel):
    name: str


class User(BaseUser):
    email: str
    password: str

class UserID(BaseUser):
    id: int

class UserResponse(BaseUser):
    email: str
    expenses: List[Expense]
    class Config:
        orm_mode = True


class ExpenseResponse(BaseModel):
    id: int
    Transaction_Name: str
    Transaction_Date: date
    Transaction_Amount: float
    Transaction_Type: str
    Transaction_Category: str
    creator: BaseUser
    class Config:
        orm_mode = True

class Token(BaseModel) :
    name: str
    email: str
    access_token: str
    token_type: str


class TokenData(BaseModel):
    email: str