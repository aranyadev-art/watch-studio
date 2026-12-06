
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

app = FastAPI(
    title="Watch Studio API",
    docs_url="/docs",
    openapi_url="/openapi.json"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "https://watch-studio-eta.vercel.app",
    ],
    allow_credentials=False,
    allow_methods=["*"],
    allow_headers=["*"],
)
class AdditionInput(BaseModel):
    num1: float
    num2: float

@app.api_route("/", methods=["GET", "HEAD"])
def home():
    return {"message": "Watch Studio Backend is running"}

@app.get("/health")
def health():
    return {"status": "healthy"}

@app.post("/addition")
def add_numbers(data: AdditionInput):
    result = data.num1 + data.num2
    return {"result": result}
