from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_methods=["*"],
    allow_headers=["*"],
)

class AdditionInput(BaseModel):
    num1: float
    num2: float

@app.post("/addition")
def add_numbers(data: AdditionInput):
    result = data.num1 + data.num2
    return {"result": result}