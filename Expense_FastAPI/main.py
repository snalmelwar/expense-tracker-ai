from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from database import engine, get_db
import models
from routers import user, expense, login


app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Use this only if you want to create new tables
models.Base.metadata.create_all(bind = engine)

app.include_router(user.router)
app.include_router(expense.router)
app.include_router(login.router)

@app.get('/about' )
def about():
    return {'data': 'hello world'}


