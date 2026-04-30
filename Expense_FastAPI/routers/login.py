from fastapi import APIRouter
from fastapi.security import OAuth2PasswordRequestForm
from repository import login
from typing import Annotated
from fastapi import Depends
from sqlalchemy.orm import Session
from database import get_db 

router = APIRouter(
    prefix = '/users',
    tags= ['Login']
)

db_dependency = Annotated[Session, Depends(get_db)]


@router.post('/login')
def login_user(form_data: Annotated[OAuth2PasswordRequestForm, Depends()], db : db_dependency):
    return login.authenticate_user(form_data, db)