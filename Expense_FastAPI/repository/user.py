from fastapi import APIRouter
from typing import Annotated
from entities import User, UserResponse
from fastapi import Depends, status, HTTPException
from sqlalchemy.orm import Session
from pwdlib import PasswordHash
import models
from database import get_db
from password_hashing import get_password_hash


def get_user_id(id: int, db: Session):
    user_details = db.query(models.User).filter(models.User.id == id).first()
    if not user_details:
        raise HTTPException(status_code= status.HTTP_404_NOT_FOUND, detail=f"User not found with id: {id}")
    return user_details

def add_user(user_details: User, db: Session):
    new_user = models.User(**{**user_details.model_dump(), 'password': get_password_hash(user_details.password)})
    db.add(new_user)
    db.commit()
    db.refresh(new_user)
    return new_user
