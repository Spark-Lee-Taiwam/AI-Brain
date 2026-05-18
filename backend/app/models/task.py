from datetime import datetime
from typing import Optional
from sqlmodel import Field, SQLModel

class Task(SQLModel, table=True):
    __tablename__ = "tasks"
    
    id: Optional[int] = Field(default=None, primary_key=True)
    content: str
    priority: str = Field(default="Medium")
    status: str = Field(default="Pending")
    source_type: str
    source_ref: Optional[str] = None
    created_at: datetime = Field(default_factory=datetime.now)
