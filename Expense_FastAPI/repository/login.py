from datetime import timedelta
from typing import Annotated
from fastapi import Depends, status, HTTPException
from fastapi.security import OAuth2PasswordRequestForm
from sqlalchemy.orm import Session
from JWT.jwt_token import ACCESS_TOKEN_EXPIRE_MINUTES, create_access_token
import models
from entities import Token
from password_hashing import verify_password


def authenticate_user(form_data: Annotated[OAuth2PasswordRequestForm, Depends()], db : Session):
    user = db.query(models.User).filter(models.User.email == form_data.username).first()
    if not user:
        raise HTTPException(status_code= status.HTTP_404_NOT_FOUND, detail='user not found')
    if not verify_password(form_data.password,user.password):
        raise HTTPException(status_code= status.HTTP_404_NOT_FOUND, detail='Incorrect password')
    access_token_expires = timedelta(minutes=ACCESS_TOKEN_EXPIRE_MINUTES)
    access_token = create_access_token(
        data={"sub": user.email}, expires_delta=access_token_expires
    )
    return Token(name = user.name, email = user.email, access_token=access_token, token_type="bearer")