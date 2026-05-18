from fastapi import APIRouter
from pydantic import BaseModel
from ..services.ai_engine import ai_engine

router = APIRouter(prefix="/chat", tags=["chat"])

class ChatQuery(BaseModel):
    query: str

@router.post("/")
def chat(query_data: ChatQuery):
    response = ai_engine.get_rag_response(query_data.query)
    return response
