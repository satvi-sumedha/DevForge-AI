
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field

from architect import architect

app = FastAPI(
    title="DevForge AI",
    description="Your AI-powered software engineering team",
    version="1.0.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=False,
    allow_methods=["*"],
    allow_headers=["*"],
)


class ArchitectureRequest(BaseModel):
    requirement: str = Field(min_length=20, max_length=5000)


class ArchitectureResponse(BaseModel):
    result: str


@app.get("/")
def home():
    return {
        "message": "DevForge AI is running",
        "agent": "Software Architect"
    }


@app.post("/api/architect", response_model=ArchitectureResponse)
def generate_architecture(request: ArchitectureRequest):

    try:
        result = architect(request.requirement)

        return ArchitectureResponse(
            result=str(result)
        )

    except Exception as error:
        raise HTTPException(
            status_code=500,
            detail=f"Architect failed: {str(error)}"
        )

