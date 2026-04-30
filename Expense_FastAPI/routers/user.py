from fastapi import APIRouter
from typing import Annotated
from Oauth2.oauth2 import get_current_user
from entities import User, UserResponse
from fastapi import Depends
from sqlalchemy.orm import Session
from pwdlib import PasswordHash
from database import get_db 
from repository import user

router = APIRouter(
    prefix = '/users',
    tags = ['user']
)
db_dependency = Annotated[Session, Depends(get_db)]
password_hash = PasswordHash.recommended()

def get_password_hash(password):
    return password_hash.hash(password)

@router.post('/addUser', response_model= UserResponse )
def addUser(new_user: User, db: db_dependency):
    return user.add_user(new_user, db)

@router.get('/user/{id}',response_model=UserResponse)
def getUserById(id: int, db: db_dependency, get_current_user: User = Depends(get_current_user)):
    return user.get_user_id(id, db)
