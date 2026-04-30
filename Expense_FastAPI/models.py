from sqlalchemy import Column, Integer, String, Float, Date, ForeignKey
from database import Base
from sqlalchemy.orm import relationship


class Expense(Base):
    __tablename__ = 'expense'

    id = Column(Integer, primary_key = True, index = True)
    Transaction_Name = Column(String(100))
    Transaction_Date = Column(Date)
    Transaction_Amount = Column(Float)
    Transaction_Type = Column(String(100))
    Transaction_Category = Column(String(100))
    user_id = Column(Integer, ForeignKey('user.id'))
    creator = relationship('User', back_populates='expenses')

class User(Base):
    __tablename__ = 'user'

    id = Column(Integer, primary_key = True, index = True)
    email = Column(String(200))
    name = Column(String(100))
    password = Column(String(100))
    expenses = relationship('Expense', back_populates='creator')